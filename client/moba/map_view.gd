extends Node3D
const Night = preload("res://nightshift/look.gd")
const Style = preload("res://nightshift/scenery.gd")

const Tools = preload("res://survival/office_tools.gd")
const Batch = preload("res://survival/static_mesh_batch.gd")
const BLUE := Color("62c1e2")
const RED := Color("ed967c")
static func box(parent: Node3D, at: Vector3, size: Vector3, color: Color, unlit := false) -> MeshInstance3D:
	return Tools.box(parent, at, size, color, unlit)

var districts:Array[Label3D]=[]
# Each arena owns three optional palettes. Retain the ordinary opaque
# material (and draw order) for every batch outside the local silhouette.
const WINDOW=preload("res://moba/cover.gdshader")
var windows:Dictionary={}
var covers:Array[Dictionary]=[]
var opened:=0

func register_cover(node:Node3D,at:Vector3,half:Vector2) -> void:
	for part in node.get_children():
		if not (part is MeshInstance3D or part is MultiMeshInstance3D):continue
		var paint:=part.material_override as ShaderMaterial
		if paint==null or paint.shader!=Night.PAINT:continue
		# Defense surfaces switch material when obscuring the local player.
		# Keep both sides of that switch private to the struck structure.
		var target:bool=node.has_meta("surface") and node.get_meta("surface")==part
		if target:
			paint=paint.duplicate()
			part.material_override=paint
		if not windows.has(paint):
			var window:=ShaderMaterial.new()
			window.shader=WINDOW
			for key in ["trim","accent_swap","tile_pitch","contour","furniture"]:
				var value=paint.get_shader_parameter(key)
				if value!=null:window.set_shader_parameter(key,value)
			windows[paint]=window
		if target:part.set_meta("inks",[paint,windows[paint]])
		covers.append({"part":part,"paint":paint,"window":windows[paint],"at":at,"half":half,"open":false,"target":target})

func reveal(actor:Node3D,side:float) -> void:
	var enabled:=is_instance_valid(actor) and actor.visible
	if not enabled and opened==0:return
	var at:=actor.position+Vector3.UP*1.42 if enabled else Vector3.ZERO
	opened=0
	for i in range(covers.size()-1,-1,-1):
		var item:=covers[i]
		if not is_instance_valid(item.part):
			if item.get("target",false):windows.erase(item.paint)
			covers.remove_at(i)
			continue
		var delta:Vector3=item.at-at
		var near:bool=enabled and absf(delta.x)<item.half.x+2.2 and absf(delta.z-side*1.8)<item.half.y+4.8
		if near:opened+=1
		if near!=item.open:
			item.part.material_override=item.window if near else item.paint
			item.open=near
	if opened:
		for window in windows.values():window.set_shader_parameter("focus",at)

func orient(team:int) -> void:
	for title in districts:title.rotation.y=PI if team==1 else 0.

# Dimensions are baked in millimetres. Each footprint is a single draw,
# including the gold handles, foliage and flowers on the detailed tier.
func _furniture(rows:Array) -> MultiMesh:
	var blocks:=MultiMesh.new()
	blocks.transform_format=MultiMesh.TRANSFORM_3D
	blocks.use_colors=true
	blocks.mesh=BoxMesh.new()
	blocks.mesh.size=Vector3.ONE
	blocks.instance_count=rows.size()
	var i:=0
	for row in rows:
		if Night.lite and int(row[7])>0:continue
		var at:=Vector3(row[0],row[1],row[2])*.001
		var span:=Vector3(row[3],row[4],row[5])*.001
		blocks.set_instance_transform(i,Transform3D(Basis.from_scale(span),at))
		blocks.set_instance_color(i,Color.hex((int(row[6])<<8)|255))
		i+=1
	blocks.visible_instance_count=i
	return blocks

func _place_cover(walls:Array) -> void:
	var bank:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://moba/fixtures.json"))
	var library:Dictionary={}
	for i in walls.size():
		var wall:Dictionary=walls[i]
		var panel:=_anchor(wall)
		var piece:Array=bank.layout[i]
		var key:=str(piece[0])
		if not library.has(key):library[key]=_furniture(bank.models[key])
		var boxwork:=MultiMeshInstance3D.new()
		boxwork.multimesh=library[key]
		boxwork.rotation.y=int(piece[1])*PI*.5
		# Bias the course at a joined corner. No two caps share a plane.
		boxwork.position.y=.009 if wall.w<wall.d else .0
		boxwork.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		boxwork.material_override=Night.material("world_furniture")
		panel.add_child(boxwork)
		register_cover(panel,panel.position,Vector2(float(wall.w),float(wall.d))*.5)

func build(data: Dictionary) -> void:
	# The surface is baked from this same server layout. One continuous ground
	# plane leaves no coincident triangles at bends, the canal or the spawn.
	var size:=float(data.size)
	var paving:=Style.slab(self,Vector3(0.,-.026,0.),Vector2.ONE*size,2)
	var ink:=ShaderMaterial.new()
	ink.shader=preload("res://moba/terrace.gdshader")
	ink.set_shader_parameter("paint",load("res://moba/terrace.png"))
	ink.set_shader_parameter("span",size)
	ink.set_shader_parameter("river",float(data.riverWidth))
	ink.set_shader_parameter("simple",Night.lite)
	paving.material_override=ink
	Style.slab(self,Vector3(0.,-2.42,0.),Vector2.ONE*size*2.,7)
	box(self,Vector3(0,-1.17,0),Vector3(size,2,size),Color("233c43"))
	for lane in data.lanes:
		Style.flowerbeds(self,lane,float(data.laneWidth))
	_place_cover(data.walls)
	for bush in data.brush:
		var cluster:=_anchor(bush)
		Style.green(cluster,float(bush.r))
		register_cover(cluster,cluster.position,Vector2.ONE*float(bush.r))
	for team in range(2):
		Style.start_pad(_anchor(data.spawn[team]),BLUE if team==0 else RED,team)
	for camp in data.camps:
		if str(camp.kind) in ["crab","archive"]:
			Style.clearing(_anchor(camp),str(camp.kind))
	for data_label in data.get("districts",[]):
		var label:=Label3D.new()
		label.text=str(data_label.text)
		label.font=preload("res://fonts/IslandSans.ttf")
		label.font_size=44
		label.pixel_size=.015
		label.position=Vector3(float(data_label.x),.2,float(data_label.z))
		label.rotation_degrees.x=-90
		districts.append(label)
		label.modulate=Color("d5d7b9")
		label.outline_size=4
		add_child(label)
	# Visible boundary and server collision use the same playable extent.
	var boundary:=float(data.get("boundary",size*.5-6))
	Style.rails(self,boundary)
	Batch.merge_tree(self)

func _anchor(at: Dictionary) -> Node3D:
	var node:=Node3D.new()
	add_child(node)
	node.position=Vector3(float(at.x),0.,float(at.z))
	return node
