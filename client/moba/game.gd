extends Node3D
const BattleCamera = preload("res://moba/battle_camera.gd")
const Night = preload("res://nightshift/look.gd")
const Impact = preload("res://nightshift/impact.gd")
const Magic = preload("res://nightshift/magic.gd")
const Style = preload("res://nightshift/scenery.gd")

const Actor = preload("res://survival/actor.gd")
const HeroRig = preload("res://moba/hero_rig.gd")
const HeroFX = preload("res://moba/hero_fx.gd")
const MapView = preload("res://moba/map_view.gd")
const Labels = preload("res://moba/labels.gd")
const Audio = preload("res://survival/audio.gd")
const HERO_ORDER := ["stapler","courier","printer","guardian","barista","archer","mechanic","lecturer","custodian","broadcaster"]
var config: Dictionary = {}
var snapshot: Dictionary = {}
var entities: Dictionary = {}
var visuals: Dictionary = {}
var projectile_nodes: Dictionary = {}
var zone_nodes: Dictionary = {}
var effects: Array = []
var bridge
var camera: Camera3D
var labels: Control
var sounds: Node
var self_id := ""
var team := 0
var elapsed := 0.0
var last_event := 0
var blocked_input := false
var quick_cast := false
var cast_mode := "normal"
var camera_zoom := BattleCamera.STANDARD
var zoom_goal := BattleCamera.STANDARD
var camera_peek := Vector3.ZERO
var camera_side := 1.
var aim_pan := true
var map_view: MapView
var focus_ally := ""
var target_heroes_only := false
var right_repeat_at := 0.0
var right_order_held := false
var feedback_seq := -1
var volume := .6
var camera_locked := false
var touch_bridge: JavaScriptObject
var temporary_center := false
var edge_pan := true
var pointer_inside := false
var pointer_over_ui := false
var web_pointer_active := false
var web_pointer := Vector2.ZERO
var web_view_size := Vector2.ZERO
var web_buttons := 0
var web_keys: Array = []
var web_keys_active := false
var camera_speed := 56.0
var edge_width := 24.0
var edge_direction := Vector2.ZERO
var middle_dragging := false
var middle_anchor := Vector3.ZERO
var minimap_peeking := false
var focus_key := ""
var release_armed_key := ""
var local_intent_id := 0
var pending_local_feedback: Dictionary = {}
var last_local_feedback: Dictionary = {}
var marker_shapes: Dictionary = {}
var ui_rects: Array = []
var camera_center := Vector3(-45,0,45)
var aiming := ""
var attack_move := false
var aim_cursor: Node3D
var mouse_world := Vector3.ZERO
var selected := ""
var marker: Node3D
var diagnostic_at := 0.0
var snapshot_age := 0.0
var offline_frames := 0
var last_key_event: Dictionary = {}
var before_pointer_callback: JavaScriptObject
var geometry_count := 0
var geometry_at := 0.0
var fog_mesh: MeshInstance3D
var fog_texture: ImageTexture
var fog_cells := ""
var target_marker: Node3D
var show_guide:=false
var finger_aim:=false
var last_impact:Dictionary={}
var match_packs:JavaScriptObject

# The web shell owns downloads. Only mount the fixed local files it provides,
# without overriding resources already in the main pack. Native exports and
# the showroom load their own assets and never use this bridge.
func _mount_match_group(key:String,paths:Array) -> bool:
	for path in paths:
		if not ProjectSettings.load_resource_pack(path,false):
			process_mode=Node.PROCESS_MODE_DISABLED
			bridge=null
			match_packs.mounted(key,false)
			return false
	match_packs.mounted(key,true)
	return true

func _mount_monsters() -> bool:
	if not _mount_match_group("monsters",["/match-rigs.pck","/match-wild.pck"]):return false
	match_packs=null
	return true

func _ready() -> void:
	if OS.has_feature("web") and "--moba" in OS.get_cmdline_user_args():
		match_packs=JavaScriptBridge.get_interface("office99MatchPacks")
		if match_packs!=null:
			if not _mount_match_group("font",["/match-font.pck"]):return
			if not _mount_match_group("shared",["/match-shared.pck"]):return
			if match_packs.monstersReady and not _mount_monsters():return
	if OS.has_feature("web") and bool(JavaScriptBridge.eval("!!window.office99Touch",true)):
		touch_bridge = JavaScriptBridge.get_interface("office99Touch")
		camera_locked = touch_bridge!=null
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	config = JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json"))
	var environment := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("243d47")
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("d6e5db")
	env.ambient_light_energy = .35
	env.tonemap_mode = Environment.TONE_MAPPER_LINEAR
	environment.environment=env
	add_child(environment)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees=Vector3(-60,-25,0)
	sun.light_color=Color("fff1d4")
	sun.light_energy=.65
	sun.shadow_enabled=true
	sun.directional_shadow_max_distance=85
	add_child(sun)
	if Night.active: Night.arena_light(env,sun)
	map_view=MapView.new()
	add_child(map_view)
	map_view.build(config.map)
	camera=Camera3D.new()
	add_child(camera)
	camera.make_current()
	_update_camera(1.0)
	if "--showcase" not in OS.get_cmdline_user_args():Magic.warm(camera)
	var canvas := CanvasLayer.new()
	add_child(canvas)
	labels=Labels.new()
	labels.camera=camera
	canvas.add_child(labels)
	sounds=Audio.new()
	add_child(sounds)
	aim_cursor=Node3D.new()
	add_child(aim_cursor)
	marker=Node3D.new()
	add_child(marker)
	for style in ["move","attack","cast","stop"]:
		var shape := Node3D.new()
		marker.add_child(shape)
		var color := Color("83e1bd") if style=="move" else Color("ffb48f") if style=="attack" else Color("9acff0") if style=="cast" else Color("e1dfc1")
		Magic.pool(shape,Vector2.ONE*.93,color,0,.69)
		shape.hide()
		marker_shapes[style]=shape
	RenderingServer.frame_post_draw.connect(_after_frame_draw)
	marker.hide()
	target_marker=Node3D.new()
	add_child(target_marker)
	Magic.pool(target_marker,Vector2.ONE*1.12,Color("ffc68e"),0,.25)
	target_marker.hide()
	HeroFX.warm()
	get_window().mouse_entered.connect(func():pointer_inside=true)
	get_window().mouse_exited.connect(func():pointer_inside=false)
	if OS.has_feature("web"):
		if "--showcase" in OS.get_cmdline_user_args():return
		bridge=JavaScriptBridge.get_interface("mobaTransport")
		if bridge!=null:
			# Web queues keys until process_events, but flushes mouse events immediately.
			# Flush keys in DOM capture, BEFORE the engine starts mouse dispatch.
			before_pointer_callback=JavaScriptBridge.create_callback(_flush_web_keys)
			bridge.beforePointer(before_pointer_callback)
			bridge.loaded()
			# The host can already have a snapshot queued while the pack loads.
			# Put it in the first draw instead of drawing an empty arena first.
			_poll_bridge()
	else:
		for arg in OS.get_cmdline_user_args():
			if arg.begins_with("--moba-state="):
				_accept_state(JSON.parse_string(FileAccess.get_file_as_string(arg.trim_prefix("--moba-state="))))
			if arg.begins_with("--moba-frames="): offline_frames=int(arg.trim_prefix("--moba-frames="))
	print("MOBA_SCENE_READY")

func _flush_web_keys(_args: Array) -> void:
	_poll_bridge()
	DisplayServer.process_events()

func _poll_bridge() -> void:
	if bridge!=null:
		if match_packs!=null and match_packs.monstersReady and not _mount_monsters():return
		var packets = JSON.parse_string(str(bridge.poll()))
		if packets is Array:
			for p in packets:
				if bridge==null:return
				match str(p.get("type","")):
					"state": _accept_state(p)
					"control":
						blocked_input=bool(p.get("blocked",false))
						ui_rects=p.get("uiRects",[])
						edge_pan=bool(p.get("edgePan",true))
						aim_pan=bool(p.get("aimPan",true))
						camera_speed=clampf(float(p.get("cameraSpeed",camera_speed)),24,100)
						edge_width=clampf(float(p.get("edgeWidth",edge_width)),12,40)
						quick_cast=bool(p.get("quick",false))
						cast_mode=str(p.get("castMode","quick" if quick_cast else "normal"))
						volume=float(p.get("volume",.6))
						if blocked_input: _release_held()
					"aim":
						_read_web_controls(false)
						if not blocked_input:
							var requested:=str(p.key)
							_set_aim(requested,false)
							if _immediate_skill(requested):_cast()
					"aim_drag":
						if not blocked_input:_finger_preview(p)
					"aim_drop":
						if not blocked_input and finger_aim and aiming==str(p.key):
							_finger_preview(p)
							if p.get("cancel",false):_set_aim("")
							else:_cast()
					"focus_lost": _release_held();pointer_inside=false
					"transport_reset": _reset_transport()
					"camera": _camera_packet(p)
					"map_ping": _ping_effect(p)

