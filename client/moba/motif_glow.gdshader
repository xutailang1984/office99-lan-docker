shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
uniform bool face_camera = false;
varying vec4 ink;
void vertex(){
	ink=COLOR;
	if (face_camera) {
		vec2 size=vec2(length(MODELVIEW_MATRIX[0].xyz),length(MODELVIEW_MATRIX[1].xyz));
		vec4 origin=MODELVIEW_MATRIX[3];
		origin.xy+=VERTEX.xy*size;
		POSITION=PROJECTION_MATRIX*origin;
	} else {
		POSITION=PROJECTION_MATRIX*MODELVIEW_MATRIX*vec4(VERTEX,1.);
	}
}
void fragment(){
	vec2 p=UV*2.-1.;
	float r=dot(p,p);
	float bloom=exp(-r*(face_camera?5.9:3.6))*(1.-smoothstep(.52,1.,r));
	vec3 dye=OUTPUT_IS_SRGB ? max(1.055*pow(ink.rgb,vec3(.416667))-.055,vec3(0.)) : ink.rgb;
	ALBEDO=dye+.17*bloom;
	ALPHA=ink.a*bloom*(face_camera?.73:.86);
}
