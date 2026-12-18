extends SceneTree
# Use the actual gameplay constructors and advance the live animation paths.
const Night=preload("res://nightshift/look.gd")
const Rig=preload("res://survival/actor.gd")
const World=preload("res://survival/world.gd")
const Hero=preload("res://moba/hero_rig.gd")
const Office=preload("res://survival/office_scene.gd")
const Tools=preload("res://survival/office_tools.gd")
const Magic=preload("res://nightshift/magic.gd")
const View=preload("res://moba/hero_fx.gd")
const Monsters=preload("res://survival/office_monsters.gd")
const Machines=preload("res://survival/office_bosses.gd")
const Prop=preload("res://survival/props.gd")
const Bolt=preload("res://survival/projectile_view.gd")
const Strike=preload("res://survival/enemy_strike.gd")
const Gallery=preload("res://nightshift/showcase.gd")
var problems: Array[String]=[]
var report:Dictionary={}
var used:Dictionary={}
var calls:=0
func check(condition:bool,context:String) -> void:
	calls+=1
	if not condition:
		print("FAIL ",context)
		problems.append(context)

func check_relief() -> void:
	var lamp:=DirectionalLight3D.new()
	var hold:=Node3D.new()
	root.add_child(hold)
	hold.add_child(lamp)
	Night.sun_quality(lamp)
	Magic.disc(hold,"tea",2.,Color.SKY_BLUE)
	var seal=hold.get_node("Seal")
	var size=seal.scale
	for step in [0,1,2,1,0]:
		Night.apply_pressure(root,step)
		check(lamp.shadow_enabled==(step==0 and not Night.lite),"Adaptive sun")
		check(root.msaa_3d==(Viewport.MSAA_2X if step==0 and Night.Grade.MSAA==2 else Viewport.MSAA_DISABLED),"Adaptive antialiasing")
		check(root.scaling_3d_scale<=Night.Grade.SCALE+.0001 and root.scaling_3d_scale>=.55,"Adaptive scaling")
		check(seal.visible and seal.scale==size,"Preserve skill warning")
		if not Night.lite:check(hold.get_node("Halo").visible==(step==0),"Adaptive halo")
	check(is_equal_approx(root.scaling_3d_scale,Night.Grade.SCALE),"Restore profile scale")
	hold.free()
	report.pressure_steps=5

func visit(parent:Node3D,context:String) -> void:
	for shape in parent.find_children("*","MeshInstance3D",true,false):
		var part:MeshInstance3D=shape
		check(part.mesh!=null and part.transform.is_finite(),context+"/"+str(part.name))
		if str(part.name).begins_with("NS_"):
			used[str(part.name).trim_prefix("NS_")]=true

func _initialize() -> void:
	create_timer(22.).timeout.connect(func():printerr("NIGHTSHIFT_QA timeout");quit(3))
	run.call_deferred()

