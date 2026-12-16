extends RefCounted
# Desktop and touch share the 1280 x 720 safe field. Do not cover the reticle.
const HONEY := Color("ffcb65")
const FOAM := Color("86f6d8")
const CORAL := Color("ff9173")
const ICE := Color("f5fcff")
const SOFT := Color("abcada")
const INK := Color("152e4c")
const MARKS := [
	["    #    "," #     # ","   ###   ","  #####  ","# ##### #","  #####  ","   ###   "," #     # ","    #    "],
	["  ###    "," ###   # ","###   ###","###    # ","###      ","####    #"," ####  ##","  ###### ","    ###  "],
	["   ###   ","  #   #  "," ####### ","##     ##","#########","##  #  ##","## ### ##"," ##   ## ","  #####  "],
	["   ###   ","   ###   ","   ###   ","   ###   ","    #    ","         ","   ###   ","   ###   ","         "]
]
static func seal(h,idx:int,tint:Color) -> void:
	var rows:Array=MARKS[idx]
	for y in 9:
		var row:String=rows[y]
		var x:=0
		while x<9:
			if row[x]==" ":
				x+=1
				continue
			var from_x:=x
			while x<9 and row[x]=="#": x+=1
			h.draw_rect(Rect2(34+3*from_x,33+y*3,(x-from_x)*3,3),tint)

static func calendar(h,s:Dictionary,phase:String) -> void:
	var g=h.game
	var practice:bool=g.mission.active()
	var night:=phase=="NIGHT"
	var danger:=phase in ["RETURN","RECOVERY"]
	var tint:=CORAL if danger else FOAM if night else HONEY
	h.card(Rect2(18,18,260,112),tint)
	seal(h,2 if practice or phase=="PREP" else 3 if danger else 1 if night else 0,tint)
	h.text("办公守夜",Vector2(74,45),17,ICE)
	h.text("试  岗" if practice else "第 %02d 天"%int(s.get("clock",{}).get("day",s.get("dayIndex",1))),Vector2(74,63),12,tint)
	var dial:Dictionary=s.get("clock",{})
	if practice:
		h.text("Esc 任务",Vector2(207,47),12,FOAM)
		h.text("自由试用" if g.mission.free_play() else "入职任务",Vector2(33,92),17,ICE)
		h.text("练习物资仅本局可用",Vector2(33,115),12,SOFT)
		return
	h.text("%02d:%02d"%[int(dial.get("hour",8)),int(dial.get("minute",0))],Vector2(207,48),16,SOFT)
	var remaining:=maxf(0.,float(s.get("phaseRemaining",0.)))
	var left:=ceili(remaining)
	h.text(str(g.PHASES.get(phase,phase)),Vector2(33,96),18,ICE)
	if phase=="COMPLETE":
		h.text("已完成",Vector2(201,96),15,FOAM)
		return
	h.text("%02d:%02d"%[left/60,left%60],Vector2(204,95),18,tint)
	var total:=float(s.get("phaseElapsed",0.))+remaining
	h.bar(Vector2(33,109),229.,remaining/maxf(1.,total),tint,5.)
	var pos:=Vector2(g.local_pos.x,g.local_pos.z)
	if maxf(absf(pos.x),absf(pos.y))<7. or bool(g.player.get("ads",false)) or g.touch_bridge!=null: return
	if g.player.get("lifeState")!="ALIVE" or phase=="PREP": return
	# Point at the actual entrance, not the building centre. Bearing only.
	var door:Dictionary=g._find(s.get("buildings",[]),"G01")
	if door.is_empty(): return
	var delta:=Vector2(float(door.x),float(door.z))-pos
	if delta.length()<3.:return
	var yaw:float=g.yaw
	var arrow:=Vector2(delta.dot(Vector2(cos(yaw),-sin(yaw))),delta.dot(Vector2(sin(yaw),cos(yaw)))).normalized()
	var c:=Vector2(597,37)
	var q:=arrow.orthogonal()
	h.card(Rect2(574,18,132,38),Color.TRANSPARENT,.84)
	h.draw_colored_polygon(PackedVector2Array([c+arrow*11.,c+q*8.-arrow*8.,c-arrow*4.,c-q*8.-arrow*8.]),HONEY if not danger else CORAL)
	h.text("南门  %d 米"%roundi(delta.length()),Vector2(618,43),14,ICE)
