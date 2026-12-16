extends RefCounted
# Opt-in candidate only. The frozen release, actor state and the server stay intact.
const Watch := preload("res://watch/atelier.gd")
static var watch := "--watch" in OS.get_cmdline_user_args() and "--nightshift" in OS.get_cmdline_user_args() and not "--moba" in OS.get_cmdline_user_args()
const PAINT := preload("res://nightshift/pigment.gdshader")
const PACKS := {
	"arcade":"res://nightshift/assets/arcade.glb",
	"distance":"res://nightshift/assets/distance.glb",
	"flair":"res://nightshift/assets/flair.glb",
	"district":"res://nightshift/assets/district.glb",
	"kit":"res://nightshift/assets/kit.glb",
	"props":"res://nightshift/assets/props.glb",
	"field":"res://nightshift/assets/field.glb",
	"campus":"res://nightshift/assets/campus.glb",
	"details":"res://nightshift/assets/details.glb",
	"crew":"res://nightshift/assets/crew.glb",
	"squad":"res://nightshift/assets/squad.glb",
	"staff":"res://nightshift/assets/staff.glb",
	"machines":"res://nightshift/assets/machines.glb"
}
static var active := "--nightshift" in OS.get_cmdline_user_args()
const Grade=preload("res://nightshift/profile.gd")
static var lite := Grade.ID=="light"
static var balanced := Grade.ID=="balanced"
static var relief:=0
static var meshes := {}
static var palettes := {}
static var _packs_loaded := {}

# Apply the reduced render resolution to the 3D surface only. HUD and picking
# always use the original viewport coordinates.
static func quality(view:Viewport) -> void:
	if not active:return
	view.msaa_3d=Viewport.MSAA_2X if Grade.MSAA==2 and relief==0 else Viewport.MSAA_DISABLED
	view.scaling_3d_scale=maxf(.55,Grade.SCALE*(1.0 if relief==0 else .9 if relief==1 else .76))
	view.mesh_lod_threshold=1.8 if lite else 1.35 if balanced else 1.

static func sun_quality(sun:DirectionalLight3D) -> void:
	sun.add_to_group("office99_sun")
	sun.shadow_enabled=not lite and relief==0

static func apply_pressure(view:Viewport,step:int) -> void:
	# Never swap a rig or a collision shape during a match. Only optional
	# layers are eligible. Gameplay tells and health bars are never hidden.
	if not active:return
	relief=clampi(step,0,2)
	quality(view)
	for light in view.get_tree().get_nodes_in_group("office99_sun"):
		light.shadow_enabled=not lite and relief==0
	for effect in view.get_tree().get_nodes_in_group("office99_glow"):
		effect.visible=relief==0

static func prime(pack: String) -> void:
	if _packs_loaded.has(pack): return
	var source:PackedScene=load(PACKS[pack])
	var catalog:Node=source.instantiate()
	for child in catalog.find_children("*","MeshInstance3D",true,false):
		meshes[str(child.name)]=child.mesh
	_packs_loaded[pack]=true
	catalog.free()

static func material(key: String="plain", team_color:=Color.WHITE, damaged:=false) -> ShaderMaterial:
	if not palettes.has(key):
		var paint:=ShaderMaterial.new()
		paint.shader=Watch.SURFACE if watch else PAINT
		paint.set_shader_parameter("tile_pitch",Grade.HEAD*.003)
		paint.set_shader_parameter("wear",1.0 if damaged else 0.0)
		if team_color!=Color.WHITE:
			paint.set_shader_parameter("trim",team_color)
			paint.set_shader_parameter("accent_swap",1.)
		if key.begins_with("world"):
			paint.set_shader_parameter("contour",.037)
			paint.set_shader_parameter("tile_pitch",.138)
		if key=="hand":paint.set_shader_parameter("tile_pitch",.049 if lite else .039 if balanced else .0285)
		if key=="office":paint.set_shader_parameter("tile_pitch",.081)
		if key=="fixtures":paint.set_shader_parameter("tile_pitch",.09)
		if key.begins_with("team"):paint.set_shader_parameter("tile_pitch",.144)
		palettes[key]=paint
	return palettes[key]

static func add(parent:Node3D, key:String, mat:Material=null, shadows:=true) -> MeshInstance3D:
	var part:=MeshInstance3D.new()
	part.name="NS_"+key
	part.mesh=meshes[key]
	part.material_override=mat if mat!=null else material()
	if not shadows: part.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(part)
	return part

static func clear_shapes(parent:Node3D, nested:=false) -> void:
	for child in parent.get_children():
		if child is MeshInstance3D: child.free()
		elif nested and child is Node3D: clear_shapes(child,true)

static func stationery(parent:Node3D,id:String,piece:="Body") -> MeshInstance3D:
	prime("kit")
	return add(parent,"kit_"+id+"__"+piece,material("hand"),false)

