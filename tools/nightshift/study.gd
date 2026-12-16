extends SceneTree
# Art-direction stage. Only the real game constructors supply objects and FX.
# Keep lens, floor positions, server-shaped inputs and framing identical in A/B.
const Props=preload("res://survival/props.gd")
const Marks=preload("res://nightshift/magic.gd")
const Night=preload("res://nightshift/look.gd")
const World = preload("res://survival/world.gd")
const Rig = preload("res://survival/actor.gd")
const Hands = preload("res://survival/interaction_view.gd")
const Arena = preload("res://moba/game.gd")
const FX = preload("res://moba/hero_fx.gd")
var target: String
var shots := {}
var level
var cam: Camera3D
var holder: Node3D
var roster: Array = []
var arena
var movie := false
var frame_no := 0
var stage: SubViewport
var out_size := Vector2i(1600,900)
var bench := false

func _initialize() -> void:
	target = OS.get_environment("OFFICE99_STUDY")
	if target.is_empty():
		printerr("Provide an absolute directory via OFFICE99_STUDY")
		quit(2)
		return
	movie = "--movie" in OS.get_cmdline_user_args()
	bench = "--bench" in OS.get_cmdline_user_args()
	DirAccess.make_dir_recursive_absolute(target)
	root.content_scale_mode = Window.CONTENT_SCALE_MODE_DISABLED
	root.size = Vector2i(640,360)
	stage = SubViewport.new()
	stage.size=out_size
	Night.quality(stage)
	if movie:stage.msaa_3d=Viewport.MSAA_4X
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	stage.own_world_3d=true
	root.add_child(stage)
	var display := TextureRect.new()
	display.texture=stage.get_texture()
	display.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	display.size=root.size
	root.add_child(display)
	root.title = "Office99  /  视觉校样"
	_run.call_deferred()

func frame_wait(n := 3) -> void:
	for i in n: await RenderingServer.frame_post_draw

func image_save(title: String) -> void:
	var shot := stage.get_texture().get_image()
	var err := shot.save_png(target.path_join(title+".png"))
	if err != OK: push_error("Failed to write "+title)
	shots[title] = {"size":[shot.get_width(),shot.get_height()],"draw_calls":Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME),"primitives":Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME),"camera":str(cam.global_transform),"fov":cam.fov}
	print("CAPTURE ",title," ",shots[title])

func place(at: Vector3, what: Vector3, lens: float) -> void:
	cam.position=at
	cam.fov=lens
	cam.look_at(what,Vector3.UP)
	cam.make_current()

func person(id: String, x:float,z:float, angle:float=PI) -> Node3D:
	var r=Rig.new()
	holder.add_child(r)
	r.setup(id,0)
	if Night.active:preload("res://nightshift/scenery.gd").foot_shadow(r,id)
	r.position=Vector3(x,level.ground_height(x,z),z)
	r.rotation.y=angle
	r.apply_state({"hp":100,"grounded":true,"state":"CHASE"})
	r.animate(.016,Vector3.ZERO)
	return r

func frame() -> void:
	await RenderingServer.frame_post_draw
	if movie:
		var err:=stage.get_texture().get_image().save_png(target.path_join("%05d.png"%frame_no))
		if err!=OK: push_error("Frame write failed")
		frame_no+=1
		if frame_no%60==0: print("FRAME ",frame_no)

func profile(title: String, anim: Callable) -> void:
	await frame_wait(30)
	var us:=Time.get_ticks_usec()
	var sample: Array=[]
	for i in 240:
		anim.call(i)
		await RenderingServer.frame_post_draw
		var after:=Time.get_ticks_usec()
		sample.append((after-us)/1000.0)
		us=after
	shots[title]={"frame_ms":sample,"resolution":str(stage.size),"scale_3d":stage.scaling_3d_scale,"draw_calls":Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME),"primitives":Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME)}

