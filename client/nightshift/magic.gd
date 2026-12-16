extends RefCounted
const Night=preload("res://nightshift/look.gd")
const GLYPH=preload("res://nightshift/seal.gdshader")
const HALO=preload("res://nightshift/aura.gdshader")
const MODES=["projection","tea","tape","wet_floor","frame","light","wrench","sound","clean","warning","stamp_drop","slam"]
const PALETTE=["8150ff","22d79c","f89e35","2e9cda","8e54ff","bf6cff","fe9743","47badb","37dacf","ce8cff","f95776","ffa13c"]
static var surface:PlaneMesh
static var curtain:ArrayMesh
static var inks:Dictionary={}

static func disc(root:Node3D,kind:String,radius:float,edge:Color,hostile:=false) -> void:
	if radius<=.001 or not kind in MODES:return
	if not surface:
		surface=PlaneMesh.new()
		surface.size=Vector2(2.,2.)
	var mode:=MODES.find(kind)
	var color:=Color(PALETTE[mode])
	var cap:=MeshInstance3D.new()
	cap.name="Seal"
	cap.mesh=surface
	cap.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	cap.position.y=.163
	cap.scale=Vector3(radius,1.,radius)
	var rim:=Color("ff663f") if hostile else Color("58ffed") if mode<4 else edge.lightened(.21)
	var cache:=str(mode)+rim.to_html()+str(hostile)
	if not inks.has(cache):
		var mat:=ShaderMaterial.new()
		mat.shader=GLYPH
		mat.set_shader_parameter("mode",mode)
		mat.set_shader_parameter("phase",0.)
		mat.set_shader_parameter("accent",color)
		mat.set_shader_parameter("edge",rim)
		mat.set_shader_parameter("hostile",hostile)
		mat.set_shader_parameter("simple",Night.lite)
		mat.render_priority=2
		inks[cache]=mat
	cap.material_override=inks[cache] if mode<4 else inks[cache].duplicate()
	root.add_child(cap)
	if Night.lite or Night.relief>0 or mode in [2,3,7,8,9]:return
	if not curtain:curtain=_halo()
	var halo:=MeshInstance3D.new()
	halo.name="Halo"
	halo.add_to_group("office99_glow")
	halo.mesh=curtain
	halo.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	halo.scale=Vector3(radius*.967,minf(radius*.501,2.4),radius*.967)
	halo.position.y=.14
	var shine:=ShaderMaterial.new()
	shine.shader=HALO
	shine.set_shader_parameter("tint",color.lerp(rim,.45))
	shine.render_priority=3
	halo.material_override=shine
	root.add_child(halo)

static func _halo() -> ArrayMesh:
	var vertices:=PackedVector3Array()
	var coords:=PackedVector2Array()
	var indices:=PackedInt32Array()
	for i in 65:
		var a:=i*TAU/64.
		for y in 2:
			var r:=.977-y*.072
			vertices.append(Vector3(cos(a)*r,y,sin(a)*r))
			coords.append(Vector2(i/64.,y))
		if i<64:
			var k:=2*i
			indices.append_array(PackedInt32Array([k,k+1,k+2,k+1,k+3,k+2]))
	var arrays:=[]
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX]=vertices
	arrays[Mesh.ARRAY_TEX_UV]=coords
	arrays[Mesh.ARRAY_INDEX]=indices
	var mesh:=ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
	return mesh

static func advance(root:Node3D,t:float) -> void:
	var sparks_node:MeshInstance3D=root.get_node_or_null("Spark")
	if sparks_node:sparks_node.material_override.set_shader_parameter("phase",t)
	var mark:MeshInstance3D=root.get_node_or_null("Seal")
	if mark==null:return
	if int(mark.material_override.get_shader_parameter("mode"))<4:return
	mark.material_override.set_shader_parameter("phase",t)
	var wall:MeshInstance3D=root.get_node_or_null("Halo")
	if wall:wall.scale.y=maxf(.01,2.21*sin(pow(t,.54)*PI))

static var sprays:Dictionary={}
static func sparks(parent:Node3D,at:Vector3,tint:Color,count:int,span:=.87) -> MeshInstance3D:
	var n:=clampi(count,3,3 if Night.relief>1 else 5 if Night.relief==1 else 6 if Night.lite else 10 if Night.balanced else 16)
	if not sprays.has(n):
		var verts:=PackedVector3Array()
		var uvs:=PackedVector2Array()
		var seeds:=PackedVector2Array()
		var ids:=PackedInt32Array()
		for k in n:
			var a:=k*2.39996
			var dir:=Vector3(cos(a),.23+.81*sin(a*5.51),sin(a))*(.52+.38*cos(4.72*a))
			for p in [Vector2(0,0),Vector2(1,0),Vector2(0,1),Vector2(1,1)]:
				uvs.append(p)
				seeds.append(Vector2(absf(sin(a)),0.))
				verts.append(dir)
			var i:=4*k
			ids.append_array(PackedInt32Array([i,i+1,i+2,i+2,i+1,i+3]))
		var arrays:=[]
		arrays.resize(Mesh.ARRAY_MAX)
		arrays[Mesh.ARRAY_VERTEX]=verts
		arrays[Mesh.ARRAY_TEX_UV]=uvs
		arrays[Mesh.ARRAY_TEX_UV2]=seeds
		arrays[Mesh.ARRAY_INDEX]=ids
		var mesh:=ArrayMesh.new()
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
		sprays[n]=mesh
	var light:=ShaderMaterial.new()
	light.shader=preload("res://nightshift/spark.gdshader")
	light.set_shader_parameter("tint",tint)
	var fx:=MeshInstance3D.new()
	fx.name="Spark"
	fx.position=at
	fx.scale=Vector3.ONE*span
	fx.mesh=sprays[n]
	fx.material_override=light
	fx.extra_cull_margin=1.
	fx.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(fx)
	return fx

