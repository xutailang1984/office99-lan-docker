shader_type spatial;
render_mode unshaded, shadows_disabled, fog_disabled, cull_disabled, depth_draw_never;
uniform int kind=0;
uniform vec4 tone : source_color = vec4(1.,.91,.46,1.);
uniform vec2 metres=vec2(1.);
float gap(float x,float around,float wide) {
	float feather=clamp(.63*fwidth(x),.003,.117);
	return 1.-smoothstep(wide-feather,wide+feather,abs(x-around));
}
void fragment(){
	// Ground footprint and highlighted rim end on the game radius. Soft outer
	// contrast is on the interior so the UI never marks an extra hit band.
	vec2 u=UV*2.-1.;
	float r=length(u);
	float phase=TIME*1.14;
	float ticks=0.;
	float dots=0.;
	float inner=0.;
	float d=0.;
	if(kind==1){
		vec2 q=vec2(abs(u.x)*metres.x,-u.y*metres.y);
		d=min(metres.y-abs(q.y),metres.x-q.x);
		float flow=fract((q.y+metres.y+q.x*.74)*.48-phase);
		ticks=gap(flow,.68,.098)*step(q.x,min(.38,metres.x*.59));
		dots=gap(q.x,metres.x*.65,.031)*step(.67,fract(q.y*.79));
		inner=gap(q.y+q.x*.94,metres.y-.56,.093);
	}else{
		d=(1.-r)*metres.x;
		float angle=atan(u.y,u.x+.0001);
		float spokes=abs(cos(2.*angle));
		ticks=step(.49,fract(angle*2.546479+phase*.236))*gap(d,.344,.045);
		dots=gap(d,.402,.21)*step(.988,spokes);
		inner=gap(r*metres.x,.227,.061);
		if(kind==2){
			float sector=-.5*abs(u.x)-u.y*.8660254;
			d=min(d,sector*metres.x);
			ticks+=gap(fract(d*.5+phase*.677),.93,.02)*.26;
		}
	}
	float width=min(.116,metres.x*.146);
	float mask=smoothstep(-.003,.062,d);
	float outline=gap(d,width,width);
	float ink=gap(d,width*1.92,width*1.92);
	float high=clamp(max(outline,ticks+dots+inner),0.,1.);
	vec3 base=vec3(.04,.137,.271);
	ALBEDO=mix(base,mix(tone.rgb,vec3(1.),outline*.37),high);
	ALPHA=mask*clamp(.184+ink*.516+high*.929,0.,1.);
}