func pve() -> void:
	holder=Node3D.new()
	stage.add_child(holder)
	level=World.new()
	holder.add_child(level)
	var config=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	level.setup(config)
	cam=Camera3D.new()
	holder.add_child(cam)
	cam.near=.05
	cam.far=300
	var view=Hands.new()
	holder.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	view.animate(.016,0,false,false,false,true)
	place(Vector3(1.9,6.57,4.6),Vector3(-.23,6.37,-.6),80)
	level.set_clock(.42)
	await frame_wait(8)
	if not movie: image_save("camp-day")
	level.set_clock(.90)
	await frame_wait()
	if not movie: image_save("camp-night")
	if bench: await profile("camp-ms",func(i):view.animate(1.0/60,.75,false,false,false,true))
	if movie:
		for i in 126:
			var k:=smoothstep(0,125,i)
			level.set_clock(lerpf(.63,.817,k))
			place(Vector3(1.9-k*.85,6.57,4.6-k*.6),Vector3(-.23+k*.25,6.37+k*.20,-.6),80)
			view.animate(1.0/30,.38,false,false,false,true)
			await frame()
	view.rig.hide()
	for label in get_nodes_in_group("tidal_world_hint"): label.modulate.a=0.;label.outline_modulate.a=0.
	level.sync_buildings([{"id":"G01","kind":"gate","x":1.5,"y":5,"z":6,"yaw":PI,"hp":300,"maxHp":400,"gateOpen":true}])
	var crab=person("boss_crab",.22,10.2,PI+.32)
	var hero=person("fisherman",-2.23,11.25,.38)
	var flyer=person("paper_drone",2.32,10.24,PI+.66)
	flyer.position.y+=1.65
	var elapsed:float
	for i in (156 if movie else 39):
		elapsed=i/30.0
		var f:=smoothstep(0.,5.2,elapsed)
		place(Vector3(2.4-3.2*f,6.45+.5*f,16.60-.8*f),Vector3(0.,6.96,10.45),48)
		var pulse:=fmod(elapsed,2.60)
		var pose:="WINDUP" if pulse<1.4 else "RECOVER" if pulse<1.85 else "WEAK"
		crab.apply_state({"hp":900,"state":pose,"variantId":"auditor","attackKind":"stamp_marks","serverTime":pulse,"attackTimeline":{"startedAt":0.0,"windup":1.4},"weak":pose=="WEAK"})
		crab.animate(1.0/30,Vector3.ZERO)
		hero.animate(1.0/30,Vector3.ZERO)
		flyer.animate(1.0/30,Vector3.ZERO)
		flyer.position.y=6.5+.12*sin(elapsed*3.0)
		if movie:
			if i in [42,120]:
				view.enemy_strike({"definitionId":"boss_crab","enemyId":"fixture","attackActionSeq":i,"attackKind":"stamp_marks","zone":{"shape":"marks","x":.22,"y":5,"z":10.2,"radius":.89,"points":[{"x":-1.7,"y":5,"z":12.54},{"x":.29,"y":5,"z":12.82},{"x":2.15,"y":5,"z":12.13}]}})
			view._update_effects(1./30.)
			await frame()
	await frame_wait()
	if not movie: image_save("audit")
	if bench: await profile("audit-ms",func(i):crab.animate(1.0/60,Vector3.ZERO);hero.animate(1.0/60,Vector3.ZERO);flyer.animate(1.0/60,Vector3.ZERO))
	if not movie:
		crab.hide()
		flyer.hide()
		hero.hide()
		level.set_clock(.56)
		for i in 4:
			var r=person(["boss_printer","boss_shredder","boss_coffee_boiler","boss_stamp_press"][i],-5.4+i*3.6,12.1,PI+.27)
			r.apply_state({"hp":300,"state":"WINDUP"})
			for j in 10: r.animate(.016,Vector3.ZERO)
		place(Vector3(.1,8.2,23.4),Vector3(0,6.16,12.1),41)
		await frame_wait()
		image_save("machines")
	for actor in holder.get_children():
		if actor.get_script()==Rig:actor.free()
	await outskirts(view)
	holder.free()

func snap(name:String) -> void:
	await frame_wait(4)
	if not movie:image_save(name)

