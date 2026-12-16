shader_type spatial;
render_mode shadows_disabled;
// Keep the original flat colours and lit boxes, but transform them directly
// from the view rig. World-space rounding otherwise moves even static edges.
uniform mat4 eye_space;
uniform vec3 tint : source_color = vec3(1.);
uniform bool flat_color;
uniform float roughness;
varying vec3 ink;
void vertex(){
	MODELVIEW_MATRIX=eye_space;
	MODELVIEW_NORMAL_MATRIX=mat3(eye_space);
	ink=COLOR.rgb;
	if(!OUTPUT_IS_SRGB){
		ink=mix(pow((ink+.055)/1.055,vec3(2.4)),ink/12.92,lessThan(ink,vec3(.04045)));
	}
}
void fragment(){
	vec3 base=ink*tint;
	ALBEDO=flat_color ? vec3(0.) : base;
	EMISSION=flat_color ? base : vec3(0.);
	SPECULAR=flat_color ? 0. : .5;
	ROUGHNESS=roughness;
}