func _clear_combat() -> void:
	_release_held()
	_sync_projectiles([])
	_sync_zones([])
	for effect in effects:
		if is_instance_valid(effect.node):effect.node.queue_free()
	effects.clear()
	last_impact.clear()
	for node in visuals.values():
		var rig=node.get_node_or_null("Rig")
		if rig!=null:rig.reset_impact()
		elif node.has_meta("surface"):_reset_surface(node)
	pending_local_feedback.clear()
	marker.hide()
	target_marker.hide()
	selected=""
	labels.selected=""
	camera_peek=Vector3.ZERO

func _reset_transport() -> void:
	_clear_combat()
	last_event=0
	feedback_seq=-1
	last_local_feedback.clear()

func _reset_surface(node:Node3D) -> void:
	node.get_meta("wear").reset()
	if node.has_meta("response"):
		node.remove_meta("response")
		Style.contact_light(node.get_meta("surface"),0.,Color.WHITE)

func _update_surface(node:Node3D,delta:float) -> void:
	var wear=node.get_meta("wear")
	if wear.active:wear.step(elapsed)
	if not node.has_meta("response"):return
	var response=node.get_meta("response")
	response.advance(delta)
	var panel:MeshInstance3D=node.get_meta("surface")
	var mobile:=node.has_meta("marcher")
	if mobile:
		# The gait has already been sampled. Add angular recoil on the
		# visual child only. Structures always keep their footings.
		var push:Vector3=response.sample()
		panel.rotation.x+=push.z*.136
		panel.rotation.z-=push.x*.142
	Style.contact_light(panel,response.light()*(.68 if mobile else .41),node.get_meta("tint"))
	if response.age>=Impact.SPAN:node.remove_meta("response")

func _process(delta: float) -> void:
	elapsed+=delta
	snapshot_age+=delta
	_poll_bridge()
	_read_web_controls()
	if touch_bridge!=null: edge_pan=false
	# Follow and hit-test the same pose we will render. Sampling the old
	# transform here left the locked camera a variable frame behind.
	for id in visuals:
		if not entities.has(id): continue
		var node: Node3D=visuals[id]
		var data: Dictionary=entities[id]
		var advance:=minf(snapshot_age,.10)
		var to:=Vector3(float(data.x)+float(data.get("vx",0))*advance,float(data.get("lift",0)),float(data.z)+float(data.get("vz",0))*advance)
		var before:=node.position
		if before.distance_to(to)>8: node.position=to
		else: node.position=node.position.lerp(to,1.0-exp(-delta*(45.0 if id==self_id else 30.0)))
		node.rotation.y=lerp_angle(node.rotation.y,float(data.get("angle",0)),1.0-exp(-delta*18))
		var rig=node.get_node_or_null("Rig")
		if rig!=null:
			rig.animate(delta,(node.position-before)/maxf(delta,.001))
		elif node.visible and data.kind=="minion" and Night.active:
			# Drive the local gait from the rendered displacement. Keep collision,
			# label position and network interpolation on the unmodified parent.
			var marcher:=node.get_meta("marcher",null) as Node3D
			if marcher:
				var rate:=clampf(node.position.distance_to(before)/maxf(delta,.001)/4.4,0.,1.)
				var cycle:=elapsed*11.+float(hash(id)%257)*.37
				var age:=float(snapshot.get("time",0))+advance-float(data.get("actionAt",-1))
				var strike:=sin(clampf(age/.31,0.,1.)*PI) if data.get("action")=="attack" else 0.
				var flight:bool=data.get("ranged",false)
				marcher.position.y=(.045+.04*sin(cycle*.42) if flight else .05*absf(sin(cycle))*rate)+.064*strike
				marcher.rotation.z=cos(cycle)*rate*(.024 if flight else .047)
				marcher.rotation.x=rate*.036+strike*(-.14 if flight or data.get("siege",false) else .2)
		if node.visible and node.has_meta("surface"):_update_surface(node,delta)
		var aura=node.get_node_or_null("Shield")
		if aura!=null: aura.visible=float(data.get("shield",0))>0
	_update_camera(delta)
	map_view.reveal(visuals.get(self_id),camera_side)
	mouse_world=_aim_ground(_cursor_position())
	if touch_bridge!=null and not finger_aim: _read_tap()
	if right_order_held and _pointer_can_command() and elapsed>=right_repeat_at:
		right_repeat_at=elapsed+.09
		_right_order()
	selected=_hover_target(_cursor_position()) if _pointer_can_command() else ""
	labels.selected=selected
	_update_aim()
	target_marker.visible=aiming.is_empty() and not blocked_input and entities.has(selected) and selected!=self_id
	if target_marker.visible:
		target_marker.position=visuals[selected].position
		target_marker.scale=Vector3.ONE*(float(entities[selected].radius)+.35)/1.05
	if marker.visible:
		var remain:=clampf((float(marker.get_meta("until",0))-elapsed)/.29,0.,1.)
		marker.scale=Vector3.ONE*(.02+sqrt(remain))
		if remain<=.0:marker.hide()
	_advance_visuals(delta)
	if elapsed>=diagnostic_at:
		diagnostic_at=elapsed+.25
		if elapsed>=geometry_at:
			geometry_at=elapsed+5
			geometry_count=find_children("*","GeometryInstance3D",true,false).size()
		if bridge!=null:
			var player: Dictionary=entities.get(self_id,{})
			var size:=get_viewport().get_visible_rect().size
			var corners: Array=[]
			for corner in [Vector2.ZERO,Vector2(size.x,0),size,Vector2(0,size.y)]:
				var ground:=_ground(corner)
				corners.append({"x":ground.x,"z":ground.z})
			bridge.diagnostic(JSON.stringify({"viewCorners":corners,"cameraZoom":camera_zoom,"cameraSpan":camera.size,"cameraSide":camera_side,"cameraPeek":[camera_peek.x,camera_peek.z],"castMode":cast_mode,"cameraSpeed":camera_speed,"edgeWidth":edge_width,"edgeDirection":{"x":edge_direction.x,"y":edge_direction.y},"pointerInside":pointer_inside,"pointerOverUI":pointer_over_ui,"middleDragging":middle_dragging,"minimapPeeking":minimap_peeking,"rightHeld":right_order_held,"localFeedback":last_local_feedback}))
			var screen_heroes: Array=[]
			for id in entities:
				var e: Dictionary=entities[id]
				if str(e.kind)!="hero" or float(e.hp)<=0: continue
				var point:=camera.unproject_position(visuals[id].position+Vector3(0,1,0))
				screen_heroes.append({"id":id,"heroId":e.heroId,"team":e.team,"x":point.x,"y":point.y})
			bridge.diagnostic(JSON.stringify({"screenHeroes":screen_heroes,"effectCount":effects.size(),"guide":aim_cursor.visible,"guidePoint":[aim_cursor.position.x,aim_cursor.position.z] if aim_cursor.visible else [],"motifs":effects.map(func(f):return f.get("fx","")),"zones":zone_nodes.size(),"zoneKinds":zone_nodes.values().map(func(n):return n.get_meta("motif")),"shots":projectile_nodes.size(),"openCovers":map_view.opened,"selectedTarget":selected}))
			bridge.diagnostic(JSON.stringify({"ready":true,"geometryInstances":geometry_count,"drawCalls":Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME),"look":Night.active,"lite":Night.lite,"modelTier":Night.Grade.ID,"gridMm":Night.Grade.HEAD,"relief":Night.relief,"msaa":get_viewport().msaa_3d,"renderScale":get_viewport().scaling_3d_scale,"threadedCullThreshold":ProjectSettings.get_setting_with_override("rendering/limits/spatial_indexer/threaded_cull_minimum_instances"),"selfId":self_id,"x":player.get("x",0),"z":player.get("z",0),"entities":entities.size(),"aim":aiming,"attackMove":attack_move,"lastKey":last_key_event,"blocked":blocked_input,"cameraLocked":camera_locked,"temporaryCenter":temporary_center,"cameraX":camera_center.x,"cameraZ":camera_center.z,"fps":Engine.get_frames_per_second(),"snapshotAge":snapshot_age,"viewport":{"w":get_viewport().get_visible_rect().size.x,"h":get_viewport().get_visible_rect().size.y},"cursor":{"x":mouse_world.x,"z":mouse_world.z}}))
	if offline_frames>0:
		offline_frames-=1
		if offline_frames==0:
			print("MOBA_SCENE_VERIFIED entities=",entities.size())
			get_tree().quit()

