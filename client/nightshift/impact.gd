extends RefCounted
# One response per target. A flash may refresh faster than the weight transfer.
# Sample in seconds so deferred actors and delayed network events keep phase.
const SPAN := .34
const ATTACK := .055
const FLASH := .155
const REARM := .19

var age := SPAN
var light_age := FLASH
var impulse := Vector3.ZERO
var residual := Vector3.ZERO

static func envelope(seconds: float) -> float:
	return smoothstep(0.,ATTACK,seconds)*(1.-smoothstep(ATTACK,SPAN,seconds))

static func local_push(orientation: Basis, travel: Vector3) -> Vector3:
	var push := Vector3(travel.x,0.,travel.z)
	if not push.is_finite() or push.length_squared()<.00001:return Vector3.BACK
	push = orientation.orthonormalized().transposed()*push
	push.y = 0.
	return push.normalized() if push.length_squared()>.00001 else Vector3.BACK

func clear() -> void:
	age = SPAN
	light_age = FLASH
	impulse = Vector3.ZERO
	residual = Vector3.ZERO

func trigger(push:Vector3, weight:=1., delay:=0.) -> void:
	if not is_finite(delay) or delay>=SPAN:return
	var start := maxf(0.,delay)
	if light_age>=.083 and start<light_age:light_age=start
	if age<REARM or start>=age:return
	# Start where the preceding pose was sampled. Rapid hits never sum forces.
	residual = sample()
	impulse = push.limit_length(1.)*clampf(weight,0.,1.18)
	age = start

func advance(dt:float) -> void:
	age = minf(SPAN,age+dt)
	light_age = minf(FLASH,light_age+dt)

func sample() -> Vector3:
	if age>=SPAN:return Vector3.ZERO
	return impulse*envelope(age)+residual*(1.-smoothstep(0.,ATTACK,age))

func light() -> float:
	return 1.-smoothstep(.012,FLASH,light_age)