func run() -> void:
	check(Night.active,"Visual profile required")
	# Exercise the shared base fixtures separately from the Watch overrides.
	Night.present_survival(false)
	report.tier=Night.Grade.ID
	report.grid_mm=Night.Grade.HEAD
	check(Night.Grade.HEAD=={"studio":16,"balanced":24,"light":32}.get(Night.Grade.ID),"Incorrect head grid")
	check_relief()
	for id in Night.PACKS:Night.prime(id)
	var parent:=Node3D.new()
	root.add_child(parent)
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	var moba:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json"))
	var ids:=["fisherman","crab","boss_crab","silverfish","eel"]+Monsters.KINDS+Machines.KINDS
	var far:=0
	var near_count:=0
	var far_count:=0
	var joints:=0
	var actions:=0
	for id in ids:
		var a=Rig.new()
		parent.add_child(a)
		a.setup(id,1)
		if id=="fisherman":check(a.joints.Head.has_node("Watch_barista__Face"),"Shared staff portrait")
		var stem:String="wild_"+id if Night.meshes.has("wild_"+id+"__Torso") or id=="eel" else id
		check(Night.meshes.has(stem+"__Torso") or id in ["eel","fisherman"],id+" needs a redesigned body")
		for variant in (["base","auditor","overload"] if id=="boss_crab" else ["base"]):
			for state in ["WINDUP","CHARGE","RECOVER","WEAK","CHASE"]:
				a.apply_state({"hp":100,"state":state,"weak":state=="WEAK","variantId":variant,"serverTime":.37,"attackTimeline":{"startedAt":0,"windup":.5}})
				for k in 4:a.animate(.04,Vector3(1.,0.,-.6))
				check(a.body.transform.is_finite(),id+"/"+state)
				actions+=1
		visit(a,id)
		for key in Night.meshes:
			if key.begins_with(stem+"__"):check(used.has(key),"Unmatched imported joint "+key)
		if id in Rig.ActorLodMesh.NORMAL_KINDS:
			check(a._far_visual!=null,id+" missing proxy")
			if a._far_visual:
				var low:ArrayMesh=a._far_visual.mesh
				check(low==Night.meshes["distant__"+id],id+" uses previous silhouette")
				check(low.get_surface_count()==1 and low.surface_get_array_index_len(0)>0,id+" proxy is a single indexed surface")
				var attributes:=low.surface_get_arrays(0)
				check(attributes[Mesh.ARRAY_TEX_UV]!=null and attributes[Mesh.ARRAY_COLOR]!=null,id+" proxy pigments")
				var total:=0
				for part in a._far_sources:
					check(str(part.name).begins_with("NS_"),id+" proxy source contains previous mesh")
					total+=part.mesh.surface_get_array_index_len(0)
					joints+=1
				check(low.surface_get_array_index_len(0)*2<total,id+" proxy geometry budget")
				near_count+=total/3
				far_count+=low.surface_get_array_index_len(0)/3
				a.set_visual_distance_squared(34.*34.)
				check(not a._far_visual.visible,id+" raised proxy early")
				a.set_visual_distance_squared(48.*48.)
				check(a._far_visual.visible and a._far_sources.all(func(x):return not x.visible),id+" shows two distance models")
				a.set_visual_distance_squared(34.*34.)
				check(a._far_visual.visible,id+" dropped proxy early")
				a.set_visual_distance_squared(3.)
				check(not a._far_visual.visible and a._far_sources.all(func(x):return x.visible),id+" missing close mesh")
				far+=1
				a.setup(id,0,true)
				check(a.details_pending,id+" missing deferred proxy")
				check(a.body.get_child(0).mesh==low and a.rig_material.shader==Night.PAINT,id+" incorrect delayed mesh")
				var own:ShaderMaterial=a.rig_material
				a.play_action("hit")
				check(a.finish_details(),id+" delayed setup failed")
				check(a.rig_material==own,id+" private material replaced")
				a.animate(.083,Vector3.ZERO)
				check(float(a.rig_material.get_shader_parameter("hit_flash"))>0.,id+" lost private hit flash")
		a.free()
	report.actors=ids.size()
	report.actor_poses=actions
	report.lod=far
	report.distance={"near":near_count,"far":far_count,"parts":joints}
	var detailed:=0
	var compact:=0
	for id in moba.heroes:
		var h=Hero.new()
		parent.add_child(h)
		h.setup(id,0,Color(str(moba.heroes[id].color)))
		check(h.j.has("Face")==(id not in ["guardian","courier","mechanic","custodian"]),id+" face or mask")
		check(h.j.size()==Hero.Bind.PARTS[id].size(),id+" missing pivot")
		check(h.forearms.size()==2 and h.shins.size()==2,id+" limb count")
		check(h.prop.get_parent()==h.forearms[1],id+" grip does not follow wrist")
		check(moba.heroes[id].skills.keys().size()==3 and moba.heroes[id].passiveName!="",id+" spell budget")
		var n:=0
		var gestures:Dictionary={}
		for combo in [1,2,3]:
			h.apply_state({"action":"attack","combo":combo,"actionSeq":combo,"actionAt":0.,"castWindup":moba.heroes[id].basic.wind},0.)
			var strike:Dictionary=h._sample("attack",float(moba.heroes[id].basic.wind))
			var wind:Dictionary=h._sample("attack",float(moba.heroes[id].basic.wind)*.63)
			var recover:Dictionary=h._sample("attack",float(moba.heroes[id].basic.wind)+float(moba.heroes[id].basic.recovery)*.44)
			check(not strike.is_empty() and wind!=strike and recover!=strike,id+" basic phases "+str(combo))
			gestures[JSON.stringify(strike)]=true
		check(gestures.size()>1,id+" different swings")
		for key in ["q","e","r"]:
			var windup:=float(moba.heroes[id].skills[key].windup)
			for f in range(28):
				h.apply_state({"action":"cast_"+key,"castWindup":windup,"actionAt":n*1.55},n*1.55+f*.047)
				h.animate(.047,Vector3(1.,0.,2.))
				check(h.head.transform.is_finite() and h.torso.transform.is_finite() and h.body.scale.y>.66,id+" "+key+" "+str(f))
			n+=1
		var states:=[h.stun_root,h.silence_mark,h.ink_root,h.root_mark,h.buff_root,h.shield_root]
		h.apply_state({"stunned":true,"silenced":true,"inkStacks":1,"rooted":true,"ult":true,"shield":12.},9.)
		h.animate(.02,Vector3.ZERO)
		check(states.all(func(tr):return tr.visible),id+" missing status")
		check(h.ink_root.get_child(0).visible and not h.ink_root.get_child(1).visible,id+" number of ink marks")
		h.apply_state({},10.)
		h.animate(.02,Vector3.ZERO)
		check(states.all(func(tr):return not tr.visible),id+" stale status")
		visit(h,id)
		for key in Night.meshes:
			if key.begins_with(id+"__"):check(used.has(key),"Unmatched hero joint "+key)
		var low=Hero.new()
		parent.add_child(low)
		low.overview=true
		low.setup(id,0,Color(str(moba.heroes[id].color)))
		check(low.j.keys()==h.j.keys(),id+" arena and podium joints")
		check(low.forearms.size()==2 and low.shins.size()==2,id+" arena joint count")
		for key in ["q","e","r"]:
			low.apply_state({"action":"cast_"+key,"castWindup":.21,"actionAt":1.},1.19)
			low.animate(.017,Vector3.FORWARD)
			check(low.head.transform.is_finite() and low.prop.get_parent()==low.forearms[1],id+" arena "+key)
		visit(low,"squad_"+id)
		for key in Night.meshes:
			if key.begins_with(id+"__"):
				var name:String="squad_"+key
				check(used.has(name), "Unmatched arena joint "+name)
				detailed+=Night.meshes[key].surface_get_array_index_len(0)/3
				compact+=Night.meshes[name].surface_get_array_index_len(0)/3
		h.free()
		low.free()
	check(compact>0 and compact*3<detailed,"arena geometry budget")
	report.heroes={"portrait":detailed,"overview":compact}
	report.hero_casts=moba.heroes.size()*3
	report.basic_tracks=moba.heroes.size()*3
	for mode in Magic.MODES:
		for side in [true,false]:
			var fx:=Node3D.new()
			parent.add_child(fx)
			Magic.disc(fx,mode,4.5,Color("e3ccfc"),side)
			var seal=fx.get_node("Seal")
			check(is_equal_approx(seal.scale.x*seal.mesh.size.x/2.,4.5),mode+" radius")
			check(bool(seal.material_override.get_shader_parameter("hostile"))==side,mode+" warning")
			check(not Night.lite or not fx.has_node("Halo"),mode+" light profile")
			Magic.advance(fx,.73)
			var time:=float(seal.material_override.get_shader_parameter("phase"))
			check(is_equal_approx(time,.0 if Magic.MODES.find(mode)<4 else .73),mode+" phase isolation")
			fx.free()
	report.areas=Magic.MODES.size()*2
	var world=World.new()
	parent.add_child(world)
	world.setup(config)
	var gate:Node3D
	for slot in world.building_slots():
		if slot.kind=="gate":
			gate=world.building_nodes[slot.id]
			var record:Dictionary=slot.duplicate()
			for hp in [400,100,0]:
				for opened in [true,false]:
					record.merge({"definitionId":"gate","hp":hp,"maxHp":400,"gateOpen":opened},true)
					world.sync_buildings([record])
					check(gate.get_node("Intact").visible==(hp>200),"Intact gate visibility")
					check(gate.get_node("Damaged").visible==(hp>0 and hp<=200),"Damaged gate visibility")
					for group in ["Intact","Damaged"]:
						var door=gate.get_node(group+"/Left")
						check(is_equal_approx(door.position.x,-1.82 if opened else -.60),"Sliding gate offset")
	check(gate!=null,"No gate in fixture")
	var shelf=world.building_nodes["W03"]
	var files=shelf.get_node("Intact/NS_fixtures__Files")
	for hp_value in [0,130,400]:
		world.sync_buildings([{"id":"W03","kind":"wall","hp":hp_value,"maxHp":400}])
		check(files.is_visible_in_tree()==(hp_value>200),"Stale fixture on broken wall")
	for hp_value in [1500,667,91,0,1500]:
		var core=world.building_nodes.core
		world.sync_buildings([{"id":"core","kind":"core","hp":hp_value,"maxHp":1500}])
		check(core.get_node("Damaged").visible==(hp_value>0 and hp_value<751),"Clock warning")
		for minutes in [0,495,720,1170,1365]:
			world.set_clock(float(minutes)/1440.)
			for k in ["Intact/Clock","Damaged/Clock"]:
				var v:Vector3=core.get_node(k).material_override.get_shader_parameter("dial")
				check(is_equal_approx(v.z,hp_value/1500.),"Clock durability")
				check(absf(angle_difference(v.x,float(minutes%720)*TAU/720.))<.0001,"Hour hand")
				check(absf(angle_difference(v.y,float(minutes%60)*TAU/60.))<.0001,"Minute hand")
	report.clock_states=25
	visit(world,"world")
	world.free()
	for id in Tools.AimProfile.GUNS+["knife"]+Tools.QUICK_IDS+Tools.ROD_IDS:
		var item:=Node3D.new()
		parent.add_child(item)
		if id in Tools.NEW_RODS:Tools.build_rod(item,id)
		elif id.begins_with("rod"):Tools.build_long_rod(item,id,.52)
		else:Tools.build(item,id)
		if id in Tools.AimProfile.GUNS:
			check(item.has_node("Muzzle") and item.has_node("Magazine"),id+" missing marker")
			for i in 10:Tools.animate_tool(item,id,.03,true,i*.18)
		visit(item,id)
		item.free()
	report.handheld=Tools.AimProfile.GUNS.size()+1+Tools.QUICK_IDS.size()+Tools.ROD_IDS.size()
	inspect_objects(parent)
	check_badges()
	await inspect_gallery(parent)
	parent.free()
	report.meshes=Night.meshes.size()
	report.problems=problems
	report.checks=calls
	report.lite=Night.lite
	print("NIGHTSHIFT_QA ",JSON.stringify(report))
	quit(0 if problems.is_empty() else 1)