static func prop(parent:Node3D,tag:String) -> MeshInstance3D:
	if watch and tag in ["Desk","Debris","Backpack","Parcel"]:
		return Watch.add(parent,tag)
	prime("props")
	return add(parent,"scavenge__"+tag,material("world"))

static func cover(node,kind:String,status:String) -> bool:
	if watch and Watch.set_cover(node,kind,status):return true
	prime("props")
	var key:="cover_"+kind+"__"+status
	if not meshes.has(key):return false
	if not node.material:
		node.material=ShaderMaterial.new()
		node.material.shader=PAINT
		node.material.set_shader_parameter("contour",.043)
		node.material.set_shader_parameter("tile_pitch",.084)
	node.material.set_shader_parameter("wear",1. if status=="damaged" else 0.)
	node._attach_mesh(meshes[key])
	node.mesh_instance.scale=node.dimensions
	return true

static func dress(h) -> void:
	prime("squad" if h.overview else "crew")
	var prefix:="squad_" if h.overview else ""
	var bind:Dictionary={"Torso":h.torso,"Head":h.head,"ArmL":h.left,"ArmR":h.right,
		"LegL":h.leg_l,"LegR":h.leg_r,"Prop":h.prop,"Press":h.stamp_grip,"Lens":h.projector,
		"Archive":h.left,"Ribbon":h.left,"Saucer":h.left,"Skiff":h.body,"Baffle":h.guard_panel}
	for i in h.projector_stands.size():bind["Stand"+("L" if i==0 else "R")]=h.projector_stands[i]
	for i in h.ornaments.size():bind["Tail"+str(i)]=h.ornaments[i]
	clear_shapes(h.body,true)
	# Set up real elbows and knees without moving the shoulder and hip pivots.
	# Reparent locally, so preview and gameplay work even off the scene tree.
	for i in 2:
		var arm:Node3D=h.left if i==0 else h.right
		var leg:Node3D=h.leg_l if i==0 else h.leg_r
		var suffix:="L" if i==0 else "R"
		var fore:Node3D=h.part(arm,Vector3(0.,-.301,0.))
		var calf:Node3D=h.part(leg,Vector3(0.,-.31,0.))
		bind["Forearm"+suffix]=fore
		bind["Knee"+suffix]=calf
		h.forearms.append(fore)
		h.shins.append(calf)
		var anchor:Node3D=h.guard_panel if i==0 else h.prop
		if anchor:
			anchor.reparent(fore,false)
			anchor.position.y+=.301
	h.expression=material().duplicate()
	h.expression.set_shader_parameter("expressive",true)
	for tag in bind:
		var key:String=prefix+h.hero+"__"+tag
		if bind[tag]!=null and meshes.has(key):
			var skin:Material=h.expression if tag in ["Head","Torso"] else material()
			var piece:=add(bind[tag],key,skin)
			if tag in ["Archive","Ribbon","Saucer"]:
				piece.reparent(h.forearms[0],false)
				piece.position.y=.301
	# Correct the shoulder widths of the stylised silhouette without moving the root.
	if h.hero!="printer":
		h.left.position.x=-.522 if h.hero in ["guardian","custodian","mechanic"] else -.399
		h.right.position.x=-h.left.position.x

static func animate_hero(h,speed:float) -> void:
	var stride:float=h.clock*(9.0 if h.hero=="guardian" else 12.0)
	var breath:=sin(float(h.clock)*2.55)
	var effort:float=clampf(float(h.server_clock)-float(h.state.get("actionAt",-10)),0,1.4)
	var cast:bool=str(h.state.get("action","")).begins_with("cast_")
	var prep:float=maxf(.08,float(h.state.get("castWindup",.16)))
	var tilt:=0.
	if cast and effort<prep+.46:
		tilt=smoothstep(0.,prep,effort)-smoothstep(prep,prep+.14,effort)*1.36+smoothstep(prep+.12,prep+.46,effort)*.36
	h.torso.rotation.z+=sin(stride)*speed*.044+breath*.013
	h.torso.rotation.y+=cos(stride)*speed*.115+.19*tilt
	h.head.rotation.y-=cos(stride)*speed*.07+.12*tilt
	h.head.rotation.x+=breath*.025-.11*tilt
	h.body.position.y+=.011*breath-.046*tilt
	var recoil:=sin(minf(float(h.hit_age)*5.,1.)*PI)
	h.expression.set_shader_parameter("gesture",Vector4(h.clock+posmod(h.hero.hash(),73)*.047,speed,tilt,recoil))
	for i in 2:
		var side:=1. if i==0 else -1.
		var lift:=smoothstep(-.32,.92,-side*sin(stride-.89))*speed
		var arm:Node3D=h.left if i==0 else h.right
		var leg:Node3D=h.leg_l if i==0 else h.leg_r
		var bend:=.14+.42*speed+.19*sin(stride+.55)*side*speed+.22*tilt
		if h.hero=="printer":bend=.0
		if h.hero=="custodian":lift=.0
		# The grip rotates with the hand. Preserve the orientation of broad shields.
		if i==0 and h.hero in ["guardian","archer","barista","custodian"]:bend*=.28
		if i==1 and h.hero=="mechanic":bend*=.48
		h.forearms[i].rotation.x=bend
		arm.rotation.x+=bend*.57
		leg.rotation.x+=lift*.51
		h.shins[i].rotation.x=-lift*1.07-.079*maxf(0.,tilt)
		if h.hero=="courier":h.ornaments[i].rotation.y=.09*sin(h.clock*6.45-i*.67)
	var push:=.043*tilt+.057*recoil-cos(stride*2.)*speed*.019
	h.body.scale=Vector3(1.+push*.52,1.-push,1.+push*.52)
	h.body.position.y+=absf(sin(stride-.1))*speed*.055
	h.head.rotation.z-=sin(stride-.57)*speed*.056+recoil*.083
	h.right.rotation.z-=tilt*.112
	h.left.rotation.z+=tilt*.081
	if h.hero=="lecturer":h.projector.position=Vector3(.841,.42+sin(h.clock*2.55-.65)*.045+.13*tilt,.075)

