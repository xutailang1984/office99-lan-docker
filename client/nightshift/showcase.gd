extends Node3D
# An offline preview using the live actors, map and shaders, with no network
# bridge to a match. The pressure scene is a local animation fixture only.
const Night=preload("res://nightshift/look.gd")
const Podium=preload("res://nightshift/plinth.gd")
const Impact=preload("res://nightshift/impact.gd")
const Magic=preload("res://nightshift/magic.gd")
const Arena=preload("res://moba/game.gd")
const World=preload("res://survival/world.gd")
const FX=preload("res://moba/hero_fx.gd")
const Strike=preload("res://survival/enemy_strike.gd")
const BOSSES=["boss_crab","auditor","overload","boss_shredder","boss_printer","boss_coffee_boiler","boss_stamp_press"]
const MOVES=["slam","stamp_marks","overload_ring","shredder_fan","printer_wave","coffee_wave","stamp_press"]
# Four persistent fixtures + six projectiles provide a constant load in the
# stress scene. The single-hero view replays only recorded actions.
const ZONES=[
	{"id":"class","kind":"vortex","x":3.71,"z":-2.28,"team":0,"radius":2.5,"dir":{"x":.64,"z":-.768}},
	{"id":"stage","kind":"belt","x":-5.2,"z":3.95,"team":0,"radius":1.2,"dir":{"x":.69,"z":-.72}},
	{"id":"sign","kind":"seal","x":6.12,"z":-5.25,"team":1,"radius":3.1,"dir":{"x":-.6,"z":.8}},
	{"id":"clamp","kind":"traps","x":-1.52,"z":-5.22,"team":1,"radius":1.6}]
var stage_origin:=Vector2.ZERO
var rehearsals:Dictionary
var heroes:Dictionary
var bridge
var model
var world
var arena
var cam:Camera3D
var group:Node3D
var effect:Node3D
var actors:Array=[]
var runners:Array=[]
var stage:=""
var selected:=""
var action:=""
var screen:=Vector2.ZERO
var yaw:=-.32
var zoom:=1.
var closeup:=false
var spinning:=false
var last_stamp:=-1
var t:=0.
var refresh:=0.
var last_cycle:=-1
var last_beat:=-1
var playback:=1.
var beat:=""
var gesture:Dictionary={}
var cue:=""
var target_count:=0
var audio_tick:=-1.

func _ready() -> void:
	rehearsals=JSON.parse_string(FileAccess.get_file_as_string("res://moba/rehearsal.json"))
	FX.warm()
	heroes=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json")).heroes
	if OS.has_feature("web"):
		bridge=JavaScriptBridge.get_interface("officeStudio")
		if bridge!=null:
			_poll()
			return
	accept({"view":"heroes","selected":"lecturer","action":"idle"})

