extends RefCounted
const Night=preload("res://nightshift/look.gd")
const Motion=preload("res://nightshift/motion.gd")
const GROUND=preload("res://nightshift/ground.gdshader")
const SKY=preload("res://nightshift/sky.gdshader")
static var ground_materials:Dictionary={}
static func paint(which:int,extent:=Vector2.ONE) -> Material:
	var key:=str(which)+":"+str(extent)
	if not ground_materials.has(key):
		var m:=ShaderMaterial.new()
		m.shader=preload("res://watch/floor.gdshader") if Night.watch else GROUND
		m.set_shader_parameter("mode",which)
		m.set_shader_parameter("simple",Night.lite)
		m.set_shader_parameter("extent",extent)
		ground_materials[key]=m
	return ground_materials[key]

static func slab(parent:Node3D,at:Vector3,size:Vector2,which:int,yaw:=0.) -> MeshInstance3D:
	var mesh:=PlaneMesh.new()
	mesh.size=size
	var node:=MeshInstance3D.new()
	node.mesh=mesh
	node.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	node.material_override=paint(which,size)
	node.position=at
	node.rotation.y=yaw
	parent.add_child(node)
	return node

static func building(group:Node3D,kind:String,damaged:bool) -> void:
	Night.prime("campus")
	var mat:=Night.material("world"+str(damaged),Color.WHITE,damaged)
	if Night.watch and kind in ["gate","wall"]:
		Night.Watch.cabinet(group,kind,damaged)
		return
	if kind=="core":
		# Each world owns the dials. Damage, preview and saved games cannot leak.
		var dial:ShaderMaterial=mat.duplicate()
		dial.set_shader_parameter("dial",Vector3(0.,0.,1.))
		var light:=Night.add(group,"timepiece__Lamp",dial)
		light.name="Clock"
		if damaged:Night.add(group,"timepiece__Alert",null,false)
		var gem:=Motion.new()
		gem.home=3.401
		gem.phase=.36
		gem.rotation.y=.27
		gem.lift=.075
		gem.turn=.74
		gem.position.y=gem.home
		group.add_child(gem)
		Night.add(gem,"timepiece__Crown",null,false)
		gem.set_process(not Night.lite)
	elif kind=="gate":
		Night.add(group,"archive__Frame",mat).position=Vector3(.0034,.0045,-.0038)
		for side in ["Left","Right"]:
			var door:=Node3D.new()
			door.name=side
			door.position.x=-.6 if side=="Left" else .6
			group.add_child(door)
			var leaf:=Night.add(door,"archive__"+side,mat)
			# Keep the closed seam in the original 1.2-unit bay at every grid size.
			leaf.scale.x=minf(1.,1.196/leaf.get_aabb().size.x)
	else:
		Night.add(group,"archive__Face",mat)
		if damaged:Night.add(group,"archive__Fault",mat,false)

static func cubicle(group:Node3D,id:String) -> void:
	if Night.watch:
		Night.Watch.shelves(group,id)
		return
	# The centre of each wall stays clear for damage signals and moving doors.
	var key:String={"W01":"Memo","W03":"Files","W05":"Awards","W08":"Files",
		"W09":"Notices","W12":"Awards","W14":"Files","W15":"Memo"}.get(id,"")
	if key.is_empty():return
	Night.prime("details")
	Night.add(group,"fixtures__"+key,Night.material("fixtures"),false)

static func counter(group:Node3D,id:String) -> void:
	Night.prime("campus")
	var key:=id.trim_prefix("emergency_")
	if key=="warehouse":key="storage"
	if not key in ["upgrade","storage","craft","recycle"]:key="supply"
	if Night.watch:
		var desk:=Night.Watch.add(group,"Desk_"+key)
		desk.position=Vector3(.0031,.0036,-.0022)
	else:Night.add(group,"counter__"+key,Night.material("office")).position=Vector3(.002,-.0017,.0067)
	ring_shadow(group,2.11,.046)

