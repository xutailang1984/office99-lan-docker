extends SceneTree
# Fixed step capture in the actual compatibility renderer. Each setup uses
# the shipped world, original character skeletons, first-person view and FX.
const Night=preload("res://nightshift/look.gd")
const Style=preload("res://nightshift/scenery.gd")
const World=preload("res://survival/world.gd")
const Rig=preload("res://survival/actor.gd")
const Hands=preload("res://survival/interaction_view.gd")
const Props=preload("res://survival/props.gd")
const Studs=preload("res://watch/burst.gd")
const Outing=preload("res://survival/exploration_view.gd")
const STEP:=1./30.
const CUTS:=12
const Fishing=preload("res://survival/fishing_water.gd")
const FRAMES:=144
var level
var stage:SubViewport
var cam:Camera3D
var view
var root3:Node3D
var actors:Node3D
var score:=[]
var actors_by_id:={}
var props:=[]
var target:String
var capture:=false
var tackle:Node3D
var line_test:Angler
var frame:int
var pose:int
var shot:int
var travel:float
var time:float
var out_size:=Vector2i(1920,1080)
var portraits:=false
var screen:TextureRect
func _initialize() -> void:
	target=OS.get_environment("OFFICE99_STUDY")
	if target.is_empty() or not target.is_absolute_path():
		quit(2)
		return
	var options:=OS.get_cmdline_user_args()
	capture="--film" in options
	portraits="--portraits" in options
	if "--draft" in options:out_size=Vector2i(960,540)
	DirAccess.make_dir_recursive_absolute(target)
	root.content_scale_mode=Window.CONTENT_SCALE_MODE_DISABLED
	root.size=Vector2i(544,306)
	root.title="Office99   /   办公守夜"
	stage=SubViewport.new()
	stage.size=out_size
	Night.quality(stage)
	stage.msaa_3d=Viewport.MSAA_4X
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	stage.own_world_3d=true
	root.add_child(stage)
	screen=TextureRect.new()
	screen.texture=stage.get_texture()
	screen.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	screen.size=root.size
	root.add_child(screen)
	start.call_deferred()

func lens(at:Vector3,focus:Vector3,width:float) -> void:
	cam.position=at
	cam.fov=width
	cam.look_at(focus,Vector3.UP)

func crew(id:String,role:String,x:float,z:float,yaw:float=PI,tone:int=0,tool:String="") -> Node3D:
	var a=Rig.new()
	actors.add_child(a)
	a.setup(role,tone)
	Style.foot_shadow(a,role)
	a.position=Vector3(x,level.ground_height(x,z),z)
	a.rotation.y=yaw
	a.apply_state({"hp":100,"maxHp":100,"grounded":true,"state":"CHASE","heldDefinitionId":tool})
	actors_by_id[id]=a
	for i in 5:a.animate(STEP,Vector3.ZERO)
	return a

func obj(kind:String,x:float,z:float,w:float,h:float,d:float,angle:=0.) -> void:
	var box=Props.new()
	actors.add_child(box)
	var record:={"kind":kind,"id":"d"+str(props.size()),"x":x,"y":level.ground_height(x,z),"z":z,"size":{"x":w,"y":h,"z":d},"yaw":angle,"hp":100.,"maxHp":100.}
	box.setup(record)
	props.append([box,record])

func update(index:int,hp:float,opened:bool=false) -> void:
	var data:Dictionary=props[index][1]
	data.hp=hp
	data.opened=opened
	props[index][0].apply_state(data)

func gate(open:bool,hp:=400) -> void:
	level.sync_buildings([{"id":"G01","kind":"gate","definitionId":"gate","x":1.5,"y":5.,"z":6.,"yaw":PI,"hp":hp,"maxHp":400,"gateOpen":open}])

func wall(hp:int) -> void:
	level.sync_buildings([{"id":"W10","kind":"wall","definitionId":"wall","x":-1.5,"y":5.,"z":6.,"hp":hp,"maxHp":400}])

