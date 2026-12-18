extends RefCounted
# Vertical world span on a landscape screen. The orthographic projection
# keeps a shot's speed, diameter and reach the same in the near and far lane.
const STANDARD:=28.5
const LEAD:=1.50
const MIN_SPAN:=20.5
const MAX_SPAN:=45.
const PITCH:=.932
const STEP:=1.123
const DISTANCE:=34.

static func height(zoom:float,viewport:Vector2) -> float:
	var aspect:=viewport.x/maxf(1.,viewport.y)
	# Keep lateral duels readable on narrow windows and in portrait mode.
	return zoom*maxf(1.,.857/maxf(.46,aspect))

static func origin(anchor:Vector3,side:float) -> Vector3:
	# Keep the torso near centre, with a little more room towards the far base.
	return anchor+Vector3(0.,0.,-side*LEAD)

static func apply(cam:Camera3D,center:Vector3,side:float,span:float) -> void:
	if cam.projection!=Camera3D.PROJECTION_ORTHOGONAL or not is_equal_approx(cam.size,span):
		cam.set_orthogonal(span,1.,96.)
	cam.position=center+Vector3(0.,sin(PITCH),side*cos(PITCH))*DISTANCE
	cam.look_at(center,Vector3.UP)

# Pan along the ray only, never zoom to fit. Work in the unshifted view so
# holding the pointer still cannot integrate its own pan back into the cast.
static func peek(delta:Vector3,shape:String,reach:float,radius:float,span:float,aspect:float,side:float) -> Vector3:
	if shape not in ["dir","global","beam","fan","rush","place","leap"] or reach<=0.:return Vector3.ZERO
	var distance:=delta.length()
	if distance<.35:return Vector3.ZERO
	var point:=shape in ["place","leap"]
	# For a free landing inside range the cursor must stay on the ground
	# point. Only pan once the pointer is beyond a clamped landing.
	if point and distance<=reach:return Vector3.ZERO
	var dir:=delta/distance
	var depth:=sin(PITCH)
	var extra:=minf(radius,3.2)+.76
	var forward:=reach+extra
	var vertical:float=span*(.34 if dir.z*side>.0 else .417)/depth-LEAD*signf(dir.z*side)
	var horizontal:=span*aspect*.446
	var room:=minf(horizontal/maxf(.001,absf(dir.x)),vertical/maxf(.001,absf(dir.z)))
	var over:=clampf(forward-room,.0,minf(span*.168,span*aspect*.21))
	if point:over*=smoothstep(reach,reach+1.,distance)
	return dir*over*smoothstep(.35,1.85,distance)
