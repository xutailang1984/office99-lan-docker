extends Node3D
# The showroom and the live arena use the garden's socket hierarchy. The
# simulation owns movement, hit boxes, action time and skill selection.
const Night = preload("res://nightshift/look.gd")
const View = preload("res://moba/map_view.gd")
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
var squash: Node3D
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
var server_clock := 0.0
var sample_clock := 0.0
var clock := 0.0
var hit_age := 10.0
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
	squash=part(body,Vector3.ZERO)
	Night.prime("squad" if overview else "crew")
	var prefix:=("squad_" if overview else "")+hero+"__"
	pigment=ShaderMaterial.new()
	pigment.shader=Surface
	for row in Bind.PARTS[hero]:
		var key:String=row[0]
		var joint:=part(squash if row[1]=="" else j[row[1]],row[2])
		joint.name=key
		j[key]=joint
		if row[3]:Night.add(joint,prefix+key,pigment,not overview or not Night.lite)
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
	state=data
	sample_clock=time
	server_clock=clampf(server_clock,time,time+.05)

func play_action(action: String) -> void:
	if action=="hit":hit_age=0.

func animate(delta: float, velocity: Vector3) -> void:
	clock+=delta
	server_clock=minf(sample_clock+.10,server_clock+delta)
	hit_age+=delta
	var run:=minf(1.,Vector2(velocity.x,velocity.z).length()/6.5)
	var age:=maxf(0.,server_clock-float(state.get("actionAt",-10)))
	var action:=str(state.get("action",""))
	var key:=action.trim_prefix("cast_") if action.begins_with("cast_") else ""
	var basic:=action=="attack"
	var windup:=.126 if basic else maxf(.08,float(state.get("castWindup",.16)))
	var phase:=age-windup
	# Match the garden's 30 Hz envelopes, evaluated continuously on the host
	# action clock. The local preview uses the same wind-up as a live cast.
	var active:=(basic or key!="") and phase<.64
	var prep:=sin(minf(1.,age/windup)*PI*.68) if active and phase<0. else 0.
	var impact:=pow(clampf(1.-phase*30./11.,0.,1.),2.) if active and phase>=0. else 0.
	var follow:=sin(clampf((phase*30.-1.)/17.,0.,1.)*PI) if active else 0.
	if basic:
		prep*=.52
		impact*=.72
		follow*=.6
	var hit:=clampf(1.-hit_age*30./7.,0.,1.)
	if hit>0. or hit_age-delta<.24:pigment.set_shader_parameter("hit_flash",hit)
	_pose(run,hit,key if active else "",prep,impact,follow)
	_status()

