extends SceneTree
# Export actual imported vertices once per mesh and all visible transforms.
# This also covers runtime batches and placement errors absent from the glTF.
const View=preload("res://survival/interaction_view.gd")
const Night=preload("res://nightshift/look.gd")
const World=preload("res://survival/world.gd")
const Arena=preload("res://moba/map_view.gd")
var file: FileAccess
var meshes:={}
var groups:={}
var folder:=OS.get_environment("OFFICE99_STUDY")

func _initialize() -> void:
	if not folder.is_absolute_path() or DirAccess.make_dir_recursive_absolute(folder)!=OK:
		quit(2)
		return
	check.call_deferred()

func collect(node:Node3D,label:String,fixture:Node3D) -> void:
	var rows:=[]
	for item in node.find_children("*","GeometryInstance3D",true,false):
		if not item.is_visible_in_tree():continue
		var multi:bool=item is MultiMeshInstance3D
		if not multi and not item is MeshInstance3D:continue
		var mesh:Mesh=item.multimesh.mesh if multi and item.multimesh else item.mesh if not multi else null
		if not mesh:continue
		var key:=str(mesh.get_instance_id())
		if not meshes.has(key):
			var vertices:=mesh.get_faces().to_byte_array()
			meshes[key]=[file.get_position(),vertices.size()]
			file.store_buffer(vertices)
		var global:Transform3D=fixture.global_transform.affine_inverse()*item.global_transform
		var path:=str(node.get_path_to(item))
		var count:int=item.multimesh.instance_count if multi else 1
		if multi and item.multimesh.visible_instance_count>=0:count=item.multimesh.visible_instance_count
		for i in count:
			var data:=global
			if multi:data=global*item.multimesh.get_instance_transform(i)
			var axis:=data.basis
			rows.append([path+"#"+str(i) if multi else path,key,Array(PackedVector3Array([axis.x,axis.y,axis.z,data.origin]).to_byte_array().to_float32_array())])
	groups[label]=rows

func check() -> void:
	file=FileAccess.open(folder+"/faces.bin",FileAccess.WRITE)
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	var world=World.new()
	root.add_child(world)
	world.setup(config)
	collect(world,"island",world)
	await RenderingServer.frame_post_draw
	world.free()
	var level=Arena.new()
	root.add_child(level)
	level.build(JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json")).map)
	collect(level,"arena",level)
	await RenderingServer.frame_post_draw
	level.free()
	var cam=Camera3D.new()
	var view=View.new()
	root.add_child(cam)
	root.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	for id in view.models:
		view.equip(id)
		view.set_context({"hp":100,"maxHp":100,"_reloadDuration":1.7},0.,Vector2.ZERO)
		for k in 52:view.animate(1./60.,.0,false,false,false,true)
		collect(view.rig,id+"/default",view.rig)
		if id not in View.AimProfile.GUNS:continue
		for k in 52:view.animate(1./60.,0.,true,false,false,true)
		collect(view.rig,id+"/focus",view.rig)
		for attachment in ["gun_brake","gun_grip",""]:
			view.set_context({"hp":100,"maxHp":100,"_reloadDuration":1.7,"heldModuleId":"sample" if attachment else "","heldAttachmentId":attachment},0.,Vector2.ZERO)
			for k in 45:view.animate(1./60.,0.,false,false,false,true)
			if attachment:collect(view.rig,id+"/"+attachment,view.rig)
		view.fire()
		for k in 20:
			view.animate(1./60.,0.,false,false,false,true)
			if k in [0,4,8]:collect(view.rig,id+"/fire"+str(k),view.rig)
		for k in 102:
			view.animate(1./60.,0.,false,true,false,true)
			if k%9==4:collect(view.rig,id+"/action"+str(k),view.rig)
	print("DEPTH ",meshes.size()," meshes in ",groups.size()," scenes")
	file.close()
	file=FileAccess.open(folder+"/scenes.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"groups":groups,"meshes":meshes}))
	file.close()
	cam.free()
	view.free()
	await process_frame
	await process_frame
	quit()
