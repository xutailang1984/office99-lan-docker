extends SceneTree
# Identical view-relative pose, constant lighting, different world translations.
# Many bright changes on flat interiors indicate unstable depth ties. Do not
# compare animated poses, particles or a changing world background.
const View=preload("res://survival/interaction_view.gd")
const Night=preload("res://nightshift/look.gd")
var stage:SubViewport
var cam:Camera3D
var view
var dir:=OS.get_environment("OFFICE99_STUDY")

func _initialize() -> void:
	if not dir.is_absolute_path() or DirAccess.make_dir_recursive_absolute(dir)!=OK:
		quit(2)
		return
	stage=SubViewport.new()
	stage.own_world_3d=true
	stage.size=Vector2i(864,486)
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	Night.quality(stage)
	root.add_child(stage)
	cam=Camera3D.new()
	stage.add_child(cam)
	cam.fov=76.
	var key:=DirectionalLight3D.new()
	key.rotation_degrees=Vector3(-41,24,-6)
	key.light_energy=.97
	stage.add_child(key)
	var config:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://survival/balance.json"))
	view=View.new()
	stage.add_child(view)
	view.weapon_configs=config.weapons
	view.setup(cam)
	run.call_deferred()

func sample() -> PackedByteArray:
	await RenderingServer.frame_post_draw
	var img:=stage.get_texture().get_image()
	img.convert(Image.FORMAT_RGBA8)
	return img.get_data()

func run() -> void:
	var result:={}
	var limit:=0
	for id in View.AimProfile.GUNS:
		view.equip(id)
		view.set_context({"lifeState":"ALIVE","hp":100,"maxHp":100},0.,Vector2.ZERO)
		for focus in [false,true]:
			if focus and id=="rifle":continue
			for j in 85:view.animate(1./60.,0.,focus,false,false,true)
			cam.position=Vector3(0.,1.6,0.)
			for j in 3:await RenderingServer.frame_post_draw
			var ref:=await sample()
			var name:String=id+("/focus" if focus else "/default")
			var delta:=[]
			var pixels:=0
			for i in range(0,ref.size(),4):
				if ref.decode_u32(i)!=ref.decode_u32(0):pixels+=1
			for i in 12:
				cam.position=Vector3(-56.84+9.41*i,6.58+.17*i,72.71-8.53*i)
				var next:=await sample()
				var changed:=0
				for j in range(0,ref.size(),4):
					if next.decode_u32(j)==ref.decode_u32(j):continue
					if maxi(absi(next[j]-ref[j]),maxi(absi(next[j+1]-ref[j+1]),absi(next[j+2]-ref[j+2])))>=32:
						changed+=1
				delta.append(changed)
			result[name]={"changed":delta,"area":pixels,"peak":delta.max()}
			limit=maxi(limit,delta.max())
			print("STABLE ",name," ",pixels," ",delta.max())
			if pixels<1000:
				push_error("Empty render "+name)
				quit(3)
				return
	var f:=FileAccess.open(dir+"/motion.json",FileAccess.WRITE)
	f.store_string(JSON.stringify(result,"  "))
	f.close()
	stage.free()
	quit(1 if limit>0 else 0)