func accept(data:Dictionary) -> void:
	var mode:=str(data.get("view","heroes"))
	if mode not in ["heroes","staff","bosses","camp","arena"]:return
	var id:=str(data.get("selected",""))
	if mode=="heroes" and not heroes.has(id):id="lecturer"
	if mode=="bosses" and id not in BOSSES:id="auditor"
	if mode=="staff" and id not in Night.Watch.STAFF:id=Night.Watch.STAFF[0]
	if mode in ["camp","arena"]:id=""
	var changed:=mode!=stage or id!=selected
	if changed:
		actors.clear()
		runners.clear()
		if is_instance_valid(group):group.free()
		Night.present_survival(mode in ["staff","bosses","camp"])
		model=null
		world=null
		arena=null
		effect=null
		group=Node3D.new()
		add_child(group)
		stage=mode
		selected=id
		if Night.active:Night.quality(get_viewport())
		else:get_viewport().msaa_3d=Viewport.MSAA_2X if mode in ["heroes","bosses"] else Viewport.MSAA_DISABLED
		match stage:
			"heroes","staff","bosses":
				model=Podium.new()
				group.add_child(model)
				model.setup(id,heroes,false,mode=="staff")
				cam=model.cam
			"camp":
				world=World.new()
				group.add_child(world)
				world.setup(JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json")))
				cam=Camera3D.new()
				cam.fov=57.
				group.add_child(cam)
				cam.make_current()
			"arena":_arena()
	var stamp:=int(data.get("stamp",0))
	if changed or stamp!=last_stamp:
		last_stamp=stamp
		if stage in ["staff","bosses","heroes"]:model.subject.reset_impact()
		action=str(data.get("action","idle"))
		t=0.
		last_cycle=-1
		last_beat=-1
		beat=""
		gesture={}
		cue=""
		target_count=0
		if is_instance_valid(effect):effect.free()
		effect=null
		if stage=="arena":arena._sync_zones(ZONES if action=="cast" else [])
		if stage=="camp" and action!="cycle":world.set_clock(.415 if action=="day" else .9)
	screen=Vector2(float(data.get("width",0.)),float(data.get("height",0.)))
	yaw=float(data.get("yaw",-.32))
	spinning=bool(data.get("spinning",false))
	playback=.5 if (stage=="heroes" or action in ["hit","repair"]) and data.get("slow",false) else 1.
	closeup=bool(data.get("closeup",false)) and stage in ["heroes","staff","bosses"]
	zoom=clampf(float(data.get("zoom",1.)),.79,1.44)

# Only allow the fixed, local files written by our Web shell. Imported assets
# are mounted before their scene is constructed, never on top of existing paths.
func _poll() -> void:
	var packet:=str(bridge.poll())
	if packet.is_empty():return
	var data=JSON.parse_string(packet)
	if not data is Dictionary:return
	if data.has("mount"):
		var key:=str(data.mount)
		var ok:=false
		if key in ["cast","world","font","rigs","wild","shared"]:
			ok=ProjectSettings.load_resource_pack("/office99-"+key+".pck",false)
		bridge.mounted(key,ok)
		return
	var first:=stage.is_empty()
	accept(data)
	if first and not stage.is_empty():
		if stage!="arena":Magic.warm(cam)
		RenderingServer.frame_post_draw.connect(_first_frame,CONNECT_ONE_SHOT)

func _first_frame() -> void:
	# Report after an actual frame instead of waiting for the next stats interval.
	refresh=.25

func _process(delta:float) -> void:
	if bridge!=null:_poll()
	if stage.is_empty():return
	t+=delta*playback
	if spinning:yaw+=delta*.475
	var size:=get_viewport().get_visible_rect().size
	match stage:
		"heroes","staff","bosses":
			model.set_camera(yaw,zoom,size.x<size.y,closeup,screen)
			if stage=="heroes":_hero(delta*playback)
			elif stage=="staff":_staff(delta*playback)
			else:_boss(delta*playback)
		"camp":
			if action=="cycle":world.set_clock(.645-.274*cos(t*.46))
			cam.position=Vector3(4.73*sin(yaw)/maxf(zoom,.96),7.51,4.73*cos(yaw)/maxf(zoom,.96))
			cam.fov=67./minf(zoom,.96)
			cam.look_at(Vector3(0.,6.51,0.))
		"arena":_crowd(delta)
	refresh+=delta
	if refresh>=(.06 if (stage=="heroes" and not beat.is_empty()) or action in ["hit","repair"] else .25) and bridge!=null:
		refresh=0.
		var contact:={}
		if stage in ["heroes","staff","bosses"]:
			var actor=model.subject
			var rank:=int(actor.watch_panels[0].get_meta("wear",0)) if stage=="staff" else int(actor.wear.rank)
			var proportion:Vector3=actor.body.scale if stage=="heroes" else actor.body.scale/actor.base_scale
			contact={"rank":rank,"side":actor.impact.sample().x,"glint":actor.impact.light(),"rigid":proportion.is_equal_approx(Vector3.ONE)}
		bridge.note(JSON.stringify({"contact":contact,"view":stage,"selected":selected,"action":action,
			"fps":Engine.get_frames_per_second(),"draw":Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME),
			"faces":Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME),"yaw":yaw,"zoom":zoom,"closeup":closeup,
			"flights":arena.projectile_nodes.size() if arena else 0,"cast":actors.size(),"minions":runners.size(),"zones":arena.zone_nodes.size() if arena else 0,
			"time":t,"rate":playback,"beat":beat,"cue":cue,"gesture":gesture,"targets":target_count,"effects":is_instance_valid(effect),"msaa":get_viewport().msaa_3d,"renderScale":get_viewport().scaling_3d_scale,"loaded":Night.active,"survival":Night.watch,"lite":Night.lite,"modelTier":Night.Grade.ID,"gridMm":Night.Grade.HEAD,"relief":Night.relief}))

