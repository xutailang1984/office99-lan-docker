extends RefCounted
const Night=preload("res://nightshift/look.gd")
const Routes=preload("res://watch/routes.gd")
const Art=preload("res://watch/atelier.gd")

static func store(world,id:String,at:Vector3,size:Vector3) -> void:
	var region:=0 if "salvage" in id else 1 if "hunt" in id else 2
	var pillar:=Art.add(world.map_root,"Store"+str(region),null,not Night.lite)
	pillar.position=at
	pillar.scale=size
	pillar.visibility_range_end=88. if Night.lite else 132.
	# A narrow contact patch, no second hitbox.
	var blob:=MeshInstance3D.new()
	var mesh:=PlaneMesh.new()
	mesh.size=Vector2(size.x,size.z)*1.92
	blob.mesh=mesh
	blob.material_override=Night.shadow()
	blob.position=at+Vector3.UP*.077
	blob.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	blob.visibility_range_end=35.
	world.map_root.add_child(blob)

static func bunch(root:Node3D,key:String,rows:Array,until:float) -> void:
	if rows.is_empty():return
	var group:=MultiMeshInstance3D.new()
	group.name="Grove_"+key
	var data:=MultiMesh.new()
	data.transform_format=MultiMesh.TRANSFORM_3D
	data.mesh=Art.pieces[key]
	data.instance_count=rows.size()
	for j in rows.size():
		var pose:Transform3D=rows[j]
		# Bedding depth is stable per instance, including along a flat bank.
		if key in ["Bank","Hedge","Rushes"] or key.begins_with("Verge"):
			pose.origin.y-=.0037+fposmod(float(j)*.61731,.0267)
			pose.basis=pose.basis.rotated(Vector3.FORWARD,.012+.01*sin(j*1.23))
			if key=="Rushes":pose.basis=pose.basis.rotated(Vector3.UP,.13)
		data.set_instance_transform(j,pose)
	group.multimesh=data
	group.material_override=Art.paint()
	group.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	group.visibility_range_end=until
	group.visibility_range_end_margin=3.
	group.add_to_group("office99_glow")
	root.add_child(group)

static func plant(world,centre:Vector2,index:int,span:float) -> void:
	var rows:=[]
	var lights:=[]
	var total:=21 if Night.lite else 39 if Night.balanced else 58
	for i in total:
		var a:=i*2.39996+index*.53
		var length:=span+cos(i*.82)*1.12
		var p:=centre+Vector2(cos(a),sin(a))*length
		if Routes.paved(p,world.training_water_enabled,.26):continue
		if span>12. and maxf(absf(p.x-centre.x),absf(p.y-centre.y))<10.4:continue
		var h:float=world.ground_height(p.x,p.y)
		if h<.92 or absf(h-world.ground_height(p.x+.32,p.y-.16))>.13:continue
		var base:=Transform3D(Basis(Vector3.UP,a).scaled(Vector3.ONE*(.83+.28*cos(i*3.3))),Vector3(p.x,h-.018,p.y))
		if i%7==0:
			base.basis=base.basis.scaled(Vector3(.65,.48,.65))
			lights.append(base)
		else:rows.append(base)
	bunch(world.map_root,"Verge"+str(index),rows,34.)
	if not Night.lite:bunch(world.map_root,"Step",lights,36.)

static func trim(world) -> void:
	Art.prime()
	var turf:ShaderMaterial=world.map_root.get_node("GroundVisual").material_override
	turf.set_shader_parameter("routes",Routes.pavement(world.training_water_enabled))
	walks(world)
	banks(world)
	var spots:=[Vector2(62,38),Vector2(68,-48),Vector2(-57,-35)]
	for i in spots.size():
		var pos:Vector2=spots[i]
		plant(world,pos,i,13.15)
		var banners:=[]
		var angle:=atan2(pos.x,pos.y)
		var arc:=Vector2(cos(angle),-sin(angle))
		for j in [-1,0,1]:
			var p:Vector2=pos+arc*j*3.6
			banners.append(Transform3D(Basis(Vector3.UP,angle),Vector3(p.x,world.ground_height(p.x,p.y)+4.97-.025*j,p.y)))
		bunch(world.map_root,"Bunting"+str(i),banners,54.)
	if Night.lite:return
	plant(world,Vector2(-28,20),2,5.92)
	plant(world,Vector2(0,0),0,10.1)
	for k in 4:
		var run:=[]
		var e:=Vector2.RIGHT.rotated(k*PI*.5)
		for j in 52:
			var p:=e*(10.+j*.60)+e.orthogonal()*(1. if j%2 else -1.)*(3.3+2.6*sin(.48*j)*sin(.48*j))
			if Routes.paved(p,world.training_water_enabled,.37):continue
			var y:float=world.ground_height(p.x,p.y)
			if y<4.86 or absf(y-world.ground_height(p.x+.35,p.y+.4))>.12:continue
			run.append(Transform3D(Basis(Vector3.UP,j*.69).scaled(Vector3.ONE*(.76+.31*sin(j*.99))),Vector3(p.x,y-.025,p.y)))
		bunch(world.map_root,"Verge"+str(k%3),run,28.)
	# Transit loop beyond the authoritative 120 m sea boundary.
	var orbit:=preload("res://nightshift/motion.gd").new()
	orbit.turn=.027
	orbit.phase=6.
	world.map_root.add_child(orbit)
	for j in 4:
		var a:=j*PI*.5
		var tram:=Art.add(orbit,"Tram",null,false)
		tram.position=Vector3(0.,21.+j*2.7,134.).rotated(Vector3.UP,a)
		tram.rotation.y=a
		tram.scale=Vector3.ONE*1.67
		tram.add_to_group("office99_glow")