static func install(world) -> void:
	Night.prime("campus")
	var env:Environment=world.environment_settings
	env.background_mode=Environment.BG_SKY
	env.sky=Sky.new()
	var sky:=ShaderMaterial.new()
	sky.shader=SKY
	env.sky.sky_material=sky
	env.sky.radiance_size=Sky.RADIANCE_SIZE_32
	env.reflected_light_source=Environment.REFLECTION_SOURCE_DISABLED
	env.fog_enabled=not Night.lite
	env.fog_light_energy=.83
	env.fog_sky_affect=0.
	env.fog_density=.0034
	env.fog_height_density=.0
	Night.sun_quality(world.sun)
	world.sun.directional_shadow_max_distance=29. if Night.balanced else 47.
	world.sun.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	world.sun.shadow_bias=.061
	world.sea.material_override.shader=preload("res://nightshift/tide.gdshader")
	world.sea.material_override.set_shader_parameter("simple",Night.lite)
	var env_root:Node3D=world.map_root
	env_root.get_node("GroundVisual").material_override=paint(0)
	env_root.get_node("GroundVisual").cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	world.sea.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if env_root.has_node("OfficeParkDecor"):env_root.get_node("OfficeParkDecor").cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	slab(env_root,Vector3(0,world.ground_height(0,0)+.032,0),Vector2(12.,12.),1)
	Night.prime("details")
	if Night.watch:
		Night.Watch.surroundings(world)
	else:
		var pads:=Night.add(env_root,"welcome__Badges",Night.material("office"),false)
		pads.position=Vector3(0.,world.ground_height(0,0),3.)
	if Night.lite and Night.watch:
		Night.add(env_root,"city__Skyline",Night.material("world"),false)
	if not Night.lite:
		Night.add(env_root,"city__Skyline",Night.material("world"),false)
		for p in [Vector2(-7.1,6.8),Vector2(7.1,-6.8),Vector2(-6.8,-7.2),Vector2(7.15,7.03)]:
			var plant:=Night.add(env_root,"grounds__Leaves",Night.material("world"),false)
			plant.position=Vector3(p.x,world.ground_height(p.x,p.y),p.y)
			plant.rotation.y=p.x+p.y

static func dial(core:Node3D,progress:float) -> void:
	var data:Dictionary=core.get_meta("surface_data",{})
	var power:=clampf(float(data.get("hp",1.))/maxf(1.,float(data.get("maxHp",1.))),.0,1.)
	var value:=Vector3(fposmod(progress*2.,1.)*TAU,fposmod(progress*24.,1.)*TAU,power)
	for panel in ["Intact/Clock","Damaged/Clock"]:
		var clock_face:MeshInstance3D=core.get_node_or_null(panel)
		if clock_face:clock_face.material_override.set_shader_parameter("dial",value)

static func clock(world,noon:float) -> void:
	var env:Environment=world.environment_settings
	if not env.sky:return
	env.sky.sky_material.set_shader_parameter("noon",noon)
	if world.building_nodes.has("core"):dial(world.building_nodes.core,world.clock_fraction)
	env.ambient_light_color=Color("b4c8ff").lerp(Color("e2e8ff"),noon)
	env.ambient_light_energy=lerpf(.47,.48,noon)
	env.fog_light_color=Color("566ccb").lerp(Color("92dcff"),noon)
	world.sun.light_color=Color("8bafff").lerp(Color("ffefca"),noon)
	world.sun.light_energy=lerpf(.48,.635,noon)
	if Night.watch: Night.Watch.lighting(world,noon,ground_materials)

static func gear(hands:Array) -> void:
	Night.prime("campus")
	for i in 2:
		Night.clear_shapes(hands[i])
		if Night.watch:
			Night.Watch.add(hands[i],"GloveL" if i==0 else "GloveR",Night.Watch.paint("hand"),false)
			continue
		Night.add(hands[i],"shift__glove"+("L" if i==0 else "R"),null,false)

static func foot_shadow(parent:Node3D,id:String) -> void:
	# A contact ellipse anchors boots on unshadowed graphics. Keep flying
	# enemies and fish clear of the ground. Never add to the far mesh proxy.
	if id not in ["fisherman","player"] and not id.begins_with("boss_"):return
	var width:=5.15 if id=="boss_crab" else 3.41 if id.begins_with("boss_") else 1.56
	var contact:=ring_shadow(parent,width,.086)
	contact.name="FloorContact"
	contact.visibility_range_end=27.

static func ring_shadow(parent:Node3D,radius:float,offset:=.18) -> MeshInstance3D:
	var m:=PlaneMesh.new()
	m.size=Vector2.ONE*radius
	var blob:=MeshInstance3D.new()
	blob.mesh=m
	blob.material_override=Night.shadow()
	blob.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	blob.position.y=offset
	parent.add_child(blob)
	return blob

