extends RefCounted
# Decorative only. Existing road samples still follow the original terrain.
const Night=preload("res://nightshift/look.gd")
const Style=preload("res://nightshift/scenery.gd")

static func item(world,id:String,pos:Vector3,yaw:=0.) -> MeshInstance3D:
	Night.prime("district")
	var n:=Night.add(world.map_root,"park__"+id,Night.material("world"),id=="Canopy")
	n.position=pos
	n.rotation.y=yaw
	n.visibility_range_end=68. if Night.lite else 104.
	return n

static func signpost(world,id:String,at:Vector3) -> void:
	var tag:String={"fishing_near":"water","fishing_outer":"water","emergency":"rest"}.get(id,id)
	var pos:=at+Vector3(2.4,0,0)
	pos.y=world.ground_height(pos.x,pos.z)+.013
	item(world,"Sign_"+tag,pos,atan2(pos.x,pos.z))

static func trails(world,origin:Vector2,dest:Vector2,width:float,steps:int) -> void:
	# One strip per segment. Interpolate terrain height on each side, never
	# modifying the authoritative surface or the water of the training pond.
	var vertices:=PackedVector3Array()
	var normals:=PackedVector3Array()
	var coords:=PackedVector2Array()
	var indices:=PackedInt32Array()
	var along:=origin.direction_to(dest)
	var edge:=Vector2(-along.y,along.x)*width*.5
	var run:=origin.distance_to(dest)
	for i in range(steps+1):
		var fraction:=float(i)/steps
		for j in 3:
			var p:=origin.lerp(dest,fraction)+edge*(j-1)
			var height:=float(world.ground_height(p.x,p.y))
			vertices.push_back(Vector3(p.x,height+.065+fposmod(origin.x*.017+origin.y*.023,.014),p.y))
			normals.push_back(Vector3.UP)
			coords.push_back(Vector2(j*.5,fraction))
		if i==steps:continue
		for k in 2:
			var b:=3*i+k
			indices.append_array(PackedInt32Array([b,b+3,b+1,b+3,b+4,b+1]))
	var arr:=[]
	arr.resize(Mesh.ARRAY_MAX)
	arr[Mesh.ARRAY_VERTEX]=vertices
	arr[Mesh.ARRAY_TEX_UV]=coords
	arr[Mesh.ARRAY_INDEX]=indices
	arr[Mesh.ARRAY_NORMAL]=normals
	var mesh:=ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arr)
	var strip:=MeshInstance3D.new()
	strip.name="Promenade"
	strip.mesh=mesh
	strip.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	strip.material_override=Style.paint(9,Vector2(width,run))
	world.map_root.add_child(strip)
	if Night.lite:return
	# Low planted verges, batched by road. Leave all sight lines and gates clear.
	Night.prime("district")
	var garden:=[]
	var grass:=[]
	var angle:=atan2(along.x,along.y)
	for i in range(2,floori(run/1.41)):
		var at:=origin+along*i*1.41
		if at.length()<12.4 or at.length()>42.:continue
		for side in [-1,1]:
			var p:Vector2=at+edge*side*(1.+(.66+.27*cos(i*3.31))/width)
			var y:=float(world.ground_height(p.x,p.y))
			if y<4.7 or absf(world.ground_height(p.x+.24,p.y)-y)>.13:continue
			var q:=Basis(Vector3.UP,angle+.71*i+side).scaled(Vector3.ONE*(.79+.19*sin(i*1.47)))
			var row:=Transform3D(q,Vector3(p.x,y-.026,p.y))
			if (i+side)%4==0:garden.append(row)
			elif i%5:grass.append(row)
	Style.repeated(world.map_root,"park__Daisies",garden,34.)
	Style.repeated(world.map_root,"park__Sedge",grass,32.)

static func verges(world) -> void:
	Night.prime("district")
	for pond in world.PONDS:
		var rushes:=[]
		for i in 21:
			var a:=float(i)*TAU/21.+.2
			var p:=Vector2(float(pond.x),float(pond.z))+Vector2(cos(a),sin(a))*(7.8+sin(a*4.)*.38)
			if absf(p.y)<2. or absf(p.x)<2. or absf(p.y-74.)<2.:continue
			var y:=float(world.ground_height(p.x,p.y))
			if y<.9:continue
			rushes.append(Transform3D(Basis(Vector3.UP,-a+1.57),Vector3(p.x,y,p.y)))
		Style.repeated(world.map_root,"park__Reed",rushes,40.)
	if Night.lite:return
	# Local batches cull distant flower beds. Skip road and plaza footprint.
	for site in [Vector2(-24,0),Vector2(0,22),Vector2(26,0),Vector2(0,-22),Vector2(-28,20),Vector2(62,38),Vector2(68,-48),Vector2(-57,-35)]:
		var blades:=[]
		var flowers:=[]
		for i in 33:
			var a:float=i*2.39996+site.y
			var p:Vector2=site+Vector2(cos(a),sin(a))*(4.31+.302*i)
			if minf(absf(p.x),absf(p.y))<2.5: continue
			if Night.watch and preload("res://watch/routes.gd").paved(p,world.training_water_enabled,.36): continue
			# Leave hardstanding, work benches and their interaction areas clear.
			if maxf(absf(p.x-site.x),absf(p.y-site.y)) < (10.34 if absf(site.x)>40. else 4.52):continue
			var y:=float(world.ground_height(p.x,p.y))
			if y<.96 or absf(world.ground_height(p.x+.34,p.y)-y)>.12:continue
			if world.ROCKS.any(func(o):return absf(p.x-o.x)<o.width*.5+.44 and absf(p.y-o.z)<o.depth*.5+.44):continue
			var pose:=Basis(Vector3.UP,a).scaled(Vector3.ONE*(.50+.21*sin(i*4.)))
			var loc:=Transform3D(pose,Vector3(p.x,y-.01,p.y))
			if i%4==0:flowers.append(loc)
			else:blades.append(loc)
		Style.repeated(world.map_root,"park__Sedge",blades,36.)
		Style.repeated(world.map_root,"park__Daisies",flowers,32.)

static func district(world,id:String,at:Vector3) -> void:
	if id=="emergency":return
	var key:="water" if id.begins_with("fishing") else id
	var bob=preload("res://nightshift/motion.gd").new()
	world.map_root.add_child(bob)
	bob.home=at.y+7.3
	bob.position=Vector3(at.x,bob.home,at.z)
	bob.phase=absf(at.x*.31+at.y)
	bob.turn=0.
	bob.lift=.18
	bob.rotation.y=.2 if key=="salvage" else atan2(at.x,at.z)+.08
	bob.set_process(not Night.lite)
	var beacon:=Night.add(bob,"landmark__"+key,Night.material("world"),false)
	beacon.scale=Vector3.ONE*1.28
	if Night.watch:
		bob.home=at.y+(7.32 if key=="water" else 9.8)
		bob.position.y=bob.home
		bob.rotation.y=atan2(at.x,at.z)+.18 if key!="salvage" else .21
		beacon.scale=Vector3.ONE*(1.45 if key=="water" else 2.13)
	if key=="water":return
	# Local, flat office paving on the dry part of the outer island.
	var mode:int={"salvage":10,"hunt":11,"supply":12}[key]
	Style.slab(world.map_root,at+Vector3.UP*.026,Vector2(20.,20.),mode)