func inspect_objects(parent:Node3D) -> void:
	var count:=0
	var pair:=[]
	for mesh_id in Night.meshes:
		if not mesh_id.begins_with("cover_"):continue
		var k:String=mesh_id.get_slice("__",0).trim_prefix("cover_")
		var status:String=mesh_id.get_slice("__",1)
		var prop=Prop.new()
		parent.add_child(prop)
		var record:={"id":"trial"+str(count),"kind":k,"x":.0,"y":.0,"z":.0,"hp":100,"maxHp":100,"yaw":.47,"size":{"x":1.23,"y":1.06,"z":.77}}
		prop.setup(record)
		var body=prop.find_children("*","StaticBody3D",false,false)[0]
		var shape=body.get_child(0)
		var original:Mesh=prop.mesh_instance.mesh
		record.merge({"hp":30 if status=="damaged" else 100,"armed":status=="armed","opened":status=="open"},true)
		prop.apply_state(record)
		check(prop.mesh_instance.mesh==Night.meshes[mesh_id],mesh_id+" state")
		check(is_equal_approx(float(prop.material.get_shader_parameter("wear")),1. if status=="damaged" else 0.),mesh_id+" wear")
		check(prop.mesh_instance.scale==Vector3(1.23,1.06,.77),mesh_id+" dimensions")
		check(is_instance_valid(body) and body.get_meta("destructible_id")==record.id and body.get_child(0)==shape,mesh_id+" collision")
		record.merge({"hp":100,"armed":false,"opened":false},true)
		prop.apply_state(record)
		check(prop.mesh_instance.mesh==original,mesh_id+" reset")
		if pair.size()<2:pair.append(prop)
		else:prop.free()
		count+=1
	check(count==23,"Expected 23 prop states")
	check(pair[0].material!=pair[1].material,"Props share a hit flash material")
	for prop in pair:prop.free()
	report.prop_states=count
	var bolt=Bolt.new()
	parent.add_child(bolt)
	var glints:=0
	for id in ["slow_bolt","paper_bolt","archive_spread","power_bolt","electric_bolt"]:
		bolt.reset()
		bolt.push_sample({"x":1.,"y":1.,"z":.25,"definitionId":id,"vx":5.},10.)
		bolt.push_sample({"x":2.,"y":1.,"z":.25,"vx":5.},10.2)
		check(bolt.visual.mesh==Night.meshes["glint__"+id],id+" mesh")
		check(is_equal_approx(bolt.position.x,1.),id+" unadvanced sample")
		bolt.advance(.1)
		check(bolt.sample_count()==2 and is_equal_approx(bolt.position.x,1.5),id+" interpolation")
		bolt.advance(.4,true)
		check(bolt.visible and is_equal_approx(bolt.position.x,1.5),id+" pause")
		bolt.advance(.3)
		check(not bolt.visible and is_equal_approx(bolt.position.x,2.),id+" stale")
		bolt.finish(Vector3.ZERO)
		check(bolt.sample_count()==0 and not bolt.visible,id+" cleanup")
		glints+=1
	bolt.free()
	report.glints=glints
	for i in 2:
		var hit=Strike.new()
		parent.add_child(hit)
		var mark:={"x":.0,"y":.0,"z":.0,"radius":.91,"shape":"circle" if i==0 else "marks","points":[{"x":1.,"z":0.},{"x":.0,"z":1.},{"x":-1.,"z":0.}]}
		hit.setup({"attackKind":"stamp_marks" if i else "slam","zone":mark})
		check(hit.get_child_count()==1+2*i,"Strike placement")
		check(hit.advance(.12),"Strike not displayed")
		for child in hit.get_children():
			check(child.has_node("Seal") and child.has_node("Spark"),"Missing layered impact")
			check(is_equal_approx(child.get_node("Seal").scale.x,.91),"Impact radius")
		check(not hit.advance(2.),"Strike should expire")
		hit.free()
	for key in Magic.FLIGHTS:
		for edge in [Color("62c1e2"),Color("ed967c")]:
			var projectile:=Node3D.new()
			parent.add_child(projectile)
			check(View.projectile(projectile,key,.48,edge),key+" missing spell")
			check(not projectile.has_node("Rope"),key+" unwanted tether")
			if View.FALLBACK.has(key):check(projectile.has_meta("motif"),key+" missing garden shot")
			else:check(projectile.has_node("NS_sign__"+str(Magic.FLIGHTS[key])),key+" missing body")
			visit(projectile,key)
			projectile.free()
	report.spell_checks=Magic.FLIGHTS.size()*2
	View.warm()
	for key in View.frames:
		var layer:=Node3D.new()
		parent.add_child(layer)
		check(View.mount(layer,key),key+" mount")
		var active:=0
		for i in 10:
			View.sample(layer,i*.1)
			for m in layer.get_meta("groups"):
				if not m or m.visible_instance_count==0:continue
				active+=m.visible_instance_count
				check(m.get_instance_transform(0).is_finite(),key+" invalid effect matrix")
		check(active>0,key+" empty effect")
		layer.free()
	report.batches=View.frames.size()

