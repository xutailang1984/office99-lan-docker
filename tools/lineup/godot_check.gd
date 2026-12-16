# One-shot import and joint-local mesh audit in an isolated Godot process.
extends SceneTree

func _initialize() -> void:
    var args := OS.get_cmdline_user_args()
    if args.size()!=1:
        push_error("Pass the isolated geometry root after --")
        quit(2)
        return
    var reference := {}
    for tier in ["studio","light"]:
        var folder := args[0].path_join(tier)
        var scene_file := folder.path_join("crew.glb")
        var manifest = JSON.parse_string(FileAccess.get_file_as_string(folder.path_join("crew.json")))
        var document := GLTFDocument.new()
        var state := GLTFState.new()
        var err= document.append_from_file(scene_file,state)
        if err!=OK:
            push_error("glTF rejected " +str(err))
            quit(3)
            return
        var model := document.generate_scene(state)
        if not model or not manifest is Dictionary:
            quit(4)
            return
        var parts := {}
        var triangles := 0
        for n in model.find_children("*","MeshInstance3D",true,false):
            var ids := String(n.name).split("__")
            if ids.size()!=2 or not manifest.has(ids[0]) or not ids[1] in manifest[ids[0]].anchors or n.mesh==null or parts.has(n.name):
                push_error(str(n.name))
                quit(5)
                return
            if not n.transform.is_equal_approx(Transform3D.IDENTITY):
                push_error("Pivot transform "+str(n.name))
                quit(6)
                return
            parts[n.name]=true
            for i in n.mesh.get_surface_count():
                var arrays=n.mesh.surface_get_arrays(i)
                if arrays[Mesh.ARRAY_COLOR]==null or arrays[Mesh.ARRAY_NORMAL]==null or arrays[Mesh.ARRAY_INDEX]==null:
                    quit(7)
                    return
                triangles+=int(arrays[Mesh.ARRAY_INDEX].size()/3.0)
        var wanted := 0
        var faces := 0
        for hero in manifest:
            wanted+=int(manifest[hero].meshes)
            faces+=int(manifest[hero].triangles)
        if parts.size()!=wanted or manifest.size()!=10 or triangles!=faces or (tier=="light" and reference!=parts):
            push_error(str([parts.size(),wanted,triangles,faces]))
            quit(8)
            return
        if tier=="studio":
            reference=parts
        print("PIVOTS ",tier," heroes=",manifest.size()," joints=",parts.size()," triangles=",triangles)
        model.free()
    quit(0)
