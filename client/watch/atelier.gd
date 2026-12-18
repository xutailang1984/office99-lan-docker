extends RefCounted
# The existing server owns all physical transforms and the animation clock.
# Mesh resources are shared. A private material carries an actor's hit and
# a private plate mesh reference carries its missing studs, never global state.
const Fragments = preload("res://nightshift/fragments.gd")
const Grade = preload("res://nightshift/profile.gd")
const SURFACE = preload("res://watch/enamel.gdshader")
const FOREGROUND = preload("res://watch/foreground.gdshader")
const STAFF := ["stapler", "barista", "printer", "broadcaster"]
const SEARCH := ["archive_cabinet","supply_locker","cable_reel","punch_clock","notice_board"]
static var pieces := {}
static var paints := {}

static func prime() -> void:
	if not pieces.is_empty(): return
	var bundle: PackedScene = load("res://watch/watch.glb")
	var model := bundle.instantiate()
	for child in model.find_children("*","MeshInstance3D",true,false):
		pieces[str(child.name).trim_prefix("watch__")] = child.mesh
	model.free()

static func paint(group := "room") -> ShaderMaterial:
	if not paints.has(group):
		var ink := ShaderMaterial.new()
		ink.shader = SURFACE
		ink.set_shader_parameter("wear",.54 if group=="worn" else 0.)
		ink.set_shader_parameter("hand",group=="hand")
		paints[group] = ink
	return paints[group]

static func add(parent: Node3D, key: String, material: Material = null, shadow := true) -> MeshInstance3D:
	prime()
	var part := MeshInstance3D.new()
	part.name = "Watch_"+key
	part.mesh = pieces[key]
	part.material_override = material if material else paint()
	if not shadow: part.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(part)
	return part

static func cabinet(group: Node3D, kind: String, damaged: bool) -> void:
	var ink := paint("worn" if damaged else "room")
	if kind=="wall":
		var bay:=add(group,"BayBroken" if damaged else "Bay",ink)
		var index:=int(str(group.get_parent().name).trim_prefix("W"))
		if index in [5,8,12,15]:bay.position=Vector3(.0041,.0087,.0063)
	else:
		add(group,"Portal",ink)
		for side in ["Left","Right"]:
			var door := Node3D.new()
			door.name = side
			door.position.x = -.6 if side=="Left" else .6
			group.add_child(door)
			add(door,side,ink)

static func shelves(group: Node3D, id: String) -> void:
	var t := int(id.trim_prefix("W"))
	var index := 2 if t%4==0 else 0 if t in [1,6,9,14] else 1 if t in [3,7,10,13] else -1
	if index>=0:
		var trim:=add(group,"Trim"+str(index),null,false)
		trim.position=Vector3(-.0035,.0025,.0045)

static func state(data: Dictionary) -> String:
	var kind := str(data.get("kind",""))
	if kind=="copier_shell" and data.get("armed",false): return "armed"
	if kind in SEARCH and data.get("opened",false): return "open"
	return "damaged" if float(data.get("hp",1))<=float(data.get("maxHp",1))*.5 else "intact"

static func set_cover(node, kind: String, status: String) -> bool:
	prime()
	var key := kind+"_"+status
	if not pieces.has(key): return false
	if not node.material:
		node.material = ShaderMaterial.new()
		node.material.shader = SURFACE
	node.material.set_shader_parameter("wear",.64 if status=="damaged" else 0.)
	node._attach_mesh(pieces[key])
	node.mesh_instance.scale = node.dimensions
	return true

static func uniform_for(a) -> void:
	a.rig_material.set_shader_parameter("uniform_cloth",true)
	var who: String = STAFF[a._palette_index]
	for key in ["Head","Face","Torso","ArmL","ArmR","ForearmL","ForearmR","LegL","LegR","KneeL","KneeR"]:
		var target: Node3D = a.joints.Head if key=="Face" else a.joints[key]
		var item := add(target,who+"__"+key,a.rig_material)
		if key in ["Head","Face"]:
			item.scale = Vector3.ONE*.73
			item.position.y = .178
		elif key=="Torso":
			item.scale = Vector3(.93,.695,.88)
		elif key.begins_with("Leg"):
			item.scale = Vector3(1.,[.69,.83,.99,.70][a._palette_index],1.)
		elif key.begins_with("Knee"):
			item.scale = Vector3(1.,1.30,1.)
		else:
			item.scale = Vector3(.92,.97,.92)
		a.mesh_count += 1
		a.triangle_count += item.mesh.surface_get_array_index_len(0)/3

