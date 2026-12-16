# Independent scene inspector for the same Blender surfaces used by the browser.
extends Node3D

const STATES := [0, 3, 1, 4, 2]
const WARM := Color("ffd57a")
const MINT := Color("83f5d9")
const INK := Color("122c41")
const MATERIAL_NAMES := ["纸箱", "瓷杯", "文件车", "分拣机", "送风机", "卷纸机", "巨蟹", "锅炉", "快递兵", "传单兵", "运输兵", "值班塔", "核心", "冷萃机", "烘焙炉", "保险柜", "飞件鸥", "归档钳", "邮袋熊", "换乘钟"]
const OBJECTS := ["crate","cup","cart","relay","fan","roller","crab","boiler","runner","glider","carrier","tower","core","chiller","roaster","vault","gull","clamp","post","clock"]

var data: Dictionary
var slab: PackedByteArray
var descriptors: Dictionary
var cache: Dictionary
var map_root := Node3D.new()
var detail := Node3D.new()
var units := Node3D.new()
var camera := Camera3D.new()
var position_bar := Label.new()
var hp_title := Label.new()
var health := HSlider.new()
var place := OptionButton.new()
var pick := OptionButton.new()
var faction := OptionButton.new()
var granularity := OptionButton.new()
var tier := "studio"
var side := "ally"
var center := Vector3.ZERO
var extent := 22.0
var yaw := 0.0
var pitch := .9
var dragging := false
var last_state := -1
var selected := -1
var site := 0
var changed: Array = []


func _ready() -> void:
    data = JSON.parse_string(FileAccess.get_file_as_string("res://garden.json"))
    slab = FileAccess.get_file_as_bytes("res://surfaces.bin")
    for row in data.parts:
        descriptors[row[0]] = row
    if descriptors.size() != data.parts.size() or slab.size() < 100:
        push_error("Surface archive is incomplete")
        get_tree().quit(1)
        return
    add_child(camera)
    camera.projection = Camera3D.PROJECTION_ORTHOGONAL
    camera.near = .1
    camera.far = 440
    camera.current = true
    var env := Environment.new()
    env.background_mode = Environment.BG_COLOR
    env.background_color = Color("163449")
    env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
    env.ambient_light_color = Color("e3efff")
    env.ambient_light_energy = .53
    camera.environment = env
    var sun := DirectionalLight3D.new()
    sun.light_color = Color("fff0d8")
    sun.light_energy = .91
    sun.rotation_degrees = Vector3(-57,-39,0)
    sun.shadow_enabled = true
    sun.shadow_bias = .029
    sun.directional_shadow_max_distance = 204
    add_child(sun)
    map_root.name = "Garden"
    detail.name = "Inspection"
    units.name = "Actors"
    add_child(map_root)
    map_root.add_child(units)
    add_child(detail)
    landscape()
    for actor in data.units:
        if actor.kind == "hero":
            var parent := Node3D.new()
            units.add_child(parent)
            parent.position = Vector3(actor.x,0,actor.z)
            parent.rotation.y = actor.face
            parent.scale *= float(actor.size)
            hero(parent,actor.art,"light",false)
        else:
            obj(units,actor,actor.side,false)
    interface()
    show_site(0)
    if "--plates" in OS.get_cmdline_user_args():
        call_deferred("plates")
    if "--verify" in OS.get_cmdline_user_args():
        call_deferred("verify")

func pigment(value: int) -> Color:
    return Color8((value >> 16)&255,(value >> 8)&255,value&255)

func material() -> StandardMaterial3D:
    var mat := StandardMaterial3D.new()
    mat.vertex_color_use_as_albedo = true
    mat.vertex_color_is_srgb = true
    mat.roughness = .76
    return mat

