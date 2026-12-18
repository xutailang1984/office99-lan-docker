extends Node3D
const Wear = preload("res://nightshift/wear.gd")
# The showroom and the live arena use the garden's socket hierarchy. The
# simulation owns movement, hit boxes, action time and skill selection.
const Impact = preload("res://nightshift/impact.gd")
const Night = preload("res://nightshift/look.gd")
const View = preload("res://moba/map_view.gd")
const Tracks = preload("res://moba/combat_tracks.gd")
const Bind = preload("res://moba/hero_bind.gd")
const Surface = preload("res://nightshift/crew.gdshader")
const GAP := {"mechanic":.142,"broadcaster":.016,"guardian":-.075,"stapler":-.073,"courier":-.068,"custodian":0.,"barista":.017,"archer":-.024}
const OUTWARD := {"mechanic":.20,"broadcaster":.125,"courier":.09,"barista":.065}
const LEAN := {"courier":.133,"archer":.041,"stapler":.077,"mechanic":.081,"lecturer":-.044,"broadcaster":-.021,"guardian":.045}
const STAGGER := {"courier":.186,"archer":.115,"stapler":.08,"mechanic":.12,"lecturer":.06,"broadcaster":-.084,"guardian":.047,"barista":.002}
const STANCE := {"courier":.055,"archer":.055,"stapler":.077,"mechanic":.108,"lecturer":.031,"broadcaster":.061,"guardian":.103,"barista":.071,"printer":.073}

var hero := "stapler"
var overview := false
var accent := Color("efc44c")
var body: Node3D
var torso: Node3D
var head: Node3D
var left: Node3D
var right: Node3D
var prop: Node3D
var forearms: Array[Node3D]=[]
var shins: Array[Node3D]=[]
var j: Dictionary[String,Node3D]={}
var sockets: Dictionary[String,Vector3]={}
var state: Dictionary = {}
var fallen := false
var server_clock := 0.0
var sample_clock := 0.0
var clock := 0.0
var wear := Wear.new()
var impact := Impact.new()
# The same response weights and shoulder offsets are used by the garden rig.
const BRACE := {"guardian":.51,"custodian":.58,"mechanic":.69,"barista":.72,"courier":.85,"broadcaster":.88}
var pigment: ShaderMaterial
var status_root: Node3D
var buff_root: Node3D
var stun_root: Node3D
var ink_root: Node3D
var shield_root: Node3D
var root_mark: Node3D
var silence_mark: Node3D
var team_color := Color("62c1e2")

func part(parent: Node3D, at: Vector3) -> Node3D:
	var n := Node3D.new()
	parent.add_child(n)
	n.rotation_order=EULER_ORDER_XYZ
	n.position=at
	return n

func setup(id: String, own_team: int, hero_color: Color) -> void:
	hero=id
	accent=hero_color
	team_color=View.BLUE if own_team==0 else View.RED
	body=part(self,Vector3.ZERO)
	Night.prime("squad" if overview else "crew")
	wear.hero=true
	Wear.prime("gear" if overview else "display")
	var prefix:=("squad_" if overview else "")+hero+"__"
	pigment=ShaderMaterial.new()
	pigment.shader=Surface
	for row in Bind.PARTS[hero]:
		var key:String=row[0]
		var joint:=part(body if row[1]=="" else j[row[1]],row[2])
		joint.name=key
		j[key]=joint
		if row[3]:wear.bind(Night.add(joint,prefix+key,pigment,not overview or not Night.lite),prefix+key)
	torso=j.Torso
	head=j.Head
	left=j.ArmL
	right=j.ArmR
	prop=j.Prop
	forearms.assign([j.ForearmL,j.ForearmR])
	shins.assign([j.KneeL,j.KneeR])
	for k in ["Head","ArmL","ArmR"]:sockets[k]=j[k].position-torso.position
	if hero=="custodian":
		for leg in [j.LegL,j.LegR]:
			leg.position.y=.772
			leg.scale.y=.74
	preload("res://nightshift/scenery.gd").charms(self)
	animate(0.,Vector3.ZERO)

