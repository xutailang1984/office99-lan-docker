extends SceneTree
const Gallery=preload("res://nightshift/plinth.gd")
# Hero thumbnails come directly from the playable garden. Only render bosses here.
func _initialize() -> void:
	work.call_deferred()
func work() -> void:
	var path:=OS.get_environment("OFFICE99_PHOTOS")
	if path.is_empty():quit(2);return
	DirAccess.make_dir_recursive_absolute(path)
	var d:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json"))
	var stage:=SubViewport.new()
	stage.size=Vector2i(384,384)
	stage.msaa_3d=Viewport.MSAA_4X
	stage.own_world_3d=true
	stage.transparent_bg=true
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	root.add_child(stage)
	for id in ["boss_crab","auditor","overload","boss_shredder","boss_printer","boss_coffee_boiler","boss_stamp_press"]:
		var obj:=Gallery.new()
		stage.add_child(obj)
		obj.setup(id,d.heroes,true)
		for i in 3:await RenderingServer.frame_post_draw
		var shot:=stage.get_texture().get_image()
		var error:=shot.save_webp(path.path_join(id+".webp"),true,.96)
		if error!=OK:push_error("Unable to save portrait "+id)
		print("PHOTO ",id)
		obj.free()
	print("PHOTOS_DONE")
	quit()
