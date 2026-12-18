extends RefCounted
const Night=preload("res://nightshift/look.gd")
const MOTION=preload("res://watch/burst.gdshader")
static var cube:BoxMesh
const PAPER=0
const CHIP=1
const FOAM=2
const MEND=3
const GLINT=4
const FLECK=5

static func emit(view,at:Vector3,color:Color,count:int,duration:float,kind:=CHIP,normal:=Vector3.UP,large:=false,seed_value:=0) -> void:
	var d:float=view.camera.global_position.distance_squared_to(at) if is_instance_valid(view.camera) else 0.
	if d>2304.:return
	var low:bool=Night.lite or Night.relief>0 or d>400.
	if low:count=mini(count,maxi(2,count/2))
	var cap:=10 if low else 22
	var active:=0
	var oldest:Dictionary={}
	for effect in view.effects:
		if effect.kind!="studs":continue
		active+=1
		if oldest.is_empty():oldest=effect
	if active>=cap:
		if d>256. and not large:return
		if is_instance_valid(oldest.node):oldest.node.queue_free()
		view.effects.erase(oldest)
	if not cube: cube=BoxMesh.new()
	var grains:=MultiMesh.new()
	grains.transform_format=MultiMesh.TRANSFORM_3D
	grains.use_colors=true
	grains.use_custom_data=true
	grains.mesh=cube
	grains.instance_count=mini(28,count)
	grains.custom_aabb=AABB(Vector3.ONE*-4.5,Vector3.ONE*9.)
	var random:=RandomNumberGenerator.new()
	random.seed=seed_value if seed_value else int(view.clock*3729.0)+int(at.x*167.+at.y*151.+at.z*25.)
	var origin:=at
	var inward:=normal.normalized() if normal.length_squared()>.01 else Vector3.UP
	for i in grains.instance_count:
		var k:=random.randf_range(.01,.99)
		var phase:=i*TAU/grains.instance_count+k*.39
		var radial:=Vector3(cos(phase),0,sin(phase))
		var paper:bool=kind==PAPER and i%3==1
		var size:=Vector3(1.,.66+.31*k,.98)*(.042+k*.044)
		var tint:=color.lerp(Color("fff1c2"),.29*k)
		var speed:=Vector3(0,.68+1.21*k,0)+radial*(.6+k*.805)+inward*.68
		var offset:=Vector3.ZERO
		if large:
			size*=1.8
			offset=radial*(.18+.27*k)+Vector3.UP*(.15+.64*random.randf())
			speed=radial*(1.1+1.3*k)+Vector3.UP*(1.35+1.8*random.randf())
			if i%5==0:tint=Color("274660")
			elif i%5==2:tint=Color("ffbd55")
		if paper:
			size=Vector3(.141,.014,.11)*(1.39 if large else .95)
			tint=Color("fff2ce") if i%2 else Color("fcd978")
			speed.y*=.65
		if kind==FOAM:
			offset=radial*.09
			size=Vector3(.08+k*.083,.018,.048)
			speed=radial*(.65+.12*k)
			tint=color.lerp(Color("ffffff"),.53*k)
		elif kind==MEND:
			size*=1.31
			speed=Vector3(radial.x*(.49+.22*k),k*1.16-.49,radial.z*.48)
		elif kind==FLECK:
			size=Vector3(.016,.017,.041)
			speed=inward*1.94+Vector3.UP*(.47+.37*k)
		elif kind==GLINT:
			size*=.72
			speed=random.randf_range(.6,1.2)*radial+inward*1.17
		grains.set_instance_transform(i,Transform3D(Basis(Vector3.UP,-phase+PI/2).scaled_local(size),offset))
		grains.set_instance_color(i,tint)
		grains.set_instance_custom_data(i,Color(speed.x,speed.y,speed.z,-k if paper else k))
	var node:=MultiMeshInstance3D.new()
	node.multimesh=grains
	node.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var mat:=ShaderMaterial.new()
	mat.shader=MOTION
	mat.set_shader_parameter("mode",kind)
	mat.set_shader_parameter("seconds",duration)
	mat.set_shader_parameter("ground",-.17 if large else -.38)
	node.material_override=mat
	view.add_child(node)
	node.global_position=origin
	view._add_effect(node,duration,Vector3.ZERO,false,"studs")

static func hit(view,at:Vector3,normal:Vector3,kind:String) -> void:
	if kind in ["player","creature","enemy"]:return # Hit supplies the real color and position.
	if kind in ["water","waterline"]:
		emit(view,at,Color("80e6ec"),7,.42,CHIP,Vector3.UP)
	elif kind in ["wood","wall","gate","building","core"]:
		emit(view,at+normal*.036,Color("df9254") if kind!="core" else Color("ffcd63"),6,.39,CHIP,normal)
	elif kind in ["glass","window","partition_panel"]:
		emit(view,at+normal*.02,Color("b8f4ff"),6,.27,GLINT,normal)
	elif kind in ["metal","terminal","turret","barrel","equipment","cable_reel","punch_clock"]:
		emit(view,at+normal*.04,Color("a7dce9"),5,.23,FLECK,normal)
	elif kind in ["archive_cabinet","copier_shell","notice_board","paper"]:
		emit(view,at+normal*.04,Color("eab967"),7,.42,PAPER,normal)
	else:
		emit(view,at+normal*.04,Color("c5bf8c"),5,.30,CHIP,normal)

static func break_apart(view,at:Vector3,kind:String,seed_value:int) -> void:
	var tint:Color={"barrel":Color("37b1bb"),"copier_shell":Color("b3c9d3"),"archive_cabinet":Color("408498"),
		"wall":Color("458197"),"partition_panel":Color("64cfc2"),"gate":Color("28978b"),
		"equipment":Color("658497"),"core":Color("e2a044"),"turret":Color("7ba0aa"),"folding_cover":Color("538b9c")}.get(kind,Color("e89951"))
	var paper:=kind in ["notice_board","copier_shell","archive_cabinet","supply_locker","crate"]
	emit(view,at,tint,24,1.08,PAPER if paper else CHIP,Vector3.UP,true,seed_value)
