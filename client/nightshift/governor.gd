extends Node
# Scope: presentation only. This node lives across the boot scene transition.
# It follows Godot frames instead of starting another browser render loop.
const Night=preload("res://nightshift/look.gd")
var bridge:JavaScriptObject
var stamp:=0
var last:=0
var samples:=PackedFloat32Array()

func _ready() -> void:
	if not OS.has_feature("web"):
		queue_free()
		return
	bridge=JavaScriptBridge.get_interface("office99Graphics")
	if bridge==null or not bool(bridge.start(Night.Grade.ID,Night.Grade.HEAD)):
		queue_free()

func _process(_delta:float) -> void:
	var now:=Time.get_ticks_usec()
	if last==0 or now-last>1000000:
		if last!=0: bridge.reset()
		last=now
		stamp=now
		samples.clear()
		return
	samples.push_back((now-last)*.001)
	last=now
	if now-stamp<1000000:return
	samples.sort()
	var p95:=samples[ceili(samples.size()*.95)-1]
	var seconds:float=(now-stamp)*.000001
	var step:=int(bridge.sample(float(samples.size())/seconds,p95,seconds))
	samples.clear()
	stamp=now
	if step!=Night.relief:
		Night.apply_pressure(get_viewport(),clampi(step,0,2))
		bridge.applied(Night.relief,get_viewport().scaling_3d_scale,get_viewport().msaa_3d)
