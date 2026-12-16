extends RefCounted
# Confirm a search at the same boundary as the authoritative bag. The work
# timer alone cannot tell a cancelled search, a full bag or a partial pickup.
var _request := -1
var _expires := 0.
var _container := ""
var _before := {}
var _quantity := 0
var received := {}
var until := 0.

func count_items(items:Array) -> Dictionary:
	var result:={}
	for item in items:
		var key:=str(item.get("definitionId",""))
		if not key.is_empty():result[key]=int(result.get(key,0))+int(item.get("quantity",0))
	return result

func start(now:float,id:int,bag:String,items:Array) -> void:
	_request=id
	_container=bag
	_before=count_items(items)
	_expires=now+8.
	_quantity=0

func cancel(id:int) -> void:
	if id!=_request:return
	_request=-1
	_before.clear()
	_quantity=0

func moved(now:float,data:Dictionary) -> void:
	if _request<0 or now>_expires or _container.is_empty():return
	if data.get("to")==_container and data.get("from")!=_container:
		_quantity+=maxi(0,int(data.get("moved",0)))

func ready(now:float,bag:String) -> bool:
	if _request<0:return false
	if now>_expires or _container!=bag:
		cancel(_request)
		return false
	return _quantity>0

func confirm(now:float,items:Array) -> bool:
	if not ready(now,_container):return false
	var after:=count_items(items)
	var positive:={}
	for key in after:
		var diff:=int(after[key])-int(_before.get(key,0))
		if diff>0:positive[key]=diff
	if positive.is_empty():return false
	received=positive
	until=now+2.35
	cancel(_request)
	return true

func draw(h,notice_bottom:float) -> void:
	var g=h.game
	if g.elapsed>=until or received.is_empty() or g.player.get("lifeState")!="ALIVE":return
	var rows:=mini(2,received.size())
	var y:=maxf(notice_bottom+9.,102. if g.touch_bridge!=null else 18.)
	var tint:=Color("9df4ce")
	h.card(Rect2(1002,y,260,36+22*rows),tint,.94)
	h.text("放进背包" if received.size()<=2 else "放进背包  ·  共 %d 种"%received.size(),Vector2(1016,y+23),13,tint)
	for i in rows:
		var key:String=received.keys()[i]
		h.text(h.fitted(g._name(key),168,14),Vector2(1016,y+45+i*22),14,Color("f5fcff"))
		h.text("+ %d"%received[key],Vector2(1200,y+45+i*22),14,tint)