func _contact_sound(name:String,age:float) -> void:
	if bridge!=null and age>=0. and age<.16:bridge.sound(name,.53,.93 if playback<1. else 1.,last_stamp)

func _staff(delta:float) -> void:
	var h=model.subject
	var phase:=fmod(t,3.8)
	var damaged:=action=="repair" and phase>.6 and phase<2.9
	var hp:=16 if damaged and phase<1.84 else 53 if damaged else 100
	if damaged and last_beat!=floori(t/3.8):
		last_beat=floori(t/3.8)
		_contact_sound("shoulder",phase-.6)
		h.play_action("hit",{"direction":h.global_basis*Vector3(.77 if last_beat%2==0 else -.77,0.,.64),"heavy":true,"age":phase-.6})
	h.apply_state({"grounded":true,"hp":hp,"maxHp":100})
	h.animate(delta,Vector3(0.,0.,-4.8) if action=="run" else Vector3.ZERO)

func _stage_point(p:Dictionary) -> Vector3:
	# The recorded floor is compacted around the subject. Prop height and
	# action times remain unscaled, even when the user turns the camera.
	return Vector3((float(p.z)-stage_origin.y)*.46,0.,-(float(p.x)-stage_origin.x)*.46+1.13)

func _actor_frame(clip:Dictionary,tick:float,h,delta:float) -> Dictionary:
	var i:=clampi(floori(tick),0,clip.motion.size()-1)
	var a:Array=clip.motion[i]
	var b:Array=clip.motion[mini(i+1,clip.motion.size()-1)]
	var here:=_stage_point({"x":a[0],"z":a[1]})
	var next:=_stage_point({"x":b[0],"z":b[1]})
	h.position=here.lerp(next,tick-i)
	h.rotation.y=lerp_angle(h.rotation.y,-float(a[2]),1.-exp(-delta*27.))
	var pose:Dictionary={"stance":a[3],"attackStacks":a[4],"guarding":a[3]=="belt",
		"stanceAt":float(a[5])/30.,"moveKind":a[6],"progress":a[7]}
	var act:Dictionary={}
	for key in clip.actions:
		if float(key.t)>tick:break
		act=key
	if not act.is_empty():
		var k:=str(act.key)
		pose.merge({"action":"attack" if k=="attack" else "cast_"+k,"combo":act.combo,"accent":act.get("accent",false),"actionAt":float(act.t)/30.,
			"castWindup":float(act.wind)/30.,"recovery":float(act.recovery)/30.,"actionSeq":last_cycle*10000+int(act.t)})
	h.apply_state(pose,tick/30.)
	h.animate(delta,(next-here)*30.,true)
	return act

func _exhibit(code:String,key:String,at:Vector3,to:Vector3,dir:Vector3,f:float,move:="",scale:=.52) -> void:
	if f<0. or f>=1.:return
	var root:Node3D=effect.get_node_or_null(code)
	if not root:
		root=Node3D.new()
		root.name=code
		effect.add_child(root)
		if not FX.mount(root,key,Night.lite):
			root.free()
			push_error("Missing clip "+key)
			return
	root.show()
	root.position=at.lerp(to,f) if move!="" else at
	root.rotation.y=FX.yaw(dir)
	root.scale=Vector3.ONE*scale
	# Compact the floor without lowering the muzzle and handheld props to
	# shoe height. Ground contact, shadows and launch fixtures stay planted.
	if key.begins_with("zone_show"):
		root.position.y=.55
		root.rotation.z=-.095
		root.scale.y=.76
	elif key in ["zone_spin","zone_orbit","zone_knock","zone_redline","zone_dream","zone_fan"]:
		root.position.y=.53
		root.scale.y=.75
	elif key.begins_with("zone_belt"):
		root.scale.y=.92
		root.scale.x=.56
		root.scale.z=.61
	elif key.begins_with("melee_") or key.begins_with("contact_") or key.begins_with("thrust"):
		root.position.y=.57
		root.scale.y=.78
		if key.begins_with("thrust"):
			root.scale.x=.46
			root.scale.z=.60
	elif key.begins_with("wind_") or key in ["vice","tray","file","wrench","radiance","iris","breech"]:
		root.position.y=.55
	elif move!="" and not move in ["flotilla","rush","clipMine"]:
		root.position.y=1.39*(1.-scale)+.28
	FX.sample(root,f)