func check_badges() -> void:
	var labels=preload("res://moba/labels.gd").new()
	labels.size=Vector2(1440,900)
	labels.self_id="mine"
	labels.selected="chosen"
	labels.states={"hero":{"kind":"hero"},"minion":{"kind":"minion"}}
	var reserve:Array[Rect2]=[]
	var p:=Vector2(620,420)
	var mine:Rect2=labels._place(reserve,p,72.,true)
	var rival:Rect2=labels._place(reserve,p,92.,true)
	check(labels._priority("mine")<labels._priority("chosen"),"Owner priority")
	check(labels._priority("chosen")<labels._priority("hero"),"Target priority")
	check(labels._priority("hero")<labels._priority("minion"),"Label priority")
	check(not mine.intersects(rival) and rival.has_area(),"Stacked labels")
	check(not labels._place(reserve,p,80.,false).has_area(),"Tower over hero")
	check(labels._place(reserve,Vector2(1430,300),120.,true).end.x<=1440.,"Right label boundary")
	check(labels._place(reserve,Vector2(3,300),110.,true).position.x>=0.,"Left label boundary")
	check(labels._caption({"kind":"hero","name":"Long name","level":2,"heroId":"lecturer","bot":true})=="2 · 讲师","Hero caption")
	var plates:Array[Rect2]=[Rect2(615,390,80,32)]
	var p1:Vector2=labels._clear_plate(p,16.,22.,-1.,plates)
	var p2:Vector2=labels._clear_plate(Vector2(692,420),16.,22.,1.,plates)
	check(p1.x<=599. and p1.y==420.,"Incoming cue clears the left of a plate")
	check(p2.x>=711. and p2.y==420.,"Outgoing cue clears the right of a plate")
	check(labels._clear_plate(p2,16.,22.,1.,plates)==p2,"Cues stay at rest once clear")
	plates[0]=Rect2(1345,390,90,32)
	check(labels._clear_plate(Vector2(1415,420),16.,22.,1.,plates).y<385.,"Right edge escape")
	var group:Array[Rect2]=[]
	var heads:Array[Vector2]=[Vector2(717,402),Vector2(727,456),Vector2(706,368),Vector2(835,394),Vector2(825,316),Vector2(805,378)]
	for q in heads:group.append(Rect2(q+Vector2(-26,9),Vector2(52,59)))
	for q in heads:
		var slot:Rect2=labels._tight_plate(group,q,q.x<740)
		check(slot.has_area() and slot.get_center().distance_to(q)<=115,"Crowded bar stays near its owner")
		for i in range(group.size()-1):
			check(not slot.intersects(group[i]),"Crowded bars avoid heroes, shields and other bars")
	labels.free()
	report.badges=12

