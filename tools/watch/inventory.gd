extends SceneTree
# Render the exact hand / pickup models once. No extra viewports run during play.
const Tools = preload("res://survival/office_tools.gd")
const Night = preload("res://nightshift/look.gd")
const SIDE := 128
const COLUMNS := 5

func _initialize() -> void:
	render.call_deferred()

func render() -> void:
	var output:=OS.get_environment("OFFICE99_ICONS")
	if output.is_empty() or not output.is_absolute_path() or Night.Grade.ID!="studio":
		quit(2)
		return
	DirAccess.make_dir_recursive_absolute(output)
	var ids:=Tools.AimProfile.GUNS+Tools.ROD_IDS+["knife"]+Tools.QUICK_IDS
	var atlas:=Image.create_empty(COLUMNS*SIDE,ceili(float(ids.size())/COLUMNS)*SIDE,false,Image.FORMAT_RGBA8)
	var stage:=SubViewport.new()
	stage.size=Vector2i(SIDE*3,SIDE*3)
	stage.msaa_3d=Viewport.MSAA_4X
	stage.own_world_3d=true
	stage.transparent_bg=true
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	root.add_child(stage)
	var env:=Environment.new()
	env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_energy=.87
	env.ambient_light_color=Color("e3eeff")
	var cam:=Camera3D.new()
	cam.environment=env
	cam.projection=Camera3D.PROJECTION_ORTHOGONAL
	stage.add_child(cam)
	for angles in [Vector3(-37.,-32.,0.),Vector3(30.,145.,0.)]:
		var lamp:=DirectionalLight3D.new()
		lamp.rotation_degrees=angles
		lamp.light_color=Color("fff2db" if angles.x<0 else "a4edff")
		lamp.light_energy=1.02 if angles.x<0 else .7
		stage.add_child(lamp)
	for i in ids.size():
		var id:String=ids[i]
		var holder:=Node3D.new()
		stage.add_child(holder)
		var model:=Node3D.new()
		holder.add_child(model)
		if id in Tools.ROD_IDS:
			if id in Tools.NEW_RODS:Tools.build_rod(model,id)
			else:Tools.build_long_rod(model,id,1.)
			model.rotation.y=-1.16
			holder.rotation.z=-.74
		else:
			Tools.build(model,id)
			var gun:=id in Tools.AimProfile.GUNS
			model.rotation.y=-1.23 if gun or id=="knife" else -.48
			model.rotation.x=.10 if gun else .33
			holder.rotation.z=.55 if gun else -.53 if id=="knife" else -.08
		var low:=Vector3.INF
		var high:=-Vector3.INF
		for mesh in model.find_children("*","MeshInstance3D",true,false):
			if not mesh.is_visible_in_tree():continue
			for s in mesh.mesh.get_surface_count():
				var vertices:PackedVector3Array=mesh.mesh.surface_get_arrays(s)[Mesh.ARRAY_VERTEX]
				for v in vertices:
					var at:Vector3=mesh.global_transform*v
					low=low.min(at)
					high=high.max(at)
		var extent:=high-low
		assert(extent.is_finite() and extent.x>0. and extent.y>0.,id)
		cam.size=maxf(extent.x,extent.y)*1.10
		cam.position=(low+high)*.5+Vector3(0.,0.,5.)
		for j in 3:await RenderingServer.frame_post_draw
		var shot:=stage.get_texture().get_image()
		shot.convert(Image.FORMAT_RGBA8)
		shot.resize(SIDE,SIDE,Image.INTERPOLATE_LANCZOS)
		assert(shot.get_used_rect().size.x>15,id)
		shot.fix_alpha_edges()
		atlas.blit_rect(shot,Rect2i(0,0,SIDE,SIDE),Vector2i(i%COLUMNS,floori(float(i)/COLUMNS))*SIDE)
		print("ICON ",i+1,"/",ids.size()," ",id)
		holder.free()
	if atlas.save_png(output.path_join("inventory.png"))!=OK:
		quit(1)
		return
	print("INVENTORY_READY ",JSON.stringify(ids))
	quit()