func _ground(mouse: Vector2) -> Vector3:
	var origin:=camera.project_ray_origin(mouse)
	var ray:=camera.project_ray_normal(mouse)
	if absf(ray.y)<.001: return Vector3.ZERO
	return origin+ray*(-origin.y/ray.y)

func _aim_ground(mouse:Vector2) -> Vector3:
	# Camera motion is presentation, not extra pointer travel. Keep a held
	# free shot on the same ray from preview through key/mouse/finger release.
	var at:=_ground(mouse)
	if aiming.is_empty() or camera_peek.is_zero_approx():return at
	return at-camera_peek

func _command_point(raw: Vector3) -> Vector3:
	var limit := float(config.map.get("boundary",144.0))
	if absf(raw.x)<=limit and absf(raw.z)<=limit: return raw
	var own: Dictionary=entities.get(self_id,{})
	var start := Vector3(float(own.get("x",0)),0,float(own.get("z",0)))
	var direction := raw-start
	var fraction := 1.0
	if direction.x>0.0001: fraction=minf(fraction,(limit-start.x)/direction.x)
	elif direction.x<-.0001: fraction=minf(fraction,(-limit-start.x)/direction.x)
	if direction.z>0.0001: fraction=minf(fraction,(limit-start.z)/direction.z)
	elif direction.z<-.0001: fraction=minf(fraction,(-limit-start.z)/direction.z)
	var result := start+direction*clampf(fraction,0,1)
	return Vector3(clampf(result.x,-limit,limit),0,clampf(result.z,-limit,limit))

func _cursor_position() -> Vector2:
	return web_pointer if web_pointer_active else get_viewport().get_mouse_position()

func _pointer_can_command() -> bool:
	return not blocked_input and pointer_inside and not pointer_over_ui and not minimap_peeking

func _read_web_controls(reconcile := true) -> void:
	if bridge==null: return
	var controls = JSON.parse_string(str(bridge.inputState()))
	if not controls is Dictionary: return
	blocked_input=bool(controls.get("blocked",false))
	cast_mode=str(controls.get("castMode","normal"))
	edge_pan=bool(controls.get("edgePan",edge_pan))
	aim_pan=bool(controls.get("aimPan",aim_pan))
	camera_speed=clampf(float(controls.get("cameraSpeed",camera_speed)),24,100)
	edge_width=clampf(float(controls.get("edgeWidth",edge_width)),12,40)
	var point = controls.get("pointer")
	if point is Dictionary and not finger_aim:
		web_pointer_active=true
		var size := get_viewport().get_visible_rect().size
		web_pointer=Vector2(float(point.get("x",.5))*size.x,float(point.get("y",.5))*size.y)
		web_view_size=Vector2(float(point.get("width",size.x)),float(point.get("height",size.y)))
		pointer_inside=bool(point.get("inside",false))
		pointer_over_ui=bool(point.get("overUI",false))
		web_buttons=int(point.get("buttons",0))
	var keys = controls.get("keys")
	if keys is Array:
		web_keys=keys
		web_keys_active=true
	if blocked_input:
		_release_held()
		return
	if not reconcile: return
	# Captured DOM state may only release an existing gesture, never synthesize one.
	if web_pointer_active:
		if (web_buttons & 2)==0: right_order_held=false
		if (web_buttons & 4)==0: middle_dragging=false
	if web_keys_active:
		if not web_keys.has("Space"): temporary_center=false
		if not web_keys.has("Backquote"): target_heroes_only=false
		if not focus_key.is_empty() and not web_keys.has(focus_key): focus_key="";focus_ally=""
		if not release_armed_key.is_empty() and not web_keys.has(release_armed_key) and (pointer_over_ui or not pointer_inside): _set_aim("")

func _release_held() -> void:
	temporary_center=false
	right_order_held=false
	middle_dragging=false
	minimap_peeking=false
	focus_ally=""
	focus_key=""
	target_heroes_only=false
	edge_direction=Vector2.ZERO
	web_keys.clear()
	web_buttons=0
	if not aiming.is_empty() or attack_move: _set_aim("")

func _camera_packet(p: Dictionary) -> void:
	var phase := str(p.get("phase","set"))
	if phase in ["end","cancel"]:
		minimap_peeking=false
		return
	_read_web_controls(false)
	if blocked_input: return
	if phase not in ["start","move","set"]: return
	if not p.has("x") or not p.has("z"): return
	var x := float(p.x)
	var z := float(p.z)
	if not is_finite(x) or not is_finite(z): return
	right_order_held=false
	middle_dragging=false
	_set_aim("")
	minimap_peeking=phase!="set"
	# Legacy one-shot camera commands remain free-camera positioning commands.
	if phase=="set": camera_locked=false;temporary_center=false;focus_ally="";focus_key=""
	camera_center=Vector3(x,0,z)

func _apply_camera_transform() -> void:
	var viewport:=get_viewport().get_visible_rect().size
	BattleCamera.apply(camera,camera_center,camera_side,BattleCamera.height(camera_zoom,viewport))

func _clamp_camera(following: bool) -> void:
	if following:
		_apply_camera_transform()
		return
	var bounds: Dictionary=config.map.cameraBounds
	# Bound the center, not the whole projected viewport. Every playable position
	# must remain centerable, including fountains and a hero at the outer boundary.
	var playable := float(config.map.get("boundary",144.0))
	camera_center.x=clampf(camera_center.x,minf(float(bounds.minX),-playable),maxf(float(bounds.maxX),playable))
	camera_center.z=clampf(camera_center.z,minf(float(bounds.minZ),-playable),maxf(float(bounds.maxZ),playable))
	_apply_camera_transform()

func _pan_screen(direction: Vector2, delta: float) -> void:
	if direction.length_squared()<.001: return
	var size := get_viewport().get_visible_rect().size
	var center := size*.5
	var ground := _ground(center)
	var horizontal := _ground(center+Vector2(1,0))-ground
	var vertical := _ground(center+Vector2(0,1))-ground
	var unit := direction.normalized()
	# Speed is a viewport-height fraction per second, independent of DPR/zoom.
	camera_center+=(horizontal*unit.x+vertical*unit.y)*size.y*(camera_speed/56.0)*minf(delta,.1)

