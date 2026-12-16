# Standalone performance inspector. Timeline drives both rig and local sound cues.
extends Node3D

const MATERIAL = preload("res://voxel.gdshader")
const IDS = ["printer","lecturer","stapler","archer","courier","mechanic","barista","broadcaster","guardian","custodian"]
const ROLES = ["中路","发育路","打野","游走","对抗路"]
const COLORS = ["fa526f","9174fb","ffac39","77ca45","1ccbb4","ff8048","f58188","cb7bf3","548afa","18b7bb"]
const ANGLES = [.55,.54,.84,.44,.82,.66,.58,.56,.79,.77]
const MOVES = ["Combo","Counter"]
const INK = Color("10213a")
const PANEL = Color("19304e")
const PAPER = Color("fff8ea")
const WARM = Color("ffca60")
const TEAL = Color("74f2da")
const SUBTLE = Color("b8cde2")
const DUR = 5.6
const FPS = 30.0

var data: Dictionary
var timing: Array
var who := 0
var mode := 0
var simple := false
var stopped := false
var tone_on := false
var dragging := false
var orbit := 0.0
var tilt := .29
var extent := 5.1
var seconds := 0.0
var travel := false
var speed := 1.0
var camera := Camera3D.new()
var follow := Node3D.new()
var deck := Node3D.new()
var accent: ShaderMaterial
var ui := Control.new()
var actor: Node3D
var root_joint: Node3D
var player: AnimationPlayer
var title := Label.new()
var info := Label.new()
var meters := Label.new()
var status := Label.new()
var bar := HSlider.new()
var names: Array[Button] = []
var transport := Button.new()
var detail := Button.new()
var reel := Button.new()
var track := Button.new()
var speaker := Button.new()
var pace := Button.new()
var cached := {}
var voices: Array[AudioStreamPlayer] = []
var next_voice := 0
var triangles := 0
var source_nodes := 0
var valid := false

func _ready() -> void:
    get_window().title = "Office99 · 十人动作室"
    data = JSON.parse_string(FileAccess.get_file_as_string("res://studio/motions.json"))
    timing = JSON.parse_string(FileAccess.get_file_as_string("res://markers.json"))
    if data.size() != 10 or timing.size() != 2:
        fail("动作清单读取失败")
        return
    var environment := Environment.new()
    environment.background_mode = Environment.BG_COLOR
    environment.background_color = Color("122945")
    environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
    environment.ambient_light_color = Color("d7e7fc")
    environment.ambient_light_energy = .44
    camera.environment = environment
    camera.projection = Camera3D.PROJECTION_ORTHOGONAL
    camera.near = .06
    camera.far = 55
    add_child(camera)
    camera.current = true
    add_child(follow)
    add_child(deck)
    background()
    lamp(Vector3(-5,9,5),Color("fff1d1"),1.09,true)
    lamp(Vector3(7,4,-5),Color("c7ecff"),.91,false)
    lamp(Vector3(1,2,8),Color("fdeaf5"),.21,false)
    pedestal()
    for i in 12:
        var channel := AudioStreamPlayer.new()
        channel.bus = "Master"
        voices.append(channel)
        add_child(channel)
    interface()
    switch(0)
    var args := OS.get_cmdline_user_args()
    if "--verify" in args:
        call_deferred("verify")
    elif "--shots" in args:
        call_deferred("shots",args[args.find("--shots")+1])

func fail(msg: String) -> void:
    valid = false
    status.text = msg
    push_error(msg)
    if not OS.get_cmdline_user_args().is_empty():
        get_tree().quit(2)

func lamp(at: Vector3, color: Color, energy: float, shadow: bool) -> void:
    var light := DirectionalLight3D.new()
    light.light_color = color
    light.light_energy = energy
    light.shadow_enabled = shadow
    light.shadow_opacity = .46
    light.directional_shadow_max_distance = 40
    light.shadow_normal_bias = .18
    add_child(light)
    light.position = at
    light.look_at(Vector3.ZERO)

func brick(x: float, y: float, z: float, w: float, h: float, d: float, tint: String) -> void:
    var plate := BoxMesh.new()
    plate.size=Vector3(w,h,d)
    var mat := StandardMaterial3D.new()
    mat.albedo_color=Color(tint)
    mat.roughness=.78
    plate.material=mat
    var node := MeshInstance3D.new()
    node.mesh=plate
    node.position=Vector3(x,y,z)
    deck.add_child(node)

func pedestal() -> void:
    for i in range(-9,10):
        var n: int=abs(i)
        var span: float=4.32 if n<5 else (3.84 if n<7 else (3.36 if n==7 else (2.88 if n==8 else 1.92)))
        brick(0,-.226,i*.24,span,.244,.24,"162840")
        brick(0,-.06,i*.24,span,.104,.24,"485f7b")
        if n in [1,2,5,7]:
            for s in [-1,1]:
                brick(s*(span*.5-.02),-.18,i*.24,.10,.12,.17,"fbb863")