func _training_partner(actor:Dictionary,clip:Dictionary,tick:float) -> void:
	var code:="Partner"+str(int(actor.id))
	var helper:=effect.get_node_or_null(code) as Node3D
	var friend:bool=actor.ally
	if helper==null:
		helper=Node3D.new()
		helper.name=code
		effect.add_child(helper)
		Arena.Style.unit(helper,{"kind":"minion","team":0 if friend else 1,"siege":actor.camp,
			"ranged":friend},Arena.MapView.BLUE if friend else Arena.MapView.RED)
	var sample:Array=actor.path[0]
	for row in actor.path:
		if float(row[0])>tick:break
		sample=row
	var q:=_stage_point({"x":sample[1],"z":sample[2]})
	var hero:Vector3=model.subject.position
	var d:=hero.direction_to(q)
	var hurt:=0.
	var heal:=0.
	for hit in clip.hits:
		if hit.id!=actor.id:continue
		var age:=(tick-float(hit.t))/30.
		if age<0. or age>.4:continue
		if hit.heal:heal=maxf(heal,sin(age*PI/.4))
		else:hurt=maxf(hurt,Impact.envelope(age))
	var separation:=hero.distance_to(q)
	var close:=1.-smoothstep(.39,1.18,separation)
	# A fully overlapping practice dummy stays in view behind the prop.
	# The real contact position and cue time remain unchanged.
	helper.visible=int(sample[3])>=0 or hurt>.04
	if not helper.visible:return
	var body:MeshInstance3D=helper.get_meta("marcher")
	Arena.Style.contact_light(body,.59*maxf(hurt,heal),Color("78edbe") if heal>hurt else Color("ffc077"))
	helper.position=q+d*hurt*.074+Vector3.UP*float(sample[4])+Vector3(.27,0.,-.74)*close
	helper.rotation.y=atan2(d.x,d.z)
	helper.scale=Vector3.ONE*.81
	body.position.y=.028*heal+.012*sin(t*3.6+float(actor.id))
	body.rotation.x=.118*hurt-.054*heal
	body.rotation.z=.035*sin(t*4.3+float(actor.id))-.063*hurt

# Alternate the incoming side. Use the same hit response as the match and
# bind the contact to the exhibit, independent of the turntable camera.
const HIT_LOOP := 2.32
func _display_hp() -> float:
	var phase:=fmod(t,HIT_LOOP)
	return .29 if action=="hit" and phase>=.62 and phase<1.27 else 1.

func _show_hit(h,height:float,width:float) -> void:
	var cycle:=floori(t/HIT_LOOP)
	var age:=fmod(t,HIT_LOOP)-.62
	if age>=0. and last_beat!=cycle:
		last_beat=cycle
		_contact_sound("gear" if stage=="bosses" else "cabinet" if selected=="guardian" else "hit",age)
		var side:=1. if cycle%2==0 else -1.
		var travel:=Vector3(side*.78,0.,.626)
		h.play_action("hit",{"direction":h.global_basis*travel,"heavy":true,"age":age})
		if is_instance_valid(effect):effect.free()
		effect=Node3D.new()
		model.ring.add_child(effect)
		Magic.sparks(effect,Vector3.UP*height-travel*width,Color("ffbe63"),4,minf(.58,width*.64),.42)
	if is_instance_valid(effect):
		if age>=.31 or age<0.:
			effect.free()
			effect=null
		else:Magic.advance(effect,age/.31)

