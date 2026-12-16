shader_type spatial;
render_mode diffuse_lambert, specular_disabled;
uniform int mode=0;
uniform float noon=1.;
uniform float beacon=0.;
uniform bool simple=false;
uniform vec2 extent=vec2(1.);
varying vec3 wp;
varying vec2 loc;
varying vec3 slope;
uniform float tide = 0.;
uniform sampler2D routes : filter_linear_mipmap_anisotropic,repeat_disable;
void vertex(){
	wp=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;
	loc=UV*extent;
	slope = NORMAL;
}
float hash(vec2 p){
	vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
	v+=dot(v,v.yzx+33.33);
	return fract((v.x+v.y)*v.z);
}
float fade(vec2 p){
	vec2 span=fwidth(p);
	return 1.-smoothstep(.11,.58,max(span.x,span.y));
}
float tiles(vec2 v){
	vec2 a=abs(fract(v+.5)-.5);
	vec2 span=fwidth(v);
	vec2 joint=1.-smoothstep(.012-span*.6,.012+span*.6,a);
	return ((hash(floor(v))-.5)*.063-max(joint.x,joint.y)*.081)*fade(v);
}
float glow(vec2 q,float r){
	float f=clamp(1.-dot(q,q)/(r*r),0.,1.);
	return f*f;
}
void fragment(){
	vec2 p=wp.xz;
	vec3 col=vec3(.34,.58,.46);
	vec3 lit=vec3(0.);
	if(mode==0){
		// Sparse square highlights on larger, quiet swathes of turf.
		vec2 l=floor(p*2.)*.5;
		float m=.50+.17*cos(l.x*.28+l.y*.18)+.13*sin(l.y*.61-l.x*.32)+.20*hash(floor(l*.85));
		col=mix(vec3(.20,.56,.47),vec3(.67,.82,.48),m);
		col*=.79+.153*smoothstep(1.,4.8,wp.y)+.077*(hash(l)-.5)*fade(p*2.);
		float beach=1.-smoothstep(.16,1.1,wp.y);
		col=mix(col,vec3(.89,.75,.54),beach);
		if(!simple){
			vec2 u=p*5.;
			float flower=step(.959,hash(floor(u)))*fade(u);
			col+=flower*vec3(.083,.069,.012);
		}
		vec4 street=texture(routes,p/192.+.5);
		float path=street.a*smoothstep(.68,.96,wp.y);
		float belt=step(street.b,street.r-.31);
		vec3 stone=street.rgb;
		stone+=tiles(p*vec2(1.22,1.28)+vec2(.13,.0))*.81;
		col=mix(col,stone*.953,path);
		lit=stone*path*(.084+belt*.71+(.39-.28*noon)*step(.18,abs(stone.g-stone.r)));
		// Warm spill from the south vestibule. These pools stay on the same
		// triangles as the path when the player walks or crouches.
		vec2 vestibule=vec2((p.x-1.5)*1.26,(p.y-6.15)*.81);
		float pool=glow(vestibule,3.35);
		float steps=glow(vestibule+vec2(1.84,-.52),1.18)+glow(vestibule-vec2(1.84,.52),1.18);
		lit+=beacon*(pool*.34+steps*.49)*vec3(1.,.503,.112);
		// Cut stone tiers, damp moss and a foam lip on steep banks.
		// The shore is still the same triangular height field.
		if(slope.y<.82){
			vec2 u=vec2((abs(slope.x)>abs(slope.z)?p.y:p.x)*1.75,wp.y*2.43);
			u.x+=mod(floor(u.y),2.)*.5;
			float chip=hash(floor(u));
			vec3 face=mix(vec3(.204,.371,.449),vec3(.448,.622,.63),chip*.85);
			face+=tiles(u);
			float v=wp.y-tide;
			float moss=hash(floor(p*3.3));
			float wet=smoothstep(.06,.98,v+moss*.13);
			face=mix(vec3(.09,.41,.415)+face*.33,face,wet);
			face=mix(face,vec3(.31,.568,.376)+chip*.065,smoothstep(4.35,4.94,wp.y+moss*.46));
			if(wp.y>2.84 && wp.y<3.04)face=mix(face,vec3(.864,.712,.469),.55);
			col=face;
			lit=face*.134+vec3(.37,.69,.65)*(1.-smoothstep(.05,.19,abs(v)))*(.83+.24*moss);
		}
	}else if(mode==1){
		vec2 d=abs(p);
		float outer=max(d.x,d.y);
		vec2 v=p*1.35;
		col=mix(vec3(.36,.56,.65),vec3(.22,.39,.49),smoothstep(3.8,5.75,outer));
		// An inlaid entrance mat, four warm corners, a square service apron.
		float apron=1.-smoothstep(2.06,2.13,outer);
		col=mix(col,vec3(.22,.35,.45),apron);
		if(p.y>3.83&&abs(p.x-1.5)<1.24){
			col=vec3(.16,.49,.5);
			col+=vec3(.044,.064,.05)*step(.5,fract((p.y-3.83)*5.))*fade(p*5.);
		}
		col+=tiles(v);
		col*=.78+.22*smoothstep(1.42,2.25,outer);
		col*=1.-.29*smoothstep(5.15,5.95,outer);
		vec3 gold=vec3(.61,.32,.116);
		lit=gold*(.035+beacon)*(.93*glow(p,6.3)+.66*glow(d-vec2(3.6,2.15),2.9)+1.1*glow(p-vec2(1.5,6.),2.52));
		lit+=vec3(.95,.408,.066)*beacon*(.26*glow(d-vec2(1.5),1.19));
	}else if(mode==9){
		vec2 u=loc;
		float edge=min(u.x,extent.x-u.x);
		u.x+=mod(floor(u.y*1.33),2.)*.40;
		col=vec3(.684,.657,.544)+tiles(u*vec2(1.13,1.33));
		col=mix(vec3(.45,.556,.523),col,smoothstep(.055,.19,edge));
		if(edge<.13 && mod(floor(loc.y*2.),6.)==0.){
			col=vec3(.93,.74,.353);
			lit=vec3(.57,.38,.14)*(.8-.68*noon)*fade(loc);
		}
	}else{
		vec3 edge=mode==10?vec3(.125,.61,.586):(mode==11?vec3(.527,.458,.71):vec3(.825,.461,.287));
		float side=max(abs(loc.x-extent.x*.5),abs(loc.y-extent.y*.5));
		col=mix(vec3(.65,.715,.704),edge,.12+.64*smoothstep(8.7,9.,side));
		col+=tiles(p*1.1);
		vec2 station=abs(loc-vec2(10.));
		float apron=1.-smoothstep(3.1,3.18,side);
		vec2 bay=abs(station-vec2(5.7,4.2));
		float trim=step(bay.x,2.3)*step(bay.y,2.23)*step(1.96,max(bay.x,bay.y));
		float stud=step(.19,min(bay.x,bay.y))*step(1.6,min(bay.x,bay.y));
		col=mix(col,edge,.14*apron+trim*(.46+stud*.39)*fade(p*.38));
		lit=edge*(.086+trim*.135)*(1.-noon);
	}
	ALBEDO=col*.94;
	EMISSION=col*(.094+.041*noon)+lit;
}
