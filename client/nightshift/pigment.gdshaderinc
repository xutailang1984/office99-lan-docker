// glTF exports linear pigments. Compatibility lighting expects sRGB values.
// The style ramp uses the imported UV.x so one draw can hold cloth, enamel,
// brass and the edges of the luminous optics of a single animated piece.
// UV.y tags are stored inverted by the glTF importer. These offsets apply
// only to the character surface. Use per-actor time for deterministic replays.
uniform bool furniture=false;
uniform bool expressive=false;
uniform vec4 gesture=vec4(0.);
uniform float load_amount = 0.;
uniform float rod_scale = 0.;
uniform bool line_out = false;
uniform float hit_flash = 0.0;
uniform vec4 hit_color : source_color = vec4(1.0,0.74,0.60,1.0);
// x, y are angles in radians. z carries the fraction of lamp health.
uniform vec3 dial=vec3(0.,0.,-1.);
uniform float wear = 0.0;
uniform vec4 trim : source_color = vec4(1.0);
uniform float accent_swap = 0.0;
uniform float contour = 0.14;
varying vec3 ink;
uniform float tile_pitch=.048;
varying vec3 cell_pos;
#ifdef OFFICE_COVER
uniform vec3 focus;
varying vec3 focus_view;
#endif

// Use the actual face plane, independent of the stylised lighting normals.
// Lines and palette variation fade before cells become subpixel.
float grain(vec3 pos){
	vec3 plane=abs(cross(dFdx(pos),dFdy(pos)));
	vec2 p=plane.x>max(plane.y,plane.z)?pos.yz:(plane.y>plane.z?pos.xz:pos.xy);
	vec2 span=max(vec2(.0002),fwidth(p));
	vec2 edge=abs(fract(p+.5)-.5);
	vec2 line=1.-smoothstep(.018-span*.56,.018+span*.56,edge);
	vec3 q=fract(vec3(floor(p).xyx)*vec3(.1031,.1030,.0973));
	q+=dot(q,q.yzx+33.33);
	float swatch=fract((q.x+q.y)*q.z)-.5;
	float visible=1.-smoothstep(.105,.51,max(span.x,span.y));
	return (swatch*.054-max(line.x,line.y)*.117)*visible;
}


