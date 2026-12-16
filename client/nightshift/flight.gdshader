shader_type spatial;
render_mode unshaded, cull_back, shadows_disabled, fog_disabled;
// Team bands retain their colour even when a bright flash crosses the camera.
uniform vec4 side : source_color=vec4(.27,.91,1.,1.);
varying vec3 dye;
void vertex(){
	vec3 c=max(COLOR.rgb,vec3(0.));
	if(OUTPUT_IS_SRGB)c=max(1.055*pow(c,vec3(.416667))-.055,vec3(0.));
	bool ribbon=c.g>c.r*1.65&&c.b>c.r*1.75;
	dye=ribbon?side.rgb:c;
}
void fragment(){
	vec3 n=normalize(NORMAL);
	float rim=1.-clamp(dot(VIEW,n),0.,1.);
	float gloss=max(0.,dot(reflect(-VIEW,n),normalize(vec3(.3,.7,.48))));
	float light=.78+.18*max(0.,n.y)+.12*smoothstep(.8,.95,UV.x);
	ALBEDO=dye*light+vec3(.13,.14,.17)*(gloss*gloss*gloss+rim*rim*.67);
}
