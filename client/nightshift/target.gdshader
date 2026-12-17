shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
uniform vec4 tone : source_color = vec4(.59,.97,.98,1.);
uniform int kind = 0;
uniform float strength = .49;
uniform bool held = false;
void fragment(){
	vec2 q=UV*2.-1.;
	vec2 a=abs(q);
	float r=length(a);
	if(kind==1)r=pow(dot(a*a,a*a),.25);
	float mask=1.-smoothstep(.47,1.,r);
	if(kind==2)mask*=smoothstep(-.13,.16,-q.y-.67*a.x);
	float light=exp(-r*r*4.3);
	// A translucent blue body against pale paving and a small lit core
	// against shaded foliage. No outline or threshold on the rim.
	if(held){
		float pearl=exp(-r*r*15.);
		ALBEDO=mix(tone.rgb,vec3(.83,1.,.98),pearl*.86);
	}else{
		ALBEDO=mix(tone.rgb*.84,vec3(1.),light*.46);
	}
	ALPHA=mask*(.75+.25*light)*strength;
}