func _update_camera(delta: float) -> void:
	edge_direction=Vector2.ZERO
	var focused := focus_ally if not focus_ally.is_empty() else self_id
	var following := not minimap_peeking and not middle_dragging and (camera_locked or temporary_center or not focus_ally.is_empty()) and visuals.has(focused)
	camera_zoom=lerpf(camera_zoom,zoom_goal,1.-exp(-delta*15.))
	if absf(camera_zoom-zoom_goal)<.003:camera_zoom=zoom_goal
	if following:
		var anchor:Vector3=visuals[focused].position*Vector3(1,0,1)
		camera_center=BattleCamera.origin(anchor,camera_side)
		var aim_offset:=Vector3.ZERO
		if aim_pan and show_guide and not blocked_input and not aiming.is_empty() and focused==self_id and not temporary_center and focus_ally.is_empty() and snapshot.get("self")!=null and entities.has(self_id):
			var spec:=_skill_data(aiming)
			var viewport:=get_viewport().get_visible_rect().size
			_apply_camera_transform()
			var at:=_command_point(_ground(_cursor_position()))
			aim_offset=BattleCamera.peek(at-HeroFX.point(entities[self_id]),str(spec.get("shape","")),float(spec.range),float(spec.radius),camera.size,viewport.aspect(),camera_side)
		camera_peek=camera_peek.lerp(aim_offset,1.-exp(-delta*(12. if aim_offset.is_zero_approx() else 15.)))
		if camera_peek.length_squared()<.00001:camera_peek=Vector3.ZERO
		camera_center+=camera_peek
	else:
		camera_peek=Vector3.ZERO
	_apply_camera_transform()
	if not blocked_input and not minimap_peeking:
		var keyboard_pan := Vector2.ZERO
		if web_keys_active:
			keyboard_pan=Vector2(float(web_keys.has("ArrowRight"))-float(web_keys.has("ArrowLeft")),float(web_keys.has("ArrowDown"))-float(web_keys.has("ArrowUp")))
		else:
			keyboard_pan=Vector2(float(Input.is_physical_key_pressed(KEY_RIGHT))-float(Input.is_physical_key_pressed(KEY_LEFT)),float(Input.is_physical_key_pressed(KEY_DOWN))-float(Input.is_physical_key_pressed(KEY_UP)))
		if keyboard_pan.length_squared()>0 and not temporary_center and focus_ally.is_empty():
			camera_locked=false
			following=false
			_pan_screen(keyboard_pan,delta)
		elif middle_dragging and _pointer_can_command():
			camera_center+=middle_anchor-_ground(_cursor_position())
			following=false
		elif not following and edge_pan and pointer_inside and not pointer_over_ui:
			var mouse := _cursor_position()
			var size := get_viewport().get_visible_rect().size
			# Native fallback uses viewport pixels; web coordinates are normalized.
			var edge := Vector2(edge_width,edge_width)
			if web_pointer_active and web_view_size.x>0 and web_view_size.y>0: edge=Vector2(edge_width*size.x/web_view_size.x,edge_width*size.y/web_view_size.y)
			edge_direction=Vector2(-1 if mouse.x<edge.x else 1 if mouse.x>size.x-edge.x else 0,-1 if mouse.y<edge.y else 1 if mouse.y>size.y-edge.y else 0)
			# Do not pan through the HUD or while following the player.
			_pan_screen(edge_direction,delta)
	_clamp_camera(following)

func _after_frame_draw() -> void:
	if pending_local_feedback.is_empty() or not marker.visible: return
	var rendered := pending_local_feedback.duplicate()
	pending_local_feedback.clear()
	rendered.stage="render"
	rendered.latencyMs=float(Time.get_ticks_usec()-int(rendered.atUs))/1000.0
	last_local_feedback=rendered
	if bridge!=null: bridge.localFeedback(JSON.stringify(rendered))

func _local_intent(data: Dictionary) -> void:
	var kind := str(data.get("type",""))
	if kind not in ["move","attack","attack_move","cast","summoner","ward","stop","hold","recall"]: return
	var at := mouse_world
	if data.has("x") and data.has("z"): at=Vector3(float(data.x),0,float(data.z))
	var target := str(data.get("target",""))
	if visuals.has(target): at=visuals[target].position*Vector3(1,0,1)
	if kind in ["stop","hold","recall"] and visuals.has(self_id): at=visuals[self_id].position*Vector3(1,0,1)
	var style := "move" if kind=="move" else "attack" if kind in ["attack","attack_move"] else "stop" if kind in ["stop","hold","recall"] else "cast"
	for key in marker_shapes: marker_shapes[key].visible=key==style
	marker.position=at
	marker.set_meta("until",elapsed+.29)
	marker.show()
	local_intent_id+=1
	pending_local_feedback={"localId":local_intent_id,"type":kind,"stage":"intent","atUs":Time.get_ticks_usec()}
	last_local_feedback=pending_local_feedback.duplicate()
	if bridge!=null: bridge.localFeedback(JSON.stringify(pending_local_feedback))

func _target(mouse: Vector2, mode := "any") -> String:
	var result:=""
	var closest:=INF
	var pixel:=get_viewport().get_visible_rect().size.y/maxf(.01,camera.size)
	var ray:=_ground(mouse)
	for id in entities:
		var e: Dictionary=entities[id]
		if float(e.hp)<=0: continue
		if target_heroes_only and str(e.kind)!="hero": continue
		if mode in ["enemy","ally"]:
			var dispatch:=mode=="enemy" and str(snapshot.self.heroId)!="guardian" and str(e.kind) in ["minion","monster"]
			if str(e.kind)!="hero" and not dispatch:continue
			if mode=="enemy" and int(e.team)==team: continue
			if mode=="ally" and int(e.team)!=team: continue
		var p:Vector3=visuals[id].position
		var radius:=float(e.get("radius",.6))
		if absf(p.x-ray.x)>radius+3. or absf(p.z-ray.z)>radius+8.:continue
		# Pick the pose on screen, from the feet up to the head. The
		# tolerance scales with both the unit and the wheel setting.
		var hero:=str(e.kind)=="hero"
		var height:=2.74 if hero else clampf(radius*1.89,.91,4.65)
		var foot:=camera.unproject_position(p)
		var head:=camera.unproject_position(p+Vector3.UP*height)
		var offset:=mouse-Vector2(foot.x,clampf(mouse.y,head.y,foot.y))
		var reach:=maxf(13.,pixel*maxf(radius+.21,1.06 if hero else .59))
		var d:=offset.length()/reach
		if d<=1. and d<closest:
			closest=d
			result=id
	return result

func _set_aim(key: String,held:=true) -> void:
	if not key in ["","q","e","r","d","f","ward"]:return
	right_order_held=false
	release_armed_key=""
	aiming=key
	show_guide=held and not key.is_empty()
	finger_aim=false
	attack_move=false
	aim_cursor.hide()
	for child in aim_cursor.get_children():
		aim_cursor.remove_child(child)
		child.queue_free()
	if bridge!=null:bridge.aim(key)
	if key.is_empty() or snapshot.get("self")==null:return
	Magic.target(aim_cursor,str(snapshot.self.heroId),key,_skill_data(key))

func _finger_preview(packet:Dictionary) -> void:
	if aiming!=str(packet.key) or not show_guide:_set_aim(str(packet.key))
	if aiming.is_empty():return
	finger_aim=true
	pointer_over_ui=false
	pointer_inside=true
	var size:=get_viewport().get_visible_rect().size
	web_pointer=Vector2(float(packet.x),float(packet.y))*size
	web_pointer_active=true
	mouse_world=_aim_ground(web_pointer)
	selected=_hover_target(web_pointer)

func _update_aim() -> void:
	aim_cursor.visible=show_guide and not aiming.is_empty() and entities.has(self_id) and not blocked_input and aim_cursor.get_child_count()>0
	if not aim_cursor.visible:return
	var own:Dictionary=entities[self_id]
	if float(own.get("hp",1.))<=0.:
		_set_aim("")
		return
	var p:=HeroFX.point(own)
	var skill:Dictionary=_skill_data(aiming)
	var shape:=str(skill.get("shape","point"))
	var dir:=_command_point(mouse_world)-p
	if dir.length()<.01:dir=Vector3.FORWARD.rotated(Vector3.UP,float(own.get("angle",0.)))
	var reach:=float(skill.range)
	var radius:=float(skill.radius)
	var recast:=str(snapshot.self.get("combat",{}).get("recast",{}).get(aiming,""))
	var spot:=p+dir.limit_length(reach)
	var oriented:=false
	if recast in ["撤台","停机"] or shape=="self" and radius<=1.:
		aim_cursor.hide()
		return
	if bridge!=null and shape in ["place","leap","blink"] and not bridge.openGround(spot.x,spot.z,shape):
		aim_cursor.hide()
		return
	var current:MeshInstance3D=aim_cursor.get_child(0)
	if str(current.get_meta("shape",""))!=shape:
		aim_cursor.remove_child(current)
		current.queue_free()
		Magic.target(aim_cursor,str(snapshot.self.heroId),aiming,skill)
	match shape:
		"self":spot=p
		"pick":
			if not entities.has(selected):
				aim_cursor.hide()
				return
			spot=HeroFX.point(entities[selected])
		"dash","sweep":
			spot=p+dir.normalized()*reach
			if bridge!=null:
				var landing:=float(bridge.reach(spot.x,spot.z,false))
				if landing<.08:
					aim_cursor.hide()
					return
				spot=p.move_toward(spot,landing)
		"fan":spot=p;oriented=true
		"global","beam":spot=_command_point(p+dir.normalized()*minf(8.6,reach))
		"dir","rush":
			if reach<=radius*4.62:
				spot=p+dir.normalized()*reach*.5
				oriented=true
			else:spot=_command_point(p+dir.normalized()*maxf(.0,reach-.43))
	aim_cursor.position=spot
	aim_cursor.rotation.y=atan2(-dir.x,-dir.z) if oriented else .0

