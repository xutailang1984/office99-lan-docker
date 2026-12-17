extends Control

var kind := "scrap"
var tint := Color("a5c6bd")
const DARK := Color("284858")
const GOLD := Color("e7b84e")
const PALE := Color("fff0d3")
const RED := Color("e56950")
const BLUE := Color("4db5bc")
# The atlas is rendered from the same 23 models equipped in the field.
const EQUIPMENT := preload("res://survival/icons/inventory.png")
const SLOT_IDS := ["carbine","shotgun","rifle","pistol","smg","lmg","doublebarrel","dmr","rod_basic","rod_pro","rod_light","rod_heavy","rod_magnet","rod_net","knife","bandage","repair_kit","coffee_flask","flash_note","decoy_alarm","folding_cover","tape_trap","scan_note"]
const TILE := 128
const COLUMNS := 5

static func equipment(canvas: CanvasItem, id: String, center: Vector2, extent: float) -> bool:
	var slot:=SLOT_IDS.find(id)
	if slot<0:return false
	var cell:=Vector2(slot%COLUMNS,floori(float(slot)/COLUMNS))
	var src:=Rect2(cell*TILE,Vector2.ONE*TILE)
	var dst:=Rect2(center-Vector2.ONE*extent*.5,Vector2.ONE*extent)
	canvas.draw_texture_rect_region(EQUIPMENT,dst,src,Color(1.16,1.16,1.16))
	return true

func _ready() -> void:
	mouse_filter=Control.MOUSE_FILTER_IGNORE
	custom_minimum_size=Vector2(42,38)
	resized.connect(queue_redraw)

func _block(x: float,y: float,w: float,h: float,color: Color) -> void:
	draw_rect(Rect2(x,y,w,h),color)

func _poly(points: Array,color: Color) -> void:
	var vertices:=PackedVector2Array()
	for point in points: vertices.append(Vector2(point[0],point[1]))
	draw_colored_polygon(vertices,color)

func _clip(at: Vector2,scale_value:=1.0,color:=PALE) -> void:
	var points:=PackedVector2Array()
	for p in [Vector2(-4,-6),Vector2(-4,7),Vector2(4,7),Vector2(4,-9),Vector2(-7,-9),Vector2(-7,11),Vector2(7,11),Vector2(7,-5)]: points.append(at+p*scale_value)
	draw_polyline(points,color,2.4*scale_value,true)

