extends SceneTree
# Export the canonical offsets from the actual gameplay pivots, including nested limbs.
# No animated rotation or user state should appear in the Blender distance models.
const Rig=preload("res://survival/actor.gd")
const Night=preload("res://nightshift/look.gd")
func _initialize() -> void:
	if not Night.active:
		printerr("Run with -- --nightshift")
		quit(1)
		return
	var poses:={}
	for species in Rig.ActorLodMesh.NORMAL_KINDS:
		var a=Rig.new()
		a.setup(species)
		var parts:={}
		for node in a.body.find_children("NS_*","MeshInstance3D",true,false):
			var at:Vector3=node.position
			var joint:Node=node.get_parent()
			while joint!=a.body:
				assert(a._base_positions.has(str(joint.name)))
				at+=a._base_positions[str(joint.name)]
				joint=joint.get_parent()
			parts[str(node.name).trim_prefix("NS_")]=[snappedf(at.x,.00001),snappedf(at.y,.00001),snappedf(at.z,.00001)]
		assert(parts.size()>1)
		poses[species]=parts
		a.free()
	var path:=OS.get_environment("OFFICE99_BINDS")
	if not path.is_absolute_path():
		printerr("Provide a destination file via OFFICE99_BINDS")
		quit(1)
		return
	var file=FileAccess.open(path,FileAccess.WRITE)
	if not file:
		quit(1)
		return
	file.store_string(JSON.stringify(poses,"",true)+"\n")
	file.close()
	print("POSES_OK ",poses.size())
	quit()
