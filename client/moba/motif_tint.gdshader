shader_type spatial;
render_mode unshaded, blend_mix, cull_back, depth_draw_never, shadows_disabled, fog_disabled;
varying vec4 ink;
void vertex(){ ink=COLOR; }
void fragment(){
	vec3 dye=OUTPUT_IS_SRGB ? max(1.055*pow(ink.rgb,vec3(.416667))-.055,vec3(0.)) : ink.rgb;
	float sun=clamp(dot(normalize(NORMAL),normalize(vec3(.41,.77,.48))),-.7,1.);
	ALBEDO=dye*(.87+.16*sun);
	ALPHA=ink.a;
}
