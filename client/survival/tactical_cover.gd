extends Node3D
const Tools=preload("res://survival/office_tools.gd")
const QueryPhysics=preload("res://survival/static_query_physics.gd")
const Impact=preload("res://nightshift/impact.gd")
var impact:=Impact.new()
var plate:StandardMaterial3D
var intact:=Color("4ba8ad")
var capacity:=0.

func setup(id: String) -> void:
	plate=Tools.box(self,Vector3(0,.7,0),Vector3(2,1.4,.28),intact).material_override
	Tools.box(self,Vector3(0,.75,-.151),Vector3(.035,1.25,.015),Color("254556"))
	for side in [-1,1]:Tools.box(self,Vector3(side*.5,1.15,-.156),Vector3(.45,.09,.02),Color("fff2d6"))
	var body:=StaticBody3D.new()
	add_child(body)
	body.set_meta("authority_id",id)
	var collision:=CollisionShape3D.new()
	var shape:=BoxShape3D.new()
	shape.size=Vector3(2,1.4,.28)
	collision.shape=shape
	collision.position.y=.7
	body.add_child(collision)
	QueryPhysics.refresh_body(body)
func health(data:Dictionary) -> void:
	capacity=maxf(capacity,float(data.get("maxHp",data.get("hp",1.))))
	intact=Color("477589") if float(data.get("hp",1.))<capacity*.5 else Color("4ba8ad")
	if impact.light_age>=Impact.FLASH:plate.albedo_color=intact

func react() -> void:
	impact.trigger(Vector3.BACK)

func _process(dt:float) -> void:
	if impact.age>=Impact.SPAN:return
	impact.advance(dt)
	plate.albedo_color=intact.lerp(Color("f2db97"),impact.light()*.45)

func update_zone(data: Dictionary,_friendly: bool=false) -> void:
	position=Vector3(float(data.x),float(data.y),float(data.z))
	for child in get_children():
		if child is StaticBody3D:QueryPhysics.refresh_body(child)