func clear() -> void:
	if actors:actors.free()
	actors=Node3D.new()
	root3.add_child(actors)
	actors_by_id.clear()
	props.clear()
	view.context={}
	view.watch_damage=-1
	view.clear_effects()
	view.equip("carbine")
	view.recoil=0.
	view.watch_work=0.
	view.aim_blend=0.
	view.rig.rotation=Vector3.ZERO
	view.rig.position=Vector3.ZERO
	view.rig.visible=false
	view.context={"hp":100}
	view.equip_time=0.
	level.set_tide(0.,"DAY")
	level.set_clock(.421)
	gate(true)
	wall(400)
	for label in get_nodes_in_group("tidal_world_hint"):
		label.modulate.a=0.
		label.outline_modulate.a=0.

func save_still(name:String,web:=false) -> void:
	for j in 3:await RenderingServer.frame_post_draw
	var im:=stage.get_texture().get_image()
	if im.save_png(target.path_join(name+".png"))!=OK:
		quit(4)
		return
	if web:im.save_webp(target.path_join(name+".webp"),true,.92)
	print("STILL ",name)

func covers() -> void:
	clear()
	for idx in 4:
		var x:float=[-2.02,-.79,.76,2.03][idx]
		var z:float=[2.46,2.9,2.91,2.47][idx]
		var who=crew(str(idx),"fisherman",x,z,PI+x*.18,idx,["rod_magnet","carbine","coffee_flask","repair_kit"][idx])
		who.clock=idx
		who.stride=idx*.9
		for j in 12:who.animate(STEP,Vector3.ZERO)
	lens(Vector3(.04,6.16,5.51),Vector3(0.,6.19,2.5),53.)
	gate(true)
	for t in [.42,.736,.884]:
		level.set_clock(t)
		await save_still("team"+str(roundi(t*100)),true)
	for idx in 4:
		var who=actors_by_id[str(idx)]
		who.position.z-=.50
		who.position.x*=.87
		who.rotation.y=PI+who.position.x*.195
	lens(Vector3(.06,6.01,5.63),Vector3(0,6.37,2.5),53.)
	await save_still("nightshift",true)
	for idx in 4:
		var who=actors_by_id[str(idx)]
		who.rotation.y=PI-who.position.x*.187
		who.position.z+=absf(who.position.x)*.20
		who.apply_state({"hp":100,"grounded":true,"heldDefinitionId":["repair_kit","carbine","coffee_flask","rod_light"][idx]})
		for j in 10:who.animate(STEP,Vector3.ZERO)
	lens(Vector3(.02,6.17,5.65),Vector3(.0,6.32,2.48),54.)
	level.set_clock(.74)
	await save_still("doorbell",true)
	level.set_clock(.886)
	await save_still("lastlight",true)
	clear()
	crew("host","fisherman",-.77,3.38,2.76,1,"coffee_flask")
	crew("assist","fisherman",-1.76,2.18,2.66,2,"rod_pro")
	lens(Vector3(.34,6.55,5.23),Vector3(-.46,6.24,1.4),64.)
	level.set_clock(.832)
	for v in [100,57,18,42,89]:
		view.set_context({"hp":v},0.,Vector2.ZERO)
		for j in 21:view.animate(STEP,0.,false,false,false,true)
		await save_still("glove"+str(v),v==100)
	clear()
	crew("clock","fisherman",.18,11.46,PI+.3,0,"carbine")
	crew("host","fisherman",1.87,10.65,PI+.37,1,"rod_magnet")
	crew("payer","fisherman",-1.45,11.05,PI-.42,2,"coffee_flask")
	crew("guard","fisherman",3.45,10.38,PI+.47,3,"repair_kit")
	level.set_clock(.749)
	lens(Vector3(.38,5.93,15.3),Vector3(.65,6.3,10.65),43.)
	await save_still("sunset",true)
	level.set_clock(.887)
	await save_still("arrival",true)

func start() -> void:
	root3=Node3D.new()
	stage.add_child(root3)
	level=World.new()
	root3.add_child(level)
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	level.setup(config)
	cam=Camera3D.new()
	root3.add_child(cam)
	cam.near=.05
	cam.far=300
	cam.make_current()
	view=Hands.new()
	root3.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	lens(Vector3(2,6.58,4.83),Vector3(0.,6.5,-.2),76.)
	for j in 8: await RenderingServer.frame_post_draw
	if "--plan" in OS.get_cmdline_user_args():
		await corners()
	elif portraits:
		await covers()
	else: await shots()
	root3.free()
	screen.free()
	stage.free()
	await process_frame
	quit(0)