func apply_state(data: Dictionary, time: float) -> void:
	var down:=float(data.get("hp",1.))<=0.
	if fallen!=down or time<sample_clock-.11:reset_impact()
	fallen=down
	state=data
	wear.health(data,clock)
	sample_clock=time
	server_clock=time if time<server_clock-.11 else clampf(server_clock,time,time+.05)

func reset_impact() -> void:
	impact.clear()
	wear.reset()
	offsets={}
	outgoing={}
	previous_action=""
	pigment.set_shader_parameter("hit_flash",0.)

func play_action(action:String,payload:Dictionary={}) -> void:
	if action!="hit" or float(payload.get("damage",1.))<=0. or float(state.get("hp",1.))<=0.:return
	var travel:Vector3=payload.get("direction",Vector3.ZERO)
	var push:=Impact.local_push(global_basis if is_inside_tree() else basis,travel)
	var weight:=float(BRACE.get(hero,1.))*(1.08 if payload.get("heavy",false) else .86)
	if state.get("guarding",false):weight*=.55
	impact.trigger(push,weight,float(payload.get("age",0.)))

var previous_action := ""
var outgoing:Dictionary={}
var offsets:Dictionary={}
var changed_at:=-1.

func _sample(action:String,age:float) -> Dictionary:
	var slot:int=["q","e","r"].find(action.trim_prefix("cast_"))
	var index:=clampi(int(state.get("combo",1))-1,0,2) if action=="attack" else slot+3
	var pose:Dictionary={}
	if slot<0 and action!="attack":return pose
	var score:Dictionary=Tracks.SCORES[hero]
	var variation:=0 if action=="attack" else slot+1
	var track:Dictionary=score.accents[variation] if bool(state.get("accent",false)) and variation<score.accents.size() else score.tracks[index]
	var wind:=maxf(.033,float(state.get("castWindup",track.wind)))
	var recovery:=maxf(.033,float(state.get("recovery",track.recovery)))
	if age<0. or age>=wind+recovery:return pose
	var x:=age/wind-1. if age<wind else (age-wind)/recovery
	var rows:Array=track.rows
	var i:=1
	while i<rows.size()-1 and x>float(rows[i][0]):i+=1
	var a:Array=rows[i-1]
	var b:Array=rows[i]
	var u:=(x-float(a[0]))/(float(b[0])-float(a[0]))
	var f:=u*u*(1.93-.93*u) if float(b[0])==0. else u*u*(3.-2.*u)
	for col in track.active.size():pose[track.active[col]]=lerpf(float(a[col+1]),float(b[col+1]),f)
	return pose