void vertex(){
	cell_pos=VERTEX/tile_pitch;
#ifdef OFFICE_COVER
	focus_view=(VIEW_MATRIX*vec4(focus,1.)).xyz;
#endif
	if(expressive){
		float tag=UV.y;
		float t=gesture.x;
		float speed=gesture.y;
		float effort=gesture.z;
		float hit=gesture.w;
		if(tag>.872 && tag<.939){
			float close=1.-smoothstep(.025,.098,abs(mod(t,3.71)-2.03));
			float blink=max(close,hit*.97);
			VERTEX.y=mix(VERTEX.y,-.016,blink*.92);
			VERTEX.z-=blink*.002;
		}else if(tag>.794 && tag<.86){
			VERTEX.y+=.006*sin(t*2.56)-effort*(.023-abs(VERTEX.x)*.172)+.013*hit;
		}else if(tag>.732 && tag<.768){
			VERTEX.y+=abs(VERTEX.x)*(.151-.301*effort-.32*hit)+.004*sin(t*2.56);
		}else if(tag>.63 && tag<.69){
			float follow=smoothstep(.13,.68,.144-VERTEX.y);
			VERTEX.z+=follow*(.051*sin(t*3.05)+.15*speed-.13*effort);
			VERTEX.x+=follow*(sin(t*2.8)*.033+sin(t*10.)*.075*speed);
		}else if(tag>.25 && tag<.31){
			float tail=smoothstep(.13,.91,-VERTEX.y);
			VERTEX.z+=tail*(.034*sin(t*3.12+VERTEX.x*4.)+.19*speed+.12*effort);
			VERTEX.x+=tail*(.055*speed*sin(t*10.57+VERTEX.z)+.081*effort*sign(VERTEX.x));
		}
	}
	if(rod_scale>0.0){
		float h=max(VERTEX.y*rod_scale-.30,0.);
		VERTEX.z-=h*h*load_amount*.22/rod_scale;
		NORMAL.y+=h*load_amount*.44*NORMAL.z;
		NORMAL=normalize(NORMAL);
	}
	if(dial.z>=0. && UV.y>.80){
		float a=UV.y>.86?dial.x:dial.y;
		// Each face points along a local cardinal axis. Lens-facing right is
		// perpendicular to the normal even when the whole building rotates.
		vec3 n=abs(VERTEX.x)>abs(VERTEX.z)?vec3(sign(VERTEX.x),0.,0.):vec3(0.,0.,sign(VERTEX.z));
		vec3 right=vec3(n.z,0.,-n.x);
		vec3 pivot=vec3(0.,1.73,0.);
		mat2 spin=mat2(vec2(cos(a),-sin(a)),vec2(sin(a),cos(a)));
		vec2 hand=spin*vec2(dot(VERTEX,right),VERTEX.y-pivot.y);
		vec2 norm=spin*vec2(dot(NORMAL,right),NORMAL.y);
		VERTEX=pivot+n*dot(VERTEX,n)+hand.x*right+vec3(0.,hand.y,0.);
		NORMAL=normalize(n*dot(NORMAL,n)+norm.x*right+vec3(0.,norm.y,0.));
	}
	ink = max(COLOR.rgb, vec3(0.0));
	if (OUTPUT_IS_SRGB && !furniture && UV.x > .001) ink = max(1.055 * pow(ink,vec3(0.416667))-0.055,vec3(0.0));
	if(dial.z>=0. && UV.y>.501 && UV.y<.74){
		float step_id=round((.718-UV.y)/.027);
		vec3 on=dial.z<=.2?vec3(1.,.127,.16):dial.z<=.5?vec3(1.,.58,.1):ink;
		ink=dial.z*9.>step_id?on:vec3(.035,.089,.14);
	}

}

void fragment() {
	#ifdef OFFICE_COVER
	// View-space metres preserve a small feathered opening around the
	// actor at any zoom. Ground behind them and both edges remain solid.
	vec3 rel=VERTEX-focus_view;
	float aperture=length(rel.xy/vec2(1.59,1.95));
	ALPHA=1.-.94*(1.-smoothstep(.69,1.23,aperture))*smoothstep(.12,.65,rel.z);
#endif
	vec3 n = normalize(NORMAL);
	float s = furniture ? .175 : UV.x;
	float enamel = smoothstep(0.18,0.51,s);
	float metal = smoothstep(0.51,0.67,s)*(1.0-smoothstep(0.68,0.79,s));
	float lamp = smoothstep(0.825,0.96,s);
	float edge = 1.0-max(0.0,dot(n,VIEW));
	float rim = edge*edge;
	vec3 base = ink;
	if (accent_swap > 0.5 && ink.b > ink.r*1.75 && ink.g > ink.r*1.65) base=mix(base,trim.rgb*max(.36,ink.b*1.55),.87);
	float reflection = normalize((INV_VIEW_MATRIX * vec4(reflect(-VIEW,n),0.)).xyz).y;
	float sheen = pow(max(0.0,1.0-abs(reflection-.36)*2.3),3.0);
	float shade = mix(.68,1.04,smoothstep(-.45,.55,reflection));
	base *= mix(1.0,shade,metal*.72);
	base *= 1.+grain(cell_pos)*(1.-lamp)*(.74+enamel*.36);
	base = mix(base,vec3(.23,.12,.16),wear*.28);
	base = mix(base,hit_color.rgb,hit_flash*(.19+.25*rim));
	ALBEDO=base*.87;
	METALLIC=metal*.18;
	ROUGHNESS=mix(.82,.43,enamel)-.069*metal;
	SPECULAR=mix(.16,.395,enamel);
	EMISSION=base*(.145+lamp*.92+sheen*metal*.32)+vec3(.53,.82,1.)*(rim*contour*(.55+enamel)+sheen*enamel*.058)+hit_flash*hit_color.rgb*.13;
}
