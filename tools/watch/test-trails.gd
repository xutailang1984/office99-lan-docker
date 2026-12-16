extends SceneTree
# Draw exactly the same frame with and without the local post-shot cue.
# A trail event by itself does not prove the player could see it. Measure
# contrasting pixels against both pale and dark surfaces including focus.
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
	stage.size=Vector2i(1280,720)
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


func contrast(line:MeshInstance3D) -> Array:
	var a:=await sample()
	line.visible=false
	var b:=await sample()
	line.visible=true
	var high:=0
	var changed:=0
	var lo:=9999
	var hi:=-1
	for y in range(298,680):
		for x in range(585,911):
			var i:=(y*1280+x)*4
			if a.decode_u32(i)==b.decode_u32(i):continue
			var c:=maxi(absi(a[i]-b[i]),maxi(absi(a[i+1]-b[i+1]),absi(a[i+2]-b[i+2])))
			high=maxi(high,c)
			if c>=32:
				lo=mini(lo,y)
				hi=maxi(hi,y)
				changed+=1
	return [changed,maxi(0,hi-lo+1),high]

func run() -> void:
	var samples:={}
	var failures:=[]
	var bg:=Environment.new()
	bg.background_mode=Environment.BG_COLOR
	cam.environment=bg
	cam.make_current()
	for light in [false,true]:
		bg.background_color=Color('f7f7ee' if light else '082036')
		for id in View.AimProfile.GUNS:
			view.equip(id)
			view.set_context({"lifeState":"ALIVE","hp":100,"maxHp":100},0.,Vector2.ZERO)
			for focus in [false,true]:
				var name:String=id+("/focus" if focus else "/default")+("/day" if light else "/night")
				cam.fov=View.AimProfile.target_fov(76.,view._weapon_def(id),focus)
				for j in 85:view.animate(1./60.,0.,focus,false,false,true)
				for j in 2:await RenderingServer.frame_post_draw
				var n:int=view.stats.local_trails
				view.fire()
				view.tracer(view.muzzle_position(),cam.to_global(Vector3(0.,0.,-4.)),id)
				if view.stats.local_trails!=n+1:
					quit(3)
					return
				var line:MeshInstance3D=view.effects.back().node
				var levels:=[]
				for i in 11:
					view.animate(1./60.,0.,focus,false,false,true)
					if i in [0,2,4]:levels.append(await contrast(line))
				if view.effects.any(func(e):return e.kind=="trail"):failures.append(name+"/expiry")
				samples[name]=levels
				if levels.any(func(q):return q[1]>96):failures.append(name+"/length")
				if levels.filter(func(q):return q[0]>=18 and q[1]>=10 and q[2]>=65).size()<2:failures.append(name)
				print("TRAIL ",name," ",levels)
	var f:=FileAccess.open(dir+"/readability.json",FileAccess.WRITE)
	f.store_string(JSON.stringify({"samples":samples,"failed":failures},"  "))
	f.close()
	print("READABILITY ",failures)
	stage.free()
	quit(1 if failures else 0)