static func panels(a) -> void:
	if not a.joints.has("Torso"): return
	var group: Node3D = a.joints.Torso
	var player: bool = a.kind=="fisherman"
	if not player and a.kind not in ["courier","crab","boss_crab","archive_guard","jammer","breaker","shield_bug","eraser_cart","battery_mite","medic_bug","copier","spore_slug","stamp_bat","paper_drone"]: return
	var bounds := AABB()
	for o in group.get_children():
		if o is MeshInstance3D and o.material_override==a.rig_material:
			bounds = o.transform * o.get_aabb()
			break
	if bounds.size.x<.15: return
	var tag := "Pad" if player else "Shell"
	for q in [-1.,1.]:
		var part := add(a.joints.ArmL if player and q<0 else a.joints.ArmR if player else group,tag+"0",a.rig_material)
		part.rotation.y = q*PI/2
		if player:
			part.position = Vector3(q*.112,-.063,0)
			part.scale = Vector3(.80,.81,.59)
		else:
			part.position = bounds.get_center()+Vector3(q*(bounds.size.x*.47),bounds.size.y*.078,0)
			part.scale = Vector3.ONE*clampf(minf(bounds.size.z*2.25,bounds.size.y*2.65),.62,1.9)
		a.watch_panels.append(part)
		a.mesh_count += 1
		a.triangle_count += part.mesh.surface_get_array_index_len(0)/3
	wear(a)

# Match the two removable rows of Pad/Shell in art/watch/build.py. Move
# fragments only on a real health transition, never on spawn or a LOD swap.
static func wear(a, animate_change:=false) -> void:
	if a.watch_panels.is_empty() or a.state.get("hp")==null: return
	var ratio := float(a.state.hp)/maxf(1.,float(a.state.get("maxHp",100.)))
	var tag := "Pad" if a.kind=="fisherman" else "Shell"
	var chips := []
	for i in a.watch_panels.size():
		var plate: MeshInstance3D = a.watch_panels[i]
		var stage := 2 if ratio<.25+i*.1 else 1 if ratio<.65+i*.08 else 0
		var previous := int(plate.get_meta("wear", -1))
		if previous==stage:continue
		plate.set_meta("wear",stage)
		var shape: ArrayMesh = pieces[tag+str(stage)]
		if plate.mesh!=shape:
			a.triangle_count += (shape.surface_get_array_index_len(0)-plate.mesh.surface_get_array_index_len(0))/3
			plate.mesh = shape
		if previous<0 or not animate_change or a._far_active or a._dead or not a.is_inside_tree():continue
		for row in range(mini(stage,previous),maxi(stage,previous)):
			for side in [-1.,1.]:
				if Grade.ID=="light" and side<0.:continue
				var tint := Color("ffcd57") if row else Color("14999d") if tag=="Pad" else Color("de5249")
				chips.append([plate,Vector3(side*.053,.075-row*.075,.062),tint,stage<previous])
	if chips.is_empty():return
	reset_plates(a,false)
	a.plate_fragments = Fragments.burst(a.body,chips,a.clock)

static func reset_plates(a, clear_stage:=true) -> void:
	if is_instance_valid(a.plate_fragments):
		a.plate_fragments.free()
		a.plate_fragments=null
	if clear_stage:
		for plate in a.watch_panels:plate.set_meta("wear",-1)

static func step_plates(a) -> void:
	Fragments.step(a.plate_fragments,a.clock)