# Same rest poses and moving supports as tools/lineup/field.js and rig.js.
# Network casts have a fourth slot. Map the gesture to the match action,
# never to a new movement or a secondary timer that could change its outcome.
func _pose(run:float,hit:float,key:String,prep:float,impact:float,follow:float) -> void:
	var t:=clock
	var attack:=prep+impact
	var recoil:=impact-.39*prep
	var hold:=prep if key=="r" else 0.
	var big:=impact if key=="r" else 0.
	var y:=.025
	var lean:=.24*run+.29*recoil
	var down:=.32*attack+.29*hit
	var roll:=.105*hit+.026*sin(t*3.)
	var look:=-.23*impact-.18*hit
	var twist:=.33*prep-.13*impact
	var knee:=.1*run
	var l:=.51+.73*prep
	var r:=.71+.64*prep
	var wide:=.06
	var lt:=0.
	var rt:=0.
	var lb:=.05
	var rb:=.07
	var tool:=0.
	var bank:=0.
	var pan:=0.
	var lift:=0.
	var breath:=sin(t*3.)
	var wave:=sin(t*4.8)
	var guard:=bool(state.get("guarding",false))
	if bool(state.get("stunned",false)):roll+=.17;down+=.22
	match hero:
		"printer":
			lift=.13+.27*prep+hold*1.21-.24*impact+.12*follow
			lean+=.61*impact-.34*hold
			look+=hold*.92
			down+=.44*impact
			y+=hold*.29
			twist+=(.67 if key=="e" else .11)*recoil
			j.Writ.rotation=Vector3(.1*wave-.46*lift+.21*down,.16*twist,.118*breath)
			j.Slip.rotation.z=-.21*lift+.08*twist
		"lecturer":
			pan=.07*sin(t*2.1)+(.91*prep if key=="e" else 0.)
			lift=.29+.72*prep
			l=.68+attack*.91
			r=.87+.49*hold
			wide=.22+.28*attack
			tool=.17*impact
			if key=="e":twist+=.76*recoil
			if key=="w":l+=.31*prep
			j.Orrery.rotation=Vector3(-.08,t*.653+lift+.89*pan,.21+.1*breath)
			j.Lens.position.y=.42+.038*breath+.18*lift
			j.Lens.rotation=Vector3(tool,pan,0)
			j.StandL.rotation.z=-.23-.4*lift
			j.StandR.rotation.z=.23+.4*lift
			j.Reel.rotation.x=t*1.58+1.99*lift
			j.Pointer.rotation.x=-l-.09+lift*.18
		"stapler":
			var fire:=impact
			r=1.11-.24*fire
			l=.94+.21*fire
			rt=.21
			lt=-.19
			lean+=.24-.53*fire
			tool=.192*fire
			if key=="e":down+=attack*.48;roll-=.32*attack
			if key=="w":tool+=prep*.64;l+=.32*prep
			if key=="r":wide+=.36*prep
			j.Strip.rotation=Vector3(.044*wave+.31*fire,.1*breath,-.08*sin(t*13.)*run)
			j.Lever.rotation.x=.27*(1.-fire)
			j.Feeder.rotation.x=.11+.13*fire
		"archer":
			var jump:=follow if key=="e" else 0.
			y+=.76*jump
			knee=.97*jump
			roll-=.42*jump
			twist+=jump*.93-.47*prep
			lift=.26+.51*jump
			l=.79+.58*prep
			r=.86-.48*prep
			wide+=.124*prep+(.21*prep if key=="w" else 0.)
			bank=follow*.4
			j.Ribbon.rotation=Vector3(-l-lb+.1,0,.1+.24*lift)
			j.Ribbon.position=Vector3(0,.24+.24*lift,-.226-.184*lift)
			j.Fletch.rotation=Vector3(.13+.19*sin(t*13.)*run+.39*knee,.36*breath-.62*twist,-.1*wave)
		"courier":
			var dash:=follow if key in ["q","r"] else 0.
			lean+=.89*dash
			r=.98-.78*dash+.57*prep
			l=.37+1.19*dash+impact
			if key=="e":l+=1.19*prep
			y+=.31*dash
			down+=.47*impact
			twist+=(.83 if key in ["q","r",""] else -.39)*recoil
			roll+=.19*dash
			knee+=.59*dash
			j.Scarf.rotation=Vector3(.14+.19*wave-.45*run,.26*sin(t*13.)*run-.19*twist,.16*wave)
			j.Roll.rotation.x=.38*run+.16*twist
			for i in 3:
				var tail:Node3D=j["Tail"+str(i)]
				tail.rotation.y=.11*sin(t*7.-i*.6)-.2*twist
				tail.position.y=-.08-i*.12+run*i*.06+.055*sin(5.*t-i*.48)
		"mechanic":
			l=.65+.68*hold
			r=.65+.91*attack
			twist+=.69*recoil
			bank=.88*hold
			tool=.47*hold-.72*impact
			down+=.48*hold
			lean+=.183-.44*hold
			if key=="w":l+=.81*prep;wide+=.4*prep
			if key=="e":lean+=.38*attack
			j.Gauge.rotation.x=.076-t*3.7-tool*1.3-1.31*twist
			var fill:=3. if bool(state.get("ult",false)) else 3.*maxf(hold,big)
			for i in 3:j["Valve"+str(i)].position.y=.35+.22*clampf(fill-i,0.,1.)
		"barista":
			tool=-.36*prep-.42*impact+.08*sin(t*5.)
			l=.77+.63*attack
			r=.82+.53*attack
			rb=.27
			lb=.12
			wide=.094+.17*attack
			twist+=.81*hold
			roll+=.09*follow
			if key=="e":r+=.96*prep
			if key=="w":twist+=.38*attack
			j.SteamPot.rotation=Vector3(.07*wave+.25*down,-.47*twist,.05*wave+.13*sin(t*13.)*run)
			j.Saucer.rotation=Vector3(-l-lb,0,wide)
			j.Saucer.position=Vector3(-.147,.337,-.06)
		"broadcaster":
			var clean:=attack if key=="e" else 0.
			var boost:=hold+big
			l=.57+1.1*clean+.74*boost
			r=.82+.82*prep+.91*clean
			wide=.13+.91*clean+.64*boost
			y+=.06+.05*sin(9.1*t)
			look=.35*attack
			tool=.38*attack
			if key=="w":wide+=.39*attack
			j.Signal.rotation=Vector3(-.1*wave-.23*clean,.19*sin(t*13.)*run,.079*wave+.22*boost)
			j.Headset.position.y=clean*.31
			j.Headset.rotation.z=-.21*clean
			j.Horn.rotation.y=boost*.51+.09
			j.Horn.position.x=.722+.19*boost
			j.Horn.position.z=.29-.84*boost
		"guardian":
			var opened:=hold
			wide+=.87*opened
			pan=-.89 if guard else 0.
			l=.54+.81*hold+(.61 if guard else 0.)
			r=.68+1.15*hold
			down+=(.59 if guard else 0.)+.31*big
			lean+=.38 if guard else 0.
			if key=="e":l+=.65*attack;pan-=.75*prep
			if key=="w":r+=1.22*prep;down+=.41*impact
			if key=="q" or key=="":lean+=.32*attack;r+=.72*prep
			j.Index.rotation.x=.18+.26*opened
			j.Index.position.y=.61+.19*opened+.034*breath
			j.Archive.rotation=Vector3(-l-lb,pan,wide)
			for side in [-1.,1.]:
				var door:Node3D=j.FileL if side<0 else j.FileR
				door.position.x=side*(.615+.33*opened)
				door.position.z=.19-.37*opened
				door.rotation.y=-side*(.13+.79*opened)
		"custodian":
			lean=.18*attack-.14*run
			pan=-.42 if guard else 0.
			l=.62+(.91 if guard else 0.)
			r=.62+.88*attack
			twist=.36*recoil
			roll=.071*attack
			if key=="e":l+=.81*prep
			if key=="w":pan+=.54*attack
			j.Baffle.rotation=Vector3(-l-lb,pan,wide)
			j.Baffle.scale=Vector3(1.8,1.3,1) if guard else Vector3.ONE
			j.Skiff.rotation.y=pan
			j.Skiff.position.y=-(.02+.014*breath-.06*down)
			j.Brush.rotation.x=t*5.1+4.97*hold
			j.MopWing.position.z=-.712-.55*hold
			j.MopWing.scale.x=1.+.62*hold
			run=0.
	if bool(state.get("recalling",false)):
		look=-.83
		y+=sin(t*4.)*.06
	var step:=sin(t*13.)*run
	body.position.y=y+.02+.014*breath+.055*absf(step)-down*.19
	body.rotation=Vector3(lean*.18,twist*.35,roll)
	squash.scale=Vector3(1.+.04*down,1.-.09*down,1.+.04*down)
	torso.rotation=Vector3(lean*.23+float(LEAN.get(hero,0.)),twist*.65,.03*step)
	for k in sockets:j[k].position=torso.transform*sockets[k]
	head.rotation=Vector3(.02*breath-look*.27-lean*.18,-twist*.3+.025*sin(3.4*t),.02*breath-.22*roll)
	left.rotation=Vector3(l-.31*step,lt,-wide-.035*breath)
	right.rotation=Vector3(r+.31*step,rt,wide+float(OUTWARD.get(hero,0.))+.035*breath)
	forearms[0].rotation.x=lb
	forearms[1].rotation.x=rb
	var rest:=-.63+.25*sin(r-.55) if hero=="mechanic" else -.22 if hero=="broadcaster" else 0.
	prop.rotation=Vector3(-r-rb+tool-(.068 if hero=="stapler" else 0.),0.,bank+rest)
	prop.position=prop.basis*Vector3(0,0,float(GAP.get(hero,-.125)))+Vector3(0,-.255,-.043)
	var ready:=float(STAGGER.get(hero,0.))*(1.-run)
	var stance:=float(STANCE.get(hero,.055))
	j.LegL.rotation=Vector3(.77*step+knee*.63+ready,.42*ready,-stance-.18*down)
	j.LegR.rotation=Vector3(-.77*step+knee*.96-ready,-.68*ready,stance+.18*down)
	shins[0].rotation.x=-maxf(0.,-step)*.93-knee*.9
	shins[1].rotation.x=-maxf(0.,step)*.93-knee*1.16
	if hero=="printer":_stamp(clampf(lift,-.45,1.4),.66*impact,breath,twist)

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