static func repeated(parent:Node3D,key:String,transforms:Array,range_end:=0.) -> void:
	if transforms.is_empty():return
	Night.prime("campus")
	var m:=MultiMesh.new()
	m.transform_format=MultiMesh.TRANSFORM_3D
	m.mesh=Night.meshes[key]
	m.instance_count=transforms.size()
	for i in transforms.size():
		var pose:Transform3D=transforms[i]
		if key.begins_with("park__") or key=="league__Turf":
			# A slight stable lean breaks horizontal ties with flat paving,
			# independently of the source mesh's grid pitch.
			pose.basis=pose.basis.rotated(Vector3.RIGHT,.023+.011*sin(i*.72))
			pose.origin.y-=.009
		m.set_instance_transform(i,pose)
	var batch:=MultiMeshInstance3D.new()
	batch.name="Batch_"+key
	batch.multimesh=m
	batch.visibility_range_end=range_end
	batch.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	batch.material_override=Night.material("world")
	parent.add_child(batch)

static func green(parent:Node3D,radius:float) -> void:
	var plants:=[]
	var n:=roundi(radius*radius*(.67 if Night.lite else .91 if Night.balanced else 1.15))
	for i in n:
		var a:=i*2.39996
		var r:=sqrt(float(i)/n)*(radius-.36)
		var xz:=1.77 if Night.lite else 1.38
		var pose:=Basis(Vector3.UP,a*2.).scaled(Vector3(xz,.80+.13*sin(i*35.),xz))
		plants.append(Transform3D(pose,Vector3(cos(a)*r,.13,sin(a)*r)))
	repeated(parent,"league__Turf",plants)

static func cover(parent:Node3D,w:float,d:float) -> void:
	var row:=w>d
	var segments:=maxi(1,roundi(maxf(w,d)/8.))
	var width:=w/segments if row else w
	var depth:=d if row else d/segments
	var locations:=[]
	# Exported widths depend on voxel pitch. Fit to the real module bounds,
	# so adjacent panels only meet along their edges, also on light devices.
	Night.prime("campus")
	var extent:Vector3=Night.meshes["boulevard__Stack"].get_aabb().size
	for i in segments:
		var offset:=i-(segments-1.)*.5
		var pos:=Vector3(width*offset,0,0) if row else Vector3(0,0,depth*offset)
		# Intersecting cabinet runs have a keyed reveal at their corner.
		# Keep the collision footprint and the walkable outline untouched.
		var reveal:=Vector3(.007,.012,-.006) if row else Vector3.ZERO
		locations.append(Transform3D(Basis.from_scale(Vector3((width-.006)/extent.x,1.,(depth-.006)/extent.z)),pos+reveal))
	repeated(parent,"boulevard__Stack",locations)

static func flowerbeds(parent:Node3D,lane:Array,width:float) -> void:
	if Night.lite:return
	for j in range(1,lane.size()):
		var start:=Vector3(float(lane[j-1].x),-.105,float(lane[j-1].z))
		var end:=Vector3(float(lane[j].x),-.105,float(lane[j].z))
		var dir:=start.direction_to(end)
		var normal:=Vector3(-dir.z,0,dir.x)
		var n:=roundi(start.distance_to(end)/2.33)
		var flowers:=[]
		for i in n:
			for side in [-1,1]:
				var mid:=start.lerp(end,(float(i)+.5)/n)
				var bank:Vector3=mid+normal*side*(width*.5+1.42+.75*sin(4.6*i))
				if absf(bank.x-bank.z)<12.2 or (i*3+j+side)%8<3:continue
				if absf(bank.x)>109. and absf(bank.z)>109.:continue
				# Sink each clump once. The old shared base plane flickered on bends.
				bank.y-=.0061+fposmod(i*.0175+j*.015+side*.007+start.x*.0037+start.z*.0071,.039)
				var size:=.59+.27*sin(i*1.65)
				var face:=Basis(Vector3.UP,atan2(normal.x,normal.z)+sin(i)*.61).scaled(Vector3(1.,size,1.))
				flowers.append(Transform3D(face.rotated(dir,.015+.022*absf(sin(i*1.7))),bank))
		repeated(parent,"boulevard__Parterre",flowers)

static func start_pad(node:Node3D,tint:Color,idx:int) -> void:
	Night.prime("campus")
	var mat:=Night.material("team"+str(idx),tint)
	var pad:=Night.add(node,"league__Gate",mat,false)
	pad.scale=Vector3(5.68,.565,5.68)
	for i in 3:
		var beacon:=Night.add(node,"boulevard__Beacon",mat)
		beacon.position=Vector3(-3+i*3,.014,5.3 if idx==0 else -5.3)
		beacon.rotation.y=.08

