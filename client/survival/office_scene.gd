extends RefCounted
const Night = preload("res://nightshift/look.gd")
const Style = preload("res://nightshift/scenery.gd")

# Pure decoration only. Caller retains authority IDs, collision, labels, visibility
# groups, gate panel translations and all game logic.
static func building_visual(group: Node3D, kind: String, damaged: bool) -> void:
	Style.building(group,kind,damaged)

static func terminal_visual(parent: Node3D, id: String) -> void:
	Style.counter(parent,id)

static func search_visual(parent: Node3D, kind: String) -> void:
	Night.prop(parent,"Debris" if kind=="scrap" else "Desk")

static func backpack_visual(parent: Node3D) -> void:
	Night.prop(parent,"Backpack")
