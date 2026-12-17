extends Node3D
# Shared light rig and framing for the live showroom and roster photos.
const Night=preload("res://nightshift/look.gd")
const Scenery=preload("res://nightshift/scenery.gd")
const Hero=preload("res://moba/hero_rig.gd")
const Actor=preload("res://survival/actor.gd")
var ring:Node3D
var subject:Node3D
var cam:Camera3D
var focus:=1.44
var distance:=6.98
var photo:=false
var is_hero:=true
var is_staff:=false
var card_color:Color
var close_height:=1.93
var close_size:=1.52
var backdrop:ShaderMaterial

func setup(id:String,config:Dictionary,portrait:=false,staff:=false) -> void:
	photo=portrait
	is_staff=staff
	is_hero=config.has(id) and not staff
	Night.present_survival(not is_hero)
	var crab:=id in ["boss_crab","auditor","overload"]
	if is_staff:
		focus=1.01
		distance=4.73
	elif not is_hero:
		# Frame the tallest moving part at the apex of its attack.
		focus=1.40 if crab else 1.10
		distance=9.75 if crab else 7.00
		match id:
			"auditor":
				focus=1.94
				distance=11.58
			"boss_stamp_press":
				focus=1.57
				distance=8.34
			"overload":
				focus=1.49
				distance=10.04
			"boss_printer","boss_shredder":
				focus=1.23
				distance=7.47
	card_color=Color(str(config[id].color)) if is_hero or is_staff else Color("ff765e") if crab else Color("f9ad4d")
	var ambient:=WorldEnvironment.new()
	var env:=Environment.new()
	env.background_mode=Environment.BG_COLOR
	env.background_color=Color("162245")
	env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color=Color("ffeff7")
	env.ambient_light_energy=.612
	env.tonemap_mode=Environment.TONE_MAPPER_LINEAR
	ambient.environment=env
	add_child(ambient)
	# The low fill catches the eye-line even underneath a projecting visor.
	light(Vector3(-46.,31.,0.),Color("fff1dc"),.66,false)
	light(Vector3(6.,-25.,0.),Color("d1dfff"),.24,false)
	if not Night.lite: light(Vector3(-36.,-153.,0.),Color("9beaff"),.43,false)
	cam=Camera3D.new()
	cam.fov=37
	add_child(cam)
	cam.make_current()
	ring=Node3D.new()
	add_child(ring)
	if is_hero:
		subject=Hero.new()
		ring.add_child(subject)
		subject.setup(id,0,card_color)
		subject.apply_state({},0.)
	else:
		subject=Actor.new()
		ring.add_child(subject)
		if is_staff:
			subject.setup("fisherman",Night.Watch.STAFF.find(id))
			subject.apply_state({"grounded":true,"hp":100,"maxHp":100})
		else:
			subject.setup("boss_crab" if crab else id,0)
			subject.apply_state({"state":"CHASE","variantId":id,"hp":100})
	subject.animate(.01,Vector3.ZERO)
	if is_hero:
		close_height=subject.head.global_position.y+.075
		close_size=1.58 if id in ["lecturer","guardian","mechanic","custodian"] else 1.46
	elif is_staff:
		close_height=1.43
		close_size=1.05
	else:
		close_height=focus+.23
		close_size=3.48 if crab else 2.76
	if photo:
		var h:=close_height-.09 if is_hero else focus+.22
		cam.projection=Camera3D.PROJECTION_ORTHOGONAL
		cam.size=1.38 if is_hero else (4.84 if crab else 3.60)
		if id in ["guardian","lecturer","broadcaster","custodian","mechanic"]:cam.size=1.62
		cam.position=Vector3(0.,h+.37,5.)
		cam.look_at(Vector3(0.,h,0.))
		ring.rotation.y=PI-.40
		return
	var bg:=MeshInstance3D.new()
	var board:=QuadMesh.new()
	board.size=Vector2(2.,2.)
	bg.mesh=board
	bg.extra_cull_margin=64.
	bg.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	backdrop=ShaderMaterial.new()
	backdrop.shader=preload("res://nightshift/studio.gdshader")
	backdrop.render_priority=-126
	backdrop.set_shader_parameter("tint",card_color)
	backdrop.set_shader_parameter("simple",Night.lite)
	bg.material_override=backdrop
	add_child(bg)
	Night.prime("campus")
	if is_hero:
		Scenery.ring_shadow(subject,2.62,.011)
		var floor_light:=preload("res://nightshift/magic.gd").pool(self,Vector2(3.8,2.18),card_color,0,.22)
		floor_light.position.y=-.032
	else:
		var podium:=Night.add(self,"league__Gate",Night.material("studio"+id,card_color),false)
		var size:=1.17 if is_staff else (2.51 if crab else 2.02)
		podium.scale=Vector3(size,.92,size)
		podium.position.y=-.226
		Scenery.ring_shadow(self,size*1.55,.015)
	set_camera(-.32,1.,false)

func light(angle:Vector3,tint:Color,energy:float,shadows:bool) -> void:
	var lamp:=DirectionalLight3D.new()
	lamp.rotation_degrees=angle
	lamp.light_color=tint
	lamp.light_energy=energy
	lamp.shadow_enabled=shadows
	add_child(lamp)

func set_camera(yaw:float,zoom:float,vertical:bool,closeup:=false,screen:=Vector2.ZERO) -> void:
	ring.rotation.y=PI+yaw
	if photo:return
	if is_hero:
		# Keep the face unobstructed in a portrait. Do not hide headwear or masks.
		for k in ["ArmL","ArmR","Pointer","Baffle","Archive"]:
			if subject.j.has(k):subject.j[k].visible=not closeup
	# Reserve space in CSS pixels, independently of render resolution and device scale.
	var framing:=1.
	if vertical:
		framing=maxf(1.28,maxf(.78/screen.aspect(),.75/maxf(.32,1.-318./screen.y))) if screen.y>0. else 1.54
	elif screen.y>0. and screen.y<=580.:
		framing=clampf(.79/(1.-136./screen.y),1.08,1.42)
	elif screen.y>0. and screen.y<700.:
		framing=1.15
	if closeup:
		# Do not move through a prop when the camera rotates past the subject.
		cam.projection=Camera3D.PROJECTION_ORTHOGONAL
		cam.size=close_size*framing/zoom
		cam.position=Vector3(.0,close_height+.425,6.)
		cam.look_at(Vector3(.0,close_height,.0))
		return
	cam.projection=Camera3D.PROJECTION_PERSPECTIVE
	var dist:=distance*framing/zoom
	# Reserve room for the controls at the foot of the frame.
	var target:=Vector3(0.,focus-(.18 if vertical else .30 if not (is_hero or is_staff) else .17),0.)
	cam.position=target+Vector3(0,dist*(.21 if is_hero or is_staff else .26),dist)
	cam.look_at(target,Vector3.UP)