func _send(data: Dictionary) -> void:
	if blocked_input: return
	if data.has("x") and data.has("z"):
		var point := _command_point(Vector3(float(data.x),0,float(data.z)))
		data.x=point.x;data.z=point.z
	_local_intent(data)
	if bridge!=null: bridge.send(JSON.stringify(data))

# A tap on a self buff or the second press of a toggle is the whole
# command. Never require a second click on a meaningless ground point.
func _immediate_skill(key:String) -> bool:
	if key not in ["q","e","r"] or snapshot.get("self")==null:return false
	if str(snapshot.self.get("combat",{}).get("recast",{}).get(key,"")) in ["撤台","停机"]:return true
	return str(_skill_data(key).get("shape",""))=="self"

func _cast(self_cast := false) -> void:
	if aiming.is_empty(): return
	if blocked_input: return
	mouse_world=_aim_ground(_cursor_position())
	selected=_hover_target(_cursor_position())
	if aiming in ["d","f","ward"]:
		_send({"type":"ward" if aiming=="ward" else "summoner","skill":aiming,"x":mouse_world.x,"z":mouse_world.z,"target":self_id if self_cast else selected})
	else:
		_send({"type":"cast","skill":aiming,"x":mouse_world.x,"z":mouse_world.z,"target":self_id if self_cast else selected})
	_set_aim("")

func _hover_target(mouse: Vector2) -> String:
	if aiming.is_empty(): return _target(mouse)
	if not snapshot.has("self"): return ""
	if aiming in ["d","f","ward"]: return _target(mouse)
	var skill: Dictionary=_skill_data(aiming)
	var mode:=str(skill.get("target","direction"))
	return _target(mouse,mode) if mode in ["enemy","ally"] else ""

func _skill_data(key: String) -> Dictionary:
	if key=="d": return {"range":8.0,"radius":.65,"target":"point"}
	if key=="ward": return {"range":12.0,"radius":1.0,"target":"point"}
	if key=="f": return {"range":10.0,"radius":1.0,"target":"point"}
	var def:Dictionary=config.heroes[str(snapshot.self.heroId)].skills[key]
	var spec:Array=snapshot.self.get("combat",{}).get("shapes",{}).get(key,[])
	if spec.size()<3:return def
	var adjusted:=def.duplicate()
	adjusted.shape=str(spec[0])
	adjusted.range=float(spec[1])
	adjusted.radius=float(spec[2])*.5
	return adjusted

func _right_order() -> void:
	if not _pointer_can_command(): return
	selected=_hover_target(_cursor_position())
	var target: Dictionary=entities.get(selected,{})
	if not target.is_empty() and int(target.team)!=team: _send({"type":"attack","target":selected})
	else: _send({"type":"move","x":mouse_world.x,"z":mouse_world.z})


func _read_tap() -> void:
	var raw := str(touch_bridge.tap())
	if raw.is_empty() or blocked_input or minimap_peeking: return
	var point = JSON.parse_string(raw)
	if not point is Array or point.size()!=2: return
	web_pointer_active=true
	web_pointer=Vector2(point[0],point[1])*get_viewport().get_visible_rect().size
	pointer_inside=true
	pointer_over_ui=false
	mouse_world=_aim_ground(web_pointer)
	if aiming.is_empty(): _right_order()
	else: _cast()

func _unhandled_input(event: InputEvent) -> void:
	if touch_bridge!=null and event is InputEventMouseButton and event.button_index==MOUSE_BUTTON_LEFT and event.device<0:
		return
	# Apply older HUD transitions before this native input, not a frame after it.
	_poll_bridge()
	# DOM menu close and the next key can arrive before the next process() poll.
	if bridge!=null and (event is InputEventKey or event is InputEventMouse):
		_read_web_controls(false)
	if event is InputEventMouse:
		var cursor:Vector2=web_pointer if web_pointer_active else event.position
		mouse_world=_aim_ground(cursor)
		selected=_hover_target(cursor)
	if event is InputEventKey:
		var key: int=event.physical_keycode
		last_key_event={"key":key,"pressed":event.pressed,"echo":event.echo,"blocked":blocked_input}
		if not event.pressed:
			if key==KEY_SPACE: temporary_center=false
			if key in [KEY_F1,KEY_F2,KEY_F3,KEY_F4,KEY_F5] and focus_key==OS.get_keycode_string(key): focus_ally="";focus_key=""
			if key==KEY_QUOTELEFT: target_heroes_only=false
			if key==KEY_TAB and bridge!=null: bridge.ui("score_hide")
			if not blocked_input and key in [KEY_Q,KEY_E,KEY_R,KEY_D,KEY_F,KEY_4]:
				var release_key:="ward" if key==KEY_4 else OS.get_keycode_string(key).to_lower()
				if aiming==release_key:
					show_guide=false
					aim_cursor.hide()
					if cast_mode=="release":_cast()
			return
		if event.pressed and not event.echo:
			if key==KEY_ESCAPE:
				if not aiming.is_empty() or attack_move: _set_aim("");attack_move=false
				elif bridge!=null: blocked_input=true;bridge.ui("menu")
				return
			if blocked_input: return
			if key==KEY_ENTER:
				_set_aim("")
				if bridge!=null: blocked_input=true;bridge.ui("chat")
				return
			if key==KEY_TAB:
				if bridge!=null: bridge.ui("score_hold")
				return
			if key==KEY_P:
				_set_aim("")
				if bridge!=null: blocked_input=true;bridge.ui("shop")
				return
			if key==KEY_SPACE: temporary_center=true
			if key==KEY_Y: camera_locked=not camera_locked;middle_dragging=false;minimap_peeking=false
			if key==KEY_QUOTELEFT: target_heroes_only=true
			if key==KEY_F1: focus_ally=self_id;focus_key="F1"
			if key in [KEY_F2,KEY_F3,KEY_F4,KEY_F5]:
				var allies: Array=snapshot.get("score",[]).filter(func(h):return int(h.team)==team and str(h.id)!=self_id)
				var index:=key-KEY_F2
				if index<allies.size(): focus_ally=str(allies[index].id);focus_key=OS.get_keycode_string(key)
			if key==KEY_B: right_order_held=false;_set_aim("");_send({"type":"recall"})
			if key in [KEY_G,KEY_V] and bridge!=null: bridge.ping("danger" if key==KEY_V else "go",mouse_world.x,mouse_world.z)
			if key==KEY_S: _set_aim("");_send({"type":"stop"})
			if key==KEY_H: _set_aim("");_send({"type":"hold"})
			if key==KEY_A: _set_aim("");attack_move=true
			if key in [KEY_Q,KEY_E,KEY_R,KEY_D,KEY_F,KEY_4]:
				var cast_key:="ward" if key==KEY_4 else OS.get_keycode_string(key).to_lower()
				if event.ctrl_pressed and key in [KEY_Q,KEY_E,KEY_R]: _send({"type":"learn","skill":cast_key});return
				_set_aim(cast_key)
				if cast_mode=="release": release_armed_key="Digit4" if key==KEY_4 else "Key"+OS.get_keycode_string(key)
				if cast_mode=="quick" or event.shift_pressed or event.alt_pressed or _immediate_skill(cast_key): _cast(event.alt_pressed)
	if event is InputEventMouseButton and not event.pressed:
		if event.button_index==MOUSE_BUTTON_RIGHT: right_order_held=false
		if event.button_index==MOUSE_BUTTON_MIDDLE: middle_dragging=false
	if blocked_input: return
	if event is InputEventMouseButton and event.pressed:
		if not _pointer_can_command(): return
		if event.button_index==MOUSE_BUTTON_MIDDLE:
			# A deliberate drag takes over from Y follow and leaves the view there.
			camera_locked=false
			temporary_center=false
			focus_ally=""
			focus_key=""
			right_order_held=false
			middle_dragging=true
			middle_anchor=mouse_world
		if event.button_index==MOUSE_BUTTON_WHEEL_UP: zoom_goal=maxf(BattleCamera.MIN_SPAN,zoom_goal/BattleCamera.STEP)
		if event.button_index==MOUSE_BUTTON_WHEEL_DOWN: zoom_goal=minf(BattleCamera.MAX_SPAN,zoom_goal*BattleCamera.STEP)
		if event.button_index==MOUSE_BUTTON_RIGHT:
			if not aiming.is_empty() or attack_move: _set_aim("");attack_move=false;return
			if event.shift_pressed:
				_set_aim("");_send({"type":"attack_move","x":mouse_world.x,"z":mouse_world.z});return
			right_order_held=true
			right_repeat_at=elapsed+.16
			_right_order()
		if event.button_index==MOUSE_BUTTON_LEFT:
			if not aiming.is_empty(): _cast()
			elif attack_move:
				_send({"type":"attack_move","x":mouse_world.x,"z":mouse_world.z})
				attack_move=false
	if event is InputEventMouseMotion and middle_dragging and _pointer_can_command():
		camera_center+=middle_anchor-mouse_world
		_clamp_camera(false)

