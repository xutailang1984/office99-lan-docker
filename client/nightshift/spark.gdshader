shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled;
uniform vec4 tint : source_color=vec4(1.,.7,.2,1.);
uniform float phase=0.;
uniform float chip_size=1.;
void vertex(){
	// UV is the billboard corner. VERTEX holds the launch vector and UV2
	// carries a seed. No extra nodes for individual sparks.
	vec3 point=VERTEX*phase*(1.42-.42*phase);
	point.y+=phase*(.59-phase*.57);
	vec4 origin=MODELVIEW_MATRIX*vec4(point,1.);
	float s=chip_size*(.081+UV2.x*.143)*(.4+.6*sin(phase*3.14159));
	origin.xy+=(UV*2.-1.)*s;
	POSITION=PROJECTION_MATRIX*origin;
}
void fragment(){
	vec2 p=abs(UV*2.-1.);
	float d=length(p);
	float ray=max(p.x,p.y)*.19+min(p.x,p.y)*.69;
	float cross_light=1.-smoothstep(.127,.162,ray);
	// A mix of small magic chips and four-point glints. Shared batch.
	if(UV2.x>.47){
		float size=.49+.066*UV2.x;
		cross_light=1.-smoothstep(size-.023,size+.023,max(p.x,p.y));
	}
	float soft=exp(-d*d*5.);
	float flame=(cross_light+soft*.53)*(1.-smoothstep(.48,1.,phase));
	ALBEDO=tint.rgb*(.66+soft*.46)+vec3(.51,.46,.33)*cross_light;
	ALPHA=flame*min(1.,chip_size+.22);
}