func animate(delta: float, velocity: Vector3, playback_tick:=false) -> void:
	clock+=delta
	if wear.active:wear.step(clock)
	# Only live snapshots need extrapolation. Gallery time is already exact.
	server_clock=sample_clock if playback_tick else minf(sample_clock+.10,server_clock+delta)
	var lit:=impact.light_age<Impact.FLASH
	impact.advance(delta)
	var run:=minf(1.,Vector2(velocity.x,velocity.z).length()/6.5)
	var age:=maxf(0.,server_clock-float(state.get("actionAt",-10)))
	var action:=str(state.get("action",""))
	var signature:=action+"_"+str(state.get("actionSeq",state.get("actionAt",-1)))
	if signature!=previous_action:
		outgoing=offsets if delta>0. and delta<.1 and not (playback_tick and server_clock<delta+.00001) else {}
		previous_action=signature
		changed_at=clock
	offsets=_sample(action,age)
	var wind:=maxf(.033,float(state.get("castWindup",.2)))
	var fade_window:=minf(.092,.48*wind) if action=="attack" or action.begins_with("cast_") else .092
	var fade:=pow(clampf(1.-(clock-changed_at)/fade_window,0.,1.),2.)
	if fade>0.:
		for k in outgoing:offsets[k]=lerpf(float(offsets.get(k,0)),float(outgoing[k]),fade)
	if lit:pigment.set_shader_parameter("hit_flash",impact.light())
	var pose:Dictionary=Tracks.SCORES[hero].ready.duplicate()
	for k in offsets:pose[k]=float(pose.get(k,0))+float(offsets[k])
	var stance_key:=str(state.get("stance",""))
	var support:Dictionary=Tracks.STANCE.get(stance_key,{})
	for k in support:pose[k]=float(pose.get(k,0))+float(support[k])
	if stance_key=="spin" and action!="cast_r" and not offsets.is_empty():
		var tail:=wind+float(state.get("recovery",.5))-age
		var follow:=clampf(minf(age/.08,tail/.16),0.,1.)
		pose.spread=float(pose.get("spread",0))-.88*follow
		pose.drive=float(pose.get("drive",0))+.17*follow
	elif stance_key=="show":
		var beat:=sin(maxf(.0,server_clock-float(state.get("stanceAt",.0)))*TAU*4.)
		pose.spring=float(pose.get("spring",0))+.37*beat
		pose.lift=float(pose.get("lift",0))+.07*beat
	_pose(run,impact.sample(),pose)
	_status()