func rect(ctrl: Control, x: float, y: float, w: float, h: float) -> void:
    ui.add_child(ctrl)
    ctrl.position=Vector2(x,y)
    ctrl.size=Vector2(w,h)

func panel(x: float, y: float, w: float, h: float, tint: Color) -> void:
    var strip := ColorRect.new()
    strip.mouse_filter=Control.MOUSE_FILTER_IGNORE
    strip.color=tint
    rect(strip,x,y,w,h)

func label(s: String, x: float, y: float, w: float, font: int, tint: Color, item: Label=Label.new()) -> Label:
    rect(item,x,y,w,font+14)
    item.vertical_alignment=VERTICAL_ALIGNMENT_CENTER
    item.add_theme_color_override("font_color",tint)
    item.add_theme_font_size_override("font_size",font)
    item.text=s
    item.mouse_filter=Control.MOUSE_FILTER_IGNORE
    return item

func box(tint: Color) -> StyleBoxFlat:
    var art := StyleBoxFlat.new()
    art.bg_color=tint
    art.set_corner_radius_all(8)
    return art

func button(s: String, cb: Callable, x: float, y: float, w: float, item: Button=Button.new()) -> Button:
    rect(item,x,y,w,45)
    item.text=s
    item.add_theme_stylebox_override("normal",box(PANEL))
    item.add_theme_stylebox_override("hover",box(Color("2e526f")))
    item.add_theme_stylebox_override("pressed",box(Color("43739c")))
    item.add_theme_font_size_override("font_size",17)
    item.add_theme_color_override("font_color",PAPER)
    item.pressed.connect(cb)
    return item

func interface() -> void:
    var layer := CanvasLayer.new()
    add_child(layer)
    layer.add_child(ui)
    ui.size=Vector2(1320,800)
    ui.mouse_filter=Control.MOUSE_FILTER_IGNORE
    var font := SystemFont.new()
    font.font_names=PackedStringArray(["PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC","sans-serif"])
    font.font_weight=560
    ui.theme=Theme.new()
    ui.theme.default_font=font
    panel(0,0,255,800,INK)
    panel(254,0,1,800,Color("355274"))
    label("OFFICE99",26,19,216,30,WARM)
    label("十人动作室",26,65,200,18,PAPER)
    for i in 10:
        var y := 144+(i>>1)*126+(i%2)*48
        if i%2==0:
            label(ROLES[i>>1],27,y-31,202,14,SUBTLE)
        var b := button(str(data[IDS[i]].title),switch.bind(i),25,y,205)
        names.append(b)
        panel(33,y+13,5,19,Color(COLORS[i]))
    label("体素角色   /   30 帧采样",26,749,225,15,SUBTLE)
    panel(255,0,1065,98,INK)
    label("",288,14,360,27,PAPER,title)
    label("",290,55,440,15,SUBTLE,info)
    button("精细",swap,761,26,109,detail)
    button("连招成功",branch,880,26,132,reel)
    button("跟随角色",tracking,1022,26,122,track)
    button("复位",reset_view,1154,26,132)
    panel(255,653,1065,147,INK)
    label("",288,664,191,19,WARM,meters)
    rect(bar,493,668,785,24)
    bar.min_value=0
    bar.max_value=168
    bar.step=1
    bar.value_changed.connect(scrub)
    button("暂停",toggle,284,725,107,transport)
    button("上一帧",jog.bind(-1),402,725,92)
    button("下一帧",jog.bind(1),505,725,92)
    button("原速",change_rate,608,725,100,pace)
    button("音效 关",sound,719,725,118,speaker)
    label("拖动旋转　滚轮缩放",866,734,273,17,SUBTLE)
    label("",1090,732,197,17,TEAL,status)
    status.horizontal_alignment=HORIZONTAL_ALIGNMENT_RIGHT
func switch(i: int) -> void:
    who=i
    reset_view()
    seconds=0
    load_actor()

func reset_view() -> void:
    orbit=ANGLES[who]
    tilt=.29
    extent=6.16 if who==7 else 5.76
    update_camera()

