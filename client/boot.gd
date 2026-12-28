extends Node

func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	preload("res://nightshift/look.gd").quality(get_viewport())
	if "--adaptive" in args and "--nightshift" in args and OS.has_feature("web"):
		get_tree().root.add_child.call_deferred(preload("res://nightshift/governor.gd").new())
	if "--showcase" in args:
		# The showroom references both game modes. Keep its world and preview
		# scripts out of a match's synchronous startup path.
		add_child(load("res://nightshift/showcase.gd").new())
		return
	if "--moba" in args:
		# MOBA collision/skills are simulated by the host worker. The renderer has
		# no physics bodies; avoid unused threadless-Web physics task groups.
		PhysicsServer2D.set_active(false)
		PhysicsServer3D.set_active(false)
		# Build the arena in the boot tree so the first draw already has a map.
		add_child(load("res://moba/main.tscn").instantiate())
		return
	get_tree().change_scene_to_file.call_deferred("res://survival/main.tscn")
