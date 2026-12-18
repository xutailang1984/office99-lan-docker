extends RefCounted
# One non-shadow-casting batch per affected unit. A sample is bound to its
# moving socket in local space. Colors, trajectories and lifetime are bounded.
static func _batch(count:int) -> MultiMeshInstance3D:
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = true
	mm.mesh = fragment_mesh()
	mm.instance_count = count
	var node := MultiMeshInstance3D.new()
	node.multimesh = mm
	node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return node

# Draw the exact instanced material behind the loading screen. The first
# plate loss must not compile new lighting programs during a held input.
static func warm(parent:Node3D) -> MultiMeshInstance3D:
	var patch := _batch(1)
	patch.multimesh.set_instance_transform(0, Transform3D.IDENTITY)
	patch.multimesh.set_instance_color(0, Color.WHITE)
	parent.add_child(patch)
	return patch

static func burst(parent:Node3D,chips:Array,clock:float,span:=.39) -> MultiMeshInstance3D:
	var node := _batch(chips.size())
	for i in chips.size():
		var color:Color = chips[i][2]
		node.multimesh.set_instance_color(i,color.lerp(Color("94ffe1"),.68) if chips[i][3] else color)
	node.set_meta("chips",chips)
	node.set_meta("start",clock)
	node.set_meta("span",span)
	parent.add_child(node)
	step(node,clock)
	return node

static var fragment: BoxMesh
static func fragment_mesh() -> BoxMesh:
	if not fragment:
		fragment = BoxMesh.new()
		var ink := StandardMaterial3D.new()
		ink.vertex_color_use_as_albedo=true
		ink.roughness=.64
		ink.emission_enabled=true
		ink.emission_operator=BaseMaterial3D.EMISSION_OP_MULTIPLY
		ink.emission=Color(.32,.32,.32)
		fragment.material=ink
	return fragment

static func step(node:MultiMeshInstance3D,clock:float) -> void:
	var phase := (clock-float(node.get_meta("start")))/float(node.get_meta("span"))
	if phase>=1.:
		node.free()
		return
	var chips:Array=node.get_meta("chips")
	var inverse:Transform3D=node.global_transform.affine_inverse()
	var camera:=node.get_viewport().get_camera_3d()
	var perspective:=camera!=null and camera.projection!=Camera3D.PROJECTION_ORTHOGONAL
	for i in chips.size():
		var piece:Array=chips[i]
		var plate:MeshInstance3D=piece[0]
		var home:Vector3=piece[1]
		var u:=1.-phase if piece[3] else phase
		var dx:=float(piece[4]) if piece.size()>4 else signf(home.x)
		var travel:=Vector3(dx*.28*u,u*(.56+dx*.18-1.14*u),u*(.49+clampf(home.y,-.1,.15)+dx*.08))
		var size:=(float(piece[5]) if piece.size()>5 else .074)*(1.-smoothstep(.52,1.,u))
		if perspective:
			var center:=plate.global_transform*(home+travel)
			size*=smoothstep(.25,1.35,-camera.to_local(center).z)
		var pose:=Basis(Vector3(dx,.6,-.54).normalized(),u*(3.3+dx)).scaled_local(Vector3.ONE*maxf(.001,size))
		node.multimesh.set_instance_transform(i,inverse*plate.global_transform*Transform3D(pose,home+travel))
