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
	// Preserve the baked voxel steps up close. Integrate a screen pixel
	// across each edge and use the unmodified gradient for mip selection.
	vec2 uv=xz/span+.5;
	vec2 dim=vec2(textureSize(paint,0));
	vec2 grid=uv*dim;
	vec2 edge=clamp(fwidth(grid)*.67,vec2(.078),vec2(.5));
	vec2 offset=fract(grid)-.5;
	vec2 blend=sign(offset)*max(vec2(0.),abs(offset)-.5+edge)/(2.*edge);
	vec2 crisp=(floor(grid)+.5+blend)/dim;
	vec3 c=textureGrad(paint,crisp,dFdx(uv),dFdy(uv)).rgb;
	float across=(xz.x-xz.y)*.707107;
	float water=(1.-smoothstep(river*.45,river*.59,abs(across)))*smoothstep(.08,.16,c.g-c.r)*smoothstep(.08,.18,c.b-c.r);
	vec3 glint=vec3(.016,.049,.068)*water;
	if(!simple && water>.02){
		vec2 tile=floor(vec2(across*2.,(xz.x+xz.y)*.72));
		float key=fract(dot(fract(tile*.314),vec2(7.25,3.198)));
		float pulse=.5+.5*sin(TIME*1.71+tile.y*.71+tile.x*.32);
		glint+=vec3(.104,.22,.184)*water*step(.954,key)*pulse*pulse;
	}
	ALBEDO=c*.812;
	ROUGHNESS=.9;
	EMISSION=glint+c*.083;
}