func _draw() -> void:
	var factor:=minf(size.x,size.y)/48.0
	draw_set_transform(size/2,0,Vector2.ONE*factor)
	var id:=str({"weapon":"carbine","melee":"knife","rod":"rod_basic","ammo":"ammo_light","consumable":"bandage","catch":"catch_silver","silverfish":"catch_silver","crab":"catch_crab","eel":"catch_eel","storage":"crate","team":"player","turret":"staple_tower","boss_trophy":"trophy"}.get(kind,kind))
	if equipment(self,id,Vector2.ZERO,48.):return
	match id:
		"spring_parts":
			draw_polyline(PackedVector2Array([Vector2(-15,17),Vector2(12,13),Vector2(-12,6),Vector2(12,0),Vector2(-12,-7),Vector2(12,-13),Vector2(-10,-19)]),PALE,5,true)
			_block(-19,15,12,6,BLUE)
			_block(5,-21,14,6,BLUE)
		"sealed_cell":
			_block(-6,-22,12,5,GOLD)
			_block(-14,-17,28,36,BLUE)
			_block(-10,-12,20,5,PALE)
			_poly([[2,-7],[-7,5],[-1,5],[-4,15],[8,1],[2,1]],GOLD)
		"coffee_coupon":
			_block(-22,-14,44,28,Color("ba885d"))
			_block(-18,-10,36,20,PALE)
			_block(-10,-6,16,12,DARK)
			draw_arc(Vector2(6,-1),5,-PI/2,PI/2,12,DARK,3,true)
			_block(-12,8,23,2,DARK)
			for y in [-9,-1,7]: _block(15,y,2,3,GOLD)
		"team_medal":
			_poly([[-14,-22],[-2,-22],[3,0],[-9,0]],RED)
			_poly([[2,-22],[14,-22],[9,0],[-3,0]],BLUE)
			draw_circle(Vector2(0,5),15,GOLD)
			draw_arc(Vector2(0,5),11,0,TAU,24,PALE,2,true)
			_poly([[-8,5],[0,-2],[8,5],[0,12]],DARK)
		"boots":
			_poly([[-18,-17],[-6,-17],[-6,5],[1,10],[1,17],[-20,17]],tint)
			_poly([[1,-21],[13,-21],[13,1],[21,6],[21,13],[0,13]],PALE)
			_block(-20,15,21,5,DARK)
			_block(0,11,21,5,DARK)
			for y in [-10,-3]:
				_block(-15,y,8,2,GOLD)
				_block(4,y-4,8,2,GOLD)
		"backpack":
			draw_rect(Rect2(-7,-21,14,10),GOLD,false,3)
			_block(-18,-14,36,33,tint)
			_block(-14,-9,28,7,PALE)
			_block(-12,2,24,13,DARK)
			_block(-10,4,20,3,GOLD)
			_block(-23,-6,5,21,DARK)
			_block(18,-6,5,21,DARK)
		"fist","quick":
			_block(-13,-8,26,25,PALE)
			_block(-19,-2,9,14,PALE)
			_block(-12,15,24,8,DARK)
			for x in [-8,0,8]: _block(x,-7,2,8,GOLD)
		"field_core":
			for angle in range(0,360,60):
				var point := Vector2.from_angle(deg_to_rad(float(angle)))*16
				draw_rect(Rect2(point-Vector2(4,4),Vector2(8,8)),BLUE)
			draw_circle(Vector2.ZERO,17,BLUE)
			draw_circle(Vector2.ZERO,11,DARK)
			draw_circle(Vector2.ZERO,6,PALE)
		"hazard_core":
			_poly([[0,-23],[19,-11],[19,11],[0,23],[-19,11],[-19,-11]],GOLD)
			_poly([[0,-16],[12,-8],[12,8],[0,16],[-12,8],[-12,-8]],DARK)
			_poly([[2,-12],[-7,2],[0,2],[-2,12],[8,-3],[2,-3]],RED)
		"trigger_unit":
			_block(-17,-13,30,20,PALE)
			draw_rect(Rect2(-9,-5,25,22),GOLD,false,4)
			_block(-14,-9,9,7,RED)
		"barrel_unit":
			for y in [-10,5]:
				_block(-21,y,37,7,BLUE)
				draw_circle(Vector2(17,y+3),6,PALE)
				draw_circle(Vector2(17,y+3),3,DARK)
		"optic_unit":
			draw_circle(Vector2.ZERO,19,BLUE)
			draw_circle(Vector2.ZERO,13,DARK)
			draw_circle(Vector2(4,-4),7,PALE)
			_block(-18,14,36,5,GOLD)
		"spool_unit":
			draw_circle(Vector2(-2,0),18,GOLD)
			for radius in [6,10,14]: draw_arc(Vector2(-2,0),radius,0,TAU,24,DARK,2,true)
			draw_line(Vector2(15,0),Vector2(23,15),PALE,2,true)
		"float_unit":
			_block(-3,-23,6,46,DARK)
			_block(-10,-7,20,17,RED)
			_block(-8,-15,16,8,PALE)
			_block(-6,11,12,5,GOLD)
		"seal_unit":
			draw_rect(Rect2(-19,-15,38,32),BLUE,false,5)
			_block(-10,-9,20,20,DARK)
			_poly([[0,-6],[-6,3],[0,10],[6,3]],PALE)
		"ammo_light":
			for i in range(4):
				var y:=-14+i*8
				draw_polyline(PackedVector2Array([Vector2(-15,y+6),Vector2(-15,y),Vector2(15,y),Vector2(15,y+6)]),PALE,3)
			_block(-20,16,40,4,RED)
		"ammo_shell":
			_block(-19,-19,38,39,BLUE.darkened(0.20))
			_clip(Vector2(-6,-2),0.85,PALE)
			_clip(Vector2(8,1),0.70,GOLD)
		"ammo_heavy":
			for i in range(3):
				var x:=-14+i*11
				_block(x,-15,6,29,BLUE)
				_block(x,-20,6,7,GOLD)
				_poly([[x,14],[x+3,20],[x+6,14]],DARK)
		"catch_shore","catch_silver":
			_poly([[-12,0],[-21,-10],[-21,10]],BLUE)
			_poly([[-14,-5],[-3,-12],[12,-9],[21,0],[12,9],[-3,12],[-14,5]],tint)
			_block(-6,-16,12,15,GOLD)
			_block(-3,-11,7,2,PALE)
			_block(11,-5,4,4,DARK)
		"catch_crab","boss_crab":
			for side in [-1,1]:
				for i in range(3): draw_line(Vector2(side*9,i*5-2),Vector2(side*21,i*6-3),DARK,3)
				draw_line(Vector2(side*9,-6),Vector2(side*16,-15),RED,5)
				_block(side*16-4,-21,8,9,RED)
			_block(-13,-7,26,23,Color("6b91aa"))
			_block(-10,-4,21,15,PALE)
			_block(-13,-7,5,23,DARK)
			_block(3,-10,8,4,GOLD)
			_block(-3,1,9,3,RED)
		"catch_eel":
			var points:=PackedVector2Array([Vector2(-20,12),Vector2(-12,15),Vector2(-4,8),Vector2(0,-6),Vector2(8,-12),Vector2(19,-10)])
			draw_polyline(points,DARK,9,true)
			draw_polyline(points,BLUE,2,true)
			_block(4,-22,17,17,GOLD)
			_block(11,-19,3,8,DARK)
			_block(11,-9,3,2,DARK)
		"coin":
			_poly([[-10,-17],[10,-17],[19,-8],[19,8],[10,17],[-10,17],[-19,8],[-19,-8]],GOLD)
			_block(-3,-11,6,22,PALE)
		"treasure":
			_block(-18,0,36,18,Color("c49664"))
			_poly([[-18,0],[-22,-8],[-4,-4],[0,3]],PALE)
			_poly([[18,0],[22,-8],[4,-4],[0,3]],GOLD)
			draw_circle(Vector2(0,-10),8,GOLD)
			_block(-3,-4,6,8,PALE)
			_block(-19,-17,8,9,RED)
		"trophy":
			_block(-10,-18,20,22,GOLD)
			draw_arc(Vector2(-10,-10),8,PI/2,PI*1.5,8,GOLD,3)
			draw_arc(Vector2(10,-10),8,-PI/2,PI/2,8,GOLD,3)
			_block(-3,4,6,10,PALE)
			_block(-13,14,26,6,DARK)
		"clock":
			draw_arc(Vector2.ZERO,17,0,TAU,24,tint,3,true)
			draw_line(Vector2.ZERO,Vector2(0,-10),tint,3)
			draw_line(Vector2.ZERO,Vector2(9,4),GOLD,3)
		"player","offline":
			_block(-13,-20,26,8,DARK)
			_block(-10,-12,20,20,PALE)
			_block(-17,10,34,13,tint)
			_block(-3,12,6,8,PALE)
			draw_line(Vector2(-5,9),Vector2(0,15),GOLD,2)
			draw_line(Vector2(5,9),Vector2(0,15),GOLD,2)
			if id=="offline": draw_line(Vector2(-21,-21),Vector2(21,21),DARK,4,true)
		"wall","crate":
			_block(-18,-20,36,40,tint)
			for y in [-16,-4,8]:
				_block(-15,y,30,10,DARK)
				_block(-6,y+3,12,3,PALE)
		"gate":
			_block(-21,-21,42,42,DARK)
			_block(-17,-17,16,37,tint)
			_block(1,-17,16,37,tint)
			_block(-13,-13,9,12,PALE)
			_block(4,-13,9,12,PALE)
			_block(-5,3,3,8,GOLD)
			_block(2,3,3,8,GOLD)
		"core":
			_block(-14,15,28,6,DARK)
			_block(-3,-8,6,25,tint)
			_poly([[-10,-20],[10,-20],[20,-7],[-20,-7]],tint)
			_block(-15,-6,30,4,GOLD)
			draw_line(Vector2(-13,1),Vector2(-17,7),GOLD,2)
			draw_line(Vector2(13,1),Vector2(17,7),GOLD,2)
		"staple_tower":
			_block(-7,-3,14,19,DARK)
			_block(-17,15,34,5,tint)
			_block(-19,-7,39,4,PALE)
			_poly([[-17,-21],[19,-21],[22,-15],[22,-8],[14,-8],[13,-14],[-17,-14]],RED)
			_block(-17,-15,6,10,RED)
		"repair":
			draw_line(Vector2(-15,17),Vector2(13,-13),DARK,7,true)
			_poly([[0,-18],[8,-23],[21,-8],[13,0]],tint)
		"slot":
			draw_rect(Rect2(-16,-16,32,32),tint,false,2)
			draw_line(Vector2(-6,0),Vector2(6,0),tint,2)
			draw_line(Vector2(0,-6),Vector2(0,6),tint,2)
		_:
			_block(-18,-12,15,14,PALE)
			_block(-13,-8,5,4,DARK)
			_block(4,5,15,14,BLUE)
			_clip(Vector2(7,-9),0.7,GOLD)