func _accept_state(data: Dictionary) -> void:
	# If a resumed world overtakes the deferred download, ask the shell to
	# recover before mutating the scene. Never render a partial monster rig.
	if match_packs!=null and data.entities.any(func(e):return e.kind=="monster"):
		process_mode=Node.PROCESS_MODE_DISABLED
		bridge=null
		match_packs.mounted("monsters",false)
		return
	var first:=snapshot.is_empty() or self_id!=str(data.selfId) or team!=int(data.team)
	if not snapshot.is_empty() and first:_reset_transport()
	var finished:bool=data.get("phase","")=="finished"
	if finished and snapshot.get("phase","")!="finished":_clear_combat()
	snapshot=data
	snapshot_age=0
	self_id=str(data.selfId)
	team=int(data.team)
	camera_side=-1. if team==1 else 1.
	if first:map_view.orient(team)
	var next: Dictionary={}
	for e in data.entities:
		var id:=str(e.id)
		next[id]=e
		if not visuals.has(id): visuals[id]=_make_entity(e)
		var node: Node3D=visuals[id]
		if node.has_meta("surface"):
			if node.visible!=(float(e.hp)>0.):_reset_surface(node)
			if float(e.hp)>0.:node.get_meta("wear").health(e,elapsed)
		node.visible=float(e.hp)>0
		var rig=node.get_node_or_null("Rig")
		if rig!=null:
			if str(e.kind)=="hero":
				rig.apply_state(e,float(data.time))
				continue
			var action:="idle"
			if str(e.get("action",""))=="attack": action="shot" if e.get("ranged",false) else "melee"
			if str(e.get("action","")).begins_with("cast"): action="cast"
			rig.apply_state({"hp":e.hp,"maxHp":e.get("maxHp"),"tier":"boss" if e.get("species") in ["archive","crab"] else "normal","lifeState":"ALIVE" if float(e.hp)>0 else "DEAD_WAIT","action":action,"actionSeq":e.get("actionSeq",0),"actionStartedAt":e.get("actionAt",0),"serverTime":data.time,"pitch":0,"grounded":true},"")
	for id in visuals.keys():
		if not next.has(id): visuals[id].queue_free();visuals.erase(id)
	entities=next
	for effect in effects:
		if effect.get("cast_source","")=="": continue
		var actor: Dictionary=entities.get(str(effect.cast_source),{})
		if actor.is_empty() or int(actor.get("actionSeq",-1))!=int(effect.cast_seq):
			effect.life=0
			if is_instance_valid(effect.node): effect.node.queue_free()
	if first and entities.has(self_id):
		camera_center=BattleCamera.origin(visuals[self_id].position,camera_side)
		_apply_camera_transform()
	if bridge!=null and data.get("self")!=null and int(data.self.lastSeq)>feedback_seq:
		feedback_seq=int(data.self.lastSeq)
		bridge.feedback(feedback_seq)
	if not aiming.is_empty() and (not entities.has(self_id) or data.get("self")==null or float(entities[self_id].hp)<=0.):_set_aim("")
	_sync_fog(data.get("vision",{}))
	labels.nodes=visuals
	labels.states=entities
	labels.self_id=self_id
	_sync_projectiles([] if finished else data.get("projectiles",[]))
	_sync_zones([] if finished else data.get("zones",[]))
	for e in data.get("events",[]):
		if int(e.id)>last_event:
			last_event=int(e.id)
			var age:=maxf(0,float(data.time)-float(e.time))
			if age<.8 and (not finished or e.kind=="victory"): _effect(e,age)

func _make_entity(e: Dictionary, portrait:=false) -> Node3D:
	var node:=Node3D.new()
	add_child(node)
	node.position=Vector3(float(e.x),0,float(e.z))
	node.rotation.y=float(e.get("angle",0.))
	var kind:=str(e.kind)
	var tint:=MapView.BLUE if int(e.team)==0 else MapView.RED if int(e.team)==1 else Color("d8bb6c")
	if kind=="hero":
		var rig:=HeroRig.new()
		rig.name="Rig"
		node.add_child(rig)
		var hero:=str(e.heroId)
		rig.overview=Night.active and not portrait
		rig.setup(hero,int(e.team),Color(str(config.heroes[hero].color)))
		if Night.active:
			rig.scale=Vector3.ONE*1.14
			if not portrait:
				var bounce:=Color("62daff") if int(e.team)==0 else Color("ff784c")
				bounce.a=.67
				rig.pigment.set_shader_parameter("team_bounce",bounce)
			Style.ring_shadow(node,2.61,.036)
	elif kind=="monster":
		var rig:=Actor.new()
		rig.name="Rig"
		node.add_child(rig)
		var species:=str(e.get("species","paper"))
		rig.setup("boss_crab" if species=="crab" else "boss_printer" if species in ["printer","archive"] else "boss_coffee_boiler" if species=="coffee" else "paper_lobber",0)
		if species=="archive": rig.scale=Vector3.ONE*1.3
		elif species!="crab": rig.scale=Vector3.ONE*.8
		Style.ring_shadow(node,maxf(2.3,float(e.radius)*2.6),.035)
	elif kind in ["tower","ward","inhibitor","core","minion"]:
		Style.unit(node,e,tint)
		if kind=="tower":
			var posts:=clampi(int(e.get("tier",0))+1,1,3)
			for i in posts:
				MapView.box(node,Vector3((i-(posts-1.)*.5)*.34,1.12,.996),Vector3(.23,.29,.15),tint,true)
			if str(e.get("role",""))=="nexus":
				for side in [-1,1]:
					var beacon:=Night.add(node,"boulevard__Beacon",Night.material("team"+str(int(e.team)),tint))
					beacon.position=Vector3(float(side)*.94,3.04,0)
					beacon.scale=Vector3.ONE*.6
		if kind in ["tower","inhibitor","core"] and not portrait:
			map_view.register_cover(node,node.position,Vector2.ONE*(float(e.radius)+.8))
	return node

func _sync_projectiles(rows: Array) -> void:
	var ids:Dictionary={}
	for p in rows:
		var id:=str(p.id)
		var speed:=float(p.get("speed",0.))
		var left:=maxf(.0,float(p.get("remaining",INF)))
		var ttl:=float(p.get("endAt",INF))-float(snapshot.get("time",.0))
		if speed>.0:ttl=minf(ttl,left/speed)
		if ttl<=.000001:continue
		ids[id]=true
		var kind:=str(p.kind)
		var pos:=HeroFX.point(p)
		var direction:=Vector3(float(p.dx),0.,float(p.dz))
		if not projectile_nodes.has(id):
			var root:=Node3D.new()
			add_child(root)
			projectile_nodes[id]=root
			var edge:=Color("f59575") if int(p.team)!=team else Color("80d7e4")
			HeroFX.projectile(root,kind,float(p.get("width",.3)),edge,int(p.get("j",0)))
			root.set_meta("start",elapsed)
			root.position=pos
		var shot:Node3D=projectile_nodes[id]
		if shot.has_meta("motif"):
			# Lift the short projectile above shoulder clutter at match zoom.
			# Keep the authoritative horizontal position and impact tick.
			pos.y=.36
			shot.scale=Vector3.ONE*1.31
			shot.rotation.y=HeroFX.yaw(direction)
			var age:=maxf(.001,float(snapshot.get("time",.0))-float(p.get("bornAt",.0)))
			var flight:=age+float(p.get("remaining",0.))/maxf(1.,float(p.get("speed",.0)))
			HeroFX.sample(shot,clampf(age/flight,.0,1.))
		else:
			pos.y=1.18
			shot.rotation.y=atan2(-direction.x,-direction.z)
		shot.set_meta("target_position",pos)
		shot.set_meta("velocity",direction*speed)
		shot.set_meta("expires",elapsed+ttl)
		if not shot.has_meta("shown"):
			shot.position=pos
			shot.set_meta("shown",true)
	for id in projectile_nodes.keys():
		if not ids.has(id):
			projectile_nodes[id].queue_free()
			projectile_nodes.erase(id)

