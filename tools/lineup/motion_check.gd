# Verify Godot's own glTF decoder and animation mixer at all 169 poses per clip.
extends SceneTree

var poses: Dictionary
var checks := 0
var actors := 0

func _initialize() -> void:
    call_deferred("verify")

func matches(t: Transform3D, expected: Array) -> bool:
    var axes := [t.basis.x, t.basis.y, t.basis.z, t.origin]
    for i in range(4):
        for j in range(3):
            var value: float = axes[i][j]
            if not is_finite(value) or absf(value-expected[4*i+j]) > 0.0003:
                return false
    return true

func inspect_file(folder: String, id: String, count: int) -> bool:
    var doc := GLTFDocument.new()
    var state := GLTFState.new()
    if doc.append_from_file(folder.path_join(id + ".glb"), state) != OK:
        return false
    var model := doc.generate_scene(state)
    if model == null:
        return false
    root.add_child(model)
    var parts := model.find_children("*", "MeshInstance3D", true, false)
    var players := model.find_children("*", "AnimationPlayer", true, false)
    if parts.size()!=count or players.size()!=1:
        push_error(str([id,parts.size(),count,players.size()]))
        return false
    var player := players[0] as AnimationPlayer
    for name in ["Counter","Combo"]:
        if not player.has_animation(name):
            push_error(str(player.get_animation_list()))
            return false
        var anim := player.get_animation(name)
        if not is_equal_approx(anim.length,5.6) or anim.get_track_count()<5:
            return false
        player.play(name)
        player.advance(0)
        var expected: Dictionary = poses[id+"-"+name]
        for i in range(169):
            player.seek(float(i)/30.0,true)
            var snapshot: Dictionary = expected[str(i)]
            for node in parts:
                if not snapshot.has(node.name):
                    push_error(str([node.name,snapshot.keys()]))
                    return false
                if not matches(node.global_transform,snapshot[node.name]):
                    push_error(str([id, name, i, node.name, node.global_transform,snapshot[node.name]]))
                    return false
                checks+=1
        player.stop()
    root.remove_child(model)
    model.free()
    actors+=1
    return true

func verify() -> void:
    var base := OS.get_cmdline_user_args()[0]
    poses=JSON.parse_string(FileAccess.get_file_as_string(base.path_join("poses.json")))
    if poses.size()!=20:
        quit(2)
        return
    for tier in ["studio","light"]:
        var folder := base.path_join(tier).path_join("actors")
        var manifest: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(folder.path_join("motions.json")))
        for id in manifest:
            if not inspect_file(folder,id,int(manifest[id].meshCount)):
                push_error(tier + " " + id)
                quit(3)
                return
            print("ANIM ",tier," ",id," Combo+Counter")
    print("VERIFIED actors=",actors," clips=",actors*2," transform_samples=",checks)
    quit(0 if checks==2*2*169*154 else 4)
