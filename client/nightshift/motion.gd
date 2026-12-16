extends Node3D
# Small independent accents can be discarded in the light profile.
var phase:=0.0
var lift:=0.0
var turn:=0.0
var home:=0.
func _process(delta:float) -> void:
	phase+=delta
	position.y=home+sin(phase*2.2)*lift
	if turn!=0.:rotation.y=phase*turn
