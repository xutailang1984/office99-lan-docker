extends SceneTree
# Sample production nodes, not the source text. Run against each clean import
# so a missing grid or a scaled parent cannot hide behind the native preview.
const Night=preload("res://nightshift/look.gd")
const Impact=preload("res://nightshift/impact.gd")
const Wear=preload("res://nightshift/wear.gd")
const Gallery=preload("res://nightshift/showcase.gd")
const World=preload("res://survival/world.gd")
const Rig=preload("res://survival/actor.gd")
const Game=preload("res://survival/game.gd")
const Arena=preload("res://moba/game.gd")
const Prop=preload("res://survival/props.gd")
const Turret=preload("res://survival/turret.gd")
const Cover=preload("res://survival/tactical_cover.gd")
const View=preload("res://survival/interaction_view.gd")
var issues:=[]
var checks:=0
var poses:=0
var drift:=0.
var grids:={}
var max_force:=0.

func check(ok:bool,topic:String) -> void:
	checks+=1
	if not ok and not issues.has(topic):issues.append(topic)

func _initialize() -> void:
	create_timer(45.).timeout.connect(func():quit(4))
	run.call_deferred()

func run() -> void:
	Night.present_survival(true)
	Night.Watch.prime()
	clock_test()
	staff_test()
	animal_test()
	covers()
	fortifications()
	first_person()
	gallery()
	arena()
	check(grids.size()==236,"every native layer mounted")
	print("IMPACT_QA ",JSON.stringify({"tier":Night.Grade.ID,"checks":checks,"poses":poses,
		"pieces":grids.size(),"footDrift":drift,"peak":max_force,"issues":issues}))
	quit(0 if issues.is_empty() else 1)

func clock_test() -> void:
	check(Impact.local_push(Basis(Vector3.UP,PI/2),Vector3.RIGHT).is_equal_approx(Vector3.BACK),"local travel")
	check(Impact.local_push(Basis.IDENTITY,Vector3(NAN,0.,INF))==Vector3.BACK,"fallback heading")
	for fps in [30,60,120]:
		var pulse:=Impact.new()
		pulse.trigger(Vector3.RIGHT,1.,.38)
		check(pulse.light()==0. and pulse.sample()==Vector3.ZERO,"expired packet")
		pulse.trigger(Vector3.RIGHT,1.,.055)
		check(pulse.sample().is_equal_approx(Vector3.RIGHT),"aged hit")
		for t in fps*4:
			var prev:=pulse.sample()
			pulse.trigger(Vector3.LEFT if t%(fps/2)<fps/4 else Vector3.RIGHT,8.)
			check(pulse.sample().is_equal_approx(prev),"no jump on retrigger")
			pulse.advance(1./fps)
			max_force=maxf(max_force,pulse.sample().length())
		pulse.advance(1.)
		check(pulse.sample()==Vector3.ZERO and pulse.light()==0. and max_force<=1.18001,"burst bound")

func actor(kind:String,slot:=0):
	var a=Rig.new()
	root.add_child(a)
	a.setup(kind,slot)
	a.apply_state({"hp":100.,"maxHp":100.,"grounded":true})
	return a