static func animate(a) -> void:
	if a._far_active or a._dead or not a.joints.has("Torso"): return
	var root: Node3D = a.joints.Torso
	var t: float = a.clock
	var stride: float = a.stride
	var energy: float = a.move_weight
	if a.kind=="fisherman":
		var weight: float = (1.-a.crawl_weight)*(1.-a.rescue_weight)
		var sway: float = sin(stride-.63)*energy
		root.rotation.z += sway*.024*weight
		a.joints.Head.rotation.y -= root.rotation.y*.38*weight
		a.joints.Head.position.y += (.008*cos(t*2.7)+.013*absf(sway))*weight
		var parcel: Node3D = a.joints.CarryParcel
		if parcel.visible:
			parcel.rotation.z += sway*.043
			parcel.position.y += absf(sway)*.025
	elif a.kind in ["paper_drone","stamp_bat","lantern_fish","bubble_puffer"]:
		root.rotation.z += sin(t*2.6)*.082
		root.position.y += sin(t*3.1+.5)*.044
	elif a.kind in ["crab","boss_crab","archive_guard","spore_slug"]:
		root.rotation.x += (sin(stride*2.-.53)*energy*.057-.08*a._enemy_warning)
		root.rotation.y += cos(stride+.28)*energy*.052
	else:
		root.rotation.x += sin(stride*2.+.19)*energy*.036

static func close_set(root: Node3D, anchors:Dictionary) -> void:
	for child in root.find_children("*","MeshInstance3D",true,false):
		child.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if child.name.begins_with("Watch_") or (child.name.begins_with("NS_kit_") and "rod" not in str(child.name)):
			var ink:=ShaderMaterial.new()
			ink.shader=FOREGROUND
			if child.name.begins_with("Watch_Glove"):ink.set_shader_parameter("glove_contact",0.)
			child.material_override=ink
			var part:Node3D=child
			while part.get_parent()!=root:part=part.get_parent()
			if not anchors.has(part):anchors[part]=[]
			anchors[part].append(child)
		elif child.material_override is StandardMaterial3D:
			var local:StandardMaterial3D=child.material_override.duplicate()
			local.disable_receive_shadows=true
			child.material_override=local

static func pose(root:Node3D,anchors:Dictionary,model:Node3D,arms:Array) -> void:
	var base:Transform3D=root.get_parent().transform*root.transform
	for part in [model,arms[0],arms[1]]:
		if not part or not part.visible or not anchors.has(part):continue
		for mesh in anchors[part]:
			var pivot:Node3D=mesh
			var local:=Transform3D.IDENTITY
			while pivot!=root:
				local=pivot.transform*local
				pivot=pivot.get_parent()
			mesh.material_override.set_shader_parameter("eye_space",base*local)

# Relative grip poses follow both the idle/focus transition and avatar motion.
# Keep the free arm off-screen unless a real action calls for it.
static func hold(v,model:Node3D,amount:float) -> void:
	var id:String=v.weapon
	var single:=id=="pistol"
	var idle:=smoothstep(0.,1.,amount)
	var base:Vector3=Vector3(-.041,-.043,-.12) if not single else Vector3(-.065,-.007,-.17)
	model.position+=base*idle
	var tilt:float={"pistol":-.018,"smg":-.096,"doublebarrel":-.04,"dmr":-.024,"lmg":-.116}.get(id,-.065)
	model.rotation=Vector3(.021,.104,tilt)*idle
	model.scale*=1.-.09*idle
	var left:Node3D=v.hands[0]
	var right:Node3D=v.hands[1]
	right.position=model.transform*Vector3(.039,-.175,.014)
	right.rotation=Vector3(-.12,.19,-.12)+model.rotation
	var far:float={"carbine":.596,"shotgun":.564,"smg":.471,"lmg":.633,"rifle":.64,"dmr":.643,"doublebarrel":.545}.get(id,.34)
	var span:float=.158 if id in ["shotgun","lmg","doublebarrel"] else .128
	var home:=Vector3(-span,-.135,-far)
	if single:home=Vector3(-.33,-.96,-.14)
	var cycle:=clampf(float(v.reload_elapsed)/maxf(.1,float(v.context.get("_reloadDuration",1.7))),0.,1.) if v.reload_active else 0.
	var reach:=smoothstep(.0,.17,cycle)*(1.-smoothstep(.76,1.,cycle))
	var token:Node3D=model.get_node("Magazine")
	var contact:=token.position+Vector3(-.103,-.065,.22 if single else .01)
	left.visible=not single or reach>.005
	left.position=model.transform*home.lerp(contact,reach)
	left.rotation=Vector3(-.18,-.36,-.73).lerp(Vector3(-.26,-.63,-.31),reach)+model.rotation

