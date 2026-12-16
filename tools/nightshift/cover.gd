extends SceneTree
const World=preload("res://survival/world.gd")
const Rig=preload("res://survival/actor.gd")
const Style=preload("res://nightshift/scenery.gd")
const Heroes=preload("res://moba/hero_rig.gd")
func _initialize() -> void:
	run.call_deferred()
func run() -> void:
	var path:=OS.get_environment("OFFICE99_COVER")
	if path.is_empty():quit(2);return
	var stage:=SubViewport.new()
	stage.size=Vector2i(1600,900)
	stage.msaa_3d=Viewport.MSAA_4X
	stage.own_world_3d=true
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	root.add_child(stage)
	var world:=World.new()
	stage.add_child(world)
	world.setup(JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json")))
	for label in world.find_children("*","Label3D",true,false):label.hide()
	var bounce:=DirectionalLight3D.new()
	bounce.rotation_degrees=Vector3(-16.,-10.,0.)
	bounce.light_energy=.38
	stage.add_child(bounce)
	world.set_process(false)
	world.set_clock(.752)
	for station in world.map_root.get_children():
		if station.has_meta("authority_id") and station.position.z>0.:station.hide()
	for b in world.building_nodes.values():
		if b.position.z>4. and absf(b.position.x)<5.:b.hide()
	var roster:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json")).heroes
	var ids:=["guardian","barista","lecturer","courier"]
	for i in 4:
		var actor:=Heroes.new()
		stage.add_child(actor)
		actor.setup(ids[i],0,Color(roster[ids[i]].color))
		actor.position=Vector3([-2.78,-1.32,1.4,2.78][i],5.024,[2.01,2.73,2.77,2.12][i])
		actor.rotation.y=PI+[.12,.08,-.025,-.19][i]
		actor.apply_state({},.15)
		actor.animate(.124,Vector3.ZERO)
		Style.ring_shadow(actor,2.41,.026)
	var cam:=Camera3D.new()
	stage.add_child(cam)
	cam.position=Vector3(.0,6.43,8.82)
	cam.fov=41.
	cam.look_at(Vector3(0,6.9,1.))
	cam.make_current()
	for i in 8:await RenderingServer.frame_post_draw
	var image:=stage.get_texture().get_image()
	var error:=image.save_webp(path,true,.95)
	if error!=OK:push_error("Saving cover failed")
	print("COVER_DONE")
	quit()