func landscape() -> void:
    var bins := {}
    for q in data.blocks:
        var key := Vector3i(floori(float(q[0])/16),int(q[4]==0),floori(float(q[2])/16))
        if not bins.has(key):
            bins[key] = []
        bins[key].append(q)
    # MultiMesh colour is already linear, while ArrayMesh colours are sRGB.
    var mat := material()
    mat.vertex_color_is_srgb = false
    mat.roughness = .96
    var base := BoxMesh.new()
    var tile := PlaneMesh.new()
    tile.size = Vector2.ONE
    for cell in bins:
        var mm := MultiMesh.new()
        mm.transform_format = MultiMesh.TRANSFORM_3D
        mm.use_colors = true
        mm.mesh = tile if cell.y == 1 else base
        var group: Array = bins[cell]
        mm.instance_count = group.size()
        for i in group.size():
            var q: Array = group[i]
            var t := Transform3D(Basis(Vector3.UP, q[7]),Vector3(q[0],q[1],q[2]))
            t.basis = t.basis.scaled_local(Vector3(q[3],maxf(q[4],.001),q[5]))
            mm.set_instance_transform(i,t)
            mm.set_instance_color(i,pigment(int(q[6])).srgb_to_linear())
        var node := MultiMeshInstance3D.new()
        node.material_override = mat
        node.multimesh = mm
        map_root.add_child(node)

func mesh_for(key: String, team := "") -> ArrayMesh:
    if not key.begins_with("league__"):
        team = ""
    var stamp := key + team
    if cache.has(stamp):
        return cache[stamp]
    var descriptor: Array = descriptors[key]
    var n := int(descriptor[1])
    var offset := int(descriptor[2])
    var unit := float(descriptor[3])
    var pos := PackedVector3Array()
    var normal := PackedVector3Array()
    var col := PackedColorArray()
    var idx := PackedInt32Array()
    pos.resize(n)
    normal.resize(n)
    col.resize(n)
    for i in n:
        var k := offset + 13*i
        pos[i] = Vector3(slab.decode_s16(k),slab.decode_s16(k+2),slab.decode_s16(k+4))/unit
        normal[i] = Vector3(slab.decode_s8(k+6),slab.decode_s8(k+7),slab.decode_s8(k+8))/127.
        var r := int(slab[k+9])
        var g := int(slab[k+10])
        var b := int(slab[k+11])
        var ink := Color8(r,g,b)
        if team != "" and g > r*1.32 and g>=50 and b>r*1.21:
            if team == "bot":
                ink = Color("ffb095" if g>197 else ("f14044" if g>95 else "a2253c"))
            else:
                ink = Color("78e4ff" if g>197 else ("168afa" if g>95 else "184585"))
        col[i] = ink
        if i%4 == 0:
            idx.append_array(PackedInt32Array([i,i+2,i+1,i,i+3,i+2]))
    var attr := []
    attr.resize(Mesh.ARRAY_MAX)
    attr[Mesh.ARRAY_VERTEX] = pos
    attr[Mesh.ARRAY_NORMAL] = normal
    attr[Mesh.ARRAY_COLOR] = col
    attr[Mesh.ARRAY_INDEX] = idx
    var surface := ArrayMesh.new()
    surface.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,attr)
    surface.surface_set_material(0,material())
    cache[stamp] = surface
    return surface

func matrix(m: Array) -> Transform3D:
    return Transform3D(Vector3(m[0],m[1],m[2]),Vector3(m[4],m[5],m[6]),Vector3(m[8],m[9],m[10]),Vector3(m[12],m[13],m[14]))

func part(parent: Node3D, key: String, m: Array, team := "") -> MeshInstance3D:
    var n := MeshInstance3D.new()
    n.name = key
    n.mesh = mesh_for(key,team)
    n.transform = matrix(m)
    parent.add_child(n)
    return n

func hero(parent: Node3D, id: String, lod: String, inspect: bool) -> void:
    for row in data.actors[id]:
        var code: String = lod+"__"+id+"__"+str(row[0])
        var n := part(parent,code,row[1])
        if inspect and (row[0] == data.detachable[id] or row[0] == "ArmL"):
            changed.append([n,code,"",true])

func obj(parent: Node3D, actor: Dictionary, team: String, inspect: bool) -> void:
    for row in actor.parts:
        var code: String = row[0]
        var n := part(parent,code+"@0",row[1],team)
        if inspect:
            n.position -= Vector3(actor.x,0,actor.z)
            if descriptors.has(code+"@1"):
                changed.append([n,code,team,false])