func staff_test() -> void:
	for i in 4:
		var a=actor("fisherman",i)
		var plain=actor("fisherman",i)
		var face=a.joints.Head.get_node("Watch_"+Night.Watch.STAFF[i]+"__Face").mesh
		var pristine:Transform3D=a.global_transform
		for equip in ["","pistol","carbine"]:
			for motion in ["stand","land","run","swim","aim","crouch","rescue"]:
				var v:=Vector3(2.,0.,-4.) if motion=="run" else Vector3.ZERO
				var data:={"grounded":true,"hp":100,"maxHp":100,"swimming":motion=="swim","ads":motion=="aim",
					"crouching":motion=="crouch","work":{"kind":"Revive"} if motion=="rescue" else null}
				for item in [a,plain]:
					item.apply_state(data,equip)
					item.animate(.68,v)
				a.play_action("hit",{"direction":Vector3(.79,0.,.64),"heavy":true})
				if motion=="land":a.play_action("land")
				for k in 66:
					poses+=1
					a.animate(1./120.,v)
					plain.animate(1./120.,v)
					check(a.global_transform==pristine and a.body.transform.is_equal_approx(plain.body.transform),motion+" staff root")
					for side in ["KneeL","KneeR"]:
						var sole:=Vector3(0,-.4325,0)
						var p:Vector3=a.joints[side].global_transform*sole
						drift=maxf(drift,p.distance_to(plain.joints[side].global_transform*sole))
					if k==6 and motion=="stand":check(not a.joints.Torso.transform.is_equal_approx(plain.joints.Torso.transform),"upper brace")
					for key in ["Head","Torso","ArmL","KneeL","ForearmR"]:
						check(a.joints[key].scale.is_equal_approx(Vector3.ONE),"rigid "+key)
						if k==65:check(a.joints[key].transform.is_equal_approx(plain.joints[key].transform),"release "+motion)
		check(drift<.00001,"feet planted during land, stride, aid and aim")
		a.play_action("hit",{"protected":true})
		a.play_action("hit",{"damage":0})
		check(a.impact.light()==0.,"ignore protected")
		var detail:={"hp":16.,"maxHp":100.,"action":"hurt","actionSeq":4,"hitSeq":2,"hitAt":3.,"serverTime":3.05,"lastHitDirection":{"x":-1.,"z":0.}}
		# The server emits a short Action first and the directional Hit
		# second. The command without a direction must not win the rearm gate.
		var client=Game.new()
		var other:=Node3D.new()
		root.add_child(other)
		a.reparent(other)
		a.name="Rig"
		client.actors["remote"]=other
		client._event({"eventType":"Action","payload":{"actorId":"remote","action":"hurt","actionSeq":4,"duration":.15}})
		check(a.impact.light()==0.,"wait for directional hit")
		client.free()
		a.reparent(root)
		other.free()
		a.apply_state(detail)
		check(a.impact.sample().x<-.8 and a.watch_panels[0].get_meta("wear")==2,"specific hurt heading and wear")
		check(is_instance_valid(a.plate_fragments) and a.plate_fragments.multimesh.instance_count<=8,"one capped fragment batch")
		a.animate(.24,Vector3.ZERO)
		a.play_action("hit",{"hitSeq":2})
		a.apply_state(detail)
		check(a.impact.age>.28 and a.impact.light()==0.,"event and snapshot dedup")
		a.apply_state({"hp":100,"maxHp":100})
		a.animate(.48,Vector3.ZERO)
		check(a.watch_panels[0].get_meta("wear")==0 and not is_instance_valid(a.plate_fragments),"shoulder restore")
		check(face==a.joints.Head.get_node("Watch_"+Night.Watch.STAFF[i]+"__Face").mesh,"staff face")
		for state in ["DOWNED","DEAD_WAIT","ALIVE"]:
			a.apply_state({"lifeState":state,"hp":100 if state=="ALIVE" else 0,"maxHp":100,"hitSeq":2})
			for k in 36:
				a.animate(1./40.,Vector3.ZERO)
				check(a.body.scale.is_equal_approx(Vector3.ONE*a.base_scale),"staff down and revive")
				if state=="DEAD_WAIT":
					check(a.crawl_weight>.99 and absf(a.body.rotation.z)<.27,"downed staff must not stand during retirement")
				elif state=="ALIVE" and k==0:
					check(a.crawl_weight==0. and a.body.visible,"respawn clears retirement")
			check(a.body.visible==(state!="DEAD_WAIT") and a.impact.light()==0.,"life "+state)
		plain.free()
		a.free()

func layers(w,label:String) -> void:
	var expected:=2 if w.hero else 1
	check(w.targets.size()==expected,label+" mapped sections")
	for i in w.targets.size():
		var target:MeshInstance3D=w.targets[i]
		var bounds:=target.mesh.get_aabb().grow(.001)
		for j in range(1,w.layers[i].size()):
			var mesh:ArrayMesh=w.layers[i][j]
			check(not grids.has(mesh) and mesh.get_surface_count()==1,label+" single layer")
			grids[mesh]=label
			check(bounds.encloses(mesh.get_aabb()) and bounds.has_point(w.points[i][j][0]),label+" within original bounds")
			check(not ("Head" in str(target.name) or "Face" in str(target.name)),label+" cut list")
		var fixed_pose:=target.transform
		w.health({"hp":22.,"maxHp":100.},10.)
		check(w.rank==(4 if w.hero else 2) and target.mesh==w.layers[i].back(),label+" low health")
		w.health({"hp":100.,"maxHp":100.},10.1)
		w.step(10.32)
		check(w.rank==(3 if w.hero else 1),label+" intermediate repair")
		w.step(11.8)
		check(w.rank==0 and target.mesh==w.layers[i][0] and target.transform==fixed_pose,label+" original surface")
		check(not w.active and not is_instance_valid(w.debris),label+" FX retired")

