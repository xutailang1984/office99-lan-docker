extends RefCounted
# Use the authoritative attack kind. Small machines yield to close cues, a
# rally or a boss move keeps its original reach and priority.
const ROLLERS:=["battery_mite","eraser_cart","shield_bug","broadcast_cart","breaker","jammer","archive_guard","medic_bug"]
static func warning(attack:String,enemy:String) -> String:
	match attack:
		"rally":return "broadcast"
		"shredder_advance","printer_shift","power_bolt","power_burst","overload_ring":return "motor_start"
		"stamp_press","stamp_marks","slam","breach":return "wind_press"
		"paper_lob":return "paper_throw"
		"printer_wave","shredder_fan":return "paper_wave"
		"fish":return "wind_tide"
	if attack.begins_with("coffee_"):return "wind_coffee"
	if enemy.begins_with("boss_"):return "wind_press"
	return "wind_roll" if enemy in ROLLERS else "wind_claw"

static func signal_enemy(game,payload:Dictionary,actor_id:String) -> void:
	var kind:=warning(str(payload.get("attackKind","")),str(payload.get("definitionId","")))
	var at:Vector3=game._v(payload.get("position",{}))
	if kind=="paper_throw":
		game._cue_at(kind,at,24.,.61,43,actor_id)
		return
	var minor:=kind in ["wind_claw","wind_roll"]
	game._cue_at(kind,at,17. if minor else 38.,.63 if minor else .9,43 if minor else 69,actor_id)

static func panel(game,building:Node3D,opened:bool) -> void:
	# Visual latches and settling confetti share the server gate edge.
	# Never ease the physical door or invent a second interaction delay.
	if game.local_pos.distance_squared_to(building.position)>16.*16.:return
	for side in [-1.,1.]:
		var p:=building.to_global(Vector3(side*(1.07 if opened else .11),1.14,.26*signf(building.to_local(game.camera.global_position).z)))
		if p.distance_squared_to(game.camera.global_position)<.67:continue
		var studs=preload("res://watch/burst.gd")
		studs.emit(game.view,p,Color("ffcf62") if not opened else Color("96f4d5"),5,.285,studs.GLINT,Vector3(side,0.,0.))

static func arrived(tick:int,snapshot:int,destination:Vector3,at:Vector3) -> bool:
	return snapshot>tick or destination.distance_squared_to(at)<1.

# The server's grounded flag can change for a tick on every facet of a
# descending ramp. Use the delivered terrain under the same snapshot feet.
# Never modify the player state or use this for motion, aiming or collisions.
static func foot_contact(data:Dictionary,world) -> bool:
	if bool(data.get("swimming",false)):return false
	if bool(data.get("grounded",true)):return true
	if data.get("action")=="jump" and float(data.get("velocity",{}).get("y",0.))>0.:return false
	return float(data.y)-world.ground_height(float(data.x),float(data.z))<.30
