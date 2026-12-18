extends Control
const Night = preload("res://nightshift/look.gd")

var camera: Camera3D
var nodes: Dictionary = {}
var states: Dictionary = {}
var self_id := ""
var selected := ""
var numbers: Array = []
var compact_until: Dictionary = {}
var font: Font = preload("res://fonts/IslandSans.ttf")

func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)

func _process(delta: float) -> void:
	for row in numbers: row.life-=delta
	numbers=numbers.filter(func(row):return float(row.life)>0)
	queue_redraw()

# A text cue owns its arc. Pick a side once so a moving nameplate cannot
# make the number flicker back and forth between frames.
func floating(at:Vector3,value:String,kind:String,primary:=true,heavy:=false) -> void:
	if numbers.size()>=(32 if primary else 12) or camera.is_position_behind(at):return
	var tint:=Color("91ffbd") if kind=="heal" else Color("ff9277") if kind=="incoming" else Color("ffcb52") if kind=="gold" else Color("c1edff") if kind=="magic" else Color("fff0ae")
	if not primary:tint=Color("eff4ff") if kind!="heal" else tint
	var px:=15 if not primary else 17 if kind=="gold" else 26 if heavy else 21
	var w:=ceilf(font.get_string_size(value,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x)
	var p:=camera.unproject_position(at+Vector3.UP*1.95)
	var sign_x:=-1. if kind in ["incoming","heal"] else 1.
	if kind in ["magic","hit"] and nodes.has(self_id):
		var mine:Node3D=nodes[self_id]
		if p.x<camera.unproject_position(mine.position).x:sign_x=-1.
	numbers.append({"at":at,"value":value,"color":tint,"life":.86,"sign":sign_x,"offset":Vector2.ZERO,"px":px,"width":w,"primary":primary})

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
	# Reserve both the name AND the HP/shield strip. A raised plate can
	# otherwise paint its health bar under the name of the next unit.
	var top:=point.y-h-2.
	for i in (5 if hero else 1):
		var box:=Rect2(Vector2(x,top),Vector2(width,h))
		if top<2. or point.y-top>125.:break
		var footprint:=box.grow_individual(3.,2.,3.,10. if hero else 8.)
		var next:=top
		for r in occupied:
			if r.intersects(footprint):
				next=minf(next,r.position.y-footprint.size.y+1.)
		if top!=next:
			top=next
			continue
		occupied.append(footprint)
		return box
	return Rect2()

# During close combat reserve the silhouette before placing health bars.
# A short plate can slide around a neighbour; a full name cannot. Keep the
# compact form briefly after separation to avoid flicker on the threshold.
func _tight_plate(occupied:Array[Rect2],point:Vector2,left_first:bool) -> Rect2:
	var w:=69.
	var sign_x:=-1. if left_first else 1.
	var best:=Rect2()
	var score:=INF
	for rise in [0.,20.,40.,60.,80.]:
		for slide in [0.,18.,-18.,38.,-38.,59.,-59.,78.,-78.]:
			var x:=roundf(clampf(point.x-w*.5+sign_x*float(slide),3.,maxf(3.,size.x-w-3.)))
			var box:=Rect2(x,roundf(point.y-12.-float(rise)),w,15.)
			if box.position.y<2:continue
			var cost:=float(rise)+absf(box.get_center().x-point.x)*.85
			if cost>=score:continue
			var free:=true
			for r in occupied:
				if r.intersects(box.grow(2.)):
					free=false
					break
			if free:
				best=box
				score=cost
				if cost<2.:break
		if score<=float(rise)+20.:break
	if best.has_area():occupied.append(best.grow(2.))
	return best

func _draw_tight(box:Rect2,tint:Color,side:int,hp:float,shield:float,level:String,steady:bool) -> void:
	var badge:=box.position+Vector2(7,7)
	var bar:=box.position+Vector2(30,4)
	var ink:=LOCAL if side==0 else Color("fff3d9") if side==2 else Color("defbff")
	draw_rect(box,OUTLINE)
	draw_rect(box.grow(-1.),Color("28364e"))
	_marker(badge,side,tint)
	draw_string(font,box.position+Vector2(12,12),level,HORIZONTAL_ALIGNMENT_CENTER,17,11,ink)
	draw_rect(Rect2(bar,Vector2(36,7)),OUTLINE)
	draw_rect(Rect2(bar,Vector2(roundf(hp*36.),7)),tint)
	if shield>0.:draw_rect(Rect2(bar+Vector2(0,5),Vector2(roundf(shield*36.),2)),Color("efffff"))
	if steady:
		draw_rect(Rect2(box.position+Vector2(1,1),Vector2(27,2)),Color("fff5ad"))
		draw_rect(Rect2(box.position+Vector2(1,12),Vector2(27,2)),Color("fff5ad"))

func _voxel_labels() -> void:
	var reserved:Array[Rect2]=[]
	var titles:=[]
	var own:int=int(states.get(self_id,{}).get("team",-1))
	var ids:=states.keys()
	ids.sort_custom(func(a,b):return _priority(a)<_priority(b))
	var heads:Dictionary={}
	var now:=Time.get_ticks_msec()
	for id in ids:
		if str(states[id].kind)!="hero" or float(states[id].hp)<=0. or not nodes.has(id):continue
		var feet:Vector3=nodes[id].position
		if camera.is_position_behind(feet):continue
		var head:=camera.unproject_position(feet+Vector3.UP*4.46).round()
		var length:=maxf(19.,camera.unproject_position(feet).y-head.y)
		var half:=roundf(clampf(length*.48,13.,54.))
		if head.x< -half or head.x>size.x+half or head.y>size.y or head.y< -length:continue
		heads[id]=head
		reserved.append(Rect2(head+Vector2(-half,9),Vector2(2.*half,length-3.)))
	for id in ids:
		var s:Dictionary=states[id]
		if float(s.hp)<=0. or not nodes.has(id):continue
		var node:Node3D=nodes[id]
		var hero:=str(s.kind)=="hero"
		var small:=str(s.kind)=="minion"
		var building:=str(s.kind) in ["tower","core"]
		var at:=node.position+Vector3.UP*(4.46 if hero else 4.4 if building else 1.63 if small else 2.1)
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
		var ratio:=clampf(float(s.get("shield",0))/maxf(float(s.maxHp),1.),0,1)
		if hero:
			var nearest:=INF
			var left:=side!=2
			for other in heads:
				if other==id:continue
				var delta:Vector2=heads[other]-p
				var d:=absf(delta.x)+absf(delta.y)*.34
				if absf(delta.x)>138. or absf(delta.y)>112. or d>=nearest:continue
				nearest=d
				left=delta.x>0. if absf(delta.x)>3. else side!=2
			if nearest<INF:compact_until[id]=now+500
			if int(compact_until.get(id,0))>now:
				var tight:=_tight_plate(reserved,p,left)
				if tight.has_area():
					_draw_tight(tight,tint,side,fraction,ratio,str(int(s.get("level",1))),bool(s.get("steady",false)))
					continue
		var px:=13 if hero else 12
		var length:=ceilf(font.get_string_size(title,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x)
		var width:=maxf(70.,length+27.) if hero else maxf(46.,length+10.)
		var box:=_place(reserved,p,width,hero) if not title.is_empty() else Rect2()
		if not hero and not box.has_area():
			# Avoid painting a tower HP strip across a player revealed
			# through the tower. Keep aggro warnings even in a crowd.
			if building:
				for offset in [Vector2(0,-31),Vector2(62,0),Vector2(-62,0),Vector2(0,56)]:
					box=_place(reserved,p+offset,width,false)
					if box.has_area():break
			if not box.has_area() and not danger:
				var bar:=Rect2(p-Vector2(width*.5,1.),Vector2(width,6.))
				if reserved.any(func(r):return r.intersects(bar)):continue
		titles.append([p,box,width,hero,tint,title,px,side,fraction,ratio,danger])
	_damage(reserved)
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
		if side==0:
			# A short gold tab at the local plate, never a full outline.
			draw_rect(Rect2(start+Vector2(-3,-1),Vector2(4,h+2)),LOCAL)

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
	_damage(used_names)

# Nameplates move while a number rises. Permit only outward displacement
# on its chosen side, then an upward escape if boxed in near a screen edge.
func _clear_plate(p:Vector2,half:float,height:float,side:float,occupied:Array[Rect2]) -> Vector2:
	var start:=p.x
	for i in 3:
		var box:=Rect2(p-Vector2(half,height),Vector2(half*2.,height+5.))
		var moved:=false
		for r in occupied:
			if not r.intersects(box):continue
			var x:=r.end.x+half if side>0. else r.position.x-half
			if x>half and x<size.x-half and absf(x-start)<44.:
				p.x=x
			elif r.position.y>height+6.:
				p.y=r.position.y-6.
			else:continue
			moved=true
			break
		if not moved:break
	return p

func _damage(occupied:Array[Rect2]) -> void:
	for row in numbers:
		var f:=1.-float(row.life)/.86
		var anchor:Vector3=row.at+Vector3.UP*1.95
		if camera.is_position_behind(anchor):continue
		var p:=camera.unproject_position(anchor)
		if p.x< -60. or p.x>size.x+60.:continue
		var w:=float(row.width)
		var px:=int(row.px)
		var offset:Vector2=row.offset
		if offset==Vector2.ZERO:
			var best:=1000
			# Reserve room for the rise and scale accent. Preserve the first
			# choice in a tie, then prefer the other shoulder over a tall stack.
			for i in 6:
				var side:=float(row.sign)*(1. if i%2==0 else -1.)
				var o:=Vector2(side*(31.+w*.5+floori(i/4.)*16.),[5.,-21.,25.][floori(i/2.)])
				var box:=Rect2(p+o-Vector2(w*.5+6.,px+23.),Vector2(w+12.,px+31.))
				var cost:=0 if get_viewport_rect().encloses(box) else 100
				for r in occupied:
					if box.intersects(r):cost+=1
				if cost<best:
					offset=o
					best=cost
				if cost==0:break
			row.offset=offset
		var lift:=1.-pow(1.-f,2.)
		p+=offset+Vector2(signf(offset.x)*13.*lift,-30.*lift)
		var pop:=1.+.18*sin(PI*minf(1.,4.*f))
		p.x=clampf(p.x,w*.6+5.,maxf(w*.6+5.,size.x-w*.6-5.))
		if p.y<0. or p.y>size.y+px:continue
		var cleared:=_clear_plate(p,w*pop*.5+5.,px*pop+3.,signf(offset.x),occupied)
		if cleared!=p:
			# Incorporate the correction so the next frame does not snap back.
			row.offset=offset+(cleared-p)
			p=cleared
		occupied.append(Rect2(p-Vector2(w*.5+4.,px+3.),Vector2(w+8.,px+8.)))
		var color:Color=row.color
		color.a=minf(1.,float(row.life)*4.)*(1. if row.primary else .79)
		var at:=Vector2(-roundf(w*.5),0.)
		draw_set_transform(p.round(),0.,Vector2.ONE*pop)
		draw_string_outline(font,at,row.value,HORIZONTAL_ALIGNMENT_LEFT,-1,px,4 if row.primary else 3,Color(.06,.09,.17,color.a))
		draw_string(font,at,row.value,HORIZONTAL_ALIGNMENT_LEFT,-1,px,color)
	if not numbers.is_empty():draw_set_transform(Vector2.ZERO)