func _hero(delta:float) -> void:
	var h=model.subject
	if closeup or not rehearsals[selected].has(action):
		if action!="hit" and is_instance_valid(effect):effect.hide()
		h.position=Vector3.ZERO
		h.rotation.y=0.
		h.apply_state({"hp":100.*_display_hp(),"maxHp":100.},t)
		if action=="hit":_show_hit(h,1.39,.63)
		h.animate(delta,Vector3(6.4,0.,0.) if action=="run" else Vector3.ZERO)
		beat=""
		gesture={}
		cue=""
		target_count=0
		return
	# Keep both partners on the floor above the thumbnail shelf. Perspective
	# foreshortening used to push the biggest stamp through the bottom edge.
	var portrait:=screen.x>0. and screen.y>screen.x
	var margin:=1.19 if screen.y>0. and screen.y<=540. and not portrait else 1.
	var scene_size:=6.12 if action=="chain" or action=="r" else 5.48
	if selected=="archer":scene_size+=.56
	if selected=="courier" and action in ["r","chain"]:scene_size+=.57
	cam.projection=Camera3D.PROJECTION_ORTHOGONAL
	cam.size=scene_size*margin*maxf(1.,.94/maxf(.36,screen.aspect()) if portrait else 1.)/zoom
	var center:=Vector3(.38 if portrait else -.49,1.47 if portrait else .98,0.)
	cam.position=center+Vector3(.0,4.82,11.)
	cam.look_at(center,Vector3.UP)
	model.ring.rotation.y=PI+1.33+yaw*.87
	var clip:Dictionary=rehearsals[selected][action]
	var cycle:=floori(t*30./float(clip.motion.size()))
	var tick:=fmod(t*30.,float(clip.motion.size()))
	if cycle!=last_cycle or not is_instance_valid(effect):
		last_cycle=cycle
		audio_tick=-1.
		if is_instance_valid(effect):effect.free()
		effect=Node3D.new()
		model.ring.add_child(effect)
	if bridge!=null:
		for sound in clip.sounds:
			if float(sound[0])>audio_tick and float(sound[0])<=tick and tick-float(sound[0])<6.:
				bridge.sound(str(sound[1]),float(sound[2]),float(sound[3])*(.937 if playback<1. else 1.),last_stamp)
		audio_tick=tick
	effect.show()
	for item in effect.get_children():item.hide()
	# Keep broad, multi-step dashes in shot with a short symmetric glide.
	# Positions are sought by tick, so replay and slow playback agree.
	stage_origin=Vector2.ZERO
	if selected in ["courier","custodian","guardian","mechanic","barista"]:
		for j in range(-9,10):
			var sample:Array=clip.motion[clampi(floori(tick)+j,0,clip.motion.size()-1)]
			stage_origin+=Vector2(maxf(0.,float(sample[0])-1.97),float(sample[1])*.8)/19.
	var act:=_actor_frame(clip,tick,h,delta)
	target_count=clip.targets.size()
	for actor in clip.targets:_training_partner(actor,clip,tick)
	gesture=act
	beat=str(act.get("key",""))
	cue="助跑" if act.is_empty() else "蓄势" if tick<float(act.t)+float(act.wind) else "收势" if tick<float(act.t)+float(act.wind)+float(act.recovery) else ""
	for hit in clip.hits:
		if hit.id!=0. and tick>=float(hit.t) and tick<float(hit.t)+4.:
			cue="治疗" if hit.heal else "命中"
	var stance:=str(clip.motion[floori(tick)][3])
	if not cue in ["命中","治疗","蓄势"]:
		cue=str({"show":"放映","spin":"旋转","belt":"架台","orbit":"环绕","charge":"冲锋"}.get(stance,cue))
	if not act.is_empty() and tick<float(act.t)+float(act.wind):
		var f:=(tick-float(act.t))/maxf(1.,float(act.wind))
		var d:=FX.point(act.dir).rotated(Vector3.UP,PI*.5)
		var pos:Vector3=h.position
		_exhibit("Wind"+str(int(act.t)),"wind_"+selected+"_"+str(act.key),pos,pos,d,f,"",.59)
	var zones:Dictionary=clip.marks[0]
	for row in clip.marks:
		if float(row.t)>tick:break
		zones=row
	for i in zones.items.size():
		var zone:Dictionary=zones.items[i]
		var dir:=FX.point(zone.dir) if zone.get("dir") is Dictionary else Vector3.RIGHT
		var pos:=_stage_point(zone.at)
		var key:=FX.zone_key(zone)
		var period:=float(FX.frames[key].seconds)*30.
		var f:=fposmod(tick-float(zone.start),period)/period
		_exhibit("Prop"+str(i)+key,key,pos,pos,dir.rotated(Vector3.UP,PI*.5),f,"",.46)
	for i in clip.fx.size():
		var event:Dictionary=clip.fx[i]
		var f:=(tick-float(event.t))/maxf(1.,float(event.duration)*30.)
		if f<.0 or f>=1.:continue
		var pos:=_stage_point(event.at)
		var dest:=_stage_point(event.to) if event.get("to") is Dictionary else pos
		var dir:=FX.point(event.dir).rotated(Vector3.UP,PI*.5) if event.get("dir") is Dictionary else pos.direction_to(dest)
		var key:=FX.key_for(event)
		var move:=str(event.shape) if event.shape in FX.MOVER else ""
		var size:=.46 if move=="flotilla" else .79 if move!="" else .55 if key in ["verdict","broom","hush","sweep","unfurl","voltaic"] else .68
		if key in ["vice","cupSlam","imprint","breech","minePop","rain","burstBox","unfurl","piston","stomp","voltaic","verdict","broom","hush","landing","buffet","sweep"]:
			size=.46
		_exhibit("Beat"+str(i),key,pos,dest,dir,f,move,size)

