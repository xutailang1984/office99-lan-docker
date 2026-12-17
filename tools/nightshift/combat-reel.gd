extends SceneTree
# Offline contact sheet and film. We drive the actual showroom at simulation
# frequency. The slate and chapter marks never participate in the Web export.
const Gallery=preload("res://nightshift/showcase.gd")
const ORDER=["stapler","archer","courier","mechanic","printer","lecturer","guardian","custodian","barista","broadcaster"]
const LOOK=[
	["发育路","架稳工位，打穿前排再撤台"],
	["发育路","侧跳拉弓，让远弹再弹两次"],
	["打野","突入封包，落地拆包再折返"],
	["打野","攒满压力，贴墙借力再排气"],
	["中路","推开原身，让巨章追印三次"],
	["中路","转动幕布，朝幕前放映五次"],
	["对抗路","举柜挡伤，冲撞后合柜聚敌"],
	["对抗路","来回拖地，分开两侧的敌人"],
	["游走","浓缩强化普攻，热茶接力治疗"],
	["游走","给搭档解控，再为普攻扩音"]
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
		for section in (["attack","q","chain"] if id=="mechanic" else ["attack","chain"]):
			key=section
			var clip:Dictionary=cast.rehearsals[id][key]
			n=clip.motion.size()
			serial+=1
			chapters.append({"start":when,"frames":n,"name":hero.name,"id":id,"key":key,"sounds":clip.sounds})
			var yaw:float=-.40 if id in ["lecturer","broadcaster","stapler","archer","guardian"] else -.23
			var zoom:float=1.23 if key=="attack" else 1.16
			var shift:=1.21
			if id=="mechanic" and key!="chain":yaw=-.53
			if key=="attack" and id=="archer":
				zoom=1.03
				shift=.94
			if id=="broadcaster":zoom-=.14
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
				cast.cam.position.y+=.31 if id=="broadcaster" else .16
				if sample and not (j in [8,roundi(n*.42),roundi(n*.65),n-4]):continue
				cover.queue_redraw()
				await RenderingServer.frame_post_draw
				var file:="%05d.jpg" % (when+j)
				var err:=stage.get_texture().get_image().save_jpg(output.path_join(file),.98)
				if err!=OK:
					push_error("Unable to save "+file)
					quit(1)
					return
			when+=n
			print("REEL ",serial,"/21 ",id," ",key," ",when," frames")
	var manifest:=FileAccess.open(output.path_join("reel.json"),FileAccess.WRITE)
	manifest.store_string(JSON.stringify(chapters))
	manifest.close()
	stage.free()
	quit()
