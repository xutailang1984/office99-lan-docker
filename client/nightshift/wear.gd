extends RefCounted
# Each replacement is an opaque mesh on the exact original pivot. Never edit
# the mesh or material resource shared by several units or by the roster.
const Fragments = preload("res://nightshift/fragments.gd")
const Grade = preload("res://nightshift/profile.gd")
const REPAIR := .21
static var parts := {}
static var anchors := {}
static var loaded := {}
const SOURCES := {
	"gear":"res://moba/gear.glb", "display":"res://nightshift/display.glb",
	"plates":"res://survival/plates.glb", "masonry":"res://moba/masonry.glb"
}
var targets: Array[MeshInstance3D] = []
var layers: Array[Array] = []
var rank := -1
var goal := 0
var next := 0.
var hero := false
var points:Array[Array]=[]
var debris:MultiMeshInstance3D
var active:=false

static func prime(group:String) -> void:
	if loaded.has(group):return
	var scene:PackedScene=load(SOURCES[group])
	var bank:=scene.instantiate()
	for piece in bank.find_children("*","MeshInstance3D",true,false):
		parts[str(piece.name)]=piece.mesh
		anchors[str(piece.name)]=[piece.position,Color.hex((int(piece.get_meta("extras").ink)<<8)|255)]
	bank.free()
	loaded[group]=true

func bind(model:MeshInstance3D,key:String) -> void:
	var index:="__"+key
	if not parts.has("Wear1"+index):return
	var steps:=[model.mesh]
	var loci:=[null]
	for stage in range(1,5 if hero else 3):
		steps.append(parts["Wear"+str(stage)+index])
		loci.append(anchors["Wear"+str(stage)+index])
	targets.append(model)
	layers.append(steps)
	points.append(loci)

func stop() -> void:
	if is_instance_valid(debris):debris.free()
	debris=null
	active=next>0.

func _spray(stage:int,clock:float) -> void:
	if stage==rank or rank<0 or targets.is_empty():return
	var root:=targets[0].get_parent() as Node3D
	if not root.is_inside_tree() or not root.is_visible_in_tree():return
	var camera:=root.get_viewport().get_camera_3d()
	if camera and (root.global_position.distance_squared_to(camera.global_position)>2500. or camera.is_position_behind(root.global_position)):return
	var closing:=stage<rank
	var chips:=[]
	var limit:=2 if Grade.ID=="light" else 4 if Grade.ID=="balanced" else 6
	for k in range(mini(rank,stage)+1,maxi(rank,stage)+1):
		for i in targets.size():
			var target:=targets[i]
			if chips.size()>=limit or not target.visible:continue
			var point:Array=points[i][k]
			var sign_x:=-1. if (i+k)%2==0 else 1.
			var size:=.051 if hero else clampf(target.get_aabb().size.length()*.047,.05,.127)
			chips.append([target,point[0],point[1],closing,sign_x,size])
	if chips.is_empty():return
	stop()
	debris=Fragments.burst(root,chips,clock,REPAIR if closing else .39)
	active=true

func select(step:int,clock:=-1.) -> void:
	if step==rank:return
	if clock>=0. and step>rank:_spray(step,clock)
	rank=step
	for i in targets.size():
		targets[i].mesh=layers[i][rank]

func reset() -> void:
	if rank>0:select(0)
	rank=-1
	goal=0
	next=0.
	stop()

func health(data:Dictionary,clock:float) -> void:
	if targets.is_empty():return
	var ratio:=1.
	if data.get("hp")!=null and data.get("maxHp")!=null and float(data.maxHp)>0.:
		ratio=clampf(float(data.hp)/float(data.maxHp),0.,1.)
	var coarse:=2 if ratio<.35 else 1 if ratio<.7 else 0
	goal=(4 if ratio<.35 else 3 if ratio<.52 else 2 if ratio<.7 else 1 if ratio<.85 else 0) if hero else coarse
	if rank<0 or goal>=rank or ratio<=0.:
		if next>0. or ratio<=0.:stop()
		select(goal,clock if ratio>0. else -1.)
		next=0.
	elif next<=0.:
		# Returning fragments meet the surface on the frame it becomes solid.
		next=clock+REPAIR
		_spray(rank-1,clock)
	active=next>0. or is_instance_valid(debris)

func step(clock:float) -> void:
	while next>0. and clock>=next and rank>goal:
		stop()
		select(rank-1)
		next=0. if rank<=goal else next+REPAIR
		if next>clock:_spray(rank-1,next-REPAIR)
	if is_instance_valid(debris):Fragments.step(debris,clock)
	active=next>0. or is_instance_valid(debris)
