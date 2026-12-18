extends SceneTree
# Offline contact sheet and film. We drive the actual showroom at simulation
# frequency. The slate and chapter marks never participate in the Web export.
const Gallery=preload("res://nightshift/showcase.gd")
const ORDER=["stapler","archer","courier","mechanic","printer","lecturer","guardian","custodian","barista","broadcaster"]
const LOOK=[
	["发育路","先埋夹雷，架台换靶，再快拆撤走"],
	["发育路","三射叠满弦，分射九发，飞梭留人"],
	["打野","空投震飞，五刺回血，再闪送追击"],
	["打野","先锋跃砸，跺地提速，连打吸血"],
	["中路","挂号晕住，五章追同一人，再推印"],
	["中路","片盘定人，五镜聚焦，持续放映"],
	["对抗路","加速跳砸沉默，柜门环绕，腾空裁决"],
	["对抗路","跑满蓄势，车队推阵，再冲锋追击"],
	["游走","开盾跃砸，双钳夹击，旋转追打"],
	["游走","救下被控队友，再用两次合拍追击"]
]
# Sample action-specific release and resolution frames in addition to the
# first/last pose. A generic percentage often falls between two volleys.
const BEATS=[
	[12,38,50,58,81,92], [11,73,111,128,148,153],
	[14,23,33,45,61,81], [8,24,32,46,55,69],
	[9,15,31,35,46,62], [11,28,39,57,76,112],
	[12,22,38,55,67,90], [27,49,63,73,97,106],
	[8,30,59,82,106,135], [6,57,65,79,91,131]
]
const WHITE=Color("f7faff")
const MILK=Color("b7c8e2")
const ICE=Color("83f4dd")
const NAVY=Color("0d172d")
const HONEY=Color("ffd083")
var output:=OS.get_environment("OFFICE99_REEL")
var when:=0
var stage:=SubViewport.new()
var cast:=Gallery.new()
var typeface:=FontVariation.new()
var book:=preload("res://fonts/IslandSans.ttf")
var cover:=Control.new()
var hero:Dictionary
var moment:Dictionary
var i:int
var key:String
var j:int
var n:int
var fps:=30
var q:=1.2
var gradient:=GradientTexture2D.new()

func _initialize() -> void:
	if not output.is_absolute_path():
		printerr("Set OFFICE99_REEL to an absolute directory")
		quit(2)
		return
	DirAccess.make_dir_recursive_absolute(output)
	root.content_scale_mode=Window.CONTENT_SCALE_MODE_DISABLED
	root.size=Vector2i(96,54)
	root.title="Office99"
	stage.size=Vector2i(1920,1080)
	stage.own_world_3d=true
	stage.render_target_update_mode=SubViewport.UPDATE_ALWAYS
	root.add_child(stage)
	typeface.base_font=book
	typeface.variation_embolden=.52
	gradient.width=512
	gradient.height=1
	gradient.gradient=Gradient.new()
	gradient.gradient.colors=PackedColorArray([Color("0a1228e8"),Color("0a1228b8"),Color("0a122800")])
	gradient.gradient.offsets=PackedFloat32Array([0.,.5,1.])
	_run.call_deferred()

func label(x:float,y:float,s:String,px:int,color:=WHITE,bold:=false) -> void:
	cover.draw_string(typeface if bold else book,Vector2(x,y)*q,s,HORIZONTAL_ALIGNMENT_LEFT,-1,roundi(px*q),color)

func block(x:float,y:float,w:float,h:float,shade:Color,r:=0) -> void:
	if r>0:
		var style:=StyleBoxFlat.new()
		style.bg_color=shade
		style.set_corner_radius_all(roundi(q*r))
		cover.draw_style_box(style,Rect2(Vector2(x,y)*q,Vector2(w,h)*q))
	else:cover.draw_rect(Rect2(Vector2(x,y)*q,Vector2(w,h)*q),shade)

