extends RefCounted
# Paint once onto the actual triangles. The same centre lines select the
# footstep material. None of these samples are queried by physics or AI.
const PPM:=6
const HALF:=96
const SIZE:=2*HALF*PPM
const TINT:=[Color("42959d"),Color("31b5a1"),Color("ac78c2"),Color("f59848"),Color("4295d5"),Color("dc7365")]
const DISTRICTS:=[Vector2(62,38),Vector2(68,-48),Vector2(-57,-35)]
static var maps:={}
static var lists:={}

static func branch(lines:Array,points:Array,width:float,model:int) -> void:
	var total:=0.
	for j in range(1,points.size()):
		var a:Vector2=points[j-1]
		var b:Vector2=points[j]
		lines.append([a,b,width*.5,model,total])
		total+=a.distance_to(b)

static func network(training:bool) -> Array:
	if lists.has(training):return lists[training]
	var list:=[]
	branch(list,[Vector2(1.5,6.),Vector2(1.5,8.7),Vector2(0,11.7),Vector2(0,22 if training else 74)],2.92,4)
	branch(list,[Vector2(0,-8),Vector2(0,-34)],3.8,0)
	branch(list,[Vector2(8,0),Vector2(34,0)],3.6,0)
	branch(list,[Vector2(-8,0),Vector2(-34,0)],2.33,4)
	var corners:=[Vector2(7.4,9.),Vector2(9,7.4),Vector2(9,-7.4),Vector2(7.4,-9.),Vector2(-7.4,-9.),Vector2(-9,-7.4),Vector2(-9,7.4),Vector2(-7.4,9.),Vector2(7.4,9.)]
	branch(list,corners,1.74,0)
	branch(list,[Vector2(-6,9),Vector2(-16,14),Vector2(-28,20)],2.2,5)
	branch(list,[Vector2(9,6),Vector2(17,7),Vector2(29,0),Vector2(49,22),DISTRICTS[0]],2.46,1)
	branch(list,[Vector2(8.2,-8.2),Vector2(20,-18),Vector2(43,-31),DISTRICTS[1]],2.38,2)
	branch(list,[Vector2(-8.2,-8.2),Vector2(-20,-20),Vector2(-43,-29),DISTRICTS[2]],2.28,3)
	lists[training]=list
	return list

static func paved(p:Vector2,training:bool,pad:=0.) -> bool:
	if maxf(absf(p.x),absf(p.y))<6.+pad:return true
	for site in DISTRICTS:
		if maxf(absf(p.x-site.x),absf(p.y-site.y))<10.+pad:return true
	for row in network(training):
		var r:float=row[2]+pad
		if Geometry2D.get_closest_point_to_segment(p,row[0],row[1]).distance_squared_to(p)<=r*r:return true
	return false

static func pavement(training:bool) -> Texture2D:
	if maps.has(training):return maps[training]
	var atlas:=Image.create_empty(SIZE,SIZE,false,Image.FORMAT_RGBA8)
	var off:=Vector2.ONE*SIZE*.5
	for row in network(training):
		var a:Vector2=row[0]*PPM+off
		var b:Vector2=row[1]*PPM+off
		var radius:float=row[2]*PPM
		var span:=Vector2.ONE*(radius+1.)
		var lo:=Vector2i(a.min(b)-span)
		var hi:=Vector2i(a.max(b)+span)
		var color:Color=TINT[row[3]]
		var v:=a.direction_to(b)
		var run:=a.distance_to(b)
		for x in range(lo.x,hi.x+1):
			for y in range(lo.y,hi.y+1):
				var delta:=Vector2(x+.5,y+.5)-a
				var k:=clampf(v.dot(delta),0.,run)
				var d:=radius-(delta-v*k).length()
				if d<-.4:continue
				var pixel:=atlas.get_pixel(x,y)
				if pixel.a>.95 and d<1.3:continue
				var shade:=Color(.775,.733,.576)
				if d<1.27:
					shade=Color("fac65c") if fmod((k/PPM)+row[4],4.)<.54 else color
				shade.a=clampf(d+.55,.03,1.)
				atlas.set_pixel(x,y,shade)
	atlas.generate_mipmaps()
	var result:=ImageTexture.create_from_image(atlas)
	maps[training]=result
	return result
