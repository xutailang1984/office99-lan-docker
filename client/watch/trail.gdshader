shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
// The unit quad spans two fixed world points. Expand across the projected
// segment in framebuffer pixels. Leave real surface depth testing enabled.
uniform float thickness = 2.0;
uniform float intensity = .9;
uniform float age = 0.;
uniform bool local_cue = false;
uniform vec3 core : source_color = vec3(1.,.97,.77);
uniform vec3 fringe : source_color = vec3(1.,.56,.16);
void vertex(){
	vec4 a=PROJECTION_MATRIX*MODELVIEW_MATRIX*vec4(-.5,0.,0.,1.);
	vec4 b=PROJECTION_MATRIX*MODELVIEW_MATRIX*vec4( .5,0.,0.,1.);
	vec2 axis=(b.xy/max(.001,b.w)-a.xy/max(.001,a.w))*VIEWPORT_SIZE;
	vec2 perp=length(axis)>.0001 ? normalize(vec2(-axis.y,axis.x)) : vec2(0.,1.);
	float head=1.-pow(1.-clamp(.38+age*.98,0.,1.),2.);
	// Keep magnified and close-contact effects short. In first person
	// show the last part of the real projection. A teammate's cue still
	// travels the full path but never stretches across the screen.
	float span=min(1.,VIEWPORT_SIZE.y*.44/max(.001,length(axis)));
	float tail=clamp(head-(.59-age*.49)*(local_cue?1.:span),0.,head);
	float pos=mix(tail,head,UV.x);
	if(local_cue)pos=1.-(1.-pos)*span;
	// Interpolate the displayed length, not metres. A distant endpoint would
	// otherwise collapse almost the whole cue into the first rendered frame.
	vec4 v=mix(a,b,pos*a.w/max(.0001,mix(b.w,a.w,pos)));
	v.xy+=perp*(UV.y-.5)*thickness*(.46+UV.x*.54)*v.w*2./VIEWPORT_SIZE;
	POSITION=v;
}
void fragment(){
	float d=abs(UV.y*2.-1.);
	float hot=1.-smoothstep(.18,.46,d);
	ALBEDO=mix(mix(fringe,core,hot),vec3(.105,.035,.009),smoothstep(.40,.77,d));
	ALPHA=intensity*(.70+.30*hot)*(1.-smoothstep(.62,1.,d))*smoothstep(0.,.43,UV.x)*(1.-smoothstep(.94,1.,UV.x))*(1.-smoothstep(.54,1.,age));
}
