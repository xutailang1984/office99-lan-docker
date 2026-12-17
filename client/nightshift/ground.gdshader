shader_type spatial;
render_mode diffuse_lambert, specular_disabled;
uniform int mode=0;
uniform float noon=1.;
uniform bool simple=false;
varying vec3 wp;
varying vec2 loc;
uniform vec2 extent=vec2(1.);
float hash(vec2 p){
	vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
	p3+=dot(p3,p3.yzx+33.33);
	return fract((p3.x+p3.y)*p3.z);
}
float field(vec2 p){
	vec2 u=fract(p);
	u=u*u*(3.-2.*u);
	vec2 b=floor(p);
	return mix(mix(hash(b),hash(b+vec2(1.,0.)),u.x),mix(hash(b+vec2(0.,1.)),hash(b+1.),u.x),u.y);
}
float band(float x,float center,float w){
	float aa=clamp(fwidth(x)*.75,.0005,.55);
	return 1.-smoothstep(w-aa,w+aa,abs(x-center));
}
float checkers(vec2 p){
	vec2 span=fwidth(p);
	vec2 e=abs(fract(p+.5)-.5);
	vec2 edge=1.-smoothstep(.026-.58*span,.026+.58*span,e);
	float fade=1.-smoothstep(.14,.584,max(span.x,span.y));
	return (hash(floor(p))*.095-.041-.211*max(edge.x,edge.y))*fade;
}
void vertex(){
	wp=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;
	loc=UV*extent;
}
void fragment(){
	vec2 p=wp.xz;
	vec3 c=vec3(.12,.34,.41);
	vec3 glow=vec3(0.);
	vec2 block=(floor(p*3.5)+.5)/3.5;
	float a=field(block*.142);
	float b=hash(floor(p*2.1));
	if(mode==0 || mode==2){
		// Tiled islands of painted grass with scattered flat flower leaves.
		c=mode==0 ? mix(vec3(.098,.49,.40),vec3(.567,.798,.38),a) : mix(vec3(.076,.291,.31),vec3(.213,.544,.397),a);
		if(!simple){
			float clouds=field(p*.061+vec2(79.,41.));
			c*=.85+.20*clouds+.075*b;
			vec2 v=p*1.6;
			vec2 piece=fract(v)-.5;
			float blades=step(.704,hash(floor(v)))*(1.-smoothstep(.08,.188,max(abs(piece.x)*.77,abs(piece.y)*1.7)));
			c+=vec3(.035,.09,.023)*blades;
			c*=.904+.102*smoothstep(.34,.57,field(block*.42))+.069*(hash(floor(p*3.5))-.5);
		}
		if(mode==0) c=mix(vec3(.79,.591,.384)*(.922+.135*b),c,smoothstep(1.4,4.89,wp.y));
	}
	if(mode==1){
		// Tiled punch-clock plaza. Keep the actual four original spawn pads.
		vec2 tile=abs(fract(p/1.50)-.5)*2.;
		float t=max(tile.x,tile.y);
		float joint=smoothstep(.973,1.,t);
		float shade=hash(floor(p/1.5));
		float r=length(p);
		float banding=abs(max(abs(p.x),abs(p.y)));
		c=mix(vec3(.22,.36,.49),vec3(.36,.565,.64),shade);
		c=mix(c,vec3(.17,.255,.39),smoothstep(4.3,4.35,banding));
		c=mix(c,vec3(.158,.247,.356),1.-smoothstep(2.29,2.31,r));
		c*=1.-joint*.52;
		c*=1.+checkers(p*4.);
		c+=.10*band(t,.966,.008);
		float trim=band(banding,4.52,.035)+band(banding,5.03,.017)+band(r,2.32,.031);
		c=mix(c,vec3(.94,.61,.235),trim);
		float arc=band(r,2.47,.037)*step(.21,fract(atan(p.y,p.x)*5.093));
		glow+=vec3(.18,1.,.912)*arc*.72;
		float d=length(p-vec2(3.5,2.16)*sign(p));
		c*=.67+.33*smoothstep(1.51,2.21,banding);
		c*=.71+.29*(1.-smoothstep(5.18,5.935,banding));
		c*=.66+.34*smoothstep(.32,1.38,d);
	}
	if(mode==7){
		float d=max(abs(p.x),abs(p.y))-150.;
		float w=field(p*.075+TIME*.028);
		c=mix(vec3(.086,.128,.283),vec3(.144,.394,.555),w);
		c*=1.-.22*smoothstep(4.,24.,d);
		vec2 stars=(fract(p*.42)-.5)*2.;
		glow+=vec3(.37,.533,.958)*step(.86,hash(floor(p*.42)))*(1.-smoothstep(.05,.13,length(stars)));
	}
	if(mode==9){
		float x=abs(UV.x-.5)*extent.x;
		float y=loc.y;
		float border=.5*extent.x-x;
		float tile=hash(vec2(floor(y/1.7),floor(loc.x*1.21)));
		c=mix(vec3(.422,.526,.569),vec3(.702,.731,.742),tile*.6+.22*a);
		c=mix(c,vec3(.229,.345,.409),1.-smoothstep(.163,.183,border));
		float seam=band(fract(y/1.7),.5,.009);
		c*=1.-seam*.272;
		c=mix(c,vec3(.91,.682,.396),band(border,.126,.024));
		float line=band(border,.058,.017)*step(.67,fract(y*.7));
		float point=mod(y+x*.68,8.2);
		float arrow=(band(point,4.85,.109)+band(point,4.405,.109))*(1.-smoothstep(.46,.51,x));
		float pin=band(border,.294,.061)*step(.59,fract(y*.595));
		c=mix(c,vec3(.983,.899,.55),.89*arrow);
		glow+=vec3(.127,.103,.04)*arrow+vec3(.152,.522,.513)*(line+pin*.81);
	}
	if(mode>=10){
		vec2 u=loc-extent*.5;
		float a1=max(abs(u.x),abs(u.y));
		float r=max(a1,(abs(u.x)+abs(u.y))*.677);
		if(r>9.98)discard;
		vec3 accent=mode==10?vec3(.217,.999,.783):mode==11?vec3(.996,.304,.243):vec3(1.,.657,.236);
		vec2 t=loc/2.5;
		vec2 e=abs(fract(t)-.5)*2.;
		float v=max(e.x,e.y);
		c=mode==10 ? vec3(.281,.473,.545) : mode==11 ? vec3(.333,.333,.419) : vec3(.457,.346,.306);
		c*=.845+.307*hash(floor(t));
		c*=1.-.255*band(v,1.,.013);
		c+=.048*band(v,.954,.022);
		float tape=step(.5,fract((u.x+u.y)*1.12));
		c=mix(c,vec3(.109,.183,.276),smoothstep(8.57,8.653,r));
		c=mix(c,accent,clamp(band(r,9.72,.065)+band(r,8.83,.04)+band(r,9.28,.189)*tape,0.,1.));
		if(mode==10) c=mix(c,vec3(.774,.852,.769),.71*band(v,.782,.011)*step(.69,min(e.x,e.y)));
		if(mode==11) c=mix(c,accent,.68*band(fract((u.x+u.y)*.11),.5,.015)*band(r,7.71,.72));
		if(mode==12) c=mix(c,accent,.54*band(abs(u.x),6.72,.059)*step(.36,fract(u.y*.66)));
		glow=accent*band(r,8.83,.061)*.26;
	}
	if(mode>=6 && mode!=7)c*=1.+checkers(loc*2.4)*.79;
	ALBEDO=c*.86;
	ROUGHNESS=.88;
	EMISSION=glow+c*.125;
}