func _sync_zones(rows: Array) -> void:
	var ids:Dictionary={}
	for z in rows:
		var id:=str(z.id)
		var ttl:=float(z.get("endAt",INF))-float(snapshot.get("time",.0))
		if ttl<=.000001:continue
		ids[id]=true
		if zone_nodes.has(id) and zone_nodes[id].get_meta("motif")!=HeroFX.zone_key(z):
			zone_nodes[id].queue_free()
			zone_nodes.erase(id)
		if not zone_nodes.has(id):
			var root:=Node3D.new()
			add_child(root)
			if not HeroFX.zone(root,z):
				root.queue_free()
				continue
			if not str(z.kind) in ["seal","traps","vortex"]:root.set_meta("follow",str(z.get("source","")))
			zone_nodes[id]=root
		var current:Node3D=zone_nodes[id]
		current.set_meta("expires",elapsed+ttl)
		current.set_meta("since",elapsed-maxf(0.,float(snapshot.get("time",.0))-float(z.get("startAt",.0))))
		current.position=HeroFX.point(z)
		if z.get("dir") is Dictionary:current.rotation.y=HeroFX.yaw(HeroFX.point(z.dir))
	for id in zone_nodes.keys():
		if not ids.has(id):
			zone_nodes[id].queue_free()
			zone_nodes.erase(id)

func _advance_visuals(delta:float) -> void:
	# Normal despawn follows the next snapshot. Between packets, never
	# extrapolate beyond the last possible point or freeze there forever.
	for id in projectile_nodes.keys():
		var node:Node3D=projectile_nodes[id]
		if elapsed>=float(node.get_meta("expires")):
			node.queue_free()
			projectile_nodes.erase(id)
			continue
		node.position=node.get_meta("target_position")+node.get_meta("velocity")*minf(snapshot_age,.1)
	for id in zone_nodes.keys():
		var node:Node3D=zone_nodes[id]
		var left:=float(node.get_meta("expires"))-elapsed
		if left<=.0:
			node.queue_free()
			zone_nodes.erase(id)
			continue
		var age:=elapsed-float(node.get_meta("since"))
		var growth:=1.-pow(1.-minf(age/.24,1.),3.)
		node.scale.y=.33+.67*growth
		if node.get_meta("motif")=="zone_traps":
			var width:float=(.41+.59*growth)*smoothstep(0.,.29,left)
			node.scale.x=width
			node.scale.z=width
		var owner:=str(node.get_meta("follow",""))
		if visuals.has(owner):node.position=visuals[owner].position
		HeroFX.animate_zone(node,age)
	for e in effects:
		e.life-=delta
		if not is_instance_valid(e.node):continue
		if float(e.life)<=0.:
			e.node.queue_free()
			continue
		var f:=clampf(1.-float(e.life)/float(e.duration),0.,1.)
		HeroFX.advance(e,f)
		if e.has("follow") and visuals.has(e.follow):e.node.position=visuals[e.follow].position
		if e.has("ping"):e.node.position.y=.16+.42*absf(sin(7.1*f))*(1.-f)
	effects=effects.filter(func(e):return float(e.life)>0.)
	for key in last_impact.keys():
		if float(last_impact[key])<elapsed-2.:last_impact.erase(key)

func _batch(key:String,p:Vector3,d:Vector3,to:Vector3,duration:float,age:float,travel:="",important:=true) -> Dictionary:
	if duration<=age or key.is_empty():return {}
	if not important and effects.size()>=(12 if Night.lite or Night.relief else 25):return {}
	var root:=Node3D.new()
	add_child(root)
	var fx:=HeroFX.start(root,key,p,to,d,duration,travel,Night.lite or Night.relief>0)
	if fx.is_empty():
		root.queue_free()
		return {}
	fx.life=duration-age
	HeroFX.advance(fx,age/duration)
	effects.append(fx)
	return fx

func _warning(p:Vector3,facing:Vector3,width:float,depth:float,remain:float) -> void:
	if remain<=.0:return
	var root:=Node3D.new()
	add_child(root)
	root.position=p
	root.rotation.y=HeroFX.yaw(facing)
	Magic.pool(root,Vector2(depth,width),Color("ff825a"),1 if width!=depth else 0,.49)
	effects.append({"node":root,"duration":remain,"life":remain})

# Sound travels through the same filtered, de-duplicated events as the pose.
# Attenuate distant AI first. Keep the local strike legible in a team fight.
func _material(name:String,at:Vector3,source:String,age:float,gain:float,pitch:=1.) -> bool:
	if bridge==null or name.is_empty():return false
	var near:=camera_center.distance_to(at)
	if age>.23 or volume<=0. or near>=24.:return true
	var level:=gain*clampf(volume,0.,1.)*(1. if self_id==source else .57)*(1.-smoothstep(5.,24.,near))
	return bool(bridge.material(name,level,pitch,clampf((at.x-camera_center.x)*camera_side/19.,-1.,1.),source))

const CONTACT_HEIGHT:={"tower":2.72,"inhibitor":1.47,"core":2.18,"ward":.68,"hero":1.54,"monster":1.15,"minion":.82}

func _contact(e:Dictionary,p:Vector3,actor:Dictionary,target:String,age:float,primary:bool) -> void:
	# Source and target can be redacted independently by fog of war.
	var victim:Dictionary=entities.get(target,{})
	var kind:=str(victim.get("kind",""))
	var heavy:=float(e.amount)>=220.
	var blocked:=float(e.amount)<=0.
	var travel:=Vector3.ZERO
	if actor.has("x") and actor.has("z"):travel=HeroFX.point(actor).direction_to(p)
	var tint:=Color("89dcff") if blocked else Color("ffe69f") if heavy else Color("ffbb72")
	if not blocked and e.get("damageType")=="magic":tint=Color("e9b6ff")
	var node:Node3D=visuals.get(target)
	if not blocked and is_instance_valid(node) and node.visible:
		var rig=node.get_node_or_null("Rig")
		if rig!=null:
			rig.play_action("hit",{"direction":travel,"age":age,"damage":e.amount,"heavy":heavy})
		elif node.has_meta("surface"):
			if not node.has_meta("response"):node.set_meta("response",Impact.new())
			node.get_meta("response").trigger(Impact.local_push(node.global_basis,travel),1.06 if heavy else .77,age)
			node.set_meta("tint",tint)
	if age>=.30 or effects.size()>=(24 if Night.lite or Night.relief else 40):return
	if not primary and effects.size()>=(10 if Night.lite or Night.relief else 19):return
	var radius:=float(victim.get("radius",.55))
	var height:=float(CONTACT_HEIGHT.get(kind,1.))
	if kind=="minion" and victim.get("super",false):height*=1.32
	if kind=="monster" and victim.get("species") in ["archive","crab"]:height*=1.67
	var contact:=Node3D.new()
	add_child(contact)
	contact.position=p+Vector3.UP*float(victim.get("lift",0.))
	var offset:=Vector3.UP*height-travel*clampf(radius*.87,.27,1.64)
	var size:=.48 if blocked else .95 if heavy or primary else .61
	Magic.sparks(contact,offset,tint,3 if blocked else 7 if primary else 4,size,.72 if primary else .57)
	effects.append({"node":contact,"life":.30-age,"duration":.30,"sparks":true})