func _boss(delta:float) -> void:
	var h=model.subject
	var pulse:=fmod(t,3.48)
	var move:String=MOVES[BOSSES.find(selected)]
	var pose:="CHASE"
	if action=="windup":pose="WINDUP" if pulse<1.42 else "RECOVER" if pulse<2.15 else "WEAK"
	if action=="weak":pose="WEAK"
	h.apply_state({"state":pose,"attackKind":move,"attackTimeline":{"startedAt":0.,"windup":1.42},
		"serverTime":pulse,"variantId":selected,"weak":pose=="WEAK","tier":"boss","hp":900.*_display_hp(),"maxHp":900})
	if action=="hit":
		_show_hit(h,1.36 if h.kind=="boss_crab" else 1.17,1.37 if h.kind=="boss_crab" else 1.1)
		h.animate(delta,Vector3.ZERO)
		return
	h.animate(delta,Vector3(2.6,0,0) if action=="run" else Vector3.ZERO)
	if action=="windup" and pulse>=1.42 and floori(t/3.48)!=last_cycle:
		last_cycle=floori(t/3.48)
		effect=Strike.new()
		model.ring.add_child(effect)
		var zone:={"x":0.,"y":0.,"z":0.,"shape":"circle","radius":1.71}
		if selected=="boss_stamp_press":
			zone.shape="marks"
			zone.radius=.673
			zone.points=[{"x":0.,"z":-1.45,"y":0.},{"x":.932,"z":-.7,"y":0.}]
		if selected=="boss_shredder":
			zone.merge({"shape":"cone","radius":2.37,"halfAngle":1.05},true)
		if selected in ["boss_printer","boss_coffee_boiler"]:
			zone.merge({"shape":"line","travel":true,"duration":.61,"width":2.04,"length":2.22},true)
		if selected=="auditor":
			zone.shape="marks"
			zone.radius=.62
			zone.points=[{"x":0.,"z":-1.75,"y":0.},{"x":1.48,"z":-.97,"y":0.},{"x":-1.48,"z":-.97,"y":0.}]
		if selected=="overload":zone.merge({"shape":"ring","travel":true,"duration":.62,"innerRadius":.5,"radius":2.6},true)
		effect.setup({"definitionId":h.kind,"attackKind":move,"zone":zone})
	if is_instance_valid(effect) and not effect.advance(delta):
		effect.free()
		effect=null

func _arena() -> void:
	arena=Arena.new()
	group.add_child(arena)
	arena.set_process(false)
	arena.set_process_unhandled_input(false)
	arena.edge_pan=false
	arena.camera_center=Vector3.ZERO
	cam=arena.camera
	# Gallery framing is independent of live player controls.
	cam.set_perspective(45.,.65,350.)
	for i in 10:
		var id:String=Arena.HERO_ORDER[i]
		var side:=i%2
		var actor=arena._make_entity({"kind":"hero","heroId":id,"x":0.,"z":0.,"radius":.72,"team":side})
		actors.append(actor)
	for i in 24:
		var side:=i%2
		var bot=arena._make_entity({"kind":"minion","x":0.,"z":0.,"team":side,"radius":.48,"siege":i<2,"ranged":i>=12,"super":i in [6,7]})
		runners.append(bot)
	for side in [-1,1]:
		arena._make_entity({"kind":"tower","x":side*15.,"z":-side*15.,"team":0 if side<0 else 1,"radius":1.3,"tier":1})