func inspect_gallery(parent:Node3D) -> void:
	var screen=Gallery.new()
	parent.add_child(screen)
	screen.set_process(false)
	var n:=0
	for id in screen.heroes:
		for action in ["run","attack","q","e","r","chain"]:
			var key:String=id+action
			if action!="run":
				check(screen.rehearsals[id].has(action),"Missing "+key)
			screen.accept({"view":"heroes","selected":id,"action":action,"stamp":n})
			var appeared:=false
			for i in (132 if action=="chain" else 76):
				screen._process(.051)
				if is_instance_valid(screen.effect):
					for m in screen.effect.get_children():
						if m.visible and m.name.begins_with("Beat") and m.get_child_count()>0:appeared=true
			check(appeared==(action!="run"),"Preview "+key)
			n+=1
			await process_frame
	screen.accept({"view":"heroes","selected":"lecturer","closeup":true,"stamp":-8})
	screen._process(.05)
	check(screen.cam.projection==Camera3D.PROJECTION_ORTHOGONAL and screen.cam.size<1.61, "Detail view")
	screen.accept({"view":"heroes","selected":"lecturer","closeup":false,"stamp":-9})
	screen._process(.05)
	check(screen.cam.projection==Camera3D.PROJECTION_PERSPECTIVE, "Framing reset")
	for id in Night.Watch.STAFF:
		screen.accept({"view":"staff","selected":id,"action":"repair","stamp":n})
		screen._process(.77)
		var staff=screen.model.subject
		check(Night.watch and staff.joints.Head.has_node("Watch_"+id+"__Face"),id+" Watch uniform")
		check(staff.watch_panels.size()>0 and staff.watch_panels[0].mesh==Night.Watch.pieces.Pad2,id+" Watch damage")
		screen._process(2.5)
		check(staff.watch_panels[0].mesh==Night.Watch.pieces.Pad0,id+" Watch repair")
		n+=1
	for id in Gallery.BOSSES:
		screen.accept({"view":"bosses","selected":id,"action":"windup","stamp":n})
		check(Night.watch and screen.model.subject.rig_material.shader==Night.Watch.SURFACE,id+" boss surface")
		var strike:=false
		for i in 68:
			screen._process(.05)
			if is_instance_valid(screen.effect):strike=true
		check(strike,"Boss strike "+id)
		n+=1
		await process_frame
	for mode in ["camp","arena","heroes"]:
		screen.accept({"view":mode,"selected":"lecturer","action":"cast" if mode=="arena" else "cycle","stamp":n})
		check(Night.watch==(mode=="camp"),mode+" scene materials")
		if mode=="camp":check(screen.world.building_nodes.W03.has_node("Intact/Watch_Trim1"),"Watch camp")
		for i in 84:screen._process(.05)
		n+=1
		if mode=="arena":
			await check_guides(screen.arena)
			check(screen.actors.size()==10 and screen.runners.size()==24,"Arena population")
			for member in screen.actors:
				check(member.get_node("Rig").overview,"Arena uses full portrait geometry")
			check(screen.arena.zone_nodes.size()==4 and screen.arena.projectile_nodes.size()==6,"Arena effects")
			for j in [0,6,10,16]:
				check(screen.runners[j].has_node("NS_league__"+str({0:"carrier",6:"chief",10:"runner",16:"glider"}[j])),"Minion "+str(j))
			screen.accept({"view":mode,"action":"run","stamp":-10})
			screen._process(.015)
			check(screen.arena.zone_nodes.is_empty() and screen.arena.projectile_nodes.is_empty(),"Lingering visual")
			check_flight(screen.arena)
		await process_frame
	screen.free()
	report.gallery_scenarios=n

