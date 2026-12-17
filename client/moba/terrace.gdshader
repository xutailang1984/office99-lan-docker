shader_type spatial;
render_mode diffuse_lambert, specular_disabled;
uniform sampler2D paint : source_color, filter_linear_mipmap, repeat_disable;
uniform float span = 300.;
uniform float river = 14.;
uniform bool simple = false;
varying vec2 xz;
void vertex() {
	xz=(MODEL_MATRIX*vec4(VERTEX,1.)).xz;
}
void fragment() {
	// Baked in world coordinates. Camera and batch transforms cannot change
	// the paving, even on either side of a three-way junction.
	vec3 c=texture(paint,xz/span+.5).rgb;
	float across=(xz.x-xz.y)*.707107;
	float water=(1.-smoothstep(river*.45,river*.59,abs(across)))*smoothstep(.08,.16,c.g-c.r)*smoothstep(.08,.18,c.b-c.r);
	vec3 glint=vec3(.017,.067,.076)*water;
	if(!simple && water>.02){
		vec2 tile=floor(vec2(across*2.,(xz.x+xz.y)*.72));
		float key=fract(dot(fract(tile*.314),vec2(7.25,3.198)));
		float pulse=.5+.5*sin(TIME*1.71+tile.y*.71+tile.x*.32);
		glint+=vec3(.16,.25,.21)*water*step(.91,key)*pulse*pulse;
	}
	ALBEDO=c*.891;
	ROUGHNESS=.9;
	EMISSION=glint+c*.105;
}