# Keep lily stems in the inlet, never on the footpath or crossing the line.
# The sea already follows the authoritative tide. All flowers move as one.
static func banks(world) -> void:
	var ponds:Array=world.PONDS.duplicate()
	if world.training_water_enabled:ponds.append(world.TRAINING_POND)
	var floating:=[]
	for pond in ponds:
		var centre:=Vector2(float(pond.x),float(pond.z))
		var shore:=[]
		var rush:=[]
		var lamps:=[]
		var n:=34 if Night.lite else 68
		for i in n:
			var a:=TAU*(i+.4)/n
			var normal:=Vector2(cos(a),sin(a))
			var tangent:=normal.orthogonal()
			var face:=Basis(Vector3.UP,-a+PI/2)
			var half:=.95 if Night.lite else 1.1
			var stamp:=face.scaled(Vector3.ONE*(half+.245*sin(i*6.91)))
			# The radial distance to a dry cell depends on triangulation.
			# Follow the lip by sampling the same triangles as player movement.
			for j in 12:
				var p:=centre+normal*(5.48+j*.24)
				if (absf(p.y)<1.55 and p.x>-43.) or (absf(p.y-74.)<1.46 and p.x<10.) or (absf(p.x)<2.35 and p.y<29. and p.y>19.):break
				var h:float=world.ground_height(p.x,p.y)
				if h<.93 or world.ground_height(p.x+normal.x*.23,p.y+normal.y*.23)-h>.11:continue
				var base:=Vector3(p.x,h-.082,p.y)
				if i%6==2:
					lamps.append(Transform3D(face.scaled(Vector3.ONE*.84),base+Vector3.UP*.077))
				elif i%4!=0:shore.append(Transform3D(stamp,base))
				if i%3!=1:
					var q:=p+normal*.29+tangent*.23
					var y:float=world.ground_height(q.x,q.y)
					rush.append(Transform3D(stamp,Vector3(q.x,y-.048,q.y)))
				break
			if i%(7 if Night.lite else 5)==0:
				var p:=centre+normal*(3.82+.31*sin(a*4.))
				if absf(p.y)<2. or absf(p.y-74.)<2. or (absf(p.x)<1.65 and p.y<29.):continue
				if world.ground_height(p.x,p.y)<-.52:
					floating.append(Transform3D(stamp,Vector3(p.x,.013,p.y)))
		bunch(world.map_root,"Bank",shore,34.)
		bunch(world.map_root,"Rushes",rush,35.)
		bunch(world.map_root,"QuayLamp",lamps,48.)
	bunch(world.sea,"Lily",floating,46.)


# Use the same centre lines for gardens and sound. Suspended department
# icons stay above the tallest staff member and the near reticle.
static func walks(world) -> void:
	var training:bool=world.training_water_enabled
	var greenery:=[]
	var light:=[]
	for row in Routes.network(training):
		var a:Vector2=row[0]
		var b:Vector2=row[1]
		var width:float=row[2]
		var length:=a.distance_to(b)
		if length<7.:continue
		var dir:=a.direction_to(b)
		var angle:=atan2(dir.x,dir.y)
		for j in range(1,floori(length/1.93),2 if Night.lite else 1):
			var p:=a+dir*j*1.93
			for key in [-1,1]:
				if (j+key*2)%9 in [0,3]:continue
				var q:Vector2=p+dir.orthogonal()*key*(width+.52+.13*sin(2.*j))
				if q.length()<10.72 or Routes.paved(q,training,.23):continue
				var y:float=world.ground_height(q.x,q.y)
				if y<.92 or absf(world.ground_height(q.x+.54,q.y)-y)>.17:continue
				var pose:=Basis(Vector3.UP,angle+PI*.5)
				if (j+key)%6==0:
					light.append(Transform3D(pose.scaled(Vector3(.66,.57,.66)),Vector3(q.x,y-.021,q.y)))
				else:
					greenery.append(Transform3D(pose.scaled(Vector3(.98,.73+.235*cos(j*3.6),.82)),Vector3(q.x,y-.046,q.y)))
	bunch(world.map_root,"Hedge",greenery,21. if Night.lite else 34.)
	bunch(world.map_root,"Step",light,32. if Night.lite else 42.)
	var directions:=[
		[0,Vector2(16.,7.)],[0,Vector2(40.,11.58)],
		[1,Vector2(18.2,-16.6)],[1,Vector2(43.,-31.)],
		[2,Vector2(-18.6,-18.6)],[2,Vector2(-41.,-28.23)],
		[3,Vector2(-21.,0.)],[4,Vector2(-15.,13.47)]]
	if not training:directions.append([3,Vector2(0.,27.)])
	for row in directions:
		var p:Vector2=row[1]
		var h:float=world.ground_height(p.x,p.y)
		var sign:=Art.add(world.map_root,"Post"+str(row[0]),null,false)
		sign.position=Vector3(p.x,h+5.61,p.y)
		sign.rotation.y=atan2(p.x,p.y)
		sign.scale=Vector3.ONE*(1.10 if p.length()<24. else 1.33)
		sign.visibility_range_end=33. if Night.lite else 43.
		sign.visibility_range_end_margin=5.
		sign.add_to_group("watch_department")