func check_guides(scene) -> void:
	scene.self_id="model"
	scene.entities={"model":{"x":.0,"z":.0,"kind":"hero","hp":800.},"chosen":{"x":1.1,"z":.0,"kind":"hero","hp":420.}}
	scene.mouse_world=Vector3(30.,0.,-40.)
	scene.blocked_input=false
	scene.selected="chosen"
	var total:=0
	for hero in scene.config.heroes:
		scene.snapshot={"self":{"heroId":hero}}
		for key in ["q","e","r"]:
			var def:Dictionary=scene._skill_data(key)
			var reach:=float(def.range)
			var code:String=hero+key
			scene._set_aim(key,true)
			scene._update_aim()
			var cursor:Node3D=scene.aim_cursor
			var invisible_buff:=str(def.shape)=="self" and float(def.width)<=2.
			check(cursor.visible!=invisible_buff and cursor.get_child_count()==1,code+" single guide")
			var first:MeshInstance3D=cursor.get_child(0)
			check(first.mesh is PlaneMesh and first.scale.x>0 and first.scale.z>0,code+" feathered pool")
			var kind:int=first.material_override.get_shader_parameter("kind")
			check(int(kind) in [0,1,2],code+" invalid aim shader")
			if str(def.target) in ["ally","enemy"]:
				check(is_equal_approx(cursor.position.x,1.1),code+" selected target")
			elif str(def.shape) in ["dash","place","leap","sweep"]:
				check(is_equal_approx(cursor.position.length(),reach),code+" landing")
			elif str(def.shape)=="dir" and reach>float(def.width)*2.31:
				check(first.scale.z<reach*.4 and cursor.position.length()>reach*.65,code+" no rail")
			scene._set_aim(key,false)
			scene._update_aim()
			check(not cursor.visible,code+" no idle drawing")
			scene._set_aim("")
			check(not cursor.visible and cursor.get_child_count()==0,code+" stale guide")
			total+=1
			await process_frame
	report.aim_previews=total