func animal_test() -> void:
	var all:=["crab","boss_crab","silverfish","eel"]+Rig.OfficeMonsters.KINDS+Rig.OfficeBosses.KINDS
	check(all.size()==30,"bestiary")
	for id in all:
		var a=actor(id)
		layers(a.wear,id)
		a.apply_state({"hp":24,"maxHp":100,"state":"CHASE"})
		a.play_action("hit",{"heavy":true,"direction":Vector3.LEFT})
		for k in 30:
			poses+=1
			a.animate(1./60.,Vector3(1.5,0.,0.))
			check(a.body.scale.is_equal_approx(Vector3.ONE*a.base_scale),id+" body")
			var anchor=a.joints["Segment0" if id=="eel" else "Torso"]
			check(anchor.scale.is_equal_approx(Vector3.ONE),id+" rigid")
			if k==3:check(a.impact.sample().x<-.4,id+" push")
		if id in Rig.ActorLodMesh.NORMAL_KINDS:
			a.set_visual_distance_squared(2400.)
			a.play_action("hit",{"heavy":true,"direction":Vector3.RIGHT})
			a.animate(.06,Vector3.ZERO)
			check(a._far_active and a._far_visual.scale.is_equal_approx(Vector3.ONE),id+" proxy")
			a.set_visual_distance_squared(1.)
			check(a.wear.rank==2 and a.wear.targets[0].visible,id+" restored LOD")
		a.apply_state({"hp":0,"maxHp":100})
		for n in 28:
			a.animate(1./30.,Vector3.ZERO)
			check(a.body.scale.is_equal_approx(Vector3.ONE*a.base_scale),id+" defeat")
		check(a._dead and not a.body.visible,id+" retire")
		a.apply_state({"hp":100,"maxHp":100})
		a.animate(.01,Vector3.ZERO)
		check(not a._dead and a.body.visible and a.impact.light()==0. and a.wear.rank==0,id+" respawn")
		a.free()
	var deferred=Rig.new()
	root.add_child(deferred)
	deferred.setup("crab",0,true)
	deferred.apply_state({"hp":25,"maxHp":100,"hitSeq":7,"hitAt":.98,"serverTime":1.})
	check(deferred.finish_details() and deferred.wear.rank==2 and deferred.impact.age<.05,"late assembly")
	deferred.free()

func covers() -> void:
	for kind in Night.Watch.SEARCH+["crate","barrel","barricade","copier_shell","partition_panel"]:
		var p=Prop.new()
		root.add_child(p)
		var data:={"id":"cover","kind":kind,"hp":100,"maxHp":100,"x":2,"y":5,"z":1,"yaw":.27,"size":{"x":1.2,"y":1.7,"z":.83}}
		p.setup(data)
		var shape=p.find_children("*","CollisionShape3D",true,false)[0]
		var frozen:Transform3D=shape.global_transform
		var home:Transform3D=p.visual.transform
		data.hp=32
		p.apply_state(data)
		p.react(Vector3.LEFT)
		p._process(.066)
		check(shape.global_transform==frozen and p.visual.scale.is_equal_approx(Vector3.ONE),kind+" collision")
		check(p.material.get_shader_parameter("hit_flash")>0.,kind+" flash")
		p._process(.49)
		check(p.visual.transform.is_equal_approx(home) and p.material.get_shader_parameter("hit_flash")==0.,kind+" settle")
		p.free()
	var screen:=Cover.new()
	root.add_child(screen)
	screen.setup("portable")
	screen.health({"hp":100})
	screen.health({"hp":12})
	var previous:=screen.plate.albedo_color
	screen.react()
	screen._process(.03)
	check(screen.plate.albedo_color!=previous,"folding cover contact")
	screen._process(.36)
	check(screen.plate.albedo_color==previous,"folding cover settle")
	screen.free()
	var turret:=Turret.new()
	root.add_child(turret)
	var data:={"x":0.,"y":5.,"z":0.,"id":"turret","hp":800,"level":1,"ammo":10}
	turret.setup(data,{"collision":[{"x":0,"y":1,"z":0,"width":1,"height":2,"depth":1}]})
	var frozen:=turret.collider.global_transform
	for hp in [416,0,800]:
		turret.apply_state(data.merged({"hp":hp},true))
		turret._process(.044)
		check(turret.collider.global_transform==frozen and turret.assembly.visible==(hp>0) and turret.wreck.visible==(hp==0),"turret socket")
		check((absf(turret.head.rotation.x)>.001)==(hp==416),"turret recoil")
	turret.free()

