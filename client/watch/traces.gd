extends RefCounted
# Cosmetic only. The event supplies both ends. Never raycast for a second hit.
const RIBBON=preload("res://watch/trail.gdshader")
static var quad:QuadMesh

static func emit(view, start:Vector3, end:Vector3, local:bool, part:int, count:int) -> void:
	var low:bool=view.Night.lite or view.Night.relief>0
	if part!=0 and (low or not local or part not in [count/2,count-1]):return
	var camera:Camera3D=view.camera
	var near_plane:=maxf(.04,camera.near*1.5)
	var a:float=-camera.to_local(start).z
	var b:float=-camera.to_local(end).z
	if maxf(a,b)<=near_plane:return
	# A teammate crossing the eye plane must not smear across the viewport.
	if a<near_plane:start=start.lerp(end,(near_plane-a)/(b-a))
	elif b<near_plane:end=start.lerp(end,(a-near_plane)/(a-b))
	var travel:=end-start
	if travel.length_squared()<.0001:return
	var budget:=6 if low else 14
	var traces:Array=view.effects.filter(func(e):return e.kind=="trail")
	if traces.size()>=budget:
		var outsider:=traces.find_custom(func(e):return not e.mine)
		if outsider<0 and not local:return
		var victim:Dictionary=traces[maxi(0,outsider)]
		view.effects.erase(victim)
		victim.node.queue_free()
	if quad==null:quad=QuadMesh.new()
	var line:=MeshInstance3D.new()
	line.mesh=quad
	line.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	line.extra_cull_margin=.24
	var side:=travel.cross(Vector3.UP if absf(travel.normalized().y)<.95 else Vector3.RIGHT).normalized()
	view.add_child(line)
	line.global_transform=Transform3D(Basis(travel,side,travel.normalized().cross(side)),(start+end)*.5)
	var mat:=ShaderMaterial.new()
	mat.shader=RIBBON
	var rhythm:float=clampf((view.clock-view.last_trail_time)/.27,0.,1.)
	if local and part==0:view.last_trail_time=view.clock
	var gain:=.64+.35*rhythm if local else .47
	if part!=0:gain*=.62
	if not local:mat.set_shader_parameter("fringe",Color("90ceec"))
	var pixels:=clampf(camera.get_viewport().get_visible_rect().size.y/720.,.8,1.8)
	mat.set_shader_parameter("local_cue",local)
	mat.set_shader_parameter("thickness",pixels*(6.9 if local and part==0 else 3.35))
	mat.set_shader_parameter("intensity",gain)
	line.material_override=mat
	view._add_effect(line,.121 if local else .1,Vector3.ZERO,false,"trail")
	view.effects.back().mine=local
	view.stats.tracers+=1
	if local:view.stats.local_trails+=1
