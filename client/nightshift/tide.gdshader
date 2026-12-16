shader_type spatial;
render_mode unshaded, cull_disabled, shadows_disabled;
uniform vec4 sea_color:source_color=vec4(.18,.557,.635,1.);
uniform bool simple=false;
varying vec2 sea;
void vertex(){sea=(MODEL_MATRIX*vec4(VERTEX,1.0)).xz;}
float h(vec2 p){
	vec3 q=fract(vec3(p.xyx)*.1031);
	q+=dot(q,q.yzx+33.33);
	return fract((q.x+q.y)*q.z);
}
float field(vec2 p){
	vec2 f=fract(p);
	f=f*f*(3.-2.*f);
	vec2 i=floor(p);
	return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
}
void fragment(){
	vec2 span=fwidth(sea*7.);
	float near_cells=1.-smoothstep(.35,1.57,max(span.x,span.y));
	vec2 cells=floor(sea*7.);
	vec2 p=(cells+.5)/7.*vec2(.61,1.32);
	float t=TIME*.319;
	float a=field(p*.295+t*.38);
	float n=field(vec2(p.x*.41,p.y)*.82+vec2(a*1.42,t));
	float ref=pow(1.-abs(dot(NORMAL,VIEW)),4.2);
	float line=1.-smoothstep(.004,.048,abs(n-.767));
	vec3 color=sea_color.rgb*(.721+a*.426)+vec3(.0,.13,.173)*n;
	if(!simple){
		float scallop=field(p.yx*1.07+vec2(t,-t*.52)+a*.51);
		color+=vec3(.17,.53,.417)*smoothstep(.33,.97,scallop)*n;
		line*=.51+.41*scallop;
	}
	vec2 fleck=floor(sea*vec2(1.75,7.));
	line+=step(.929,h(fleck))*(.25+.23*sin(TIME*2.32+fleck.y));
	color=mix(color,vec3(.53,.72,.869),ref*.76);
	color=mix(sea_color.rgb*vec3(.82,1.08,1.15)+vec3(.04,.07,.077)*a,color,.34+.66*near_cells);
	ALBEDO=color+vec3(.49,.922,1.)*line*(.084+.631*near_cells);
}
