extends SceneTree
const Night=preload("res://nightshift/look.gd")
const Podium=preload("res://nightshift/plinth.gd")
var stage
var out_dir
func _initialize():
	call_deferred("go")
func go():
	out_dir=OS.get_environment("OFFICE_GRAIN")
	if not out_dir.is_absolute_path():
		push_error("Set OFFICE_GRAIN to an absolute output directory")
		quit(2)
		return
	var roles=OS.get_environment("OFFICE_ROLES")
	if roles.is_empty():roles="lecturer,barista,guardian,printer,broadcaster,auditor"
	var sample=OS.get_environment("OFFICE_SAMPLE")
	var config=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json"))
	stage=SubViewport.new()
	root.size=Vector2i(460,260)
	stage.size=Vector2i(1600,900)
	Night.quality(stage)
	stage.own_world_3d=true
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	root.add_child(stage)
	var display:=TextureRect.new()
	display.texture=stage.get_texture()
	display.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	display.size=root.size
	root.add_child(display)
	Night.prime("crew")
	Night.prime("machines")
	Night.prime("campus")
	if not sample.is_empty():
		for path in sample.split(","):
			var doc=GLTFDocument.new()
			var state=GLTFState.new()
			var result=doc.append_from_file(path,state,0)
			if result!=OK:quit(2);return
			var scene=doc.generate_scene(state)
			for child in scene.find_children("*","MeshInstance3D",true,false):
				Night.meshes[str(child.name)]=child.mesh
			scene.free()
	DirAccess.make_dir_recursive_absolute(out_dir)
	for key in roles.split(","):
		if not key.is_valid_identifier():quit(2);return
		var p=Podium.new()
		stage.add_child(p)
		p.setup(key,config.heroes)
		p.set_camera(-.33,1.15,false)
		await save(key+"-front")
		p.set_camera(.78,1.15,false)
		await save(key+"-side")
		p.ring.rotation.y=PI-.215
		p.cam.projection=Camera3D.PROJECTION_ORTHOGONAL
		p.cam.size=1.19 if key=="lecturer" else 1.69 if config.heroes.has(key) else 3.24
		var at=2.063 if key=="lecturer" else 1.79 if config.heroes.has(key) else 1.42
		p.cam.position=Vector3(.0,at+.407,6.)
		p.cam.look_at(Vector3(.0,at,.0))
		await save(key+"-detail")
		p.ring.rotation.y=.52
		p.cam.size=3.41 if config.heroes.has(key) else 4.75
		p.cam.position=Vector3(.0,1.94,6.)
		p.cam.look_at(Vector3(.0,1.40,.0))
		await save(key+"-back")
		p.free()
	quit()
func save(label:String):
	for i in 5:await RenderingServer.frame_post_draw
	var img=stage.get_texture().get_image()
	var r=img.save_png(out_dir+"/"+label+".png")
	if r != OK:quit(2);return
	print("CAPTURE ",label," ",r)
