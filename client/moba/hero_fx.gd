extends RefCounted
# All clips are sampled from the same functions used by the garden renderer.
# One instance batch per surface, never a scene node per paper or water voxel.
const Magic=preload("res://nightshift/magic.gd")
const Night=preload("res://nightshift/look.gd")
const MOVER=["clipMine","shell","skiff","inkWave","writ","seal","lens","film","petal","flotilla","rush","strike"]
const FALLBACK={"staple":"stapler","arrow":"archer","light_bolt":"lecturer","stamp_bolt":"printer","shell":"stapler"}
static var frames:Dictionary={}
static var materials:Array=[]
static var meshes:Array=[]

static func warm() -> void:
	if not frames.is_empty():return
	var bank:=FileAccess.open("res://moba/motifs.bin",FileAccess.READ)
	var header:=bank.get_32()
	var table:Dictionary=JSON.parse_string(bank.get_buffer(header).get_string_from_utf8())
	var capacity:=bank.get_32()
	var compressed:=bank.get_buffer(bank.get_length()-bank.get_position())
	bank.close()
	var data:=compressed.decompress(capacity,FileAccess.COMPRESSION_DEFLATE)
	assert(data.size()==capacity)
	for key in table:
		var rows:Array=table[key].frames
		var peaks:=[0,0,0,0]
		for row in rows:
			for l in 4:
				if not row[l].is_empty():
					peaks[l]=maxi(int(peaks[l]),int(row[l][1]))
		for row in rows:
			for l in 4:
				if row[l].is_empty():continue
				var beg:=int(row[l][0])
				var count:=int(row[l][1])
				var transforms:=data.slice(beg,beg+count*64).to_float32_array()
				transforms.resize(int(peaks[l])*16)
				row[l]=[count,transforms]
		frames[key]={"seconds":float(table[key].seconds),"rows":rows,"peaks":peaks}
	var solid:=ShaderMaterial.new()
	solid.shader=preload("res://moba/motif.gdshader")
	var translucent:=ShaderMaterial.new()
	translucent.shader=preload("res://moba/motif_tint.gdshader")
	var floor_mat:=ShaderMaterial.new()
	floor_mat.shader=preload("res://moba/motif_glow.gdshader")
	# Composite the coloured volume after the background, before the light.
	translucent.render_priority=1
	floor_mat.render_priority=2
	var halo:ShaderMaterial=floor_mat.duplicate()
	halo.set_shader_parameter("face_camera",true)
	halo.render_priority=3
	materials=[solid,translucent,floor_mat,halo]
	var cube:=BoxMesh.new()
	var quad:=QuadMesh.new()
	meshes=[cube,cube,quad,quad]

static func mount(root:Node3D,key:String,low:=false) -> bool:
	warm()
	if not frames.has(key):return false
	var peak:Array=frames[key].peaks
	var groups:=[]
	for l in 4:
		if int(peak[l])==0 or (low and l==3 and (int(peak[0])>0 or int(peak[1])>0)):
			groups.append(null)
			continue
		var m:=MultiMesh.new()
		m.transform_format=MultiMesh.TRANSFORM_3D
		m.use_colors=true
		m.mesh=meshes[l]
		m.instance_count=int(peak[l])
		m.visible_instance_count=0
		m.custom_aabb=AABB(Vector3(-11.,-1.,-11.),Vector3(22.,9.,22.))
		var layer:=MultiMeshInstance3D.new()
		layer.multimesh=m
		layer.material_override=materials[l]
		layer.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		layer.name="FX_"+str(l)
		root.add_child(layer)
		groups.append(m)
	root.set_meta("motif",key)
	root.set_meta("groups",groups)
	root.set_meta("sample",-1)
	sample(root,.0)
	return true