func _effect(e: Dictionary,age:=.0) -> void:
	var kind:=str(e.kind)
	var source:=str(e.get("source",""))
	var target:=str(e.get("target",""))
	var actor:Dictionary=entities.get(source,{})
	var hero:=str(e.get("hero",actor.get("heroId","")))
	var hostile:=int(actor.get("team",team))!=team
	var p:=Vector3.ZERO
	if e.get("at") is Dictionary:p=HeroFX.point(e.at)
	elif visuals.has(target):p=visuals[target].position
	elif visuals.has(source):p=visuals[source].position
	else:return
	var end:=HeroFX.point(e.to) if e.get("to") is Dictionary else p
	var dir:=HeroFX.point(e.dir) if e.get("dir") is Dictionary else p.direction_to(end)
	var near:=camera_center.distance_to(p)
	if kind=="intercept":
		# An intercepted shot can stop before its nominal flight timer.
		for active in effects:
			if active.get("flight",-1)==e.flight:
				active.life=0.
				active.node.hide()
		return
	if kind=="income":
		if source==self_id and age<.6:labels.floating(p,"+"+str(int(e.amount))+" 金","gold")
		return
	# A long shot can cross the visible area with both endpoints off-screen.
	# Include the corners of an ultrawide or portrait viewport.
	var screen:=get_viewport().get_visible_rect().size
	var half_view:=Vector2(screen.x/maxf(screen.y,1.),1./sin(BattleCamera.PITCH))*camera.size*.5
	var limit:=half_view.length()+5.
	if near>limit:
		if p.is_equal_approx(end) or camera_center.distance_to(Geometry3D.get_closest_point_to_segment(camera_center,p,end))>limit:return
	var cue:=""
	var seconds:=float(e.get("duration",.42))
	match kind:
		"attack","cast":
			var key:="attack" if kind=="attack" else str(e.skill)
			var wind:=float(e.get("windup",.16))
			if not config.heroes.has(hero) or age>=wind:return
			if str(actor.get("action",""))!=("attack" if key=="attack" else "cast_"+key):return
			var fx:=_batch("wind_"+hero+"_"+key,p,dir,end,wind,age,"",key!="attack" or source==self_id)
			if not fx.is_empty():
				fx.cast_source=source
				fx.cast_seq=int(actor.actionSeq)
				fx.follow=source
			var intensity:=.43 if key=="attack" else .89 if key=="r" else .68
			var pitch:=.93+.044*float(actor.get("combo",1)) if key=="attack" else 1.
			if not _material(str(e.get("foley","")),p,source,age,intensity,pitch):cue=HeroFX.sound(hero,key=="r")
		"material":
			_material(str(e.foley),p,source,age,float(e.gain),float(e.pitch))
		"ability":
			var shape:=str(e.shape)
			var key:=HeroFX.key_for(e)
			var fx:=_batch(key,p,dir,end,seconds,age,shape if shape in HeroFX.MOVER else "",shape!="contact" or source==self_id or target==self_id)
			if not fx.is_empty():
				if e.has("flight"):fx.flight=e.flight
				if shape=="melee" or shape=="contact":
					# At battle zoom the centre sits behind the target's torso.
					# Bring the voxel accent to weapon height, clear of the feet.
					fx.node.position.y=.77 if shape=="melee" else 1.35
					fx.node.scale=Vector3.ONE*(1.15 if shape=="melee" else 1.28)
					if shape=="contact":fx.node.position-=dir*.62
				if shape=="thrust":fx.node.scale.x=float(e.get("n",4.6))/4.6
		"projectile_spawn":
			if age>.18 or not HeroFX.FALLBACK.has(e.projectileKind):return
			# A one-shot release at the weapon also covers point-blank hits
			# completed between snapshots. Never replay a second projectile.
			if source!=self_id and target!=self_id and effects.size()>=(8 if Night.lite else 19):return
			var glint:=Node3D.new()
			add_child(glint)
			glint.position=p+dir*minf(1.42,p.distance_to(end)*.55)
			var shade:=Color(str(config.heroes[hero].color)) if config.heroes.has(hero) else Color("ffe593")
			Magic.sparks(glint,Vector3.UP*2.34,shade,6,1.29)
			effects.append({"node":glint,"life":.24-age,"duration":.24,"sparks":true})
		"hit":
			if age>.32:return
			var primary:=target==self_id or source==self_id
			if float(e.amount)>0. and (primary or entities.get(target,{}).get("kind","")=="hero"):
				var label_kind:="incoming" if target==self_id else "magic" if e.get("damageType","")=="magic" else "hit"
				labels.floating(p,str(int(e.amount)),label_kind,primary,int(e.amount)>=220)
			var subject:=target if not target.is_empty() else str(p.snapped(Vector3.ONE))
			if float(e.amount)<=0.:subject+="/shield"
			if elapsed-float(last_impact.get(subject,-1.))<.073:return
			last_impact[subject]=elapsed
			_contact(e,p,actor,target,age,primary)
			if float(e.amount)<=0.:return
			var material:="hit"
			match str(entities.get(target,{}).get("kind","")):
				"tower","inhibitor","core":material="cabinet"
				"minion":material="gear"
				"monster":material="shoulder"
			if not _material(material,p,source,age,.51 if primary else .21,.89+.027*float(int(e.id)%6)):cue="impact_creature"
		"heal":
			if float(e.amount)<1:return
			labels.floating(p,"+"+str(int(e.amount)),"heal",source==self_id or target==self_id)
			var fx:=_batch("heal",p,dir,p,.76,age)
			if not fx.is_empty():fx.follow=target
			cue="coffee_share"
		"shield","rally":
			_batch("shield",p,dir,p,.44,age)
			cue="highfive"
		"archive_prepare":_warning(p.lerp(end,.5),dir,1.94,p.distance_to(end)*.5+1.65,.55-age)
		"archive_beam":
			_batch("paper",p,dir,end,.24,age,"paper")
			_batch("smite",end,dir,end,.5,age)
			cue="impact_weak"
		"crab_prepare":
			_warning(p,dir,float(e.radius),float(e.radius),.65-age)
			if visuals.has(source):visuals[source].get_node("Rig").play_action("attack")
		"slam":
			_batch("slam",p,dir,p,.64,age)
			cue="break_partition"
		"dash","blink":
			_batch("blink",p,dir,p,.44,age)
			_batch("blink",end,dir,end,.44,age)
			cue="paper_throw"
		"smite","execute":
			_batch("smite",p,dir,p,.5,age)
			cue="impact_weak"
		"death":
			_batch("out",p,dir,p,.65,age,"",e.get("kindOf")!="minion")
			cue="impact_creature"
		"level","victory","objective":
			_batch("win",p,dir,p,.88,age)
			cue="highfive"
	if volume>0. and not cue.is_empty() and near<32. and age<.26:
		var priority:=85 if kind=="cast" and str(e.get("skill",""))=="r" else 65 if kind in ["ability","execute","slam"] else 25 if kind=="hit" else -1
		sounds.play(cue,volume*.5,clampf((p.x-camera_center.x)*camera_side/20,-1,1),priority,near>18.,source)

func _sync_fog(vision: Dictionary) -> void:
	var cells:=str(vision.get("cells",""))
	if cells.is_empty() or cells==fog_cells: return
	fog_cells=cells
	var size:=int(vision.get("size",28))
	if cells.length()!=size*size: return
	var mask:=Image.create(size,size,false,Image.FORMAT_RGBA8)
	for z in range(size):
		for x in range(size):
			mask.set_pixel(x,z,Color(1,1,1,0 if cells[z*size+x]=="1" else 1))
	if fog_mesh==null:
		fog_mesh=MeshInstance3D.new()
		fog_texture=ImageTexture.create_from_image(mask)
		var material:=StandardMaterial3D.new()
		material.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
		material.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA
		material.cull_mode=BaseMaterial3D.CULL_DISABLED
		material.albedo_color=Color(.035,.08,.1,.58)
		material.albedo_texture=fog_texture
		material.texture_filter=BaseMaterial3D.TEXTURE_FILTER_LINEAR
		fog_mesh.material_override=material
		fog_mesh.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(fog_mesh)
		var mesh:=ArrayMesh.new()
		var arrays:=[]
		arrays.resize(Mesh.ARRAY_MAX)
		var half:=float(config.map.size)*.5
		arrays[Mesh.ARRAY_VERTEX]=PackedVector3Array([Vector3(-half,.25,-half),Vector3(half,.25,-half),Vector3(half,.25,half),Vector3(-half,.25,-half),Vector3(half,.25,half),Vector3(-half,.25,half)])
		arrays[Mesh.ARRAY_TEX_UV]=PackedVector2Array([Vector2(0,0),Vector2(1,0),Vector2(1,1),Vector2(0,0),Vector2(1,1),Vector2(0,1)])
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
		fog_mesh.mesh=mesh
	else:
		fog_texture.update(mask)

func _ping_effect(p: Dictionary) -> void:
	var root:=Node3D.new()
	add_child(root)
	root.position=Vector3(float(p.x),.15,float(p.z))
	var tint:=Color("f2a17d") if str(p.kind)=="danger" else Color("8ed8df")
	Magic.pool(root,Vector2.ONE*1.92,tint,0,.48)
	MapView.box(root,Vector3(0,.78,0),Vector3(.48,.61,.48),tint,true)
	MapView.box(root,Vector3(0,1.52,0),Vector3(.77,.65,.77),tint,true)
	effects.append({"node":root,"life":2.5,"duration":2.5,"ping":true})
