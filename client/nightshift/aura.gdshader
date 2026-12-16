shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
uniform vec4 tint : source_color = vec4(.35,.65,1.,1.);
uniform int mode=0;
uniform float phase=0.;
varying float h;
void vertex(){
	h=UV.y;
	float drift=TIME*.81+UV.x*6.283185;
	VERTEX.y*=.84+.13*sin(drift*3.)+.06*sin(2.*drift-TIME);
}
void fragment(){
	float u=UV.x;
	float t=TIME;
	float v=clamp(h,0.,1.);
	float a=6.283185*u;
	float beam=pow(max(.0,.51+.49*cos(a*12.+t*1.8)),13.);
	float shiver=.53+.47*cos(a*4.-t*.54);
	float weight=pow(1.-v,3.7)*(.32+shiver*.29)+pow(1.-v,1.84)*beam*.37;
	float band=abs(v-.093-.038*cos(a*6.+t*1.5));
	float rim=1.-smoothstep(.003,.019,band);
	vec2 tile=vec2(fract(u*23.-t*.085)-.5,fract(v*.728-t*.37+floor(u*23.-t*.085)*.618)-.5);
	vec2 q=abs(tile)*vec2(.67,1.);
	float shape=mix(max(q.x,q.y),max(q.x,q.y)*.32+min(q.x,q.y)*.83,step(.68,fract(floor(u*23.-t*.085)*.618)));
	float flare=1.-smoothstep(.039,.056,shape);
	float op=1.-smoothstep(.42,.99,v);
	ALBEDO=tint.rgb+vec3(.35,.2,.08)*beam+vec3(.85,.68,.333)*flare;
	ALPHA=clamp(weight+op*(.54*rim+.86*flare),.0,1.);
}
