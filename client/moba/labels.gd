extends Control
const Night = preload("res://nightshift/look.gd")

var camera: Camera3D
var nodes: Dictionary = {}
var states: Dictionary = {}
var self_id := ""
var selected := ""
var numbers: Array = []
var font: Font = preload("res://fonts/IslandSans.ttf")

func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)

func _process(delta: float) -> void:
	for row in numbers: row.life-=delta
	numbers=numbers.filter(func(row):return float(row.life)>0)
	queue_redraw()

func floating(at: Vector3, value: String, healing := false) -> void:
	if numbers.size()<40: numbers.append({"at":at,"value":value,"life":.8,"heal":healing})

func _priority(id:String) -> int:
	if id==self_id:return 0
	if id==selected:return 1
	return 2 if not Night.active or str(states[id].kind)=="hero" else 3

# Reserve nameplates from high priority down, then paint in the opposite order.
# A solid gold pointer follows the local player even in a mirror match. A
# diamond and a square distinguish opponents from allies without using hue.
const LOCAL := Color("ffe38c")
const TEAM_BLUE := Color("54d9ff")
const TEAM_CORAL := Color("ff8065")
const OUTLINE := Color("0a162d")
const TITLES := {"stapler":"弩手","archer":"游侠","courier":"影客","mechanic":"斗士","printer":"术师","lecturer":"讲师","guardian":"铁卫","custodian":"保洁","barista":"茶水","broadcaster":"广播"}

func _marker(pos:Vector2,side:int,tint:Color) -> void:
	if side==0:
		for i in 4:draw_rect(Rect2(pos+Vector2(-6+i*1.5,i*2-4),Vector2(12-i*3,2)),LOCAL)
	elif side==1:
		draw_rect(Rect2(pos-Vector2(4,4),Vector2(8,8)),tint)
		draw_rect(Rect2(pos-Vector2(2,2),Vector2(4,4)),OUTLINE)
	else:
		for i in range(-2,3):
			var half:=5-2*absi(i)
			draw_rect(Rect2(pos+Vector2(-half,i*2-1),Vector2(half*2,2)),tint)

func _caption(s:Dictionary) -> String:
	if str(s.kind)=="hero":
		var user:=str(s.name).left(6)
		if bool(s.get("bot",false)):user=str(TITLES.get(str(s.heroId),"电脑"))
		return ("稳 · " if bool(s.get("steady",false)) else "")+str(int(s.get("level",1)))+" · "+user
	if str(s.kind) in ["tower","inhibitor","core"]:
		var title:=str(["外塔","内塔","高地塔","门塔"][clampi(int(s.get("tier",0)),0,3)]) if str(s.kind)=="tower" else "兵营" if str(s.kind)=="inhibitor" else "基地"
		return title+(" · 保护中" if bool(s.get("protected",false)) else "")
	return "回营" if bool(s.get("returning",false)) else ""

func _place(occupied:Array[Rect2],point:Vector2,width:float,hero:bool) -> Rect2:
	var h:=21. if hero else 18.
	var x:=roundf(clampf(point.x-width*.5,3.,maxf(3.,size.x-width-3.)))
	for i in (3 if hero else 1):
		var box:=Rect2(Vector2(x,point.y-h-2.-i*(h+6.)),Vector2(width,h))
		if box.position.y<2.:break
		var overlap:=false
		for r in occupied:
			if r.intersects(box):
				overlap=true
				break
		if overlap:continue
		occupied.append(box.grow_individual(3.,2.,3.,10.))
		return box
	return Rect2()