func refresh() -> void:
    var dir := Vector3(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))
    camera.size = extent
    camera.position = center+dir*180.0
    camera.look_at(center,Vector3.UP)

func show_site(i: int) -> void:
    site = i
    selected = -1
    map_root.show()
    detail.hide()
    position_bar.text = place.get_item_text(i)
    pick.select(0)
    place.select(i)
    health.editable = false
    hp_title.text = "拖动旋转 · 滚轮缩放"
    if i == 0:
        center = Vector3.ZERO
        pitch = 1.554
        extent = 165
    else:
        var target: Dictionary = data.jumps[i-1][1]
        var bias := 2.7 if i==1 else 0.0
        center = Vector3(target.x+bias,.63,target.z)
        if i==3 or i==4:
            center = Vector3(-24,.89,-24) if i==3 else Vector3(24,.89,24)
        extent = 16.7
        pitch = .91
    yaw = 0
    refresh()

func inspect_model(i: int) -> void:
    if i == 0:
        show_site(site)
        return
    selected = i-1
    last_state = -1
    pick.select(i)
    map_root.hide()
    detail.show()
    changed.clear()
    for n in detail.get_children():
        detail.remove_child(n)
        n.free()
    var max_y := 0.0
    if selected < data.catalog.size():
        hero(detail,data.catalog[selected][0],tier,true)
        yaw = 2.59
    else:
        var tag: String = OBJECTS[selected-data.catalog.size()]
        for actor in data.units:
            if actor.art == tag:
                obj(detail,actor,side,true)
                break
        yaw = -.51
    var range_m := 0.0
    for n in detail.get_children():
        var box: AABB = n.transform * n.get_aabb()
        max_y = maxf(max_y,box.end.y)
        range_m = maxf(range_m,maxf(box.size.x,box.size.z))
    extent = maxf(max_y*1.59,range_m*1.24)
    center = Vector3(0,max_y*.5,0)
    pitch = .28
    position_bar.text = pick.get_item_text(i)
    health.editable = true
    change_health(health.value)
    refresh()

func change_health(h: float) -> void:
    if selected < 0:
        return
    var is_hero := selected<10
    var step := 0
    for threshold in ([85,70,52,35] if is_hero else [70,35]):
        if h < threshold:
            step += 1
    hp_title.text = "生命 %d%%  ·  缺损 %d 层" % [roundi(h),step]
    if step==last_state:
        return
    last_state = step
    for info in changed:
        var code: String = info[1]
        if is_hero:
            if step:
                code += "@" + str(STATES[step])
        else:
            code += "@" + str(step)
        info[0].mesh = mesh_for(code,info[2])

func line(top: bool) -> HBoxContainer:
    var frame := PanelContainer.new()
    var box := StyleBoxFlat.new()
    box.bg_color = Color("0c2436ee")
    box.set_corner_radius_all(16)
    box.content_margin_left = 18
    box.content_margin_right = 18
    box.content_margin_top = 11
    box.content_margin_bottom = 11
    frame.add_theme_stylebox_override("panel",box)
    var layer := CanvasLayer.new()
    add_child(layer)
    layer.add_child(frame)
    frame.set_anchor(SIDE_LEFT,.5)
    frame.set_anchor(SIDE_RIGHT,.5)
    frame.grow_horizontal = Control.GROW_DIRECTION_BOTH
    if top:
        frame.offset_top = 16
        frame.offset_bottom = 73
    else:
        frame.set_anchor(SIDE_TOP,1.)
        frame.set_anchor(SIDE_BOTTOM,1.)
        frame.offset_top = -78
        frame.offset_bottom = -16
        frame.grow_vertical = Control.GROW_DIRECTION_BEGIN
    frame.offset_left = -456 if top else -418
    frame.offset_right = 456 if top else 418
    var row := HBoxContainer.new()
    frame.add_child(row)
    row.add_theme_constant_override("separation",14)
    return row