func outskirts(view) -> void:
	level.set_clock(.45)
	level.set_tide(2.75,"RETURN")
	view.equip("rod_magnet")
	view.set_context({"fishing":{"state":"REEL","tension":48,"reeling":true}},.33,Vector2.ZERO)
	for j in 30:view.animate(.016,0.,false,false,false,true)
	place(Vector3(-31.82,6.65,2.12),Vector3(-42.2,3.18,-1.4),72)
	if movie:
		for j in 99:
			var f:=smoothstep(0,98,j)
			place(Vector3(-32.4-.62*f,6.65,1.83-.87*f),Vector3(-43.2,3.38,-1.2-1.3*f),72)
			if j==16:view.cast_animation(.86,.78)
			view.animate(1./30.,.22,false,false,false,true)
			await frame()
	else:await snap("waterfront")
	view.rig.hide()
	level.set_tide(0.0,"DAY")
	var cover:=[]
	for i in 5:
		var obj=Props.new()
		holder.add_child(obj)
		var record:={"id":"fixture"+str(i),"kind":["supply_locker","archive_cabinet","punch_clock","copier_shell","cable_reel"][i],"x":57.2+2.18*i,"y":1.0,"z":39.-.41*absf(i-2.),"hp":80,"maxHp":100,"size":{"x":1.62,"y":2.08 if i<3 else 1.35,"z":1.1},"yaw":PI-.13,"opened":i==1,"armed":i==3}
		obj.setup(record)
		cover.append(obj)
	var guide=person("fisherman",61.6,40.84,PI-.18)
	guide.apply_state({"hp":100,"grounded":true})
	place(Vector3(61.2,3.29,47.5),Vector3(61.7,2.55,39.),48)
	if movie:
		for j in 72:
			var f:=smoothstep(0,71,j)
			place(Vector3(59.61+f*3.2,3.29-.48*f,47.5),Vector3(61.7,2.55,39.),48)
			if j==6 or j==41:guide.play_action("social_highfive")
			guide.animate(1./30.,Vector3.ZERO)
			await frame()
	else:await snap("scavenge")
	guide.hide()
	if not movie:
		place(Vector3(59.2,3.24,50.97),Vector3(62.,4.51,38.),61)
		await snap("landmark")
		place(Vector3(-24.7,9.7,27.42),Vector3(-28.5,9.6,20),55)
		await snap("breakroom")
		place(Vector3(71.8,3.14,-37.49),Vector3(67.0,4.71,-51.),63)
		await snap("store")
		place(Vector3(-45.75,3.27,-32.0),Vector3(-58.,4.71,-35),63)
		await snap("parcel")
		place(Vector3(1.24,6.54,8.32),Vector3(1.,5.82,22),72)
		await snap("exit")
		place(Vector3(7.8,15.8,16.3),Vector3(0.,5.13,2.65),54)
		await snap("base-wide")
		place(Vector3(0.,6.32,18.47),Vector3(0.,5.71,10.),42)
		var collection:=[
			["courier","shield_bug","jammer","medic_bug","breaker"],
			["archive_guard","spore_slug","paper_drone","stamp_bat","bubble_puffer"],
			["battery_mite","eraser_cart","broadcast_cart","paper_lobber","lantern_fish"],
			["clip_crab","receipt_ray","staple_squid","seal_puffer","spring_shrimp"],
			["ink_cuttle","manager_koi","eel","silverfish","crab"]]
		for k in collection.size():
			var line:=[]
			for i in 5:
				var actor=person(collection[k][i],(i-2)*2.05,10.,PI+.31)
				if k>=3 or actor.kind in ["paper_drone","stamp_bat"]:actor.position.y+=.64
				for tick in 12:actor.animate(.016,Vector3.ZERO)
				line.append(actor)
			await snap("field-"+str(k+1))
			for actor in line:actor.free()

func hero_at(id: String,team:int,p: Vector3,turn:float,portrait:=false) -> Node3D:
	var n=arena._make_entity({"kind":"hero","heroId":id,"x":p.x,"z":p.z,"team":team,"radius":.72},portrait)
	n.rotation.y=turn
	var r=n.get_node("Rig")
	r.apply_state({},0.)
	r.animate(.016,Vector3.ZERO)
	roster.append(r)
	return r

