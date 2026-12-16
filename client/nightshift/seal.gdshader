shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
// The visible area never expands or contracts with the animated ornaments.
// mode 0 projection, 1 tea, 2 tape, 3 spill, 4 focus, 5 flash, 6 gears,
// 7/8 sonic and sweeping sectors, 9 cast warning, 10 stamped paper, 11 slam.
uniform int mode=0;
uniform vec4 edge : source_color = vec4(.35,1.,1.,1.);
uniform vec4 accent : source_color = vec4(.38,.12,1.,1.);
uniform bool hostile=false;
uniform bool simple=false;
uniform float age=0.;
uniform float phase=0.;
float beam(float x,float w){
	float aa=max(.0015,min(.041,.66*fwidth(x)));
	return 1.-smoothstep(w-aa,w+aa,abs(x));
}
float star(vec2 p,float r){
	vec2 t=abs(p);
	float v=max(t.x,t.y)*.25+min(t.x,t.y)*.83;
	return 1.-smoothstep(r*.25-.004,r*.25+.004,v);
}
float rect(vec2 v,vec2 size){
	vec2 p=abs(v)-size;
	return length(max(p,0.))+min(max(p.x,p.y),0.);
}
void fragment(){
	vec2 p=UV*2.-1.;
	float r=length(p);
	float aa=clamp(fwidth(r),.003,.047);
	float limit=1.-smoothstep(.999-aa*.73,1.+aa*.27,r);
	float t=TIME;
	float a=atan(p.y,p.x+.00001);
	float u=(a+3.141593)*.15915494;
	float wedge=1.;
	float thin=0.;
	if(mode==7 || mode==8){
		float l=abs(p.x)*.5+p.y*.8660254;
		wedge=1.-smoothstep(-aa,aa,l);
		thin=beam(l,.016);
	}
	// Edge falls entirely inside the circle. Timer and micro motifs stay inside.
	float outer=beam(r-(hostile?.968:.979),hostile?.031:.021);
	float pearl=beam(r-.933,.008);
	float dots=step(.72,fract(u*36.+t*.164))*beam(r-.882,.028);
	float h=fract(t*.52);
	float trace=beam(r-(.15+.75*h),.022)*(1.-h);
	float pulse=.5+.5*sin(t*2.94);
	float pattern=0.;
	float gold=0.;
	float body=.208+.133*r;
	float light=.06;
	float div=0.;
	vec3 ink=accent.rgb;
	vec3 dark=mix(ink*.50,vec3(.056,.028,.182),.38);
	if(mode==0){
		// Actual strong zone is 60 percent. Never pulse this boundary.
		div=beam(r-.60,.016)*step(.204,fract(16.*u+.04));
		body+=.196*(1.-smoothstep(.59,.61,r));
		float lobe=cos(a*4.+t*.38);
		float orbit=.69+.056*lobe;
		gold=beam(r-orbit,.006)+.5*beam(r-.773+.046*lobe,.006);
		float b=fract(u*8.+t*.061)-.5;
		gold+=star(vec2(b*.528,r-.785),.097);
		float spokes=(.5+.5*cos(a*8.+t*.63));
		light+=.17*spokes*max(0.,1.-abs(r-.46)*2.);
		pattern=star(p,.388)*.74+beam(rect(p,vec2(.39,.272)),.012)*step(.49,max(abs(p.x)*1.67,abs(p.y)*2.64));
		pattern+=beam(r-.465,.009)*step(.43,fract(u*12.-t*.12));
		light+=.27*max(0.,1.-abs(r-.60)*7.)+.17*trace;
	}else if(mode==1){
		pattern=max(beam(rect(p,vec2(.298,.081)),.023),beam(rect(p,vec2(.081,.298)),.023));
		pattern+=beam(r-.566-.179*cos(a*5.+t*.69),.024);
		gold=star(vec2(.58*(fract(u*5.+t*.11)-.5),r-.676),.13);
		light+=.17*trace;
	}else if(mode==2 || mode==3){
		float slant=p.x+p.y*.37;
		pattern=beam(fract(slant*3.-t*.29)-.5,.123)*beam(r-.788,.091);
		if(mode==2)pattern+=max(beam(p.x+p.y,.069),beam(p.x-p.y,.069))*step(r,.48);
		else pattern+=beam(r-.42+.128*cos(a*3.+t*1.9),.037)+beam(r-.193,.039);
		dots*=.23;
	}else if(mode==4){
		pattern=beam(rect(p,vec2(.59)),.037)*step(.36,min(abs(p.x),abs(p.y)));
		gold=star(p,.41);
	}else if(mode==6 || mode==11){
		pattern=beam(r-.701,.079)+beam(r-.808,.11)*step(.62,fract(u*12.+t*.392));
		pattern+=star(p,.46);
		dots=0.;
	}else if(mode==7 || mode==8){
		pattern=beam(r-.39,.029)+beam(r-.73,.019)+thin;
		if(mode==8)pattern+=step(.71,fract(u*30.))*beam(r-.66,.177);
	}else if(mode==9){
		pattern=beam(r-phase*.96,.024)+beam(r-.863,.053)*step(.68,fract(u*16.-t*.53));
		body=.15+phase*.23;
		light+=.2*phase;
	}else if(mode==10){
		pattern=beam(rect(p,vec2(.552)),.078)+star(p,.446);
	}else{
		pattern=star(p,.57)+beam(r-.725,.039)*step(.18,fract(u*8.+t*.23));
		gold=step(.36,fract(u*12.))*beam(r-.514,.163);
	}
	if(mode>=4 && mode!=9){
		float wave=clamp(phase*1.57,0.,1.);
		light+=.49*(1.-phase)+.35*beam(r-wave*.923,.055);
		body+=.29*(1.-phase);
	}
	if(hostile){
		// Inward chevrons supplement color for enemy warnings.
		float push=abs(fract(u*12.)-.5);
		dots=max(dots,beam(r-(.791+.279*push),.029)*step(push,.33));
	}
	if(simple){gold*=.47;dots*=.72;trace*=.36;}
	float m=clamp(outer+pearl*.59+dots*.9,0.,1.);
	light+=.25*pulse*max(0.,1.-abs(r-.942)*6.);
	vec3 c=mix(dark,ink,.316+r*.44)+ink*(light+trace*.37);
	c=mix(c,vec3(1.,.843,.463),clamp(gold,0.,1.));
	c=mix(c,vec3(.881,.884,1.),clamp(pattern+div,0.,1.));
	c=mix(c,edge.rgb*(1.25+pulse*.24),m);
	c+=vec3(.31,.46,.63)*outer*.72;
	float weight=max(max(m,div),max(pattern*.89,gold*.93));
	ALBEDO=c;
	ALPHA=(1.-age)*limit*wedge*clamp(max(weight,body+light*.42),0.,.965);
}