func interface() -> void:
    var header := line(true)
    var title := Label.new()
    title.text = "OFFICE99   天台花园"
    title.add_theme_font_size_override("font_size",22)
    title.modulate = WARM
    header.add_child(title)
    place.add_item("完整地图")
    for q in data.jumps:
        place.add_item(q[0])
    pick.add_item("地点模式")
    for q in data.catalog:
        pick.add_item(q[1])
    for name_ in MATERIAL_NAMES:
        pick.add_item(name_)
    faction.add_item("蓝方设施与小兵")
    faction.add_item("红方设施与小兵")
    granularity.add_item("精细人物")
    granularity.add_item("流畅人物")
    for node in [place,pick,granularity,faction]:
        node.custom_minimum_size = Vector2(166,40)
        header.add_child(node)
    place.item_selected.connect(show_site)
    pick.item_selected.connect(inspect_model)
    faction.item_selected.connect(switch_team)
    granularity.item_selected.connect(switch_lod)
    var footer := line(false)
    footer.add_child(position_bar)
    footer.add_child(health)
    footer.add_child(hp_title)
    position_bar.custom_minimum_size.x = 141
    position_bar.add_theme_font_size_override("font_size",20)
    position_bar.modulate = MINT
    hp_title.custom_minimum_size.x = 220
    hp_title.add_theme_font_size_override("font_size",18)
    health.min_value = 1
    health.max_value = 100
    health.step = 1
    health.value = 100
    health.custom_minimum_size = Vector2(405,42)
    health.value_changed.connect(change_health)

func switch_lod(i: int) -> void:
    tier = "light" if i else "studio"
    if selected>=0:
        inspect_model(selected+1)

func switch_team(i: int) -> void:
    side = "bot" if i else "ally"
    if selected>=0:
        inspect_model(selected+1)

func _unhandled_input(event: InputEvent) -> void:
    if event is InputEventMouseButton:
        if event.button_index == MOUSE_BUTTON_LEFT:
            dragging = event.pressed
        elif event.pressed and event.button_index == MOUSE_BUTTON_WHEEL_UP:
            extent = maxf(1.1,extent*.89)
        elif event.pressed and event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
            extent = minf(195,extent*1.12)
        refresh()
    if event is InputEventMouseMotion and dragging and Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
        yaw -= event.relative.x*.01
        pitch = clampf(pitch + event.relative.y*.008,.08,1.56)
        refresh()

func verify() -> void:
    var count := 0
    var checked := 0
    for k in descriptors:
        var m := mesh_for(k)
        if not m or m.get_surface_count()!=1 or m.surface_get_array_len(0)!=int(descriptors[k][1]):
            push_error(str(k))
            get_tree().quit(2)
            return
        count += 1
    for lod in [0,1]:
        switch_lod(lod)
        switch_team(lod)
        for i in range(1,pick.item_count):
            inspect_model(i)
            if changed.is_empty() or (i<=10 and changed.size()!=2):
                push_error("Invalid staged part count %d" % i)
                get_tree().quit(3)
                return
            for n in [100,84,60,47,22,79,100]:
                change_health(n)
                for q in changed:
                    if not q[0].mesh or not is_finite(q[0].get_aabb().size.length()):
                        get_tree().quit(4)
                        return
                checked += 1
    for i in place.item_count:
        show_site(i)
    print("GARDEN_OK %d surfaces, %d HP poses, %d views, %d blocks, %d game units" % [count,checked,place.item_count,data.blocks.size(),data.units.size()])
    get_tree().quit(0)


func plates() -> void:
    var dir := OS.get_environment("CAMPUS_PROOF")
    if not DirAccess.dir_exists_absolute(dir):
        get_tree().quit(5)
        return
    for row in [["overview",-1,100],["crab",-4,100],["printer",1,100],["dent",1,32],["cart",13,48],["tower",22,100],["guardian",9,48]]:
        if row[1] < 0:
            show_site(-int(row[1])-1)
        else:
            if row[0] == "tower":
                faction.select(1)
                switch_team(1)
            inspect_model(row[1])
            health.value = row[2]
        for n in 5:
            await RenderingServer.frame_post_draw
        var picture := get_viewport().get_texture().get_image()
        if picture == null or picture.save_jpg(dir.path_join("godot-"+row[0]+".jpg"),.94) != OK:
            get_tree().quit(6)
            return
        print("plate ",row[0]," ",picture.get_size())
    print("GARDEN_PLATES_OK")
    get_tree().quit(0)