func _crowd(delta:float) -> void:
	var dist:=28./zoom
	var center:=Vector3(-3.7,0.,0.).rotated(Vector3.UP,yaw)
	cam.position=center+Vector3(0.,dist,dist*.7).rotated(Vector3.UP,yaw)
	cam.look_at(center)
	for i in 10:
		var n:Node3D=actors[i]
		var h=n.get_node("Rig")
		var side:=1. if i%2==1 else -1.
		var along:=floorf(i*.5)-2.
		var rad:=3.5+absf(along)*.63+1.1*sin(t*1.53+i*.43)
		n.position=Vector3(along*2.25+side*rad,0.,along*2.25-side*rad)
		n.rotation.y=atan2(n.position.x,n.position.z)
		var age:=fmod(t+.18*i,2.9)
		var key:String=["q","e","r"][floori((t+.18*i)/2.9)%3]
		var casting:=action=="cast" and age<2.64
		h.apply_state({"action":"cast_"+key if casting else "idle","actionAt":t-age,
			"castWindup":float(heroes[h.hero].skills[key].windup),"recovery":float(heroes[h.hero].skills[key].recovery)},t)
		h.animate(delta,Vector3(0,0,0 if casting else 4.3),true)
	for i in runners.size():
		var bot:Node3D=runners[i]
		var side:=1. if i%2==1 else -1.
		var d:=6.98+floorf(i/6.)*1.64+.64*cos(t*2.7+i)
		var l:=floori(i/2.)%3-1
		bot.position=Vector3(d*side+l*1.39,.052*absf(sin(t*7.+i)),l*1.39-d*side)
		bot.rotation.y=2.36 if side>0 else -.78
	if action=="cast":
		var rows:=[]
		for k in 6:
			var a:Vector3=actors[[0,2,5,7,5,5][k]].position
			var b:Vector3=actors[[9,7,4,2,3,1][k]].position
			var p:=a.lerp(b,fmod(t*(.68+.058*k)+.23*k,1.))
			var direction:=a.direction_to(b)
			rows.append({"id":"stage"+str(k),"x":p.x,"z":p.z,"dx":direction.x,"dz":direction.z,"team":k%2,"kind":["shell","stamp_bolt","arrow","light_bolt","arrow","arrow"][k],"j":k-3 if k>3 else 0,"width":.41,"speed":19.})
		arena._sync_projectiles(rows)
		arena.elapsed=t
		arena._advance_visuals(delta)
	elif not arena.projectile_nodes.is_empty():arena._sync_projectiles([])
	if action=="cast":
		if not is_instance_valid(effect):
			effect=Node3D.new()
			arena.add_child(effect)
		for layer in effect.get_children():layer.hide()
		for i in 10:
			var age:=fmod(t+.18*i,2.9)
			var key:String=["q","e","r"][floori((t+.18*i)/2.9)%3]
			var id:String=Arena.HERO_ORDER[i]
			var clip:Dictionary=rehearsals[id][key]
			var pos:Vector3=actors[i].position
			var dir:Vector3=pos.direction_to(Vector3.ZERO)
			var rotation:=FX.yaw(dir)
			for j in clip.fx.size():
				var event:Dictionary=clip.fx[j]
				var f:=(age-float(event.t)/30.)/float(event.duration)
				if f<.0 or f>=1.:continue
				var origin:=pos+FX.point(event.at).rotated(Vector3.UP,rotation)
				var end:=pos+FX.point(event.to).rotated(Vector3.UP,rotation) if event.get("to") is Dictionary else origin
				var move:=str(event.shape) if event.shape in FX.MOVER else ""
				var aim:=FX.point(event.dir).rotated(Vector3.UP,rotation) if event.get("dir") is Dictionary else dir
				_exhibit(id+key+str(j),FX.key_for(event),origin,end,aim,f,move,1.)