func load_actor() -> void:
    stop_voices()
    var path: String = "res://"+("light/" if simple else "studio/")+IDS[who]+".glb"
    var doc := GLTFDocument.new()
    var state := GLTFState.new()
    if doc.append_from_file(path,state)!=OK:
        fail("模型载入失败　"+path)
        return
    var fresh := doc.generate_scene(state) as Node3D
    if not fresh:
        fail("角色场景缺失")
        return
    valid=false
    if actor:
        follow.remove_child(actor)
        actor.free()
    actor=fresh
    follow.add_child(actor)
    root_joint=actor.find_child("Motion",true,false) as Node3D
    if actor.name=="Motion":
        root_joint=actor
    var players := actor.find_children("*","AnimationPlayer",true,false)
    if not root_joint or players.size()!=1:
        fail("动作节点未找到")
        return
    player=players[0]
    player.callback_mode_process=AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_MANUAL
    triangles=0
    source_nodes=0
    var paint := ShaderMaterial.new()
    paint.shader=MATERIAL
    for part: MeshInstance3D in actor.find_children("*","MeshInstance3D",true,false):
        source_nodes+=1
        part.material_override=paint
        for s in part.mesh.get_surface_count():
            var ix=part.mesh.surface_get_arrays(s)[Mesh.ARRAY_INDEX]
            triangles+=int(ix.size()/3)
    for animation in MOVES:
        if not player.has_animation(animation):
            fail("片段缺失　"+animation)
            return
    valid=true
    accent.set_shader_parameter("theme",Color(COLORS[who]))
    title.text=data[IDS[who]].title+"   /   "+ROLES[who>>1]
    var mm := 32 if simple else 16
    var pitch := "身体 %d 毫米" % mm
    if IDS[who] not in ["courier","mechanic","guardian","custodian"]:
        pitch += " · 五官 %d 毫米" % (mm >> 1)
    info.text=("%d 个部件    %d 个三角面    %s" % [source_nodes,triangles,pitch])
    for i in names.size():
        names[i].add_theme_stylebox_override("normal",box(Color("2e5575") if i==who else PANEL))
        names[i].add_theme_color_override("font_color",WARM if i==who else PAPER)
    detail.text="省电" if simple else "精细"
    change_take()

func change_take() -> void:
    if not valid: return
    stop_voices()
    reel.text="对手破解" if mode==1 else "连招成功"
    player.play(MOVES[mode])
    player.advance(0)
    show_at(seconds)

func swap() -> void:
    simple=not simple
    load_actor()

func branch() -> void:
    mode=1-mode
    change_take()

func tracking() -> void:
    travel=not travel
    track.text="固定全景" if travel else "跟随角色"
    show_at(seconds)

func background() -> void:
    var field := MeshInstance3D.new()
    var quad := QuadMesh.new()
    quad.size=Vector2(2,2)
    field.mesh=quad
    field.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
    field.ignore_occlusion_culling=true
    field.extra_cull_margin=99.0
    camera.add_child(field)
    field.position.z=-52.0
    accent=ShaderMaterial.new()
    var fill := Shader.new()
    fill.code = """
    shader_type spatial;
    render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
    void vertex(){ POSITION=vec4(VERTEX.xy,-.997,1.); }
    uniform vec4 theme:source_color=vec4(1.);
    void fragment(){
        vec2 d=(UV-vec2(.597,.43))*vec2(1.65,1.);
        float r=length(d);
        vec3 back=mix(vec3(.039,.098,.178),vec3(.128,.242,.368),1.-smoothstep(.0,.68,r));
        float glow=exp(-14.*r*r);
        back+=theme.rgb*.28*glow;
        ALBEDO=back;
    }"""
    accent.shader=fill
    field.material_override=accent

func toggle() -> void:
    stopped=not stopped
    transport.text="播放" if stopped else "暂停"
    if stopped:
        stop_voices()

func sound() -> void:
    tone_on=not tone_on
    speaker.text="音效 开" if tone_on else "音效 关"
    if not tone_on:
        stop_voices()

func change_rate() -> void:
    speed=1.0 if speed<.8 else .5
    pace.text="原速" if speed>.8 else "半速"

func jog(n: int) -> void:
    scrub(round(seconds*FPS)+n)

func scrub(value: float) -> void:
    if not stopped: toggle()
    show_at(clampf(value/FPS,0,DUR))

func stop_voices() -> void:
    for channel in voices: channel.stop()

func lookup(key: String) -> AudioStream:
    if not cached.has(key):
        var wav := AudioStreamWAV.load_from_file("res://voice/"+key+".wav")
        if not wav:
            fail("声音缺失　"+key)
            return null
        cached[key]=wav
    return cached[key]

func trigger(from: float,until: float) -> void:
    if not tone_on: return
    for e: Array in timing[mode][IDS[who]]:
        if from<e[0] and e[0]<=until:
            var node := voices[next_voice]
            next_voice=(next_voice+1)%voices.size()
            node.stream=lookup(e[1])
            node.volume_db=linear_to_db(e[2]*.72)
            node.pitch_scale=e[3] if e.size()>3 else 1.0
            node.play()