func _pose(run:float,push:Vector3,pose:Dictionary) -> void:
	var t:=clock
	var sprung:=float(pose.get("spring",0))
	var gaze:=float(pose.get("gaze",0))
	var y:=.025+float(pose.get("y",0))
	if hero=="custodian":run=0.
	var lean:=.24*run+float(pose.get("lean",0))
	var down:=float(pose.get("down",0))
	var roll:=.026*sin(t*3.)+float(pose.get("roll",0))
	var look:=float(pose.get("look",0))
	var twist:=float(pose.get("twist",0))
	var knee:=.1*run+float(pose.get("knee",0))
	var l:=float(pose.get("left",0))
	var r:=float(pose.get("right",0))
	var wide:=.06+float(pose.get("spread",0))
	var lt:=float(pose.get("lTurn",0))
	var rt:=float(pose.get("rTurn",0))
	var lb:=.05+float(pose.get("lBend",0))
	var rb:=.07+float(pose.get("rBend",0))
	var tool:=float(pose.get("prop",0))
	var bank:=float(pose.get("toolRoll",0))
	var pan:=float(pose.get("pan",0))
	var lift:=float(pose.get("lift",0))
	var breath:=sin(t*3.)
	var wave:=sin(t*4.8)
	var guard:=bool(state.get("guarding",false))
	if bool(state.get("stunned",false)):roll+=.17;down+=.22
	match hero:
		"printer":
			j.Writ.rotation=Vector3(.1*wave-.46*lift+.21*down+.29*sprung,.16*twist,.118*breath)
			j.Slip.rotation.z=-.21*lift+.08*twist+.42*sprung
		"lecturer":
			pan+=.07*sin(t*2.1)
			j.Orrery.rotation=Vector3(-.08,t*.653+lift+.89*pan,.21+.1*breath)
			j.Lens.position.y=.42+.038*breath+.18*lift
			j.Lens.rotation=Vector3(tool,pan,0)
			j.StandL.rotation.z=-.23-.4*lift
			j.StandR.rotation.z=.23+.4*lift
			j.Reel.rotation.x=t*1.58+1.99*lift+1.46*sprung
			j.Pointer.rotation.x=-l-.09+lift*.18
		"stapler":
			var fire:=float(pose.get("fire",0))
			j.Strip.rotation=Vector3(.044*wave+.31*fire-.43*sprung,.1*breath,-.08*sin(t*13.)*run)
			j.Lever.rotation.x=.27*(1.-fire)
			j.Feeder.rotation.x=.11+.13*fire+.35*sprung
		"archer":
			j.Ribbon.rotation=Vector3(-l-lb+.1,0,.1+.24*lift-.39*sprung)
			j.Ribbon.position=Vector3(0,.24+.24*lift,-.226-.184*lift+.14*sprung)
			j.Fletch.rotation=Vector3(.13+.19*sin(t*13.)*run+.39*knee,.36*breath-.62*twist+.36*sprung,-.1*wave)
		"courier":
			j.Scarf.rotation=Vector3(.14+.19*wave-.45*run-.48*sprung,.26*sin(t*13.)*run-.19*twist,.16*wave)
			j.Roll.rotation.x=.38*run+.16*twist
			for i in 3:
				var tail:Node3D=j["Tail"+str(i)]
				tail.rotation.y=.11*sin(t*7.-i*.6)-.2*twist-.18*sprung*(i+1)
				tail.position.y=-.08-i*.12+run*i*.06+.055*sin(5.*t-i*.48)
		"mechanic":
			j.Gauge.rotation.x=.076-t*3.7-tool*1.3-1.31*twist+1.27*sprung
			var fill:=.5*float(state.get("attackStacks",0))
			for i in 3:j["Valve"+str(i)].position.y=.35+.22*clampf(fill-i,0.,1.)
		"barista":
			tool+=.08*sin(t*5.)
			j.SteamPot.rotation=Vector3(.07*wave+.25*down-.31*sprung,-.47*twist,.05*wave+.13*sin(t*13.)*run)
			j.Saucer.rotation=Vector3(-l-lb,0,wide)
			j.Saucer.position=Vector3(-.147,.337,-.06)
		"broadcaster":
			var clean:=float(pose.get("clean",0))
			var boost:=float(pose.get("boost",0))
			y+=.05*sin(9.1*t)
			j.Signal.rotation=Vector3(-.1*wave-.23*clean,.19*sin(t*13.)*run,.079*wave+.22*boost-.31*sprung)
			j.Headset.position.y=clean*.31
			j.Headset.rotation.z=-.21*clean
			j.Horn.rotation.y=boost*.51+.09
			j.Horn.position.x=.722+.19*boost
			j.Horn.position.z=.29-.84*boost
		"guardian":
			var opened:=float(pose.get("open",0))
			j.Index.rotation.x=.18+.26*opened+.4*sprung
			j.Index.position.y=.61+.19*opened+.034*breath+.09*sprung
			j.Archive.rotation=Vector3(-l-lb,pan,wide)
			for side in [-1.,1.]:
				var door:Node3D=j.FileL if side<0 else j.FileR
				door.position.x=side*(.615+.33*opened)
				door.position.z=.19-.37*opened
				door.rotation.y=-side*(.13+.79*opened+.24*sprung)
		"custodian":
			var plow:=float(pose.get("plow",0))
			j.Baffle.rotation=Vector3(-l-lb,pan,wide)
			j.Baffle.scale=Vector3(1.8,1.3,1) if guard else Vector3.ONE
			j.Skiff.rotation.y=pan
			j.Skiff.position.y=-(.02+.014*breath-.06*down)
			j.Brush.rotation.x=t*5.1+4.97*plow
			j.MopWing.position.z=-.712-.55*plow-.21*sprung
			j.MopWing.scale.x=1.+.62*plow
			run=0.
	if bool(state.get("recalling",false)):
		look=-.83
		y+=sin(t*4.)*.06
	var step:=sin(t*13.)*run
	body.position=Vector3(float(pose.get("sway",0)),y+.02+.014*breath+.055*absf(step)-down*.19,-float(pose.get("drive",0))*(1.-.63*run))
	var spin:=.0
	var stance_age:=maxf(.0,server_clock-float(state.get("stanceAt",.0)))
	if str(state.get("stance",""))=="spin":
		spin=-TAU*stance_age
		roll-=.093*sin(spin)
	if str(state.get("stance",""))=="show":lean+=.16*sin(stance_age*TAU*4.)
	if str(state.get("moveKind",""))=="pounce":body.position.y+=.68*sin(PI*float(state.get("progress",0.)))
	body.rotation=Vector3(lean*.18,twist*.35+spin,roll)
	# Only the upper body yields. The skill, gait, root, and props keep time.
	var px:=push.x
	var pz:=push.z
	var flinch:=push.length()
	var turn:=.124*px+.065*pz
	torso.rotation=Vector3(lean*.23+float(LEAN.get(hero,0.))+.119*pz,twist*.65+turn,.03*step-.145*px)
	for k in sockets:j[k].position=torso.transform*sockets[k]
	head.rotation=Vector3(.02*breath-look*.27-lean*.18-.066*pz,-twist*.3+.025*sin(3.4*t)+gaze-.45*turn,.02*breath-.22*roll+.067*px)
	left.rotation=Vector3(l-.31*step+.092*flinch,lt,-wide-.035*breath-.052*px)
	right.rotation=Vector3(r+.31*step+.061*flinch,rt,wide+float(OUTWARD.get(hero,0.))+.035*breath-.052*px)
	forearms[0].rotation.x=lb+.114*flinch
	forearms[1].rotation.x=rb+.053*flinch
	var rest:=-.63+.25*sin(r-.55) if hero=="mechanic" else -.22 if hero=="broadcaster" else 0.
	prop.rotation=Vector3(-r-rb+tool-(.068 if hero=="stapler" else 0.),0.,bank+rest)
	prop.position=prop.basis*Vector3(0,0,float(GAP.get(hero,-.125)))+Vector3(0,-.255,-.043)
	var ready:=float(STAGGER.get(hero,0.))*(1.-run)+float(pose.get("step",0))*(1.-.88*run)
	var stance:=float(STANCE.get(hero,.055))
	j.LegL.rotation=Vector3(.77*step+knee*.63+ready,.42*ready,-stance-.18*down)
	j.LegR.rotation=Vector3(-.77*step+knee*.96-ready,-.68*ready,stance+.18*down)
	shins[0].rotation.x=-maxf(0.,-step)*.93-knee*.9
	shins[1].rotation.x=-maxf(0.,step)*.93-knee*1.16
	if hero=="printer":_stamp(clampf(lift,-.45,1.4),float(pose.get("reach",0)),breath,twist)