static func unit(node:Node3D,e:Dictionary,tint:Color) -> void:
	Night.prime("campus")
	var key:=str(e.kind)
	var mat:=Night.material("team"+str(int(e.team)),tint)
	if key=="minion":
		var title:="chief" if e.get("super",false) else "carrier" if e.get("siege",false) else "glider" if e.get("ranged",false) else "runner"
		var model:=Night.add(node,"league__"+title,mat,not Night.lite)
		node.set_meta("marcher",model)
		if title=="chief":model.scale=Vector3.ONE*1.19
	else:
		Night.add(node,"league__"+key,mat)
		if key!="ward":ring_shadow(node,float(e.radius)*3.3,.181)

# A single surface per status, preserving two individual ink charges.
static func charms(h) -> void:
	Night.prime("arcade")
	h.status_root=h.part(h,Vector3.ZERO)
	h.buff_root=h.part(h.status_root,Vector3(0.,.52,0.))
	h.stun_root=h.part(h.status_root,Vector3(0.,3.22,0.))
	h.ink_root=h.part(h.status_root,Vector3(0.,3.11,0.))
	h.shield_root=h.part(h.status_root,Vector3(0.,1.,0.))
	h.root_mark=h.part(h,Vector3.ZERO)
	h.silence_mark=h.part(h,Vector3(0.,3.29,0.))
	var side:=Night.material("status"+h.team_color.to_html(),h.team_color)
	for item in [[h.buff_root,"Boost"],[h.stun_root,"Stun"],[h.shield_root,"Shield"],[h.root_mark,"Bind"],[h.silence_mark,"Mute"]]:
		var charm:=Night.add(item[0],"charms__"+item[1],side if item[1]=="Shield" else Night.material(),false)
		if item[1]=="Mute":charm.rotation.x=-.61
	for dir in [-1.,1.]:
		var drop:=Night.add(h.ink_root,"charms__Ink",null,false)
		drop.position.x=.19*dir

static func rails(parent:Node3D,boundary:float) -> void:
	Night.prime("arcade")
	var count:=roundi(boundary/6.)
	var width:=2.*boundary/float(count)
	var lip:float=Night.meshes["arcade__Ledge"].get_aabb().size.x
	var rail: AABB=Night.meshes["arcade__Rail"].get_aabb()
	# Leave a corner reveal where adjacent rails meet at a right angle.
	var reveal:=maxf(.008,rail.size.z-1.+.013)
	var span:=minf(width/12.,(width-reveal)/rail.size.x)
	# Cull in short sections so the centre lane never draws the entire rim.
	for i in 4:
		var turn:=Basis(Vector3.UP,PI*.5*i)
		for j in range(0,count,4):
			var rails_local:=[]
			var terrace:=[]
			for k in range(j,mini(j+4,count)):
				var x:=-boundary+(k+.5)*width
				rails_local.append(Transform3D(turn.scaled_local(Vector3(span,1.,1.)),turn*Vector3(x,.009*(i%2),boundary+.5)))
				if not Night.lite and (k<3 or k>=count-3):
					terrace.append(Transform3D(turn.scaled_local(Vector3((width-.007)/lip,1.,1.)),turn*Vector3(x,.011*(i%2),boundary+3.36)))
			repeated(parent,"arcade__Rail",rails_local)
			repeated(parent,"arcade__Ledge",terrace)
	for side in [-1.,1.]:
		var badge:=Night.add(parent,"arcade__Timebird",Night.material("world"),false)
		badge.position=Vector3(-side*(boundary+6.21),-.37,side*(boundary+6.36))
		badge.rotation.y=-.24

static func clearing(node:Node3D,kind:String,epic:bool) -> void:
	Night.prime("arcade")
	var tint:Color={"archive":Color("c599ff"),"crab":Color("fe7663"),"coffee":Color("edac56"),"paper":Color("67dfb4"),"printer":Color("54abf4")}.get(kind,Color.WHITE)
	var mat:=Night.material("pad"+kind,tint)
	var r:=5.5 if epic else 2.5
	var base:=Night.add(node,"arcade__Pad",mat,false)
	base.position.y=-.036
	base.scale=Vector3(r,1.,r)
	if epic:
		slab(node,Vector3(0.,-.043,0.),Vector2(21.,21.),6,.0)
		for i in [-1.,1.]:
			var mark:=Night.add(node,"boulevard__Beacon",mat,false)
			mark.position=Vector3(i*4.46,.09,0.)
			mark.scale=Vector3.ONE*.56
