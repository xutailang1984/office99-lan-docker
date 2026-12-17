extends RefCounted
const Night = preload("res://nightshift/look.gd")
const RodFlex = preload("res://survival/rod_flex.gd")

# Original voxel office tools. Existing weapon IDs and animated node paths stay stable.
const Batch = preload("res://survival/static_mesh_batch.gd")
const AimProfile = preload("res://survival/aim_profile.gd")
const INK := Color("254556")
const ROD_IDS := ["rod_basic", "rod_pro", "rod_light", "rod_heavy", "rod_magnet", "rod_net"]
const NEW_RODS := ["rod_light", "rod_heavy", "rod_magnet", "rod_net"]
const QUICK_IDS := ["bandage","repair_kit","coffee_flask","flash_note","decoy_alarm","folding_cover","tape_trap","scan_note"]

static func muzzle_offset(id: String) -> Vector3:
	return Vector3(0,0.045,float({"pistol":-0.54,"smg":-0.73,"lmg":-0.96,"doublebarrel":-0.85,"dmr":-1.05}.get(id,-0.94)))

static func build_rod(model: Node3D, id: String) -> void:
	assert(id in NEW_RODS)
	if id=="rod_net":
		build_net(model)
		return
	_styled_rod(model,id,1.)

static func build_net(model: Node3D) -> void:
	Night.stationery(model,"rod_net")
	Night.stationery(_group(model,"NetMesh",Vector3(0,.51,.0019)),"rod_net","NetMesh")
	var anchor:=Marker3D.new()
	anchor.name="Muzzle"
	anchor.position=Vector3(0,.78,0)
	model.add_child(anchor)

static func animate_net(model: Node3D, fishing: Dictionary, clock: float, casting: float = 0) -> void:
	if not model.has_node("NetMesh"): return
	var net: Node3D = model.get_node("NetMesh")
	var pull := FishingWeight(fishing)
	net.scale=Vector3(1.0+casting*.35,1.0-pull*.2,1.0+casting*.35)
	net.rotation.z=sin(clock*4)*pull*.08

static func FishingWeight(fishing: Dictionary) -> float:
	return .7 if str(fishing.get("state",""))=="REEL" and str(fishing.get("cue",""))=="net_pull" else .15

static func _styled_rod(model:Node3D,id:String,scale_value:float) -> void:
	# Preserve the original bend function and a private material per angler.
	var pole:=Night.stationery(model,id)
	pole.scale=Vector3.ONE*scale_value
	var paint:=ShaderMaterial.new()
	paint.shader=Night.Watch.SURFACE
	paint.set_shader_parameter("rod_scale",scale_value)
	pole.material_override=paint
	var tip:Marker3D=model.get_node_or_null("Muzzle")
	if not tip:
		tip=Marker3D.new()
		tip.name="Muzzle"
		model.add_child(tip)
	tip.position=Vector3(0,1.84288,-.143)*scale_value if id in ["rod_basic","rod_pro"] else Vector3(0,1.325,-.057)
	model.set_meta("flex_materials",[paint])
	model.set_meta("flex_tip",tip.position)
	model.set_meta("flex_load",0.)

static func build_long_rod(model: Node3D, id: String, scale_value: float) -> void:
	_styled_rod(model,id,scale_value)

static func is_quick(id: String) -> bool:
	return id in QUICK_IDS

static func box(parent: Node3D, at: Vector3, size: Vector3, color: Color, unlit := false) -> MeshInstance3D:
	var node := MeshInstance3D.new()
	var mesh := BoxMesh.new()
	mesh.size = size
	node.mesh = mesh
	var mat := StandardMaterial3D.new()
	mat.albedo_color = color
	mat.roughness = 0.88
	if unlit: mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	node.material_override = mat
	parent.add_child(node)
	node.position = at
	return node

static func _group(parent: Node3D, title: String, at := Vector3.ZERO) -> Node3D:
	var node := Node3D.new()
	node.name = title
	parent.add_child(node)
	node.position = at
	return node