func show_at(at: float) -> void:
    if not valid: return
    seconds=at
    player.seek(seconds,true)
    var pos := root_joint.position
    deck.visible=not travel
    transport.text="播放" if stopped else "暂停"
    follow.position=Vector3.ZERO if travel else Vector3(-pos.x,0,-pos.z)
    bar.set_value_no_signal(round(at*FPS))
    meters.text="%03d / 168    %.2f s" % [roundi(at*FPS),at]
    status.text="已暂停" if stopped else ("动作＋音效" if tone_on else "静音预览")
    update_camera()

func update_camera() -> void:
    var focus := Vector3(0,1.65,0)
    var span := extent
    if travel:
        # The free-motion inspection shows the launch point and the path.
        span=maxf(8.7,extent+3.24)
        if who==4: focus.x=2.54
        if who==5: focus.x=1.25
    camera.size=span
    var front := Vector3(sin(orbit)*cos(tilt),sin(tilt),cos(orbit)*cos(tilt))
    camera.position=focus+front*18
    camera.look_at(focus)
    camera.h_offset=-span*(128.0/800.0)
    camera.v_offset=-span*(24.0/800.0)

func _process(delta: float) -> void:
    if not valid or stopped: return
    var next := seconds+delta*speed
    if next>DUR:
        trigger(seconds,DUR)
        next=fmod(next,DUR)
        trigger(0,next)
    else:
        trigger(seconds,next)
    show_at(next)

func _input(ev: InputEvent) -> void:
    if ev is InputEventMouseButton:
        var in_stage: bool=ev.position.x>255 and ev.position.y>98 and ev.position.y<653
        if ev.button_index==MOUSE_BUTTON_LEFT:
            dragging=ev.pressed and in_stage
        if in_stage and ev.pressed and ev.button_index in [MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:
            extent=clampf(extent+(-.36 if ev.button_index==MOUSE_BUTTON_WHEEL_UP else .36),2.4,12.0)
            update_camera()
    if ev is InputEventMouseMotion and dragging:
        orbit-=ev.relative.x*.010
        tilt=clampf(tilt+ev.relative.y*.008,-.14,1.29)
        update_camera()
    if ev is InputEventKey and ev.pressed and not ev.echo:
        match ev.keycode:
            KEY_SPACE: toggle()
            KEY_LEFT: jog(-1)
            KEY_RIGHT: jog(1)
            KEY_R: reset_view()
            _: return
        get_viewport().set_input_as_handled()

func verify() -> void:
    if not valid: return
    stopped=true
    var clips := 0
    var n := 0
    var refs := {}
    for tier in [false,true]:
        simple=tier
        for i in IDS.size():
            switch(i)
            if not valid: return
            for take in 2:
                mode=take
                change_take()
                if not is_equal_approx(player.current_animation_length,DUR):
                    fail("动作时长错误")
                    return
                for frame in [0,7,41,76,99,118,161,168]:
                    show_at(frame/FPS)
                    var key := str(i,":",mode,":",frame)
                    if not simple:
                        refs[key]=root_joint.transform
                    elif not root_joint.transform.is_equal_approx(refs[key]):
                        fail("两档姿势不一致　"+key)
                        return
                for e: Array in timing[mode][IDS[i]]:
                    if not lookup(e[1]) or e[0]<0 or e[0]>DUR:
                        fail("声音标记超出片段")
                        return
                    n+=1
                clips+=1
            print("VIEW ",IDS[i]," ",detail.text," ",source_nodes," ",triangles)
    var filelist := DirAccess.get_files_at("res://voice")
    for filename in filelist:
        if filename.ends_with(".wav"):
            var track_audio := lookup(filename.get_basename())
            if not track_audio or track_audio.get_length()<.09:
                fail("空音频")
                return
    if cached.size()!=64 or n!=392:
        fail("音效总数错误")
        return
    scrub(65)
    swap()
    if not is_equal_approx(seconds,65/FPS) or bar.value!=65 or not stopped:
        fail("切换时丢失进度")
        return
    print("VERIFIED clips=",clips," tracks=",cached.size()," markers=",n," paired_frames=",refs.size())
    get_tree().quit(0)

func shots(folder: String) -> void:
    stopped=true
    for i in [1,7,4,9,0,3,2,5,6,8]:
        switch(i)
        scrub(9 if i!=4 else 103)
        if i==7: swap()
        if i==4: tracking()
        if i==9: tracking()
        if i==0: swap()
        if i==2: branch()
        if i==5: orbit=1.35
        if i==8: orbit=3.72
        for k in 3:
            await RenderingServer.frame_post_draw
        var result := get_viewport().get_texture().get_image().save_png(folder.path_join(IDS[i]+".png"))
        if result!=OK:
            fail("预览图写入失败")
            return
    print("CAPTURED ",folder)
    get_tree().quit(0)
