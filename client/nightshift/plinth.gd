extends Node3D
# Shared light rig and framing for the live showroom and roster photos.
const Night=preload("res://nightshift/look.gd")
const Scenery=preload("res://nightshift/scenery.gd")
const Hero=preload("res://moba/hero_rig.gd")
const Actor=preload("res://survival/actor.gd")
var ring:Node3D
var subject:Node3D
var cam:Camera3D
var focus:=1.35
var distance:=6.48
var photo:=false
var is_hero:=true
var card_color:Color
var close_height:=1.93
var close_size:=1.52
var backdrop:ShaderMaterial

func setup(id:String,config:Dictionary,portrait:=false) -> void:
	photo=portrait
	is_hero=config.has(id)
	var crab:=id in ["boss_crab","auditor","overload"]
	if not is_hero:
		focus=1.28 if crab or id=="boss_stamp_press" else .98
		distance=9.20 if crab else 6.46
	if not Night.active and is_hero:focus=1.13
	card_color=Color(str(config[id].color)) if is_hero else Color("ff765e") if crab else Color("f9ad4d")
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
		subject.setup("boss_crab" if crab else id,0)
		subject.apply_state({"state":"CHASE","variantId":id,"hp":100})
	subject.animate(.01,Vector3.ZERO)
	if is_hero:
		close_height=float({"guardian":2.05,"mechanic":2.03,"custodian":2.04,
			"lecturer":2.06,"printer":1.76}.get(id,1.93)) if Night.active else 1.59
		close_size=1.47 if Night.active else 1.63
	else:
		close_height=focus+.23
		close_size=3.48 if crab else 2.76
	if photo:
		var h:=1.94 if is_hero else focus+.22
		if id in ["guardian","mechanic","custodian"]:h=2.045
		if id=="lecturer":h=2.07
		if id=="printer":h=1.78
		cam.projection=Camera3D.PROJECTION_ORTHOGONAL
		cam.size=1.60 if is_hero else (4.84 if crab else 3.60)
		if id in ["guardian","lecturer","broadcaster","custodian"]:cam.size=1.94
		if not Night.active and is_hero:cam.size=1.44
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
	backdrop.set_shader_parameter("tint",card_color)
	backdrop.set_shader_parameter("simple",Night.lite)
	bg.material_override=backdrop
	add_child(bg)
	Night.prime("campus")
	var podium:=Night.add(self,"league__Gate",Night.material("studio"+id,card_color),false)
	var size:=1.63 if is_hero else (2.51 if crab else 2.02)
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

func set_camera(yaw:float,zoom:float,vertical:bool,closeup:=false) -> void:
	ring.rotation.y=PI+yaw
	if photo:return
	if closeup:
		# Do not move through a prop when the camera rotates past the subject.
		cam.projection=Camera3D.PROJECTION_ORTHOGONAL
		cam.size=close_size*(1.67 if vertical else 1.)/zoom
		cam.position=Vector3(.0,close_height+.425,6.)
		cam.look_at(Vector3(.0,close_height,.0))
		return
	cam.projection=Camera3D.PROJECTION_PERSPECTIVE
	var dist:=distance*(1.42 if vertical else 1.)/zoom
	# Reserve room for the controls at the foot of the frame.
	var target:=Vector3(0.,focus-(.07 if vertical else .33 if not is_hero else .17),0.)
	cam.position=target+Vector3(0,dist*(.21 if is_hero else .26),dist)
	cam.look_at(target,Vector3.UP)