func pvp() -> void:
	arena=Arena.new()
	stage.add_child(arena)
	arena.set_process(false)
	arena.edge_pan=false
	cam=arena.camera
	arena.camera_center=Vector3.ZERO
	arena.camera_zoom=44
	arena._apply_camera_transform()
	var mage=hero_at("lecturer",0,Vector3(-3.3,0,3.45),-.72)
	var tank=hero_at("guardian",1,Vector3(3.64,0,-2.77),2.53)
	var ally=hero_at("barista",0,Vector3(-6.2,0,3.22),-.79)
	var enemy=hero_at("printer",1,Vector3(6.55,0,-4.3),2.4)
	for side in [-1,1]:
		for i in 4:
			var n=arena._make_entity({"kind":"minion","team":0 if side<0 else 1,"x":side*(6.2+i*1.45),"z":-side*(6.6+i*1.05),"radius":.48,"ranged":i==1,"siege":i==2,"super":i==3})
			n.rotation.y=-.75 if side<0 else 2.4
		var t=arena._make_entity({"kind":"tower","x":side*16,"z":-side*16,"radius":1.3,"team":0 if side<0 else 1,"tier":1})
	arena._sync_zones([{"id":"projection","kind":"projection","x":2.42,"z":-1.28,"team":0,"radius":4.5}])
	mage.apply_state({"action":"cast_r","actionAt":0.0,"castWindup":.35},.345)
	mage.animate(0,Vector3.ZERO)
	await frame_wait(8)
	if not movie: image_save("lane")
	arena.camera_zoom=28
	arena._apply_camera_transform()
	await frame_wait()
	if not movie: image_save("duel")
	if bench: await profile("duel-ms",func(i):step_heroes(i/60.0,1./60))
	if movie:
		arena._sync_zones([])
		var cue:=Node3D.new()
		arena.add_child(cue)
		cue.position=Vector3(2.42,.12,-1.28)
		for i in 180:
			var t:=i/30.0
			var move:=smoothstep(0,5.9,t)
			place(Vector3(-7.1+7.1*move,6.2+21.8*move,10.6+9*move),Vector3(-2.8+2.8*move,.8-move*.8,2.6*(1.-move)),45)
			step_heroes(t,1./30)
			if Night.active:
				if i==32:Marks.disc(cue,"warning",4.5,Color("e7a2ff"))
				if i>=32 and i<43:Marks.advance(cue,(i-32.)/11.)
				if i==43:cue.free()
			if i==43:arena._sync_zones([{"id":"projection","kind":"projection","x":2.42,"z":-1.28,"team":0,"radius":4.5}])
			await frame()
	if not movie:
		for h in roster:
			h.apply_state({"action":"cast_r" if h.hero=="lecturer" else "idle","actionAt":10.0,"castWindup":.35},10.343)
			h.animate(.0,Vector3.ZERO)
		place(Vector3(-7,5.0,10.05),Vector3(-1.0,1.1,1.75),37)
		await frame_wait()
		image_save("spell")
		arena._sync_zones([])
		for r in roster: r.get_parent().hide()
		roster.clear()
		for child in arena.get_children():
			if child is Node3D and not child is Camera3D and not child is Light3D: child.hide()
		var floor_mesh:=PlaneMesh.new()
		floor_mesh.size=Vector2(120,120)
		var base:=MeshInstance3D.new()
		base.mesh=floor_mesh
		base.position=Vector3(0,-.02,0)
		var mat:=StandardMaterial3D.new()
		mat.albedo_color=Color("24344a")
		base.material_override=mat
		arena.add_child(base)
		var models:=[]
		for j in 4:
			var cart=arena._make_entity({"kind":"minion","radius":[.48,.48,.7,.85][j],"x":(j-1.5)*2.32,"z":.0,"team":0 if j<2 else 1,"ranged":j==1,"siege":j==2,"super":j==3})
			cart.rotation.y=PI-.47
			models.append(cart)
		place(Vector3(-.76,4.25,9.),Vector3(0,.886,0.),35)
		await snap("interns")
		for child in models:child.free()
		models.clear()
		for j in 3:
			models.append(arena._make_entity({"kind":["inhibitor","core","tower"][j],"x":(j-1.)*6.23,"z":0.,"team":1 if j==0 else 0,"tier":2,"radius":1.4}))
		place(Vector3(-1.6,10.22,16.4),Vector3(0.,1.7,0.),37)
		await snap("skyline")
		for child in models:child.free()
		models.clear()
		var spells:=[]
		for j in 10:
			var kind:String=["paper","coffee_bolt","ink_bolt","sound","light_bolt","arrow","great_arrow","stamp","staple","hook"][j]
			spells.append({"id":"desk"+str(j),"kind":kind,"team":j%2,"x":(j%5-2)*2.1,"z":floori(j/5.)*3.-1.5,"width":.68,"dx":.42,"dz":-.91})
		arena._sync_projectiles(spells)
		place(Vector3(0.,10.87,6.192),Vector3(.0,1.14,.0),34)
		await snap("flight")
		arena._sync_projectiles([])
		for i in 10:
			var id: String=Arena.HERO_ORDER[i]
			var x:float=float(i%5-2)*3.4
			var z:float=floor(i/5.0)*14.0
			var h=hero_at(id,0,Vector3(x,0,z),PI-.28,true)
			h.apply_state({},2.)
			h.animate(.05,Vector3.ZERO)
		for i in 2:
			for j in 10:roster[j].get_parent().visible=int(j/5)==i
			var z:=14.0*i
			place(Vector3(0,3.35,z+15.93),Vector3(0,1.35,z),39)
			await frame_wait()
			image_save("cast-"+str(i+1))
		for i in 10:
			for j in 10:roster[j].get_parent().visible=j==i
			var center: Vector3=roster[i].get_parent().position
			place(center+Vector3(-.39,1.98,5.95),center+Vector3(0,1.54,0),37)
			await frame_wait()
			image_save("hero-"+Arena.HERO_ORDER[i])
	arena.free()

