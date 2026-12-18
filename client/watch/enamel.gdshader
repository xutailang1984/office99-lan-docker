shader_type spatial;
render_mode cull_back, diffuse_burley, specular_schlick_ggx;
// glTF exports linear pigments. Compatibility lighting expects sRGB values.
// The style ramp uses the imported UV.x so one draw can hold cloth, enamel,
// brass and the edges of the luminous optics of a single animated piece.
// UV.y tags are stored inverted by the glTF importer. These offsets apply
// only to the character surface. Use per-actor time for deterministic replays.
uniform bool hand=false;
uniform bool uniform_cloth=false;
uniform vec4 gesture=vec4(0.);
uniform float tile_pitch=.08;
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
uniform float contour = .055;
varying vec3 ink;
varying vec3 world_normal;
void vertex(){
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
		vec2 needle=spin*vec2(dot(VERTEX,right),VERTEX.y-pivot.y);
		vec2 norm=spin*vec2(dot(NORMAL,right),NORMAL.y);
		VERTEX=pivot+n*dot(VERTEX,n)+needle.x*right+vec3(0.,needle.y,0.);
		NORMAL=normalize(n*dot(NORMAL,n)+norm.x*right+vec3(0.,norm.y,0.));
	}
	world_normal = MODEL_NORMAL_MATRIX * NORMAL;
	ink = max(COLOR.rgb, vec3(0.0));
	if (OUTPUT_IS_SRGB && UV.x > .001) ink = max(1.055 * pow(ink,vec3(0.416667))-0.055,vec3(0.0));
	if(dial.z>=0. && UV.y>.501 && UV.y<.74){
		float step_id=round((.718-UV.y)/.027);
		vec3 on=dial.z<=.2?vec3(1.,.127,.16):dial.z<=.5?vec3(1.,.58,.1):ink;
		ink=dial.z*9.>step_id?on:vec3(.035,.089,.14);
	}

}

// The silhouette, small cuts and contact shadows are baked from real blocks.
// Broad sky bounce on horizontal faces and a warm lower rim keep silhouettes
// legible through both fog and the cool half of the day cycle.
void fragment(){
	vec3 n = normalize(NORMAL);
	vec3 w = normalize(world_normal);
	float glaze = smoothstep(.20,.40,UV.x);
	float brass = smoothstep(.50,.63,UV.x)*(1.-smoothstep(.67,.8,UV.x));
	float light = smoothstep(.79,.95,UV.x);
	float rim = 1.-max(0.,dot(n,VIEW));
	float sky = clamp(.50+.5*w.y,0.,1.);
	float side = dot(w,vec3(.04,0.,-.054));
	vec3 base = ink * (mix(.86,1.02,sky)+side);
	base = mix(base,base*vec3(.78,.68,.65),wear);
	vec3 fresnel = vec3(.44,.79,1.)*rim*rim*contour*(.65+glaze);
	vec3 reflection = (INV_VIEW_MATRIX*vec4(reflect(-VIEW,n),0.)).xyz;
	float glaze_band = smoothstep(.18,.45,reflection.y)*(1.-smoothstep(.48,.81,reflection.y));
	float distance_fade = 1.-smoothstep(4.,27.,length(VERTEX));
	float sparkle = (glaze*.036+brass*.116)*glaze_band*distance_fade;
	base = mix(base,hit_color.rgb,hit_flash*(.14+.22*rim*rim+.12*brass));
	if(uniform_cloth){
		// Diffuse eye-level fill for faces in front of the bright clock.
		base*=1.05;
		fresnel+=ink*(.13+sky*.05)+vec3(.10,.134,.17)*rim*rim*.5;
	}
	ALBEDO = base*.88;
	METALLIC = brass*.20;
	ROUGHNESS = mix(.89,.54,glaze)-brass*.088;
	SPECULAR = mix(.06,.24,glaze);
	EMISSION = base*((hand?.235:.19)+light*.91+sparkle)+fresnel+vec3(.99,.78,.49)*sparkle*.38+hit_flash*hit_color.rgb*(.088+.24*rim*rim+.09*glaze);
}