# The camera rig is in miniature. Keep the cue on the actual glove surfaces.
static func _glove_light(v, light:float) -> void:
	if light==v.glove_light:return
	v.glove_light=light
	for i in 2:
		var hand:MeshInstance3D=v.hands[i].get_node("Watch_GloveL" if i==0 else "Watch_GloveR")
		hand.material_override.set_shader_parameter("glove_contact",light*absf(light))

static func clear_gloves(v) -> void:
	v.watch_damage=-1
	_glove_light(v,0.)

static func _condition(v, dt:float, free:bool) -> void:
	if not v.context.has("hp") or str(v.context.get("lifeState","ALIVE"))!="ALIVE":
		clear_gloves(v)
		return
	var hp:float=float(v.context.hp)/maxf(1.,float(v.context.get("maxHp",100.)))
	var damage:=2 if hp<.30 else 1 if hp<.68 else 0
	var light:=move_toward(v.glove_light,0.,dt/.18)
	if v.watch_damage!=damage:
		if v.watch_damage>=0:
			light=-1. if damage<v.watch_damage else 1.
		v.watch_damage=damage
		for i in 2:
			var key:="GloveL" if i==0 else "GloveR"
			v.hands[i].get_node("Watch_"+key).mesh=pieces[key+(str(damage) if damage else "")]
	_glove_light(v,light if free else 0.)

static func hands(v, dt: float, speed: float, running: bool, carrying: bool, aid: bool) -> void:
	_condition(v,dt,not (aid or carrying or v.reload_active or v.aim_requested or v.aim_blend>.05))
	var work: String = str(v.context.work.get("kind","")) if v.context.get("work") is Dictionary else ""
	var using_hands: bool = not work.is_empty() and not aid and not carrying and not v.reload_active and work not in ["Bandage","Revive","SelfRevive","Reload","Fish","Reel"]
	var amount: float = 1.-v.aim_blend
	var free: float = amount*(1.-v.bandage_blend)
	v.watch_work = move_toward(v.watch_work,1. if using_hands else 0.,dt*5.8)
	v.watch_run = move_toward(v.watch_run,1. if running else 0.,dt*5.1)
	if aid: return
	if v.models.has(v.weapon) and v.models[v.weapon].visible:
		if v.AimProfile.is_gun(v.weapon):
			hold(v,v.models[v.weapon],amount)
		elif v.weapon=="knife" or v.OfficeTools.is_quick(v.weapon):
			v.hands[0].visible=v.bandage_blend>.001
			v.hands[1].rotation=Vector3(-.084,.16,-.085)
	var t: float = v.clock
	var u: float = v.stride
	var reach: float = smoothstep(0.,1.,v.watch_work)*free
	var k: float = sin(t*8.5)*.5+.5
	var roll := sin(u-.6)*speed
	if carrying:
		v.carry_model.position = Vector3(roll*.018,-.555+.023*speed*absf(cos(u-.7)),-.85)
		v.carry_model.rotation = Vector3(.065+.028*sin(t*2.5),-.022*roll,-roll*.038)
		for i in 2:
			v.hands[i].position.y += v.carry_model.position.y+.555+(.02 if i==0 else -.02)*roll
		return
	if not v.reload_active:
		v.rig.position += Vector3(.005*sin(t*1.83),.006*cos(t*2.75),.004*cos(u)*speed)*free*minf(dt*19.,1.)
		v.rig.rotation.z += roll*(.009+v.watch_run*.017)*free*minf(dt*13.,1.)
		if reach>.001:
			if not v.hands[0].visible:v.hands[0].position=Vector3(-.23,-.98,-.6)
			v.hands[0].visible = true
			var action := Vector3(-.18,-.18-.055*k,-.83-.17*k)
			if work in ["Repair","Build","Upgrade"]:
				action = Vector3(-.14+.04*k,-.165-.10*k,-.87-.12*k)
			v.hands[0].position = v.hands[0].position.lerp(action,reach)
			v.hands[0].rotation = v.hands[0].rotation.lerp(Vector3(-.55,.22,-.7+.31*k),reach)
			if v.models.has(v.weapon):
				var drop:=Vector3(.08,-.16,.065)*reach
				v.models[v.weapon].position+=drop
				v.hands[1].position+=drop