class Angler:
	var view
	var world
	var config:Dictionary
	var state:={"waterY":2.75}
	var local_pos:Vector3
	var self_id:="f"
	var actors:={}
	var events:Array=[]
	func _v(data:Dictionary)->Vector3:return Vector3(data.x,0,data.z)
	func _audibility(_id:String)->float:return 0.
	func _cue(id:String,gain:float)->void:events.append([id,gain])

func cue(key:String,level_db:=-8.,pan:=0.) -> void:
	score.append([frame,key,level_db,pan])

func foot(every:int,count:int,key:="step",offset:=0) -> void:
	if pose>=offset and pose<offset+count*every and (pose-offset)%every==0:
		cue(key,-13.56,.2 if (pose-offset)%(every*2)==0 else -.2)

func shots() -> void:
	var first:=Time.get_ticks_msec()
	build_titles()
	for index in CUTS:
		shot=index
		clear()
		setup_take()
		for n in FRAMES:
			pose=n
			frame=index*FRAMES+pose
			time=float(n)*STEP
			travel=smoothstep(0.,float(FRAMES-1),n)
			take()
			thin_title()
			if not capture and n not in [7,66,110,136]:continue
			await RenderingServer.frame_post_draw
			var im:=stage.get_texture().get_image()
			var result:int
			if capture:result=im.save_jpg(target.path_join("%05d.jpg"%frame),.967)
			else:result=im.save_png(target.path_join("take-%02d-%03d.png"%[shot,n]))
			if result!=OK:
				printerr("CAPTURE WRITE ERROR ",result," ",frame)
				quit(4)
				return
		print(Time.get_datetime_string_from_system(true)," TAKE ",index+1,"/",CUTS," elapsed_ms ",Time.get_ticks_msec()-first," frame ",frame," events ",score.size())
	var file:=FileAccess.open(target.path_join("cue.json"),FileAccess.WRITE)
	file.store_string(JSON.stringify({"beats":100,"fps":30,"frames":FRAMES*CUTS,"events":score,"capture":capture},"\t"))
	file.close()
	print("REEL OK ",Time.get_ticks_msec()-first)

func corners() -> void:
	clear()
	var setup:=[
		[Vector3(5.,26.,24.),Vector3(1.,4.,5.),54.,.57],
		[Vector3(1.24,6.54,7.4),Vector3(.6,5.88,22.),73.,.49],
		[Vector3(7.4,6.58,9.3),Vector3(19.,5.52,5.8),75.,.57],
		[Vector3(-10.,6.58,-9.48),Vector3(-28.,5.82,-24.),74.,.7],
		[Vector3(19.,6.57,-17.),Vector3(43.,5.,-31.),63.,.47],
		[Vector3(24.,6.57,-20.),Vector3(46.,5.,-33.),60.,.83],
		[Vector3(57.,2.67,48.),Vector3(62.,4.,37.),68.,.52],
		[Vector3(64.,2.67,-38.),Vector3(68.,5.,-49.),64.,.56],
		[Vector3(-50.,2.64,-26.),Vector3(-57.,4.,-37.),72.,.58],
		[Vector3(-32.4,6.65,1.83),Vector3(-43.2,3.4,-1.2),72.,.47],
		[Vector3(1.,6.6,25.),Vector3(0.,6.5,5.),66.,.716],
		[Vector3(-15.3,7.15,13.2),Vector3(-28.,8.,20.),68.,.64]]
	for j in setup.size():
		var item:Array=setup[j]
		lens(item[0],item[1],item[2])
		level.set_clock(item[3])
		if j==9:level.set_tide(2.75,"RETURN")
		elif j==10:level.set_tide(.0,"DAY")
		view.equip("rod_magnet" if j==9 else "carbine")
		for k in 20:view.animate(STEP,0.,false,false,false,j!=0)
		await save_still("map%02d"%j)

