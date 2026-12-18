shader_type spatial;
render_mode shadows_disabled, specular_disabled, diffuse_lambert;
// The camera-mounted set is smaller than one world shadow texel. Use
// baked voxel occlusion and a broad key light, no flickering cascade tests.
// Computed from the camera's children only. Subtracting large world
// coordinates in the vertex path moved the edges on browser GPUs.
uniform mat4 eye_space;
uniform float glove_contact=0.;
varying vec3 ink;
varying float sky;
void vertex(){
	MODELVIEW_MATRIX=eye_space;
	MODELVIEW_NORMAL_MATRIX=mat3(eye_space);
	ink=max(COLOR.rgb,vec3(0.));
	if(OUTPUT_IS_SRGB)ink=max(1.055*pow(ink,vec3(.416667))-.055,vec3(0.));
	sky=clamp(.5+.5*(MODEL_NORMAL_MATRIX*NORMAL).y,0.,1.);
}
void fragment(){
	float edge=1.-clamp(dot(normalize(NORMAL),VIEW),0.,1.);
	float metal=smoothstep(.48,.62,UV.x)*(1.-smoothstep(.68,.85,UV.x));
	float lit=smoothstep(.79,.93,UV.x);
	vec3 base=ink*mix(.82,1.08,sky);
	ALBEDO=base*.78;
	ROUGHNESS=.88;
	EMISSION=base*(.29+lit*.84)+vec3(.41,.69,.82)*edge*edge*(.052+.065*metal);
	vec3 warmth=mix(vec3(.08,.42,.32),vec3(.48,.19,.065),step(0.,glove_contact));
	EMISSION+=warmth*abs(glove_contact)*(.36+.64*edge);
}