static func surroundings(world) -> void:
	var root: Node3D = world.map_root
	var skylamp := add(root,"WayHome",null,false)
	skylamp.name = "ReturnBeacon"
	skylamp.position = Vector3(0,world.ground_height(0,0)+7.65,0)
	skylamp.scale = Vector3.ONE*1.66
	# A handful of flush lights. Avoid the submerged coast and main pathways.
	for row in [Vector2(0.,6.72),Vector2(3.,6.72),Vector2(-.55,8.),Vector2(3.55,8.)]:
		var light := add(root,"Step",null,false)
		light.position = Vector3(row.x,world.ground_height(row.x,row.y)-.012,row.y)
		light.scale = Vector3(.78,.44,.78)
		light.visibility_range_end = 35.
	# The floor material is world-local, including the practice/inlet mask.
	var surfaces:Array=[]
	for piece in root.get_children():
		if piece is MeshInstance3D and piece.material_override is ShaderMaterial and piece.material_override.shader==preload("res://watch/floor.gdshader"):
			var floor_ink:ShaderMaterial=piece.material_override.duplicate()
			piece.material_override=floor_ink
			surfaces.append(floor_ink)
	root.set_meta("watch_surfaces",surfaces)
	world.sun.directional_shadow_max_distance = 22. if Grade.ID=="balanced" else 34.
	world.sun.shadow_normal_bias = 1.55
	world.sun.shadow_bias = .072
	world.environment_settings.fog_density = .0047

static func lighting(world, noon: float, ground: Dictionary) -> void:
	var dusk := 1.-absf(2.*noon-1.)
	var env: Environment = world.environment_settings
	env.ambient_light_color = Color("a8c7fe").lerp(Color("e1f3ff"),noon)
	env.ambient_light_energy = lerpf(.488,.55,noon)
	env.fog_light_color = Color("435e9d").lerp(Color("96dfea"),noon).lerp(Color("ffa987"),dusk*.41)
	world.sun.light_color = Color("9ab7ff").lerp(Color("fff2d7"),noon).lerp(Color("ff9e70"),dusk*.64)
	world.sun.light_energy = lerpf(.37,.58,noon)
	for material in world.map_root.get_meta("watch_surfaces",ground.values()):material.set_shader_parameter("noon",noon)
	power(world,noon)

static func power(world, noon: float) -> void:
	if world.building_nodes.has("core"):
		var camp: Node3D = world.building_nodes.core
		var on := float(camp.get_meta("surface_data",{}).get("hp",1))>0.
		var light: OmniLight3D = camp.get_node("CampLight")
		var data:Dictionary=camp.get_meta("surface_data",{})
		var ratio:=clampf(float(data.get("hp",1.))/maxf(1.,float(data.get("maxHp",1.))),0.,1.)
		var night_light:=pow(1.-noon,1.3)*smoothstep(0.,.42,ratio)
		for floor_ink in world.map_root.get_meta("watch_surfaces",[]):
			floor_ink.set_shader_parameter("beacon",night_light)
		light.light_color = Color("ffaf59")
		light.omni_range = 10.2
		light.light_energy = .49+night_light*4.17 if on else .12
		var pole: MeshInstance3D = world.map_root.get_node("ReturnBeacon")
		pole.visible = on