static func _field_prop(model:Node3D, id:String) -> void:
	var tokens := _group(model,"Magazine",Vector3(.0013,-.1447,-.3323))
	Night.Watch.add(model,"Field_"+id,Night.Watch.paint("room"),false)
	Night.Watch.add(tokens,"Token_"+id,Night.Watch.paint("room"),false)
	var centre := Marker3D.new()
	centre.name="AimAnchor"
	centre.position=Vector3(0,AimProfile.sight_height(id),-.13)
	model.add_child(centre)
	var marker:=Marker3D.new()
	marker.name="Muzzle"
	marker.position=muzzle_offset(id)
	model.add_child(marker)
	var glow:=box(marker,Vector3(0,0,-.057),Vector3(.094,.094,.112),Color("ffc965"),true)
	glow.name="Flash"
	glow.visible=false
	glow.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	animate_tool(model,id,0.,false,0.)

static func build(model: Node3D, id: String) -> void:
	if AimProfile.is_gun(id):
		_field_prop(model,id)
	elif is_quick(id) or id=="knife":
		Night.stationery(model,id)
	else:
		push_error("No Office99 equipment model for "+id)

static func _no_shadows(parent: Node) -> void:
	for child in parent.get_children():
		if child is GeometryInstance3D: child.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		_no_shadows(child)

static func animate_tool(model: Node3D, id: String, _recoil: float, reloading: bool, reload_elapsed: float, reload_duration: float = 1.7) -> void:
	if AimProfile.is_gun(id):
		var progress:=clampf(reload_elapsed/maxf(.1,reload_duration),0.,1.)
		var arc:=smoothstep(.04,.35,progress)*(1.-smoothstep(.56,.88,progress)) if reloading else 0.
		var token:Node3D=model.get_node("Magazine")
		token.position=Vector3(.0013-.084*arc,-.1447-arc*.26,-.3323+.038*arc)
		token.rotation.z=-.16*arc
		return

static func apply_fittings(model: Node3D, id: String, core: String, accessory: String) -> void:
	if core in ["<null>","Null","null"]: core=""
	if accessory in ["<null>","Null","null"]: accessory=""
	var signature := id+":"+core+":"+accessory
	if str(model.get_meta("fittings",""))==signature: return
	model.set_meta("fittings",signature)
	if model.has_node("AssemblyFittings"): model.get_node("AssemblyFittings").free()
	var fittings := _group(model,"AssemblyFittings")
	var is_rod := id in ROD_IDS
	if not core.is_empty():
		var at := Vector3(.14,.055,-.36) if not is_rod else Vector3(.10,.23,.02)
		if Night.watch and not is_rod:
			at=Vector3(.01*float({"shotgun":11,"lmg":14,"doublebarrel":11,"pistol":7,"carbine":9}.get(id,8))+.0073,.0367,-.2412)
		box(fittings,at,Vector3(.036,.065,.13),Color("f5d089"))
		box(fittings,at+Vector3(.020,0,0),Vector3(.009,.033,.070),INK)
	if accessory=="gun_grip":
		box(fittings,Vector3(.0695,-.1237,-.2724) if Night.watch else Vector3(.13,-.19,-.36),Vector3(.067,.18,.10),Color("596b6f"))
	elif accessory=="gun_brake":
		box(fittings,Vector3(.0009,-.0593,.0417) if Night.watch else Vector3(0,-.05,.37),Vector3(.144,.11,.055) if Night.watch else Vector3(.24,.19,.055),Color("735784"))
	elif accessory=="rod_marker":
		box(fittings,Vector3(.13,.45,.02),Vector3(.065,.075,.055),Color("f5d089"),true)
	elif accessory=="rod_keeper":
		box(fittings,Vector3(.12,.14,.01),Vector3(.075,.045,.085),Color("596b6f"))
	Batch.merge_tree(fittings)
	_no_shadows(fittings)