func setup_take() -> void:
	view.clock=.12
	view.stride=.26
	view.watch_run=0.
	view.enemy_strike_seen.clear()
	view.hit_time=0.
	view.reload_active=false
	match shot:
		0:
			crew("runner","fisherman",1.55,4.8,PI,0,"carbine")
			crew("post","fisherman",4.07,7.45,PI+.68,2,"coffee_flask")
		1:
			crew("host","fisherman",-.87,2.89,2.77,1,"coffee_flask")
			crew("staff","fisherman",-2.26,2.13,2.8,3,"repair_kit")
		2:
			crew("run","fisherman",10.54,7.,-PI*.5,2,"carbine")
		3:
			level.set_tide(2.75,"RETURN")
			view.equip("rod_magnet")
			line_test=Angler.new()
			line_test.world=level
			line_test.config=level.config
			line_test.view=view
			tackle=Fishing.create(view)
			actors.add_child(tackle)
			tackle.hide()
		4:
			obj("archive_cabinet",60.88,38.6,1.72,2.02,1.12,PI)
			obj("supply_locker",58.73,38.53,1.54,1.97,1.12,PI)
			obj("punch_clock",63.14,38.42,1.48,1.77,.87,PI-.21)
			crew("worker","fisherman",59.02,40.25,2.55,3,"carbine")
		5:
			obj("crate",62.04,38.21,1.42,1.39,1.44,PI+.24)
			obj("copier_shell",58.63,36.61,1.63,1.58,1.36,PI+.37)
			obj("barrel",65.56,37.82,.98,1.41,.99,PI-.10)
			crew("cart","eraser_cart",62.37,35.28,3.19)
		6:
			crew("guard","fisherman",-.36,16.,.05,0,"carbine")
		7:
			crew("clerk","fisherman",-.41,7.48,PI+.46,1,"rod_light")
			crew("sentry","fisherman",3.53,7.48,PI+.38,2,"carbine")
		8:
			crew("shred","boss_shredder",1.32,14.53,PI+.18)
			crew("escort","jammer",3.44,12.57,PI+.17)
			crew("wheel","courier",-.68,12.89,PI+.1)
			crew("wing","paper_drone",3.75,12.9,3.27)
		9:
			crew("giant","boss_crab",.22,10.2,PI+.28)
			crew("a","fisherman",-2.5,11.63,.46,0,"carbine")
			crew("drone","paper_drone",2.32,10.24,PI+.66)
		10:
			crew("guard","fisherman",.62,7.21,PI+.35,3,"repair_kit")
		11:
			for j in 4:
				var x:float=[-1.76,-.69,.66,1.77][j]
				var z:float=[2.35,2.4,2.46,2.28][j]
				var a=crew(str(j),"fisherman",x,z,PI+x*.176,j,["rod_light","coffee_flask","carbine","repair_kit"][j])
				a.clock=j*1.03
	view.equip_time=0.
	for k in 12:view.animate(STEP,0.,false,false,false,true)