func _voxel_labels() -> void:
	var reserved:Array[Rect2]=[]
	var titles:=[]
	var own:int=int(states.get(self_id,{}).get("team",-1))
	var ids:=states.keys()
	ids.sort_custom(func(a,b):return _priority(a)<_priority(b))
	for id in ids:
		var s:Dictionary=states[id]
		if float(s.hp)<=0. or not nodes.has(id):continue
		var node:Node3D=nodes[id]
		var hero:=str(s.kind)=="hero"
		var small:=str(s.kind)=="minion"
		var building:=str(s.kind) in ["tower","core"]
		var at:=node.position+Vector3.UP*(3.95 if hero else 4.4 if building else 1.63 if small else 2.1)
		if camera.is_position_behind(at):continue
		var p:=camera.unproject_position(at).round()
		if p.x<0 or p.y<0 or p.x>size.x or p.y>size.y:continue
		var fraction:=clampf(float(s.hp)/maxf(float(s.maxHp),1.),0,1)
		var side:=0 if id==self_id else 1 if int(s.team)==own else 2
		var tint:=TEAM_BLUE if int(s.team)==0 else TEAM_CORAL if int(s.team)==1 else Color("ffce85")
		if small:
			var w:=24. if s.get("siege",false) or s.get("super",false) else 18.
			var start:=p-Vector2(w*.5,0.)
			draw_rect(Rect2(start-Vector2.ONE,Vector2(w+2,5)),OUTLINE)
			draw_rect(Rect2(start,Vector2(roundf(w*fraction),3)),tint)
			if s.get("escort",false):
				draw_rect(Rect2(start+Vector2(-6,-1),Vector2(5,5)),OUTLINE)
				draw_rect(Rect2(start+Vector2(-5,0),Vector2(3,3)),Color("ffcf62"))
			continue
		var danger:=building and str(s.get("tracking",""))==self_id and not self_id.is_empty()
		var title:="锁定你" if danger else _caption(s)
		var px:=13 if hero else 12
		var length:=ceilf(font.get_string_size(title,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x)
		var width:=maxf(70.,length+27.) if hero else maxf(46.,length+10.)
		var box:=_place(reserved,p,width,hero) if not title.is_empty() else Rect2()
		var ratio:=clampf(float(s.get("shield",0))/maxf(float(s.maxHp),1.),0,1)
		titles.append([p,box,width,hero,tint,title,px,side,fraction,ratio,danger])
	_damage(true)
	titles.reverse()
	for data in titles:
		var p:Vector2=data[0]
		var box:Rect2=data[1]
		var width:float=data[2]
		var hero:bool=data[3]
		var tint:Color=data[4]
		var side:int=data[7]
		var h:=6. if hero else 4.
		var start:=p-Vector2(roundf(width*.5),0.)
		if box.has_area():
			start=Vector2(box.position.x,box.end.y+1)
			if start.y<p.y-10:
				draw_line(start+Vector2(width*.5,h),p,tint,.9)
			draw_rect(box.grow(1.),OUTLINE)
			draw_rect(box,Color("293451") if side!=0 else Color("253048"))
			if hero:_marker(box.position+Vector2(9,10),side,tint)
			var text_color:=Color("ffad79") if data[10] else LOCAL if side==0 else Color("edf6ff") if side==1 or not hero else Color("ffd0bc")
			draw_string(font,box.position+Vector2(19 if hero else 5,15 if hero else 13),data[5],HORIZONTAL_ALIGNMENT_LEFT,-1,data[6],text_color)
		elif hero:
			width=33.
			start=p-Vector2(16,0)
		draw_rect(Rect2(start-Vector2.ONE,Vector2(width+2,h+2)),OUTLINE)
		draw_rect(Rect2(start,Vector2(roundf(width*float(data[8])),h)),tint)
		if hero:
			for i in range(1,4):
				draw_rect(Rect2(start+Vector2(roundf(width*i*.25),0),Vector2(1,3)),Color("081b388c"))
		if float(data[9])>0.:draw_rect(Rect2(start+Vector2(0,h-2),Vector2(roundf(width*float(data[9])),2)),Color("efffff"))
		if side==0:draw_rect(Rect2(start-Vector2(1,1),Vector2(width+2,h+2)),LOCAL,false,1.)

func _draw() -> void:
	if camera==null: return
	if Night.active:
		_voxel_labels()
		return
	var used_names: Array[Rect2]=[]
	var ordered:=states.keys()
	ordered.sort_custom(func(a,b):return _priority(a)<_priority(b))
	for id in ordered:
		var s: Dictionary = states[id]
		if float(s.hp)<=0 or not nodes.has(id): continue
		var node: Node3D = nodes[id]
		var at := node.position+Vector3(0,3.2 if str(s.kind)=="hero" else 4.4 if str(s.kind) in ["tower","core"] else 2.1,0)
		if camera.is_position_behind(at): continue
		var p := camera.unproject_position(at)
		if p.x<0 or p.y<0 or p.x>size.x or p.y>size.y: continue
		var hero := str(s.kind)=="hero"
		var width := 64.0 if hero else 45.0
		var color := Color("62c1e2") if int(s.team)==0 else Color("ed967c") if int(s.team)==1 else Color("e3c584")
		draw_rect(Rect2(p-Vector2(width*.5,0),Vector2(width,6)),Color("15282b"))
		draw_rect(Rect2(p-Vector2(width*.5,0),Vector2(width*clampf(float(s.hp)/float(s.maxHp),0,1),6)),color)
		if float(s.get("shield",0))>0:
			draw_rect(Rect2(p-Vector2(width*.5,3),Vector2(width*minf(1,float(s.shield)/float(s.maxHp)),2)),Color("c6eaf2"))
		if id==self_id: draw_rect(Rect2(p-Vector2(width*.5+1,1),Vector2(width+2,8)),Color("f9edc5"),false,1)
		if hero:
			var label := str(s.name).left(6)
			if bool(s.get("bot",false)): label=str({"stapler":"弩手","archer":"游侠","courier":"影客","mechanic":"斗士","printer":"术师","lecturer":"讲师","guardian":"铁卫","custodian":"保洁","barista":"茶水","broadcaster":"广播"}.get(str(s.heroId),"电脑"))
			label=str(int(s.get("level",1)))+" · "+label
			if bool(s.get("steady",false)): label="稳 · "+label
			var length := font.get_string_size(label,HORIZONTAL_ALIGNMENT_LEFT,-1,12).x
			var rect:=Rect2(p-Vector2(length*.5,19),Vector2(length,16))
			if not used_names.any(func(other):return other.intersects(rect)):
				used_names.append(rect)
				draw_string_outline(font,p-Vector2(length*.5,5),label,HORIZONTAL_ALIGNMENT_LEFT,-1,12,3,Color("243a3b"))
				draw_string(font,p-Vector2(length*.5,5),label,HORIZONTAL_ALIGNMENT_LEFT,-1,12,Color("f3eed9"))
		elif str(s.kind) in ["tower","inhibitor","core"]:
			var title:=str(["外塔","内塔","高地塔","门塔"][clampi(int(s.get("tier",0)),0,3)]) if str(s.kind)=="tower" else "兵营" if str(s.kind)=="inhibitor" else "基地"
			if bool(s.get("protected",false)): title+=" · 保护中"
			var length:=font.get_string_size(title,HORIZONTAL_ALIGNMENT_LEFT,-1,10).x
			draw_string_outline(font,p-Vector2(length*.5,5),title,HORIZONTAL_ALIGNMENT_LEFT,-1,10,3,Color("243a3b"))
			draw_string(font,p-Vector2(length*.5,5),title,HORIZONTAL_ALIGNMENT_LEFT,-1,10,Color("b6beba") if bool(s.get("protected",false)) else Color("f0e5c5"))
		elif bool(s.get("returning",false)):
			draw_string(font,p-Vector2(14,5),"回营",HORIZONTAL_ALIGNMENT_LEFT,-1,10,Color("d7c993"))
	_damage(false)

func _damage(compact:bool) -> void:
	for row in numbers:
		var p := camera.unproject_position(row.at+Vector3(0,2.5+(1-float(row.life))*.8,0))
		var color := Color("9bebb2") if row.heal else Color("fff0ba")
		color.a = minf(1,float(row.life)*2)
		draw_string_outline(font,p,str(row.value),HORIZONTAL_ALIGNMENT_LEFT,-1,14 if compact else 17,2 if compact else 3,Color(.08,.14,.16,color.a))
		draw_string(font,p,str(row.value),HORIZONTAL_ALIGNMENT_LEFT,-1,14 if compact else 17,color)
