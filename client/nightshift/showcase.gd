extends Node3D
# An offline preview using the live actors, map and shaders, with no network
# bridge to a match. The pressure scene is a local animation fixture only.
const Night=preload("res://nightshift/look.gd")
const Podium=preload("res://nightshift/plinth.gd")
const Magic=preload("res://nightshift/magic.gd")
const Arena=preload("res://moba/game.gd")
const World=preload("res://survival/world.gd")
const FX=preload("res://moba/hero_fx.gd")
const Strike=preload("res://survival/enemy_strike.gd")
const BOSSES=["boss_crab","auditor","overload","boss_shredder","boss_printer","boss_coffee_boiler","boss_stamp_press"]
const MOVES=["slam","stamp_marks","overload_ring","shredder_fan","printer_wave","coffee_wave","stamp_press"]
const ZONES=[
	{"id":"class","kind":"projection","x":2.42,"z":-1.28,"team":0,"radius":4.5},
	{"id":"tea","kind":"tea","x":-5.2,"z":3.95,"team":0,"radius":5.},
	{"id":"sign","kind":"wet_floor","x":6.12,"z":-5.25,"team":1,"radius":3.},
	{"id":"line","kind":"tape","x":-1.52,"z":-5.22,"team":1,"radius":2.5}]
const SOLO_AREAS={"lecturerr":"projection","baristar":"tea","custodianw":"wet_floor","staplere":"tape"}
const SOLO_SIGNS={
	"lecturerq":"light","lecturerw":"guard","lecturere":"frame",
	"printerw":"light","printere":"bind","printerr":"stamp_drop",
	"mechanicq":"wrench","mechanicw":"guard","mechanice":"haste","mechanicr":"overload",
	"custodianq":"clean","custodiane":"guard","custodianr":"clean",
	"broadcasterw":"guard","broadcastere":"rally","broadcasterr":"sound",
	"guardianq":"haste","guardianw":"wrench","guardiane":"guard","guardianr":"slam",
	"archere":"haste","baristaq":"restore","baristae":"guard",
	"courierq":"haste","courierw":"haste","courierr":"rush","staplerw":"overload","staplerr":"overload"}
const SOLO_FLIGHTS={"archerq":"arrow","archerw":"arrow","archerr":"great_arrow","staplerq":"staple",
	"printerq":"stamp","couriere":"hook","baristaw":"coffee_bolt","broadcasterq":"sound"}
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

func _ready() -> void:
	heroes=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json")).heroes
	if OS.has_feature("web"):
		bridge=JavaScriptBridge.get_interface("officeStudio")
		if bridge!=null:
			accept(JSON.parse_string(str(bridge.poll())))
			if stage!="arena":Magic.warm(cam)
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
		action=str(data.get("action","idle"))
		t=0.
		last_cycle=-1
		last_beat=-1
		if is_instance_valid(effect):effect.free()
		effect=null
		if stage=="arena":arena._sync_zones(ZONES if action=="cast" else [])
		if stage=="camp" and action!="cycle":world.set_clock(.415 if action=="day" else .9)
	screen=Vector2(float(data.get("width",0.)),float(data.get("height",0.)))
	yaw=float(data.get("yaw",-.32))
	spinning=bool(data.get("spinning",false))
	closeup=bool(data.get("closeup",false)) and stage in ["heroes","staff","bosses"]
	zoom=clampf(float(data.get("zoom",1.)),.79,1.44)

func _process(delta:float) -> void:
	if bridge!=null:
		var packet:=str(bridge.poll())
		if packet!="":
			var data=JSON.parse_string(packet)
			if data is Dictionary:accept(data)
	t+=delta
	if spinning:yaw+=delta*.475
	var size:=get_viewport().get_visible_rect().size
	match stage:
		"heroes","staff","bosses":
			model.set_camera(yaw,zoom,size.x<size.y,closeup,screen)
			if stage=="heroes":_hero(delta)
			elif stage=="staff":_staff(delta)
			else:_boss(delta)
		"camp":
			if action=="cycle":world.set_clock(.645-.274*cos(t*.46))
			cam.position=Vector3(4.73*sin(yaw)/maxf(zoom,.96),7.51,4.73*cos(yaw)/maxf(zoom,.96))
			cam.fov=67./minf(zoom,.96)
			cam.look_at(Vector3(0.,6.51,0.))
		"arena":_crowd(delta)
	refresh+=delta
	if refresh>=.25 and bridge!=null:
		refresh=0.
		bridge.note(JSON.stringify({"view":stage,"selected":selected,"action":action,
			"fps":Engine.get_frames_per_second(),"draw":Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME),
			"faces":Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME),"yaw":yaw,"zoom":zoom,"closeup":closeup,
			"flights":arena.projectile_nodes.size() if arena else 0,"cast":actors.size(),"minions":runners.size(),"zones":arena.zone_nodes.size() if arena else 0,
			"time":t,"effects":is_instance_valid(effect),"msaa":get_viewport().msaa_3d,"renderScale":get_viewport().scaling_3d_scale,"loaded":Night.active,"survival":Night.watch,"lite":Night.lite,"modelTier":Night.Grade.ID,"gridMm":Night.Grade.HEAD,"relief":Night.relief}))