# Store the body and its taper as one opaque surface. Tints are cached per side.
const FLIGHTS={"arrow":"leaf","great_arrow":"sun","sound":"chime","light_bolt":"prism",
	"paper":"folio","paper_wave":"folio","staple":"clip","hook":"loop",
	"coffee_bolt":"latte","ink_bolt":"ink","stamp":"press","stamp_bolt":"press",
	"tower":"sun","bullet":"prism"}
static func flight(root:Node3D,kind:String,width:float,edge:Color) -> bool:
	if not FLIGHTS.has(kind):return false
	Night.prime("flair")
	var mark:String=FLIGHTS[kind]
	var side:=Color("ff5544") if edge.r>edge.g else Color("32cffa")
	var key:="flight"+side.to_html()
	if not inks.has(key):
		var ribbon:=ShaderMaterial.new()
		ribbon.shader=preload("res://nightshift/flight.gdshader")
		ribbon.set_shader_parameter("side",side)
		inks[key]=ribbon
	var skin:Material=inks[key]
	var body:=Night.add(root,"sign__"+mark,skin,false)
	var w:=maxf(.14,width)
	var size:=clampf(w*1.7,.58,1.25)
	body.scale=Vector3(w,size,size*(1.23 if kind=="great_arrow" else 1.))
	if mark=="press":
		body.scale=Vector3.ONE*minf(w*1.34,.79)
		body.position.y=-body.scale.y*.36
		body.rotation.z=.19
	elif mark=="loop":
		body.scale.x*=1.34
	return true

static func symbol(root:Node3D,shape:String,color:Color) -> bool:
	if not shape in ["bind","guard","overload","haste","rally"]:return false
	Night.prime("flair")
	var mark:="haste" if shape=="rally" else shape
	Night.add(root,"sigil__"+mark,Night.material("symbol"+color.to_html(),color),false)
	return true

# Warm the shader variants on a subpixel patch while the Web splash is up.
# A child of the active camera, it is also released on any early scene exit.
static func warm(camera:Camera3D) -> void:
	if not Night.active or not OS.has_feature("web"):return
	Night.prime("flair")
	var patch:=Node3D.new()
	camera.add_child(patch)
	patch.position=Vector3(0.,0.,-3.)
	patch.rotation.x=PI*.5
	patch.scale=Vector3.ONE*.0002
	disc(patch,"light",1.,Color.WHITE)
	target(patch,"lecturer","q",{"target":"point","range":11.,"radius":2.7})
	sparks(patch,Vector3.ZERO,Color.WHITE,6)
	advance(patch,.8)
	for tick in 3:
		await RenderingServer.frame_post_draw
		if not is_instance_valid(patch):return
	patch.queue_free()

# Draw one footprint per selection. The enclosing game cursor still clamps,
# turns and clears on the normal command path, including keyboard quick-cast.
static func target(cursor:Node3D,hero:String,key:String,skill:Dictionary) -> void:
	var reach:=float(skill.get("range",0.))
	var size:=float(skill.get("radius",0.))
	var mode:=str(skill.get("target","direction"))
	if mode=="direction" and reach<=0.:
		symbol(cursor,"guard",Color("ffdc80"))
		return
	# The spread and sweep widths are specified in the host resolver. Keep
	# their footprint independent of the catalogue's coarser icon radii.
	var preset:=hero+key
	size=float({"staplerq":.85,"couriere":.65,"courierq":1.25,"guardianq":1.50,"archerw":.45}.get(preset,size))
	var sector:=mode=="direction" and (hero=="custodian" and key in ["q","r"] or hero=="broadcaster" and key=="r")
	var kind:=2 if sector else 1 if mode=="direction" else 0
	var r:=reach if mode in ["ally","enemy"] or sector else maxf(.8,size)
	var extent:=Vector2(maxf(.08,size),reach*.5) if kind==1 else Vector2.ONE*r
	if not surface:
		surface=PlaneMesh.new()
		surface.size=Vector2(2.,2.)
	var item:=MeshInstance3D.new()
	item.name="Guide"
	item.mesh=surface
	item.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	item.position=Vector3(0.,.264,-reach*.5 if kind==1 else 0.)
	item.scale=Vector3(extent.x,1.,extent.y)
	var tint:=Color("6dffce") if mode=="ally" else Color("ff9970") if mode=="enemy" else Color("ffe681")
	var id:="guide"+str(kind)+str(extent)+tint.to_html()
	if not inks.has(id):
		var mat:=ShaderMaterial.new()
		mat.shader=preload("res://nightshift/target.gdshader")
		mat.set_shader_parameter("metres",extent)
		mat.set_shader_parameter("kind",kind)
		mat.set_shader_parameter("tone",tint)
		mat.render_priority=6
		inks[id]=mat
	item.material_override=inks[id]
	cursor.add_child(item)
	if preset=="archerw":
		for sign_value in [-1.,1.]:
			var extra:=item.duplicate() as MeshInstance3D
			extra.rotation.y=sign_value*.2
			extra.position=item.position.rotated(Vector3.UP,extra.rotation.y)
			cursor.add_child(extra)