static func distant(kind:String, cached_only:=false) -> ArrayMesh:
	if not active or (cached_only and not _packs_loaded.has("distance")):return null
	prime("distance")
	return meshes.get("distant__"+kind)

static func costume(kind:String) -> String:
	if not active:return ""
	if kind=="fisherman":
		prime("staff")
		return kind
	prime("machines")
	if kind!="courier" and meshes.has(kind+"__Torso"):return kind
	prime("field")
	if meshes.has("wild_"+kind+"__Torso") or kind=="eel":return "wild_"+kind
	return ""

static func dress_actor(a) -> void:
	var player:bool=a.kind=="fisherman"
	var coat:ShaderMaterial=a.rig_material
	if player and watch:
		Watch.uniform_for(a)
		return
	if player:
		coat.set_shader_parameter("trim",a.SHIRTS[a._palette_index])
		coat.set_shader_parameter("accent_swap",1.)
		coat.set_shader_parameter("expressive",true)
	for key in a.joints:
		var ref:String=a._costume+"__"+key
		if meshes.has(ref):
			var item:=add(a.joints[key],ref,coat)
			if key=="Head": item.position.y=.115
			a.mesh_count+=1
			a.triangle_count+=item.mesh.surface_get_array_index_len(0)/3

static func act(a) -> void:
	if a._far_active or a._dead:return
	# Travel is server driven. The bounce applies only to render joints.
	var walk:float=a.move_weight
	var stride:float=a.stride
	var clock:float=a.clock
	if a.kind=="fisherman":
		var free:float=(1.-a.crawl_weight)*(1.-a.rescue_weight)
		a.rig_material.set_shader_parameter("gesture",Vector4(clock+a._palette_index*.31,walk,a._pulse("cast"),a._pulse("hit")))
		a.joints.Head.rotation.z+=sin(stride-.53)*.044*walk*free
		a.joints.Torso.rotation.y+=cos(stride)*.054*walk*free
		a.joints.Torso.scale.y*=1.+.012*sin(clock*2.4)*free
		return
	if not a.joints.has("Torso"):return
	var warn:float=a._enemy_warning
	var hit:float=a.strike_weight()
	var reaction:float=warn*.042-hit*.074+walk*.025*cos(stride*2.)+.011*sin(clock*3.1)
	a.joints.Torso.scale*=Vector3(1.+.46*reaction,1.-reaction,1.+.46*reaction)
	if a.kind=="boss_crab":
		a.joints.PaperStack.rotation.z+=.048*sin(clock*4.5)*warn
		if a.joints.AuditStamp.visible:
			a.joints.AuditStamp.rotation.z+=.045*sin(clock*9.7)*warn
	elif a.kind in ["medic_bug","courier","jammer","shield_bug","breaker","battery_mite","eraser_cart"]:
		a.joints.Torso.rotation.z+=walk*sin(stride)*.082
		a.joints.Torso.position.y+=walk*absf(sin(stride))*.066

static func shadow() -> Material:
	if not palettes.has("contact"):
		var ink:=ShaderMaterial.new()
		ink.shader=preload("res://nightshift/shadow.gdshader")
		palettes["contact"]=ink
	return palettes["contact"]

static func arena_light(env:Environment,sun:DirectionalLight3D) -> void:
	env.background_color=Color("101d36")
	env.ambient_light_color=Color("dae8ff")
	env.ambient_light_energy=.55
	sun.rotation_degrees=Vector3(-54,32,0)
	sun.light_color=Color("ffedcf")
	sun.light_energy=.66
	sun.shadow_bias=.045
	sun_quality(sun)
	sun.directional_shadow_max_distance=48. if balanced else 85.
	sun.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
