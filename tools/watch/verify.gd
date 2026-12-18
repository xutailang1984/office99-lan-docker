extends SceneTree
# Exercise the actual presentation path, including real door colliders and LOD.
const Night=preload("res://nightshift/look.gd")
const World=preload("res://survival/world.gd")
const Icon=preload("res://survival/item_icon.gd")
const Rig=preload("res://survival/actor.gd")
const Prop=preload("res://survival/props.gd")
const View=preload("res://survival/interaction_view.gd")
const Machines=preload("res://survival/office_bosses.gd")
const Monsters=preload("res://survival/office_monsters.gd")
var checks:=0
var issues:=[]
func check(ok:bool,label:String) -> void:
	checks+=1
	if not ok:
		print("FAIL ",label)
		issues.append(label)

func _initialize() -> void:
	create_timer(28.).timeout.connect(func():quit(4))
	run.call_deferred()

func run() -> void:
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	check(Night.watch,"watch selected")
	Night.Watch.prime()
	check(Night.Watch.pieces.size()>=99,"mesh import")
	for key in Night.Watch.pieces:
		var mesh:ArrayMesh=Night.Watch.pieces[key]
		check(mesh.get_surface_count()==1 and mesh.surface_get_array_index_len(0)>0,key)
	var world=World.new()
	root.add_child(world)
	world.setup(config)
	var attention=preload("res://watch/attention.gd")
	for sample in [["rally","broadcast_cart","broadcast"],["melee","crab","wind_claw"],["melee","battery_mite","wind_roll"],["paper_lob","paper_lobber","paper_throw"],["stamp_marks","boss_crab","wind_press"],["coffee_ring","boss_coffee_boiler","wind_coffee"],["fish","eel","wind_tide"]]:
		check(attention.warning(sample[0],sample[1])==sample[2],"windup "+sample[0])
	for attack in ["paper_lob","stamp_marks"]:
		var strike=View.EnemyStrike.new()
		world.add_child(strike)
		strike.setup({"attackKind":attack,"zone":{"shape":"marks","radius":1.6,"points":[{"x":2.,"z":1.}]}})
		if attack=="paper_lob":
			check(strike.profile=="paper" and strike.vertex_count==14*36 and strike.get_child_count()==0,"burst of pages")
			check(strike.mesh.get_aabb().get_center().distance_to(Vector3(2.,.1,1.))<.46,"locked landing point")
		else:
			check(strike.profile=="stamp" and strike.get_child_count()==1,"boss seal")
		check(strike.advance(.2) and not strike.advance(.6),"strike expires "+attack)
		strike.free()
	var bank:=Vector3(0,5,21.5)
	var patrol:=Vector3(0,5,-21)
	check(not attention.arrived(150,149,bank,patrol),"reject late patrol frame")
	check(not attention.arrived(150,150,bank,patrol),"same tick before teleport")
	check(attention.arrived(150,150,bank,bank),"destination frame")
	check(attention.arrived(150,151,bank,patrol),"accept later authority")
	var ramp:={"x":45.,"y":world.ground_height(45.,16.)+.215,"z":16.,"grounded":false}
	check(attention.foot_contact(ramp,world) and not ramp.grounded,"slope without changing physics")
	ramp.y+=.29
	check(not attention.foot_contact(ramp,world),"real drop")
	ramp.y-=.40
	ramp.action="jump"
	ramp.velocity={"y":3.9}
	check(not attention.foot_contact(ramp,world),"jump preserved")
	ramp.swimming=true
	ramp.grounded=true
	check(not attention.foot_contact(ramp,world),"swimming")
	var receipt=preload("res://watch/receipt.gd").new()
	var before:=[{"definitionId":"scrap","quantity":3},{"definitionId":"scrap","quantity":1}]
	var after:=[{"definitionId":"scrap","quantity":6},{"definitionId":"clips","quantity":3}]
	receipt.start(.1,6,"me",before)
	receipt.moved(.2,{"from":"world","to":"friend","moved":2})
	check(not receipt.confirm(.26,after),"no receipt for neighbour")
	receipt.moved(.3,{"from":"world","to":"me","moved":5})
	check(not receipt.confirm(.34,before),"wait for inventory snapshot")
	check(receipt.confirm(.4,after) and receipt.received=={"scrap":2,"clips":3},"count backpack stack gains only")
	check(not receipt.confirm(.5,after),"one receipt per interaction")
	receipt.start(2.,7,"me",before)
	receipt.cancel(7)
	receipt.moved(2.1,{"from":"world","to":"me","moved":2})
	check(not receipt.confirm(2.2,after),"rejected pickup")
	receipt.start(3.,8,"me",before)
	check(not receipt.confirm(4.,after),"nothing moved into full bag")
	receipt.moved(11.3,{"from":"world","to":"me","moved":5})
	check(not receipt.confirm(11.4,after),"expired work")
	var routes=preload("res://watch/routes.gd")
	for training in [false,true]:
		check(routes.paved(Vector2(1.5,7.),training),"route meets south door")
		check(routes.paved(Vector2(40.,11.58),training),"archive branch")
		check(routes.paved(Vector2(-23.,-21.2),training),"mail branch")
		check(routes.paved(Vector2(0.,29.),training)!=training,"training bank")
		check(not routes.paved(Vector2(12.,18.),training),"open lawn")
		var map:Image=routes.pavement(training).get_image()
		for row in routes.network(training):
			for f in [0.,.5,1.]:
				var p:Vector2=row[0].lerp(row[1],f)
				check(routes.paved(p,training) and map.get_pixelv(Vector2i((p+Vector2.ONE*routes.HALF)*routes.PPM)).a>.5,"paving sample")
	check(get_nodes_in_group("watch_department").size()==9,"junctions")
	for sign in get_nodes_in_group("watch_department"):
		check(sign.position.y-world.ground_height(sign.position.x,sign.position.z)+sign.get_aabb().position.y*sign.scale.y>3.8,"sign clearance")
	var geometry=world.geometry_contract()
	check(geometry.slots.size()==16,"15 cabinet bays + gate")
	var gate=world.building_nodes.G01
	var panel=gate.get_meta("colliders")[2]
	for hp in [400,140,0,400]:
		for opened in [false,true]:
			world.sync_buildings([{"id":"G01","kind":"gate","hp":hp,"maxHp":400,"gateOpen":opened},{"id":"W03","kind":"wall","hp":hp,"maxHp":400}])
			check(gate.get_node("Intact").visible==(hp>200),"gate state")
			check(gate.get_node("Damaged").visible==(hp==140),"broken gate")
			check(is_equal_approx(gate.get_node("Intact/Left").position.x,-1.82 if opened else -.6),"slide")
			check(world.building_nodes.W03.get_node("Intact/Watch_Trim1").is_visible_in_tree()==(hp==400),"loose folders")
			check(gate.get_meta("colliders")[2]==panel,"panel preserved")
			await physics_frame
			check(panel.disabled==(opened or hp<=0),"panel solidity")
	for hp in [1500,400,50,0,1500]:
		world.sync_buildings([{"id":"core","kind":"core","hp":hp,"maxHp":1500}])
		for t in [.0,.35,.51,.71,.81]:
			world.set_clock(t)
			check(world.map_root.get_node("ReturnBeacon").visible==(hp>0),"return light")
			var floor_ink=world.map_root.get_node("GroundVisual").material_override
			if t==0.:
				check((floor_ink.get_shader_parameter("beacon")>0.)==(hp>0),"warm vestibule follows core")
			if t==.51:check(is_zero_approx(floor_ink.get_shader_parameter("beacon")),"no daytime emission")
			check(is_equal_approx(world.building_nodes.core.get_node("Intact/Clock").material_override.get_shader_parameter("dial").z,hp/1500.),"dial")
			world.set_tide(2.1,"RETURN")
	var practice=World.new()
	root.add_child(practice)
	practice.setup(config,true)
	practice.set_tide(0.,"DAY")
	var sea1=world.map_root.get_node("GroundVisual").material_override
	var sea2=practice.map_root.get_node("GroundVisual").material_override
	check(sea1!=sea2 and sea1.get_shader_parameter("routes")!=sea2.get_shader_parameter("routes"),"no cross-scene paint")
	check(is_equal_approx(sea1.get_shader_parameter("tide"),2.1) and is_zero_approx(sea2.get_shader_parameter("tide")),"no cross-scene tide")
	practice.free()
	check(geometry==world.geometry_contract(),"geometry unaffected")
	var covers:=0
	for kind in Night.Watch.SEARCH+["crate","barrel","barricade","copier_shell","partition_panel"]:
		var prop=Prop.new()
		root.add_child(prop)
		var d:={"id":"trial","kind":kind,"x":0.,"y":5.,"z":0.,"hp":100,"maxHp":100,"yaw":.2,"size":{"x":1.23,"y":1.06,"z":.77}}
		prop.setup(d)
		var collider=prop.find_children("*","StaticBody3D",false,false)[0]
		var shape=collider.get_child(0)
		for key in ["intact","damaged","open","armed","intact"]:
			if not Night.Watch.pieces.has(kind+"_"+key):continue
			d.merge({"hp":10 if key=="damaged" else 100,"opened":key=="open","armed":key=="armed"},true)
			prop.apply_state(d)
			check(prop.mesh_instance.mesh==Night.Watch.pieces[kind+"_"+key],kind+" "+key)
			check(prop.mesh_instance.scale==Vector3(1.23,1.06,.77) and collider.get_child(0)==shape,"prop collision")
			covers+=1
		prop.free()
	var far:=0
	var plated:=0
	var all:=["fisherman","fisherman","fisherman","fisherman","crab","boss_crab","silverfish","eel"]+Monsters.KINDS+Machines.KINDS
	for i in all.size():
		var a=Rig.new()
		root.add_child(a)
		var id:String=all[i]
		a.setup(id,i%4)
		if i<4:check(a.joints.Head.get_child_count()==2 and a.joints.Head.has_node("Watch_"+Night.Watch.STAFF[i]+"__Face"),"face "+str(i))
		for hp in [100,50,10,100]:
			a.apply_state({"hp":hp,"maxHp":100,"state":"CHASE","grounded":true})
			a.animate(.1,Vector3(1.,0.,-.6))
			check(a.body.transform.is_finite() and a.rig_material.shader==Night.Watch.SURFACE,id+" shader and pose")
			for q in a.watch_panels:
				var tag:="Pad" if i<4 else "Shell"
				check(q.mesh==Night.Watch.pieces[tag+("0" if hp==100 else "2" if hp==10 else "1")],id+" plate "+str(hp))
		if i<4:
			for held in View.AimProfile.GUNS+["pistol"]:
				a.apply_state({"hp":100,"grounded":true},held)
				for j in 12:a.animate(.05,Vector3.ZERO)
				check(is_instance_valid(a.muzzle) and a.muzzle==a.weapon_root.get_node("OfficeTool/Muzzle") and a.muzzle_position().is_finite(),"teammate marker "+held)
				check((a.joints.ArmL.rotation.x<.35)==(held=="pistol"),"teammate arm "+held)
			a.apply_state({"hp":100,"grounded":true,"reload":{}},"pistol")
			a.animate(.05,Vector3.ZERO)
			check(a.joints.ArmL.rotation.z>.35,"teammate action")
		if not a.watch_panels.is_empty():plated+=1
		if id in Rig.ActorLodMesh.NORMAL_KINDS:
			a.set_visual_distance_squared(2400.)
			check(a._far_active and a._far_sources.all(func(x):return not x.visible),id+" distance")
			a.set_visual_distance_squared(30.)
			check(not a._far_active and a._far_sources.all(func(x):return x.visible),id+" proximity")
			far+=1
		a.free()
	var view=View.new()
	var cam=Camera3D.new()
	root.add_child(cam)
	root.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	check(cam.near<.03 and view.rig.get_parent().scale.is_equal_approx(Vector3.ONE*View.WATCH_HAND_SCALE),"hand clearance")
	check(view.hands[0].has_node("Watch_GloveL") and view.hands[1].has_node("Watch_GloveR"),"grips")
	for id in View.AimProfile.GUNS:
		var prop:Node3D=view.models[id]
		check(prop.has_node("Watch_Field_"+id) and prop.has_node("Magazine/Watch_Token_"+id),"voxel kit "+id)
		check(prop.has_node("AimAnchor") and prop.has_node("Muzzle/Flash") and not prop.has_node("BatchedBoxes"),"one sight "+id)
		check(prop.get_node("Watch_Field_"+id).material_override.shader==Night.Watch.FOREGROUND,"stable lighting "+id)
	for hp in [100,62,27,55,72]:
		view.set_context({"hp":hp,"maxHp":100},0.,Vector2.ZERO)
		view.animate(.016,0.,false,false,false,true)
		var suffix:="" if hp>=68 else "1" if hp>=30 else "2"
		for hand in ["GloveL","GloveR"]:
			var current=view.hands[0 if hand=="GloveL" else 1].get_node("Watch_"+hand)
			check(current.mesh==Night.Watch.pieces[hand+suffix],"gauntlet condition")
			var pulse:float=current.material_override.get_shader_parameter("glove_contact")
			check(is_equal_approx(pulse,0. if hp==100 else 1. if hp in [62,27] else -1.),"damage or repair stays on glove")
		check(view.effects.is_empty(),"no camera-space debris")
		for k in 13:view.animate(1./60.,0.,false,false,false,true)
		check(view.glove_light==0.,"glove light expires")
	view.clear_effects()
	check(Icon.SLOT_IDS.size()==view.models.size(),"equipment atlas count")
	check(Icon.EQUIPMENT.get_size()==Vector2(640,640),"equipment atlas size")
	for id in view.models:
		check(Icon.SLOT_IDS.has(id),"inventory portrait "+id)
		view.equip(id)
		for k in 30:
			view.animate(1./60.,.67,k<7,k>9 and k<16,k>=23,true)
			check(cam.transform==Transform3D.IDENTITY and view.rig.transform.is_finite(),"camera invariant "+id)
		if id in View.AimProfile.GUNS:
			var prop:Node3D=view.models[id]
			check(view.hands[1].visible and view.hands[0].visible==(id!="pistol"),"idle grips "+id)
			var rest:Vector3=prop.get_node("Magazine").position
			for j in 32:view.animate(1./60.,0.,false,true,false,true)
			check(view.hands[0].visible and prop.get_node("Magazine").position.distance_to(rest)>.08,"action "+id)
			for j in 55:view.animate(1./60.,0.,true,false,false,true)
			check(view.hands[0].visible==(id!="pistol") and prop.get_node("Magazine").position==rest,"return "+id)
			if id!="rifle":
				var focus:Vector3=cam.to_local(prop.get_node("AimAnchor").global_position)
				check(Vector2(focus.x,focus.y).length()<.00007,"center "+id)
		if view.models[id].has_node("Muzzle"):
			var marker:Vector3=view.models[id].get_node("Muzzle").global_position
			check((cam.to_local(view.muzzle_position())*View.WATCH_HAND_SCALE).is_equal_approx(cam.to_local(marker)),"effect depth "+id)
	view.equip("carbine")
	view.context={"work":{"kind":"Repair"}}
	for j in 16:view.animate(1./60.,0.,false,false,false,true)
	check(view.watch_work>.95,"reach")
	view.context={"carryingId":"sample"}
	view.animate(.1,.75,false,false,false,true)
	check(view.carry_model.visible and not view.models.carbine.visible,"parcel")
	view.context={}
	view.animate(.1,0.,false,false,false,true)
	check(not view.carry_model.visible and view.models.carbine.visible,"drop")
	for j in 5:
		view.confirm_hit(Vector3(0.,0.,-4.),23,false,true,j==3,false,"one")
		view._update_effects(.16)
	var figures:Array=view.effects.filter(func(e):return e.kind=="receipt")
	check(figures.size()==1 and figures[0].node.text=="弱点 115","combined total")
	view.confirm_hit(Vector3(0.,0.,-4.),23,false,false,true,false,"one")
	view.confirm_hit(Vector3(0.,0.,-4.),12,true,true,false,false,"two")
	figures=view.effects.filter(func(e):return e.kind=="receipt")
	check(figures.size()==2 and figures[1].node.text=="12 ×" and figures[0].total==115,"separate subjects")
	for j in 13:view.confirm_hit(Vector3(0.,0.,-4.),4,false,true,false,false,"mob"+str(j))
	check(view.effects.filter(func(e):return e.kind=="receipt").size()==5,"number cap")
	view._update_effects(2.)
	check(view.effects.is_empty(),"hit signals retired")
	view.tracer(Vector3(1.,0.,-1.),Vector3(1.,0.,-20.))
	check(view.effects.size()==1 and view.effects[0].kind=="trail","one short cue")
	var fx:Dictionary=view.effects.front()
	check((fx.node.global_transform*Vector3(.5,0.,0.)).is_equal_approx(Vector3(1.,0.,-20.)),"unchanged endpoint")
	var first:float=fx.node.material_override.get_shader_parameter("intensity")
	view._update_effects(.17)
	check(not view.effects.is_empty(),"present even on a slow frame")
	view.animate(.06,0.,false,false,false,true)
	view.tracer(Vector3(1.,0.,-1.),Vector3(2.,.1,-20.))
	check(view.effects.back().node.material_override.get_shader_parameter("intensity")<first,"burst attenuation")
	for j in 24:view.tracer(Vector3(1.,0.,-1.),Vector3(1.,0.,-12.),"carbine",false)
	check(view.effects.size()<=(6 if Night.lite else 14) and view.effects.has(fx),"remote budget")
	view._update_effects(.016)
	view._update_effects(.13)
	check(view.effects.is_empty(),"cue retired")
	for j in 9:view.tracer(Vector3(1.,0.,-1.),Vector3(1.,0.,-12.),"shotgun",true,j,9)
	check(view.effects.size()==(1 if Night.lite else 3),"grouped effect")
	view.clear_effects()
	view.tracer(Vector3(1.,0.,1.),Vector3(1.,0.,12.))
	view.tracer(Vector3(1.,0.,-1.),Vector3(1.,0.,-12.),"knife")
	check(view.effects.is_empty(),"offscreen and contact only")
	for i in 46:
		view.destruction(Vector3(.33,.0,-3.),"crate",i)
		view._update_effects(.006)
	check(view.effects.size()<=(10 if Night.lite else 22),"debris budget")
	view._update_effects(1.30)
	check(view.effects.is_empty(),"debris retired")
	view.impact(Vector3(0,0,-3),Vector3.UP,"water","")
	view._update_effects(.12)
	check(view.effects.size()==2 and view.effects[0].node is MultiMeshInstance3D,"water splash")
	view.clear_effects()
	var report:={"checks":checks,"tier":Night.Grade.ID,"meshes":Night.Watch.pieces.size(),"covers":covers,"rigs":all.size(),"far":far,"plated":plated,"tools":view.models.size(),"issues":issues}
	view.free()
	cam.free()
	world.free()
	print("WATCH_QA ",JSON.stringify(report))
	quit(0 if issues.is_empty() else 1)