func check_flight(scene) -> void:
	var shot:={"id":"arrow","x":0.,"z":0.,"dx":1.,"dz":0.,"team":0,"kind":"arrow","speed":30.,"remaining":2.1,"endAt":4.}
	var zone:={"id":"plate","kind":"traps","x":1.,"z":2.,"startAt":.7,"endAt":1.62}
	scene.snapshot={"time":1.}
	scene.elapsed=1.
	scene.snapshot_age=.04
	scene._sync_projectiles([shot])
	scene._sync_zones([zone])
	scene.elapsed=1.04
	scene._advance_visuals(.04)
	check(scene.projectile_nodes.size()==1 and is_equal_approx(scene.projectile_nodes.arrow.position.x,1.2),"Snapshot flight")
	scene.elapsed=1.09
	scene.snapshot_age=.09
	scene._advance_visuals(.05)
	check(scene.projectile_nodes.is_empty() and scene.zone_nodes.size()==1,"No overshoot during packet loss")
	scene.elapsed=1.63
	scene._advance_visuals(.54)
	check(scene.zone_nodes.is_empty(),"No zone past expiry")
	scene._sync_projectiles([shot])
	scene._sync_zones([zone])
	scene._batch("film",Vector3.ZERO,Vector3.RIGHT,Vector3.RIGHT,.55,.12,"film")
	scene.marker.show()
	scene._reset_transport()
	check(scene.zone_nodes.is_empty() and scene.projectile_nodes.is_empty() and scene.effects.is_empty() and not scene.marker.visible,"Handoff visual reset")
	shot.remaining=1.11e-16
	scene._sync_projectiles([shot])
	check(scene.projectile_nodes.is_empty(),"Spent arrow")
	shot.remaining=2.1
	shot.endAt=1.002
	scene._sync_projectiles([shot])
	scene.elapsed+=.01
	scene._advance_visuals(.01)
	check(scene.projectile_nodes.is_empty(),"Lifetime wins over remaining distance")
