shader_type sky;
uniform float noon : hint_range(0.,1.) = 1.;
float noise21(vec2 p){
	vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
	p3+=dot(p3,p3.yzx+33.33);
	return fract((p3.x+p3.y)*p3.z);
}
float puff(vec2 v){
	vec2 a=floor(v);
	vec2 t=fract(v);
	t=t*t*(3.0-2.0*t);
	return mix(mix(noise21(a),noise21(a+vec2(1.,0.)),t.x),mix(noise21(a+vec2(0.,1.)),noise21(a+1.),t.x),t.y);
}
void sky(){
	vec3 d=EYEDIR;
	float up=max(d.y,0.);
	float g=pow(up,.52);
	vec3 day=mix(vec3(.98,.85,.73),vec3(.155,.627,.98),smoothstep(.0,.55,g));
	day=mix(day,vec3(.16,.30,.82),smoothstep(.48,1.,g));
	vec3 night=mix(vec3(.57,.36,.68),vec3(.144,.153,.451),smoothstep(0.,.62,g));
	night=mix(night,vec3(.031,.056,.194),smoothstep(.49,1.,g));
	vec3 base=mix(night,day,noon);
	float sun=length(normalize(vec3(-.74,.40,-.58))-d);
	// Two planes give the cloud shelves a small, solid-looking underside.
	vec2 cover=d.xz/(.083+up)*vec2(1.,1.27);
	vec2 lo=floor(cover*8.)*.125;
	vec2 hi=floor(cover*8.24)*.125;
	float n=puff(lo*1.59)+.28*puff(lo*3.37);
	float n2=puff(hi*1.59)+.28*puff(hi*3.37);
	float sheet=step(.756,n);
	float cloud=max(sheet,step(.756,n2))*smoothstep(.057,.29,up);
	cloud*=.43+.57*smoothstep(.05,.29,sun);
	vec3 daylight=mix(vec3(1.,.891,.74),vec3(.876,.911,1.),sheet);
	daylight+=.07*smoothstep(.758,1.,n);
	vec3 clouds=mix(vec3(.37,.36,.67),daylight,noon);
	base=mix(base,clouds,(.34+noon*.54)*cloud);
	vec2 u=vec2(atan(d.x,d.z),asin(clamp(d.y,-1.,1.)))*48.;
	vec2 f=fract(u)-.5;
	float sparks=step(.956,noise21(floor(u)))*(1.-smoothstep(.015,.114,length(f)));
	base+=vec3(.61,.92,1.)*sparks*(1.-noon)*smoothstep(.11,.27,up);
	base+=vec3(.98,.68,.33)*(.30*exp(-sun*6.)+.17*exp(-sun*12.));
	vec3 light=normalize(vec3(-.74,.40,-.58));
	vec3 axis=normalize(vec3(light.z,0.,-light.x));
	vec2 disk=vec2(dot(axis,d),dot(cross(axis,light),d));
	float stamp=length(floor(disk*113.+.5)/113.);
	COLOR=mix(base,vec3(1.,.975,.802),step(stamp,.079)*step(sun,.2));
}