func _stamp(lift:float,reach:float,breath:float,twist:float) -> void:
	var elbow:=.39-.31*reach+.13*lift
	var upper:=1.025+.85*lift+.36*reach+.021*breath
	var angle:=upper+elbow
	for arm in [left,right]:arm.rotation=Vector3(upper,0,0)
	for joint in forearms:joint.rotation.x=elbow
	var wrist:=Vector3(0,-.301*cos(upper)-.251*cos(angle)+.043*sin(angle),-.301*sin(upper)-.251*sin(angle)-.043*cos(angle))
	j.Press.rotation=Vector3(lift*.34,twist*.62,.012*breath)
	j.Press.position=left.position.lerp(right.position,.5)+wrist-j.Press.basis*Vector3(0,-.192,-.483)

func _status() -> void:
	buff_root.visible=bool(state.get("ult",false)) or bool(state.get("empowered",false)) or bool(state.get("buff",false))
	buff_root.rotation.y=clock*2
	stun_root.visible=bool(state.get("stunned",false))
	stun_root.rotation.y=clock*4
	var ink_count:=int(state.get("inkStacks",0))
	ink_root.visible=ink_count>0
	for i in range(ink_root.get_child_count()): ink_root.get_child(i).visible=i<ink_count
	root_mark.visible=bool(state.get("rooted",false))
	silence_mark.visible=bool(state.get("silenced",false))
	shield_root.visible=float(state.get("shield",0))>0
	shield_root.rotation.y=sin(clock)*.06