func _ink() -> void:
	cover.draw_texture_rect(gradient,Rect2(0.,0.,650*q,900*q),false)
	block(70,54,50,47,HONEY,9)
	label(77,90,"99",31,NAVY,true)
	label(137,87,"办公室的99夜",24,WHITE,true)
	label(330,86,"英雄展示厅",21,MILK)
	var accent:=Color(hero.color).lerp(WHITE,.30)
	for idx in ORDER.size():
		block(1204+idx*32,63,24,6,accent if idx==i else Color("d6eaff4f"),2)
	label(1430,110,"%02d / 10" % (i+1),23,WHITE,true)
	label(70,219,LOOK[i][0]+"   /   "+hero.style,24,accent,true)
	label(66,308,hero.name,64,WHITE,true)
	label(70,369,LOOK[i][1],24,WHITE)
	label(70,442,"被动",21,MILK)
	label(143,442,hero.passiveName,23,accent,true)
	for row in 4:
		var id:String=["attack","q","e","r"][row]
		var y:=490.+row*63
		var active:=id==cast.beat
		if active:block(69,y-2,281,51,Color(accent,.15),9)
		block(79,y+4,44,39,accent if active else Color("27354c"),5)
		label(87 if row==0 else 92,y+32,"普" if row==0 else id.to_upper(),22,NAVY if active else MILK,true)
		label(146,y+32,hero.basic.gesture if row==0 else hero.skills[id].name,24,WHITE if active else MILK,active)
		if active and not moment.is_empty():
			var t:=float(j-moment.t)
			var wind:=float(moment.wind)
			var recovery:=float(moment.recovery)
			var phase:=clampf(t/wind,0.,1.) if t<wind else 1.-clampf((t-wind)/recovery,.0,1.)
			for z in 3:
				block(308+z*8,y+31-5*z,5,6+5*z,accent if z<phase*3. else Color(accent,.23),2)
	var caption:String="普攻三段" if key=="attack" else "连招" if key=="chain" else hero.skills[key].name
	label(70,819,caption,25,WHITE,true)
	if not moment.is_empty():
		var x:=243.
		var status:String=cast.cue
		if status!="":
			label(x,819,status,25,ICE if status=="治疗" else HONEY if status=="命中" else accent,true)
		var detail:String="出手间隔  %.2f 秒   射程  %.2f 格" % [ceilf(moment.cd*fps-.00001)/fps,moment.reach]
		if moment.key!="attack":
			detail="%s  %d 阶   冷却  %s 秒" % [moment.key.to_upper(),moment.rank,String.num(moment.cd,2)]
			if moment.cost:detail+="   法力  %d" % moment.cost
			if moment.repeat!="":detail=moment.repeat+"   再次释放"
		label(428,817,"%d 级    " % moment.level+detail,22,MILK)
		label(1002,817,"前摇  %.2f 秒       收势  %.2f 秒" % [float(moment.wind)/fps,float(moment.recovery)/fps],23,MILK)
		label(1432,817,"1.0×",23,WHITE,true)
	block(70,850,1451,5,Color("cde5ff22"),2)
	block(70,850,1451*float(j+1)/float(n),5,accent,2)

func _run() -> void:
	stage.add_child(cast)
	cast.set_process(false)
	cover.size=stage.size
	stage.add_child(cover)
	cover.draw.connect(_ink)
	var sample:bool="--sample" in OS.get_cmdline_user_args()
	var chapters:=[]
	var serial:=0
	for hero_index in ORDER.size():
		i=hero_index
		var id:String=ORDER[i]
		hero=cast.heroes[id]
		for section in ["attack","q","e","r","chain"]:
			key=section
			var clip:Dictionary=cast.rehearsals[id][key]
			n=clip.motion.size()
			serial+=1
			chapters.append({"start":when,"frames":n,"name":hero.name,"id":id,"key":key,"sounds":clip.sounds})
			var yaw:float=-.40 if id in ["lecturer","broadcaster","stapler","archer","guardian"] else -.23
			var zoom:float=1.19 if key=="attack" else 1.10
			var shift:=1.01
			if id=="mechanic" and key!="chain":yaw=-.53
			if key=="attack" and id=="archer":
				zoom=1.03
				shift=.94
			if id=="broadcaster":zoom-=.14
			if key in ["chain","r"] and id=="courier":
				zoom=.97
				shift=.55
			if id=="archer" or id=="lecturer":
				shift=.56
				yaw=-.24
			if key=="r" and id in ["archer","lecturer","stapler"]:
				shift=.30
				zoom=.97
			if key=="chain":
				match id:
					"barista":
						shift=.33
						zoom=.96
						yaw=-.12
					"guardian","lecturer":
						shift=.69
						zoom=1.08
					"stapler","mechanic","broadcaster":
						shift=.65
						zoom=1.05
			cast.accept({"view":"heroes","selected":id,"action":key,"stamp":serial,"yaw":yaw,"zoom":zoom,"width":1600,"height":900})
			stage.msaa_3d=Viewport.MSAA_4X
			moment={}
			for tick in n:
				j=tick
				for action in clip.actions:
					if action.t<=j:moment=action
				cast.t=(float(j)-.95)/fps
				cast._process(1./fps)
				cast.cam.position.x-=shift
				cast.cam.position.y+=.34 if id=="broadcaster" or key in ["chain","r"] and id=="courier" else .16
				if sample:
					var strike:=int(clip.actions[0].wind)
					var contact:=strike+3
					for hit in clip.hits:
						if not hit.heal and hit.t>=strike:
							contact=int(hit.t)
							break
					var peaks:Array=BEATS[i] if section=="chain" else [mini(2,strike-2),strike-1,strike+1,maxi(strike+3,contact+1),maxi(contact+5,roundi(n*.54)),n-5]
					if not (j in peaks):continue
				cover.queue_redraw()
				await RenderingServer.frame_post_draw
				var file:="%05d.jpg" % (when+j)
				var err:=stage.get_texture().get_image().save_jpg(output.path_join(file),.98)
				if err!=OK:
					push_error("Unable to save "+file)
					quit(1)
					return
			when+=n
			print("REEL ",serial,"/50 ",id," ",key," ",when," frames")
	var manifest:=FileAccess.open(output.path_join("reel.json"),FileAccess.WRITE)
	manifest.store_string(JSON.stringify(chapters))
	manifest.close()
	stage.free()
	quit()