func _staff(delta:float) -> void:
	var h=model.subject
	var phase:=fmod(t,3.8)
	var damaged:=action=="repair" and phase>.6 and phase<2.9
	var hp:=16 if damaged and phase<1.84 else 53 if damaged else 100
	if damaged and last_beat!=floori(t/3.8):
		last_beat=floori(t/3.8)
		h.play_action("hit")
	h.apply_state({"grounded":true,"hp":hp,"maxHp":100})
	h.animate(delta,Vector3(0.,0.,-4.8) if action=="run" else Vector3.ZERO)

func _hero(delta:float) -> void:
	var h=model.subject
	var phase:=fmod(t,2.32)
	var skill:Dictionary=heroes[selected].skills.get(action,{})
	var windup:=float(skill.get("windup",.16))
	var casting:=not skill.is_empty() and phase<=windup+.54
	h.apply_state({"action":"cast_"+action if casting else ("attack" if action=="attack" else "idle"),
		"actionAt":t-(fmod(t,.84) if action=="attack" else phase),"castWindup":windup},t)
	h.animate(delta,Vector3(6.4,0.,0.) if action=="run" else Vector3.ZERO)
	if skill.is_empty():return
	var time:=phase-windup
	var key:=selected+action
	var circle:String=SOLO_AREAS.get(key,"")
	var shape:String=SOLO_SIGNS.get(key,"")
	var flight:String=SOLO_FLIGHTS.get(key,"")
	var tint:=Color(str(heroes[selected].color)).lightened(.18)
	var duration:=1.55 if circle!="" else .57
	if time>=0 and time<duration:
		if not is_instance_valid(effect):
			effect=Node3D.new()
			model.ring.add_child(effect)
			effect.position.y=-.105
			# Solo effects are miniatures. Full-size zones use match units in _arena.
			if circle!="":FX.zone(effect,circle,1.80,Color("9bd4bf"))
			elif shape=="slam" and Night.active:Magic.disc(effect,shape,1.74,tint)
			elif shape=="rush" and Night.active:Magic.symbol(effect,"overload",Color("eb7652"))
			elif flight!="":
				var flock:=Node3D.new()
				flock.name="Flock"
				effect.add_child(flock)
				for i in (3 if key=="archerw" else 1):
					var mark:=Node3D.new()
					flock.add_child(mark)
					if key=="archerw":mark.rotation.y=(i-1)*.56
					FX.projectile(mark,flight,.53 if i==0 else .41,Color("62c1e2"))
					mark.scale=Vector3.ONE*.56
			elif shape!="":FX.ability(effect,shape,1.72,tint)
			if Night.active and not effect.has_node("Spark"):
				Magic.sparks(effect,Vector3(0.,1.,-.12),Color("8affc0") if shape=="restore" else tint,13,1.53)
		var elapsed:=clampf(time/duration,0.,1.)
		if flight!="":
			var flock:Node3D=effect.get_node("Flock")
			for track in flock.get_children():
				track.position=Vector3(.44,1.47+sin(PI*elapsed)*.19,-.63)+track.basis.z.normalized()*(-elapsed*1.32)
				track.scale=Vector3.ONE*.65*maxf(.002,1.-smoothstep(.75,.99,elapsed))
		if Night.active:Magic.advance(effect,elapsed)
	elif is_instance_valid(effect):
		effect.free()
		effect=null

func _boss(delta:float) -> void:
	var h=model.subject
	var pulse:=fmod(t,3.48)
	var move:String=MOVES[BOSSES.find(selected)]
	var pose:="CHASE"
	if action=="windup":pose="WINDUP" if pulse<1.42 else "RECOVER" if pulse<2.15 else "WEAK"
	if action=="weak":pose="WEAK"
	h.apply_state({"state":pose,"attackKind":move,"attackTimeline":{"startedAt":0.,"windup":1.42},
		"serverTime":pulse,"variantId":selected,"weak":pose=="WEAK","hp":900})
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
		var key:String=["q","w","e","r"][floori((t+.18*i)/2.9)%4]
		var casting:=action=="cast" and age<.88
		h.apply_state({"action":"cast_"+key if casting else "idle","actionAt":t-age,
			"castWindup":float(heroes[h.hero].skills[key].windup)},t)
		h.animate(delta,Vector3(0,0,0 if casting else 4.3))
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
			var a:Vector3=actors[k].position
			var b:Vector3=actors[9-k].position
			var p:=a.lerp(b,fmod(t*(.68+.058*k)+.23*k,1.))
			var direction:=a.direction_to(b)
			rows.append({"id":"stage"+str(k),"x":p.x,"z":p.z,"dx":direction.x,"dz":direction.z,"team":k%2,"kind":["staple","stamp","arrow","light_bolt","sound","coffee_bolt"][k],"width":.41})
		arena._sync_projectiles(rows)
		for row in rows:arena.projectile_nodes[row.id].position=Vector3(row.x,1.15,row.z)
	elif not arena.projectile_nodes.is_empty():arena._sync_projectiles([])
	if action=="cast" and Night.active:
		var beat:=floori(t*2.)
		if beat!=last_beat:
			last_beat=beat
			if is_instance_valid(effect):effect.free()
			effect=Node3D.new()
			arena.add_child(effect)
			effect.position=actors[beat%10].position
			Magic.sparks(effect,Vector3.UP*1.1,Color("ffc352"),14,1.88)
			Magic.disc(effect,"stamp_drop" if beat%2 else "light",2.1,Color("ff8966") if beat%2 else Color("94fdec"),beat%2==1)
		Magic.advance(effect,fmod(t*2.,1.))