func step_heroes(t:float,dt:float) -> void:
	for r in roster:
		var cast:bool= r.hero=="lecturer" and t>=1.05 and t<=2.1
		r.apply_state({"action":"cast_r" if cast else "idle","actionAt":1.05,"castWindup":.35},t)
		r.animate(dt,Vector3.ZERO)

func clock_study() -> void:
	holder=Node3D.new()
	stage.add_child(holder)
	level=World.new()
	holder.add_child(level)
	level.setup(JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json")))
	cam=Camera3D.new()
	holder.add_child(cam)
	cam.near=.05
	cam.far=300
	for label in get_nodes_in_group("tidal_world_hint"):label.modulate.a=0.;label.outline_modulate.a=0.
	var core:Node3D=level.building_nodes.core
	for pair in [[8.25,1500,"morning"],[19.5,600,"evening"],[22.75,167,"critical"]]:
		level.set_clock(pair[0]/24.)
		level.sync_buildings([{"id":"core","kind":"core","hp":pair[1],"maxHp":1500}])
		place(core.position+Vector3(1.11,1.91,4.296),core.position+Vector3(0.,1.96,.79),61.)
		await snap("dial-"+pair[2])
	level.sync_buildings([{"id":"core","kind":"core","hp":1500,"maxHp":1500}])
	level.set_clock(.47)
	for n in 4:
		var pos=Vector3(sin(n*PI*.5),0.,cos(n*PI*.5))*4.588
		place(core.position+pos+Vector3.UP*1.83,core.position+Vector3.UP*1.769,45.)
		await snap("clock-"+str(n))
	var slots:Array=level.building_slots()
	for i in 4:
		var data:Dictionary=slots[i].duplicate()
		data.merge({"hp":90 if i in [2,3] else 400,"maxHp":400,"level":1 if i in [0,3] else 2})
		level.sync_buildings([data])
	place(Vector3(-.097,7.2,-15.1),Vector3(0.,6.3,-6.),48.)
	await snap("reinforcement")
	holder.free()

func battle_study() -> void:
	arena=Arena.new()
	stage.add_child(arena)
	arena.set_process(false)
	arena.edge_pan=false
	cam=arena.camera
	for building in arena.config.map.structures:
		if building.kind in ["tower","inhibitor","core"]:
			arena._make_entity(building)
	var heroes:=[]
	for index in 2:
		var spawn:Dictionary=arena.config.map.spawn[index]
		var p:=Vector3(spawn.x,0.,spawn.z)
		var hero=hero_at("lecturer",index,p,-.74+index*PI)
		heroes.append(hero)
		arena.camera_center=p
		arena.camera_zoom=44
		arena._apply_camera_transform()
		await snap("arrival-"+str(index))
	arena.camera_center=Vector3(-61.,0.,-61.)
	arena.camera_zoom=37
	arena._apply_camera_transform()
	arena._make_entity({"x":-61,"z":-61,"team":-1,"kind":"monster","species":"archive","radius":1.56})
	await snap("archive")
	arena.camera_center=Vector3.ZERO
	arena.camera_zoom=24
	arena._apply_camera_transform()
	var point:=Vector3(-3.2,0.,2.9)
	arena.self_id="camera"
	arena.entities={"camera":{"x":point.x,"z":point.z,"kind":"hero","hp":800}}
	arena.mouse_world=Vector3(3.42,0.,-1.84)
	arena.blocked_input=false
	for key in [["lecturer","q"],["archer","q"],["broadcaster","r"],["guardian","r"],["custodian","w"],["archer","w"]]:
		var h=hero_at(key[0],0,point,-.81)
		arena.snapshot={"self":{"heroId":key[0]}}
		arena._set_aim(key[1])
		arena._update_aim()
		await snap("target-"+key[0]+("-w" if key[0]=="archer" and key[1]=="w" else ""))
		h.get_parent().hide()
		arena._set_aim("")
	var marks:Array=[{"stunned":true},{"silenced":true},{"rooted":true},{"inkStacks":2},{"shield":20},{"buff":true}]
	for i in 6:
		var ch=hero_at(Arena.HERO_ORDER[i],i%2,Vector3((i%3-1)*4,0.,-2.6 if i<3 else 2.6),PI-.3)
		ch.apply_state(marks[i],.2)
		ch.animate(.2,Vector3.ZERO)
	place(Vector3(.0,7.5,15.36),Vector3(0.,1.85,0.),34.)
	await snap("conditions")
	arena.free()

func distance_study() -> void:
	holder=Node3D.new()
	stage.add_child(holder)
	level=World.new()
	holder.add_child(level)
	level.setup(JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json")))
	cam=Camera3D.new()
	holder.add_child(cam)
	cam.near=.05
	cam.far=300
	level.set_clock(.52)
	place(Vector3(0.,9.02,19.11),Vector3(0.,5.88,10.66),51.)
	var actors:=[]
	for i in Rig.ActorLodMesh.NORMAL_KINDS.size():
		var species:String=Rig.ActorLodMesh.NORMAL_KINDS[i]
		var item=person(species,(i%7-3)*1.78,8.18 if i<7 else 12.02,PI+.28)
		if species in ["eel","silverfish","bubble_puffer","lantern_fish","paper_drone","stamp_bat"]:item.position.y+=.52
		actors.append(item)
	for mode in ["near","far","near-again"]:
		for item in actors:item.set_visual_distance_squared(41.*41. if mode=="far" else 9.)
		await frame_wait(8)
		image_save("distance-"+mode)
	holder.free()

func _run() -> void:
	await process_frame
	if "--clock" in OS.get_cmdline_user_args():
		await clock_study()
	elif "--battle" in OS.get_cmdline_user_args():
		await battle_study()
	elif "--distance" in OS.get_cmdline_user_args():
		await distance_study()
	else:
		await pve()
		await pvp()
	if movie:await finale()
	var f:=FileAccess.open(target.path_join("capture.json"),FileAccess.WRITE)
	f.store_string(JSON.stringify(shots,"  "))
	f.close()
	print("STUDY_DONE ",shots.size()," video=",frame_no)
	quit()


func finale() -> void:
	var studio=preload("res://nightshift/showcase.gd").new()
	stage.add_child(studio)
	studio.set_process(false)
	for index in 3:
		var names:=["lecturer","courier","barista"]
		var motions:=["r","run","w"]
		studio.accept({"view":"heroes","selected":names[index],"action":motions[index],"stamp":100+index})
		for j in 60:
			studio.yaw=lerpf(-.94,.78,smoothstep(0,60,j))
			studio.zoom=1.02+sin(PI*j/60.)*.104
			studio._process(1./30.)
			await frame()
	studio.accept({"view":"arena","action":"cast","stamp":103})
	for j in 120:
		var weight:=smoothstep(0,120,j)
		studio.zoom=lerpf(1.36,1.03,weight)
		studio.yaw=lerpf(-.42,.28,weight)
		studio._process(1./30.)
		await frame()
	studio.free()
