extends SceneTree
# Render the actual view model at a fixed camera in an isolated test scene.
const View = preload("res://survival/interaction_view.gd")
const Night = preload("res://nightshift/look.gd")
const Level = preload("res://survival/world.gd")
var stage: SubViewport
var cam: Camera3D
var view
var folder: String

func _initialize() -> void:
	folder = OS.get_environment("OFFICE99_STUDY")
	if not folder.is_absolute_path() or DirAccess.make_dir_recursive_absolute(folder)!=OK:
		quit(2)
		return
	root.size=Vector2i(256,144)
	root.title="Office99 · 视角复核"
	stage=SubViewport.new()
	stage.size=Vector2i(1280,720)
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	stage.own_world_3d=true
	Night.quality(stage)
	root.add_child(stage)
	var screen:=TextureRect.new()
	screen.texture=stage.get_texture()
	screen.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	screen.size=root.size
	root.add_child(screen)
	run.call_deferred()

func snap(label: String) -> void:
	await RenderingServer.frame_post_draw
	var img:=stage.get_texture().get_image()
	if img.save_png(folder+"/"+label+".png")!=OK:
		quit(3)
	print("STUDY ",label," ",img.get_size())

func run() -> void:
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	var level=Level.new()
	stage.add_child(level)
	level.setup(config)
	cam=Camera3D.new()
	stage.add_child(cam)
	cam.far=300.
	cam.position=Vector3(2,6.58,4.83)
	cam.look_at(Vector3(0.,6.5,-.2),Vector3.UP)
	cam.make_current()
	view=View.new()
	stage.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	for k in 5: await RenderingServer.frame_post_draw
	for id in View.AimProfile.GUNS:
		view.equip(id)
		view.clear_effects()
		view.set_context({"lifeState":"ALIVE","hp":100,"maxHp":100,"_reloadDuration":1.7},0.,Vector2.ZERO)
		cam.fov=76.
		for i in 80:view.animate(1./60.,0.,false,false,false,true)
		await snap(id+"-idle")
		view.fire()
		view.tracer(view.muzzle_position(),cam.to_global(Vector3(-.18,.16,-11.)),id)
		for i in 11:
			view.animate(1./60.,0.,false,false,false,true)
			if i==0 or id=="smg":await snap(id+"-flash"+str(i))
		for i in 78:view.animate(1./60.,0.,true,false,false,true)
		cam.fov=View.AimProfile.target_fov(76.,view._weapon_def(id),true)
		await snap(id+"-focus")
		var start:Vector3=view.muzzle_position()
		var end:Vector3=cam.to_global(Vector3(0.,0.,-4.))
		print("FOCUS ",id," ",cam.unproject_position(start)," ",cam.unproject_position(end))
		view.fire()
		view.tracer(start,end,id)
		for i in 11:
			view.animate(1./60.,0.,true,false,false,true)
			if i in [0,2,4] or id=="smg":await snap(id+"-aim"+str(i))
		cam.fov=76.
		for i in 104:
			view.animate(1./60.,0.,false,true,false,true)
			if i==38:await snap(id+"-action")
	stage.free()
	quit()