func fortifications() -> void:
	var world=World.new()
	root.add_child(world)
	world.setup(JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json")))
	var neighbor=world.building_nodes.W02.get_node("Intact/Watch_Bay")
	var shared=neighbor.material_override
	var wall=world.building_nodes.W01.get_node("Intact/Watch_Bay")
	check(wall.material_override==shared,"walls start with shared ink")
	for id in ["W01","G01","core"]:
		var node=world.building_nodes[id]
		var frame:Transform3D=node.global_transform
		var first=node.get_meta("colliders")[0]
		var fixed:Transform3D=first.global_transform
		var kind:="core" if id=="core" else "gate" if id=="G01" else "wall"
		var data={"definitionId":kind,"socketId":id,"hp":80.,"maxHp":400.,"gateOpen":id=="G01"}
		for repair in [false,true]:
			if repair:data.hp=350.
			world.building_contact(id,repair)
			world.sync_buildings([data])
			world._advance_contacts(.029)
			var inks=node.get_meta("contact_ink")
			check(inks.size()>=2,id+" both shells")
			for ink in inks:
				check(ink!=shared and ink.get_shader_parameter("hit_flash")>.32,id+" specific light")
				var tint:Color=ink.get_shader_parameter("hit_color")
				check((tint.g>tint.r)==repair,id+" restore vs damage")
			check(neighbor.material_override==shared and not world.building_nodes.W02.has_meta("contact_ink"),"neighbor")
			check(node.global_transform==frame and first.global_transform==fixed,id+" static socket")
			if id=="G01":check(is_equal_approx(node.get_node("Damaged/Left").position.x,-1.82),"gate stays open")
			if id=="core":check(is_equal_approx(node.get_node("Damaged/Clock").material_override.get_shader_parameter("dial").z,float(data.hp)/400.),"clock retains power")
			world._advance_contacts(.2)
			check(world.contacts.is_empty(),id+" contact retired")
			for ink in inks:check(ink.get_shader_parameter("hit_flash")==0.,id+" flash ended")
	world.free()

func first_person() -> void:
	var game:=Game.new()
	game.hurt_origin=Vector2.RIGHT
	game.hurt_direction_until=Time.get_ticks_msec()+750
	game.yaw=-PI/2.
	game._face_damage()
	check(game.hurt_direction.is_equal_approx(Vector2.UP),"incoming direction follows look")
	game._incoming(31.,4)
	var strength:=game.health_flash
	game.hurt_age=.13
	game._incoming(99.,4)
	check(strength>0. and game.health_flash==strength and game.hurt_age==.13,"one cue per incoming hit")
	game.self_id="local"
	game.player={"hitSeq":4}
	game._clear_hurt()
	game._event({"eventType":"Hit","entityId":"local","payload":{"hitSeq":4,"actorId":"remote","direction":{"x":1},"damage":11}})
	check(game.hurt_direction_until==0 and game.health_flash==0.,"do not replay a preceding life")
	game._incoming(12.,5,Vector3.LEFT)
	var horizon:int=game.hurt_direction_until
	var flash=game.health_flash
	var report={"eventType":"Hit","entityId":"local","payload":{"hitSeq":5,"actorId":"remote","direction":{"x":-1},"damage":12}}
	game._event(report)
	game._event(report)
	check(game.hurt_origin==Vector2.RIGHT and game.health_flash==flash and game.hurt_direction_until==horizon and game.hurt_event_seq==5,"snapshot first, duplicate receipts")
	game._clear_hurt()
	game.shake_enabled=false
	game._incoming(44.,6)
	check(game.hurt_kick==0. and game.hurt_direction_until==0 and game.health_flash>0.,"no shake")
	game.free()
	var camera:=Camera3D.new()
	root.add_child(camera)
	var view:=View.new()
	root.add_child(view)
	view.setup(camera)
	var glove:MeshInstance3D=view.hands[1].get_node("Watch_GloveR")
	for sample in [[100,"ALIVE",true,0.],[60,"ALIVE",true,1.],[25,"ALIVE",false,0.],[25,"ALIVE",true,0.],[56,"ALIVE",true,-1.],[0,"DOWNED",true,0.],[90,"ALIVE",true,0.],[12,"ALIVE",true,1.]]:
		view.set_context({"hp":sample[0],"maxHp":100,"lifeState":sample[1]},0.,Vector2.ZERO)
		view.animate(.016,0.,false,false,false,sample[2])
		check(glove.material_override.get_shader_parameter("glove_contact")==sample[3] and view.effects.is_empty(),"glove surface only at %s, got %s and %d debris" % [sample,glove.material_override.get_shader_parameter("glove_contact"),view.effects.size()])
	view.clear_effects()
	check(view.glove_light==0. and view.watch_damage==-1 and glove.material_override.get_shader_parameter("glove_contact")==0.,"no repair carried between lives")
	view.equip("carbine")
	for hp in [100,45,20]:
		view.set_context({"hp":hp,"maxHp":100},0.,Vector2.ZERO)
		view.animate(.04,0.,hp==45,hp==20,false,true)
		check(view.glove_light==0. and view.effects.is_empty(),"quiet when aiming or reloading")
	var spot:=Vector3(0.,1.,-3.)
	view.confirm_hit(spot,0,false,true,false,false,"who",{"protected":true})
	check(view.effects.is_empty() and view.hit_time==0.,"no false hit confirm")
	check(view._damage_text(.04)=="<0.1" and view._damage_text(.42)=="0.4","fractional damage")
	view.impact(spot,Vector3.UP,"creature","who")
	for k in 9:view.confirm_hit(spot,14,false,true,false,false,"who",{"definitionId":"crab"})
	check(view.effects.size()<=7 and view.surface_hits.has("who"),"pellet and contact coalescing")
	view._update_effects(1.5)
	check(view.effects.is_empty(),"no stale hit sprites")
	view.free()
	camera.free()

func gallery() -> void:
	var screen:=Gallery.new()
	root.add_child(screen)
	screen.set_process(false)
	var seq:=100
	for group in ["staff","heroes","bosses"]:
		var roster:Array=Night.Watch.STAFF if group=="staff" else Arena.HERO_ORDER if group=="heroes" else Gallery.BOSSES
		for id in roster:
			var action:="repair" if group=="staff" else "hit"
			seq+=1
			screen.accept({"view":group,"action":action,"selected":id,"stamp":seq})
			var a=screen.model.subject
			var size:Vector3=a.body.scale
			var badge:Vector3=a.global_position
			var first:=0.
			if group=="heroes":layers(a.wear,"gallery "+id)
			for k in 136:
				screen._process(1./60.)
				poses+=1
				check(a.body.scale.is_equal_approx(size) and a.global_position.is_equal_approx(badge),"gallery "+id+" rigid")
				if k==40:
					first=a.impact.sample().x
					check(first>.15 and a.impact.light()>0.,"gallery "+id+" timing")
					if group!="staff":check(a.wear.rank>0 and is_instance_valid(a.wear.debris),id+" chips")
				if k==133 and group!="staff":
					check(a.wear.rank==0 and not is_instance_valid(a.wear.debris),id+" restored")
			screen._process(1.53 if group=="staff" else .04)
			for k in 42:screen._process(1./60.)
			check(first*a.impact.sample().x<0.,id+" second side")
			seq+=1
			screen.accept({"view":group,"action":action,"selected":id,"slow":true,"stamp":seq})
			for k in 82:
				screen._process(1./60.)
				poses+=1
				check(a.body.scale.is_equal_approx(size),id+" slow rigid")
			check(screen.playback==.5 and absf(first-a.impact.sample().x)<.08,id+" half-speed contact")
			seq+=1
			screen.accept({"view":group,"action":"idle","selected":id,"stamp":seq})
			screen._process(.01)
			check(a.impact.light()==0. and not is_instance_valid(screen.effect),id+" switch clears contact")
			if group=="staff":check(a.watch_panels[0].get_meta("wear")==0,id+" switch restores pads")
			else:check(a.wear.rank==0 and not is_instance_valid(a.wear.debris),id+" switch restores intact")
	screen.free()

func arena() -> void:
	Night.present_survival(false)
	var game:=Arena.new()
	root.add_child(game)
	game.set_process(false)
	game.volume=0.
	var rows:=[]
	for id in Arena.HERO_ORDER:rows.append({"id":id,"kind":"hero","heroId":id})
	for species in ["archive","paper","crab","coffee","printer"]:
		rows.append({"id":"mob"+species,"kind":"monster","species":species})
	for kind in ["inhibitor","core","tower","ward"]:rows.append({"id":kind,"kind":kind})
	for role in ["runner","ranged","siege","super"]:
		rows.append({"id":role,"kind":"minion",role:true})
	rows.append({"id":"other","kind":"minion"})
	for i in rows.size():
		rows[i].merge({"x":-3.+float(i%6),"z":-3.+floorf(float(i)/6.),"angle":.25,"team":0 if i==0 else 1,
			"hp":600.,"maxHp":600.,"radius":.65,"action":"idle","shield":0.})
	var state:={"entities":rows,"selfId":rows[0].id,"team":0,"time":12.,"events":[]}
	game._accept_state(state)
	var now:=1
	for e in rows:
		var node:Node3D=game.visuals[e.id]
		var rig=node.get_node_or_null("Rig")
		if e.kind=="hero":layers(rig.wear,"match "+e.id)
		elif not rig and e.id!="other":layers(node.get_meta("wear"),e.id)
		if e.id=="other":continue
		var at:={"x":e.x,"z":e.z}
		var event:={"id":now,"time":state.time,"kind":"hit","source":rows[1].id if e.id==rows[0].id else rows[0].id,
			"target":e.id,"amount":0,"at":at,"style":"attack"}
		var before:int=game.labels.numbers.size()
		game._effect(event)
		check(game.labels.numbers.size()==before and (rig.impact.light()==0. if rig else not node.has_meta("response")),e.id+" shield")
		event.amount=261
		state.events=[event]
		e.hp=131.
		game._accept_state(state)
		game._accept_state(state)
		var origin:=node.transform
		game._process(.056)
		check(node.transform.is_equal_approx(origin),e.id+" anchor")
		if rig:
			check(rig.impact.light()>.45 and rig.wear.rank>0,e.id+" hit")
		else:
			var visual:MeshInstance3D=node.get_meta("surface")
			check(visual.material_override.get_shader_parameter("hit_flash")>0.,e.id+" tint")
			if e.kind=="minion":check(absf(visual.rotation.z)+absf(visual.rotation.x)>.017,e.id+" lean")
			else:check(visual.rotation.is_zero_approx(),e.id+" footing")
			if e.kind=="tower":
				game.map_view.reveal(node,1.)
				check(visual.material_override.shader==game.map_view.WINDOW and visual.material_override.get_shader_parameter("hit_flash")>0.,"aperture hit")
				game.map_view.reveal(null,1.)
				check(visual.material_override.shader==Night.PAINT and visual.material_override.get_shader_parameter("hit_flash")>0.,"opaque hit")
		var other=game.visuals.other.get_meta("surface")
		check(not other.has_meta("inks"),"no adjacent flash")
		state.time+=.42
		game._process(.42)
		check(game.effects.is_empty(),e.id+" sparks expire")
		if rig:check(rig.impact.light()==0.,e.id+" idle")
		else:check(node.get_meta("surface").material_override.get_shader_parameter("hit_flash")==0.,e.id+" neutral")
		e.hp=0.
		game._accept_state(state)
		e.hp=600.
		game._accept_state(state)
		var wear=rig.wear if rig else node.get_meta("wear")
		check(wear.rank==0 and not is_instance_valid(wear.debris),e.id+" new life")
		now+=1
	game._clear_combat()
	game.free()
