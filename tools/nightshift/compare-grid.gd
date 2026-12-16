extends SceneTree
# Compare only alternate geometry. Both sets go through GLTFDocument and
# share the same runtime, material, lights, transform, pose and camera.
const Night=preload("res://nightshift/look.gd")
const Podium=preload("res://nightshift/plinth.gd")
const ORDER=["fine","block","block","fine","block","fine","fine","block"]
const COUNT=360
const LEAD=90
var viewport:SubViewport
var destination:String
var poses:Dictionary={}
var models:Dictionary={}
var trace:Array=[]
var hashes:Dictionary={}

func _initialize() -> void:
	call_deferred("measure")

func read_set(path:String) -> Dictionary:
	var doc:=GLTFDocument.new()
	var state:=GLTFState.new()
	if doc.append_from_file(path,state,0)!=OK:return {}
	var scene:=doc.generate_scene(state)
	var meshes:Dictionary={}
	for piece in scene.find_children("*","MeshInstance3D",true,false):
		if piece.name.begins_with("lecturer__"):meshes[str(piece.name)]=piece.mesh
	scene.free()
	return meshes

func measure() -> void:
	destination=OS.get_environment("OFFICE_GRIDS")
	if not destination.is_absolute_path() or not Night.active or Night.lite:
		push_error("Use --nightshift and an absolute OFFICE_GRIDS directory")
		quit(2)
		return
	poses=JSON.parse_string(FileAccess.get_file_as_string("res://moba/data.json")).heroes
	root.title="Office99 / 相同姿态对照"
	root.size=Vector2i(480,270)
	viewport=SubViewport.new()
	viewport.size=Vector2i(1600,900)
	viewport.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	viewport.own_world_3d=true
	Night.quality(viewport)
	root.add_child(viewport)
	var monitor:=TextureRect.new()
	monitor.texture=viewport.get_texture()
	monitor.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	monitor.size=root.size
	root.add_child(monitor)
	Night.prime("crew")
	Night.prime("campus")
	for key in ["fine","block"]:
		var path=destination.path_join(key).path_join("crew.glb")
		models[key]=read_set(path)
		hashes[key]=FileAccess.get_sha256(path)
		if models[key].size()!=13:
			push_error("The comparison requires all 13 anchors")
			quit(2)
			return
	for mode in ["face","run"]:
		for index in ORDER.size():
			await sample(mode,index)
	print("GRID_COMPARISON ",trace.size())
	quit()

func sample(mode:String,index:int) -> void:
	var key=ORDER[index]
	Night.meshes.merge(models[key],true)
	var obj:=Podium.new()
	viewport.add_child(obj)
	obj.setup("lecturer",poses)
	obj.set_camera(-.18 if mode=="face" else -.32,1.,false,mode=="face")
	var velocity:=Vector3.ZERO if mode=="face" else Vector3(6.4,0.,0.)
	var times:Array=[]
	var counts:Array=[]
	var draws:Array=[]
	var last:int=0
	var first:int=0
	for n in LEAD+COUNT:
		obj.subject.apply_state({"action":"idle"},float(n)/60.)
		obj.subject.animate(1./60,velocity)
		await RenderingServer.frame_post_draw
		var now:=Time.get_ticks_usec()
		if n==LEAD-1:first=now
		if n>=LEAD:
			times.append((now-last)/1000.)
			counts.append(int(Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME)))
			draws.append(int(Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME)))
		last=now
	var result={"set":key,"mode":mode,"iteration":index,"times":times,"draws":draws,"primitives":counts,
		"size":[viewport.size.x,viewport.size.y],"camera":str(obj.cam.global_transform),"warmup":LEAD,
		"elapsed":(last-first)/1000.,"msaa":viewport.msaa_3d,"body":str(obj.subject.body.transform)}
	trace.append(result)
	var file:=FileAccess.open(destination.path_join("compare.json"),FileAccess.WRITE)
	file.store_string(JSON.stringify({"hashes":hashes,"order":ORDER,"records":trace}))
	file.close()
	if index<2:
		var png:=destination.path_join(key+"-"+mode+".png")
		if viewport.get_texture().get_image().save_png(png)!=OK:quit(2);return
	print("GRID_SERIES ",trace.size(),"/16 ",key," ",mode," ",result.elapsed," ms ",counts.back()," primitives ",draws.back()," draws")
	obj.free()
