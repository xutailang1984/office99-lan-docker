shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled, shadows_disabled;
uniform vec4 tint:source_color=vec4(.59,.56,1.,1.);
uniform bool simple=false;
float rnd(vec2 p){
	vec3 v=fract(vec3(p.xyx)*.1031);
	v+=dot(v,v.yzx+33.33);
	return fract((v.x+v.y)*v.z);
}
void vertex(){
	if (CLIP_SPACE_FAR==0.) POSITION=vec4(VERTEX.xy,.0001,1.);
	else POSITION=vec4(VERTEX.xy,-.9999,1.);
}
void fragment(){
	vec2 p=(SCREEN_UV-vec2(.5,.418))*vec2(VIEWPORT_SIZE.x/VIEWPORT_SIZE.y,1.);
	float d=length(p*vec2(1.,.79));
	vec3 bg=mix(vec3(.053,.09,.195),vec3(.083,.192,.325),1.-smoothstep(0.,.92,d));
	vec3 ink=mix(tint.rgb,vec3(.112,.71,1.),.25);
	bg+=ink*(.094+.24*(1.-smoothstep(.021,.52,d)))*exp(-1.6*d);
	vec2 cell=floor(vec2(p.x+p.y,p.y-p.x)*6.);
	bg+=ink*.046*(rnd(cell)-.45)*smoothstep(.12,.58,d);
	if(!simple){
		vec2 u=p*8.+vec2(0.,TIME*.07);
		float v=rnd(floor(u));
		vec2 k=abs(fract(u)-.5+(vec2(v,fract(v*147.))-.5)*.62);
		float sparkle=1.-smoothstep(.032,.058,max(k.x,k.y)*.48+min(k.x,k.y)*1.34);
		bg+=mix(ink,vec3(1.,.86,.626),v)*sparkle*step(.814,v)*(.43+.32*sin(v*100.+TIME*1.4));
	}
	bg*=1.-.42*smoothstep(.23,.6,p.y);
	ALBEDO=bg;
}
