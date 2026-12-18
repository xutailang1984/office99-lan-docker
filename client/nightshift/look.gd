extends RefCounted
# The same production materials are used for native, browser and showroom views.
const Watch := preload("res://watch/atelier.gd")
static var watch := not "--moba" in OS.get_cmdline_user_args() and not "--showcase" in OS.get_cmdline_user_args()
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
	"machines":"res://nightshift/assets/machines.glb"
}
static var active := true
const Grade=preload("res://nightshift/profile.gd")
static var lite := Grade.ID=="light"
static var balanced := Grade.ID=="balanced"
static var relief:=0
static var meshes := {}
static var palettes := {}
static var _packs_loaded := {}

# A showroom can switch engines' material families without a page load.
# Drop material references only after the old scene has been freed.
static func present_survival(on:bool) -> void:
	if watch!=on:
		palettes.clear()
		watch=on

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
		if key=="world_furniture":paint.set_shader_parameter("furniture",true)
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

static func distant(kind:String, cached_only:=false) -> ArrayMesh:
	if not active or (cached_only and not _packs_loaded.has("distance")):return null
	prime("distance")
	return meshes.get("distant__"+kind)

static func costume(kind:String) -> String:
	if not active:return ""
	if kind=="fisherman":return kind
	prime("machines")
	if kind!="courier" and meshes.has(kind+"__Torso"):return kind
	prime("field")
	if meshes.has("wild_"+kind+"__Torso") or kind=="eel":return "wild_"+kind
	return ""

static func dress_actor(a) -> void:
	var coat:ShaderMaterial=a.rig_material
	if a.kind=="fisherman":
		Watch.uniform_for(a)
		return
	a.Wear.prime("plates")
	for key in a.joints:
		var ref:String=a._costume+"__"+key
		if meshes.has(ref):
			var item:=add(a.joints[key],ref,coat)
			a.wear.bind(item,ref)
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
		a.rig_material.set_shader_parameter("gesture",Vector4(clock+a._palette_index*.31,walk,a._pulse("cast"),a.impact.light()))
		a.joints.Head.rotation.z+=sin(stride-.53)*.044*walk*free
		a.joints.Torso.rotation.y+=cos(stride)*.054*walk*free
		a.joints.Torso.position.y+=.005*sin(clock*2.4)*free
		return
	if not a.joints.has("Torso"):return
	var warn:float=a._enemy_warning
	var hit:float=a.strike_weight()
	var reaction:float=warn*.042-hit*.074+walk*.025*cos(stride*2.)+.011*sin(clock*3.1)
	a.joints.Torso.position.y-=.35*reaction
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
