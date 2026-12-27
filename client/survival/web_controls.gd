extends RefCounted
## Web-only rendering of the in-game panels. UI units match controls.css.
## Commands, player input, transactions and world state stay with their owners.

const TEXT := Color("f4f7fd")
const MUTED := Color("b3c2d4")
const DIM := Color("8499b4")
const MINT := Color("78e6d5")
const GOLD := Color("ffd078")
const INK := Color("0b192b")
const SURFACE := Color("13253c")
const RAISED := Color("1d344f")
const EDGE := Color("2b435f")
const STROKE := Color("425e7e")
const CLEAR := Color(0,0,0,0)
const GAP := 8
const ICON := Vector2(40,40)
const TOOL := Vector2(96,40)
const FLOW := Vector2(148,40)
const FIELD := Vector2(304,40)
const READOUT_WIDTH := 48
const SYSTEM_SIZE := Vector2(888,656)

static func box(fill: Color, radius := 8, border := CLEAR, x := 8, y := 0) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = fill
	style.set_corner_radius_all(radius)
	style.border_color = border
	style.set_border_width_all(1 if border.a else 0)
	style.content_margin_left = x
	style.content_margin_right = x
	style.content_margin_top = y
	style.content_margin_bottom = y
	return style

static func text_color(value: Color) -> Color:
	if value == Color("fff1d2"): return TEXT
	if value == Color("a9d8c5"): return MUTED
	if value == Color("f1c575"): return GOLD
	return value

## Size the closed control independently of long names in the open menu.
static func selector(option: OptionButton) -> void:
	option.set_meta("ui_role","selector")
	option.custom_minimum_size = FLOW
	option.fit_to_longest_item = false
	option.clip_text = true
	option.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	option.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	option.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	option.add_theme_font_size_override("font_size",14)
	option.add_theme_stylebox_override("normal",box(INK,8,STROKE,10))
	option.add_theme_stylebox_override("hover",box(RAISED,8,STROKE,10))
	option.add_theme_stylebox_override("pressed",box(RAISED,8,MINT,10))
	option.add_theme_stylebox_override("focus",box(CLEAR,8,MINT,10))

static func setting_row(row: HBoxContainer) -> void:
	row.custom_minimum_size.y = 50
	row.add_theme_constant_override("separation",GAP)

static func readout(label: Label) -> void:
	label.custom_minimum_size.x = READOUT_WIDTH
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER

static func decorate(button: Button, role: String, primary: bool) -> void:
	var navigation := role == "navigation"
	var radius := 2 if role == "action" else 8
	var fill := CLEAR if navigation else GOLD if primary else RAISED
	var foreground := INK if primary and not navigation else TEXT
	button.set_meta("ui_role",role)
	button.custom_minimum_size = FLOW if role in ["system","navigation"] else TOOL
	button.size_flags_horizontal = Control.SIZE_SHRINK_END
	button.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	button.alignment = HORIZONTAL_ALIGNMENT_CENTER
	button.add_theme_font_size_override("font_size",14)
	button.add_theme_stylebox_override("normal",box(fill,radius,GOLD if primary else STROKE))
	button.add_theme_stylebox_override("hover",box(Color("ffde99") if primary else Color("294561"),radius,STROKE))
	button.add_theme_stylebox_override("pressed",box(Color("e5b559") if primary else Color("345574"),radius,STROKE))
	button.add_theme_stylebox_override("disabled",box(Color("1c2e44"),radius,EDGE))
	button.add_theme_stylebox_override("focus",box(CLEAR,radius,MINT))
	for prop in ["font_color","font_hover_color","font_pressed_color","font_focus_color","font_hover_pressed_color"]:
		button.add_theme_color_override(prop,foreground)
	button.add_theme_color_override("font_disabled_color",DIM)

static func style_slot(button: Button, selected: bool) -> void:
	for state in ["normal","hover","pressed","focus"]:
		var style := box(Color("18434b") if selected else RAISED if state == "hover" else INK,8,MINT if selected or state == "focus" else STROKE)
		button.add_theme_stylebox_override(state,style)

static func _step(event: InputEvent, current: Button, index: int, callback: Callable) -> void:
	if not (event.is_action_pressed("ui_left") or event.is_action_pressed("ui_right")): return
	var group := current.get_parent()
	var next := posmod(index + (1 if event.is_action_pressed("ui_right") else -1),group.get_child_count())
	current.accept_event()
	group.get_child(next).grab_focus()
	callback.call(next)

static func _change(active: bool, index: int, callback: Callable) -> void:
	if active: callback.call(index)

## Grouped toggle buttons keep the same width even for mixed-length titles.
static func tabs(parent: Node, labels: Array, selected: int, callback: Callable, segmented := false) -> HBoxContainer:
	var strip := HBoxContainer.new()
	var group := ButtonGroup.new()
	strip.set_meta("ui_role","segments" if segmented else "tabs")
	strip.add_theme_constant_override("separation",GAP)
	if segmented:
		var track := PanelContainer.new()
		track.add_theme_stylebox_override("panel",box(INK,8,CLEAR,0,0))
		track.size_flags_horizontal = Control.SIZE_SHRINK_END
		track.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		parent.add_child(track)
		track.add_child(strip)
	else:
		parent.add_child(strip)
	for index in range(labels.size()):
		var button := Button.new()
		button.text = str(labels[index])
		button.toggle_mode = true
		button.button_group = group
		button.button_pressed = selected == index
		button.custom_minimum_size = FLOW if segmented and labels.size() == 2 else TOOL
		button.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		button.set_meta("ui_role","segment" if segmented else "tab")
		button.set_meta("focus_scope","/".join(labels))
		button.add_theme_font_size_override("font_size",14)
		button.add_theme_color_override("font_color",MUTED)
		button.add_theme_color_override("font_pressed_color",MINT)
		button.add_theme_color_override("font_hover_pressed_color",MINT)
		button.add_theme_color_override("font_hover_color",TEXT)
		button.add_theme_color_override("font_focus_color",TEXT)
		var selected_style := box(Color("18434b"),6,Color("347871")) if segmented else box(CLEAR,0)
		if not segmented:
			selected_style.border_width_bottom = 3
			selected_style.border_color = MINT
		button.add_theme_stylebox_override("normal",box(CLEAR,0))
		button.add_theme_stylebox_override("pressed",selected_style)
		button.add_theme_stylebox_override("hover_pressed",selected_style)
		button.add_theme_stylebox_override("hover",box(RAISED,6 if segmented else 0))
		button.add_theme_stylebox_override("focus",box(CLEAR,6,MINT))
		strip.add_child(button)
		button.toggled.connect(_change.bind(index,callback))
		button.gui_input.connect(_step.bind(button,index,callback))
	return strip
