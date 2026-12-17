extends Node3D
const Night = preload("res://nightshift/look.gd")
const Style = preload("res://nightshift/scenery.gd")

const Tools = preload("res://survival/office_tools.gd")
const Batch = preload("res://survival/static_mesh_batch.gd")
const BLUE := Color("62c1e2")
const RED := Color("ed967c")
static func box(parent: Node3D, at: Vector3, size: Vector3, color: Color, unlit := false) -> MeshInstance3D:
	return Tools.box(parent, at, size, color, unlit)

func build(data: Dictionary) -> void:
	# The surface is baked from this same server layout. One continuous ground
	# plane leaves no coincident triangles at bends, the canal or the spawn.
	var size:=float(data.size)
	var paving:=Style.slab(self,Vector3(0.,-.026,0.),Vector2.ONE*size,2)
	var ink:=ShaderMaterial.new()
	ink.shader=preload("res://moba/terrace.gdshader")
	ink.set_shader_parameter("paint",load("res://moba/terrace.png"))
	ink.set_shader_parameter("span",size)
	ink.set_shader_parameter("river",float(data.riverWidth))
	ink.set_shader_parameter("simple",Night.lite)
	paving.material_override=ink
	Style.slab(self,Vector3(0.,-2.42,0.),Vector2.ONE*size*2.,7)
	box(self,Vector3(0,-1.17,0),Vector3(size,2,size),Color("233c43"))
	for lane in data.lanes:
		Style.flowerbeds(self,lane,float(data.laneWidth))
	for wall in data.walls:
		Style.cover(_anchor(wall),float(wall.w),float(wall.d))
	for bush in data.brush:
		Style.green(_anchor(bush),float(bush.r))
	for team in range(2):
		Style.start_pad(_anchor(data.spawn[team]),BLUE if team==0 else RED,team)
	for camp in data.camps:
		if str(camp.kind) in ["crab","archive"]:
			Style.clearing(_anchor(camp),str(camp.kind))
	for data_label in data.get("districts",[]):
		var label:=Label3D.new()
		label.text=str(data_label.text)
		label.font=preload("res://fonts/IslandSans.ttf")
		label.font_size=44
		label.pixel_size=.015
		label.position=Vector3(float(data_label.x),.2,float(data_label.z))
		label.rotation_degrees.x=-90
		label.modulate=Color("d5d7b9")
		label.outline_size=4
		add_child(label)
	# Visible boundary and server collision use the same playable extent.
	var boundary:=float(data.get("boundary",size*.5-6))
	Style.rails(self,boundary)
	Batch.merge_tree(self)

func _anchor(at: Dictionary) -> Node3D:
	var node:=Node3D.new()
	add_child(node)
	node.position=Vector3(float(at.x),0.,float(at.z))
	return node