func take() -> void:
	var k:=travel
	var progress:=.43
	var pace:=0.
	var visible:=shot in [1,2,3,4,5,6,8,10]
	var context:={"hp":100,"maxHp":100}
	var charge:=0.
	var reload_now:=false
	var focus:=false
	var speeds:={}
	match shot:
		0:
			progress=.237+.137*k
			lens(Vector3(7.1-6.23*k,12.1-5.64*k,22.15-6.32*k),Vector3(0.,6.4,3.5+k*5.98),54.-5.*k)
			var a=actors_by_id.runner
			a.position.z=4.8+6.7*smoothstep(.4,4.5,time)
			a.position.x=1.55-1.48*smoothstep(1.8,4.49,time)
			a.rotation.y=PI-.32*smoothstep(1.4,2.5,time)
			speeds.runner=Vector3(0.,0.,2.9*sin(k*PI))
			if pose==9:cue("phase",-8.)
			if pose==96:actors_by_id.post.play_action("social_highfive")
			foot(13,8,"step",30)
		1:
			progress=.404
			var walk:=smoothstep(.1,3.74,time)
			lens(Vector3(1.61-1.26*walk,6.58+.013*sin(time*7.5),5.48-.56*walk),Vector3(-.23-k*.43,6.31+k*.2,1.7+.49*k),70.-6.*walk)
			pace=.35*(1.-walk)
			if pose==19:cue("equip",-9.)
			if pose==71:
				actors_by_id.host.play_action("social_give")
				cue("coffee_share",-4.,-.28)
			if pose==97:actors_by_id.staff.play_action("social_highfive")
			foot(19,3,"step",5)
		2:
			progress=.46
			var origin:=Vector3(6.49+6.27*k,6.58+.027*sin(time*9.),10.3-2.97*k)
			lens(origin,Vector3(21.4+4.4*k,7.07+1.45*sin(k*PI),6.91-3.98*k),75.)
			var q=actors_by_id.run
			q.position=Vector3(11.28+8.91*k,5.,7.18-.99*k)
			q.rotation.y=-1.38+.62*k
			pace=sin(k*PI)*.62+.26
			speeds.run=Vector3(3.6*pace,0.,0.)
			foot(12,12,"step",2)
		3:
			progress=.50
			lens(Vector3(-32.4-.51*k,6.65,1.83-.52*k),Vector3(-43.2,3.41,-1.2-1.3*k),72.-k*7.)
			charge=smoothstep(.03,.94,time) if pose<29 else 0.
			if pose==29:
				view.cast_animation(.92,.9)
				cue("cast",-4.)
			if pose>=29:
				var reel:=pose>80
				context.fishing={"id":"solo","x":-42.95,"z":-.85,"rodId":"rod_magnet","state":"CAST" if pose<56 else "REEL" if reel else "WAIT","progress":clampf((time-2.68)*34.,0.,85.),"remaining":maxf(0.,.9-(pose-29)*STEP),"activity":.71,"signal":.95,"reeling":reel,"tension":65. if reel else 0.}
			if pose in [55,88,119]:view.impact(Vector3(-42.9+(pose-55)*.041,2.76,-.72),Vector3.UP,"water")
		4:
			progress=.546
			var walk:=smoothstep(.0,2.21,time)
			lens(Vector3(61.67-.98*walk,2.65-.12*walk,43.98-2.78*walk),Vector3(60.88,2.21,38.78),63.)
			pace=1.-walk
			foot(13,5,"step",1)
			if pose in [33,99]:actors_by_id.worker.play_action("social_highfive")
			if pose>=55 and pose<95:context.work={"kind":"SearchArchive"}
			if pose==58:cue("archive_rummage",-5.)
			if pose==87:
				update(0,100,true)
				cue("archive_open",-5.5)
				Studs.emit(view,Vector3(60.93,2.12,39.27),Color("ffe4aa"),14,.89,Studs.PAPER,Vector3.UP)
			if pose==102:cue("collect",-4.)
		5:
			progress=.625
			var close:=smoothstep(.14,1.7,time)
			lens(Vector3(62.-.43*k,2.63+.05*k,43.1-.54*close),Vector3(62.1,1.87+.16*k,38.3),69.-9.*close+7.*smoothstep(2.52,3.28,time))
			if pose in [36,45,54]:
				view.fire()
				view.impact(Vector3(61.94,1.93,38.98),Vector3.BACK,"wood")
				cue("carbine",-5.)
				cue("impact_wood",-8.,-.12)
			if pose==45:update(0,30)
			if pose==54:
				props[0][0].hide()
				view.destruction(Vector3(62.08,1.14,38.31),"crate",746)
				cue("break_wood",-1.)
			var a=actors_by_id.cart
			a.position.z=35.3+3.8*smoothstep(1.88,4.7,time)
			speeds.cart=Vector3(0.,0.,1.7)
			if pose in [84,91]:
				view.fire()
				view.confirm_hit(a.position+Vector3.UP*.59,22,false,true,true,false,"cart")
				a.play_action("hit")
				cue("carbine",-6.)
				cue("impact_armor",-7.)
			reload_now=pose>=98
			if pose==98:cue("reload_carbine",-6.)

		6:
			progress=.722+.044*k
			level.set_tide(1.3+2.45*k,"RETURN")
			lens(Vector3(1.28-.37*k,6.59+.014*sin(time*7.),21.3-11.68*k),Vector3(.82+.8*k,6.43+.74*sin(PI*k),5.8),71.)
			context.carryingId="parcel"
			pace=.82
			var partner=actors_by_id.guard
			partner.position.z=16.8-9.85*k
			partner.position.x=-.18+.23*k
			partner.rotation.y=-.05-.72*smoothstep(3.1,4.55,time)
			speeds.guard=Vector3(0.,0.,-3.6)
			foot(11,13,"step",2)
			if pose==5:cue("alarm",-5.)
			if pose in [33,99]:cue("archive_rummage",-15.,-.3)
		7:
			progress=.766+.055*k
			level.set_tide(3.77,"RETURN")
			lens(Vector3(.27+2.*k,6.38-.30*k,13.53-2.41*k),Vector3(1.28,6.38,6.),54.)
			for key in ["clerk","sentry"]:
				var a=actors_by_id[key]
				var side:float=-1. if key=="clerk" else 1.
				var u:=smoothstep(.3 if side>0. else .0,2.62 if side>0. else 2.36,time)
				a.rotation.y=-side*(-.42+1.2*smoothstep(.16,1.86,time))
				a.position=Vector3(1.5+side*(.42+1.55*(1.-smoothstep(.0,.62,u))),5.,8.17-4.72*u)
				speeds[key]=Vector3(0.,0.,-sin(u*PI)*4.)
			if pose==84:
				gate(false)
				cue("gate",-2.)
				for side in [-1.,1.]:Studs.emit(view,Vector3(1.5+side*.12,6.21,6.27),Color("ffcb79"),7,.36,Studs.GLINT,Vector3(side,0.,0.))
			foot(9,8,"step",4)
			if pose==113:cue("broadcast",-12.,-.42)
		8:
			progress=.849
			level.set_tide(4.,"NIGHT")
			lens(Vector3(1.57+.65*k,6.63-.39*k,7.47+.62*k),Vector3(1.28,6.32,13.33),64.-4.*k)
			for j in 4:
				var key:String=["shred","escort","wheel","wing"][j]
				var a=actors_by_id[key]
				a.position.z=[14.53,13.08,13.45,14.15][j]-2.25*k
				a.rotation.y=[.04,.33,-.41,.26][j]
				if j==3:a.position.y=6.96+.12*sin(4.*time)
				speeds[key]=Vector3(0.,0.,-2.12)
			if pose==8:cue("wind_roll",-6.,-.4)
			if pose==39:cue("motor_start",-5.)
			focus=pose>=44 and pose<84
			cam.fov-=11.*smoothstep(44.,52.,pose)*(1.-smoothstep(84.,92.,pose))
			if pose in [56,64,72,102,109]:
				view.fire()
				actors_by_id.shred.play_action("hit")
				view.confirm_hit(actors_by_id.shred.position+Vector3(.1,1.1,-.83),42,false,true,pose==109,false,"shred")
				cue("carbine",-5.)
				cue("impact_weak" if pose==109 else "impact_metal",-7.)
			if pose==112:cue("weak",-4.)
			if pose==119:
				actors_by_id.shred.play_action("attack")
				cue("paper_wave",-5.,.1)
		9:
			progress=.891
			var crab=actors_by_id.giant
			var beat:=fmod(time,2.4)
			var action:="WINDUP" if beat<1.26 else "RECOVER" if beat<1.78 else "WEAK"
			var hp:=870 if pose<48 else 520 if pose<115 else 201
			crab.apply_state({"hp":hp,"maxHp":1000,"state":action,"variantId":"auditor","attackKind":"stamp_marks","serverTime":beat,"attackTimeline":{"startedAt":0.0,"windup":1.26},"weak":action=="WEAK"})
			actors_by_id.drone.position.y=6.69+.25*sin(time*2.6)
			lens(Vector3(2.36-3.*k,6.62+.34*k,16.76-.68*k),Vector3(.05,6.83,10.48),50.)
			if pose in [5,77]:cue("wind_press",-7.)
			if pose in [38,110]:
				cue("stamp",-1.2)
				view.enemy_strike({"definitionId":"boss_crab","enemyId":"g","attackActionSeq":pose,"attackKind":"stamp_marks","zone":{"shape":"marks","x":.22,"y":5,"z":10.2,"radius":.89,"points":[{"x":-1.7,"y":5,"z":12.54},{"x":.29,"y":5,"z":12.82},{"x":2.15,"y":5,"z":12.13}]}})
				for n in [-1,0,1]:Studs.emit(view,Vector3(n*1.74,5.25,12.55),Color("ffc265"),12,.65,Studs.PAPER,Vector3.UP,true)
			if pose in [46,55,117,124]:
				actors_by_id.a.play_action("shot")
				cue("carbine",-10.,-.44)
				cue("impact_armor",-8.)
				crab.play_action("hit")
				view.confirm_hit(Vector3(-.18,6.25,11.06),52,false,false,true,false,"crab")
		10:
			progress=.939+.252*k
			var impact:=smoothstep(.6,1.1,time)
			lens(Vector3(-2.67+1.74*k,6.59-.094*impact,9.75-.52*k),Vector3(-1.28+.26*k,6.35,6.01),71.)
			context.hp=100 if pose<23 or pose>114 else 19 if pose<77 else 55
			if pose==23:
				wall(128)
				cue("break_metal",-4.,-.34)
				cue("hurt",-6.,-.2)
				Studs.emit(view,Vector3(-1.73,6.49,6.43),Color("8eb3c9"),22,.85,Studs.CHIP,Vector3.BACK,true)
			if pose in [49,76,101]:
				context.work={"kind":"Repair"}
				Studs.emit(view,Vector3(-1.4,6.03,6.42),Color("7dfad7"),18,.68,Studs.MEND)
				cue("repair",-5.)
			if pose>=43 and pose<=112:context.work={"kind":"Repair"}
			if pose==94:wall(400)
			if pose==114:cue("aid",-6.)
		11:
			progress=.198+.104*k
			lens(Vector3(.08-.07*k,6.39-.36*k,5.49-.13*k),Vector3(.01,6.35,2.34),60.-4.*k)
			for j in 4:
				if pose==j*9+23:
					actors_by_id[str(j)].play_action("social_highfive")
					if j%2:cue("highfive",-9.,.15*j-.3)
			if pose==7:cue("clear",-3.)
	level.set_clock(fposmod(progress,1.))
	for id in actors_by_id:
		actors_by_id[id].animate(STEP,speeds.get(id,Vector3.ZERO))
	view.set_context(context,charge,Vector2.ZERO)
	view.animate(STEP,pace,focus,reload_now,false,visible)
	if shot==3 and context.has("fishing"):
		line_test.local_pos=cam.position-Vector3.UP*1.59
		Fishing.update(line_test,tackle,{"id":"f","heldDefinitionId":"rod_magnet","fishing":context.fishing},STEP)
		for event in line_test.events:cue(event[0],-11.5+event[1]*15.)
		line_test.events.clear()

