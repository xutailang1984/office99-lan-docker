shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, shadows_disabled;
void fragment(){
	vec2 p=UV-.5;
	ALBEDO=vec3(.034,.043,.143);
	ALPHA=.53*(1.-smoothstep(.018,.25,dot(p,p)));
}