static func sample(root:Node3D,t:float) -> void:
	var rows:Array=frames[root.get_meta("motif")].rows
	var idx:=clampi(floori(rows.size()*t),0,rows.size()-1)
	if idx==root.get_meta("sample"):return
	root.set_meta("sample",idx)
	var groups:Array=root.get_meta("groups")
	for l in 4:
		var m:MultiMesh=groups[l]
		if m==null:continue
		var layer:Array=rows[idx][l]
		if layer.is_empty():
			m.visible_instance_count=0
		else:
			m.buffer=layer[1]
			m.visible_instance_count=int(layer[0])

static func point(p:Dictionary) -> Vector3:
	return Vector3(float(p.x),.0,float(p.z))

static func yaw(d:Vector3) -> float:
	return atan2(-d.z,d.x) if d.length_squared()>.0001 else .0

static func key_for(e:Dictionary) -> String:
	var shape:=str(e.get("shape",""))
	var j:=int(e.get("j",0))
	match shape:
		"melee":return "melee_"+str(e.style)+str(clampi(j,1,3))
		"contact":return "contact_"+str(e.style)+("3" if j==3 or e.get("heavy",false) else "1")
		"strike":return "shot_"+str(e.style)+(str(j) if str(e.style)=="archer" and j in [1,2] else "")
		"step":return "step_"+str(e.style)
		"glint","shard","seal","lens","imprint","thrust":return shape+(str(j%5) if j%5!=0 else "")
		"chime":return "chime1" if j else "chime"
		"shift":return shape+(str(j-1) if j in [2,3] else "")
	return shape

static func start(root:Node3D,key:String,origin:Vector3,to:Vector3,dir:Vector3,duration:float,move:="",low:=false) -> Dictionary:
	if not mount(root,key,low):return {}
	root.position=origin
	root.rotation.y=yaw(dir)
	return {"node":root,"life":duration,"duration":duration,"from":origin,"to":to,"travel":move,"fx":key}

static func advance(fx:Dictionary,t:float) -> void:
	var root:Node3D=fx.node
	if fx.has("fx"):
		if fx.travel!="":root.position=fx.from.lerp(fx.to,t)
		sample(root,t)
	if fx.get("sparks",false):Magic.advance(root,t)

static func projectile(root:Node3D,kind:String,width:float,edge:Color,j:=0) -> bool:
	if kind=="shell":return mount(root,"shell",Night.lite or Night.relief>0)
	if kind=="arrow" and j in [1,2]:return mount(root,"shot_archer"+str(j),Night.lite or Night.relief>0)
	if FALLBACK.has(kind):
		return mount(root,"shot_"+str(FALLBACK[kind]),Night.lite or Night.relief>0)
	return Magic.flight(root,kind,width,edge)

static func zone_key(z:Dictionary) -> String:
	var kind:=str(z.kind)
	var index:=0
	if kind=="belt":index=clampi(8-int(z.get("ammo",6)),0,7)
	if kind=="show" and not z.get("guarding",true):index=1
	return "zone_"+kind+(str(index) if index else "")

static func zone(node:Node3D,z:Dictionary) -> bool:
	return mount(node,zone_key(z),Night.lite or Night.relief>0)

static func animate_zone(node:Node3D,age:float) -> void:
	var period:=float(frames[node.get_meta("motif")].seconds)
	sample(node,fposmod(age,period)/period)

static func sound(hero: String, ultimate: bool) -> String:
	return str(({"stapler":"archive_open","archer":"paper_wave","courier":"impact_weak","mechanic":"motor_start","printer":"stamp","lecturer":"charge_copier","guardian":"break_metal","custodian":"break_partition","barista":"coffee_share","broadcaster":"broadcast"} if ultimate else {"stapler":"paper_throw","archer":"paper_throw","courier":"paper_throw","mechanic":"impact_metal","printer":"stamp","lecturer":"paper_wave","guardian":"impact_armor","custodian":"impact_partition","barista":"coffee_share","broadcaster":"broadcast"}).get(hero,"impact_hard"))