const CHAPTERS:=[
	["办公守夜","第一人称合作生存"],
	["上班打卡","整备  /  协作灯广场"],
	["穿过园区","外勤  /  档案步道"],
	["水岸寻宝","外勤  /  午休水岸"],
	["翻找档案","搜集  /  旧工位区"],
	["拆箱遭遇","搜集  /  旧工位区"],
	["涨潮前撤回","返程  /  南门"],
	["最后一班","返程  /  文件柜防线"],
	["机器加班","守夜  /  南门外"],
	["巨蟹来袭","守夜  /  文件柜防线"],
	["补上缺口","守夜  /  修复"],
	["一起，守到天亮。","办公室的 99 夜"]
]
var titles:Control
var band:ColorRect
var label_a:Label
var label_b:Label
var accent:ColorRect
func caption(size:int,y:int) -> Label:
	var text:=Label.new()
	text.add_theme_font_override("font",preload("res://fonts/IslandSans.ttf"))
	text.add_theme_font_size_override("font_size",size)
	text.add_theme_constant_override("outline_size",3)
	text.add_theme_color_override("font_outline_color",Color("12203a"))
	text.position=Vector2(30,y)
	titles.add_child(text)
	return text

func build_titles() -> void:
	titles=Control.new()
	titles.scale=Vector2.ONE*float(out_size.x)/1920.
	stage.add_child(titles)
	band=ColorRect.new()
	band.color=Color("0b1d34d7")
	titles.add_child(band)
	accent=ColorRect.new()
	accent.size=Vector2(9,117)
	titles.add_child(accent)
	label_a=caption(43,5)
	label_b=caption(24,69)
	label_a.add_theme_color_override("font_color",Color("fff9e9"))

func thin_title() -> void:
	var cue_color:=Color("ffc668") if shot<2 or shot>9 else Color("90f6d1") if shot<6 else Color("ffbd81") if shot<8 else Color("9eedff")
	accent.color=cue_color
	label_b.add_theme_color_override("font_color",cue_color)
	band.size=Vector2(415 if shot==11 else 312,117)
	label_a.text=CHAPTERS[shot][0]
	label_b.text=CHAPTERS[shot][1]
	var fade_in:=smoothstep(0.,.36,time)
	var fade_out:=1.-smoothstep(2.6,3.22,time) if shot<11 else 1.-smoothstep(4.36,4.8,time)
	titles.modulate.a=fade_in*fade_out
	titles.position=Vector2(68.+19.*(fade_in-1.),72. if shot in [4,6,10,11] else 890.)*titles.scale
