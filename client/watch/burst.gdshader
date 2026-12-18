shader_type spatial;
render_mode unshaded, cull_back, fog_disabled;
// One draw for a full burst. Instance translation holds direction, basis
// holds size, custom data stores spin phase, paper flag and bounce seed.
uniform float age = 0.;
uniform float seconds = .6;
uniform int mode = 0;
uniform float ground = -.42;
varying vec3 ink;
void vertex(){
	float life=clamp(age/seconds,0.,1.);
	vec3 start=MODEL_MATRIX[3].xyz;
	vec3 normal=normalize(mat3(MODEL_MATRIX)*NORMAL);
	vec3 cell=mat3(MODEL_MATRIX)*VERTEX;
	vec3 velocity=INSTANCE_CUSTOM.xyz;
	float salt=abs(INSTANCE_CUSTOM.w);
	float sheet=1.-step(0.,INSTANCE_CUSTOM.w);
	float spin=age*(3.7+salt*6.+sheet*4.);
	float turn=age*(-6.2+salt*10.);
	vec3 move=velocity*age;
	float shrink=1.-smoothstep(.53+salt*.17,1.,life);
	if(mode==2){
		// Expanding foam fragments, kept above the tide surface.
		move=(1.-pow(1.-life,2.))*velocity;
		move.y=.015+.009*sin(life*3.14159);
		turn=0.;
		spin=0.;
	}else if(mode==3){
		// Restoration plays inwards, no continuous beam.
		move=velocity*pow(1.-life,2.);
		shrink*=smoothstep(.0,.14,life);
	}else if(mode==4){
		move*=1.-.34*life;
	}else{
		move.y-=(5.25-sheet*2.9)*age*age;
		move.xz*=1.-.31*life;
		if(sheet>.5){
			move.x+=.095*sin(age*11.+salt*5.)*life;
			move.z+=.083*cos(age*7.+salt*4.)*life;
		}
		if(move.y<ground){
			move.y=ground+(ground-move.y)*.18*(1.-life);
			spin*=.95;
		}
	}
	mat2 yaw=mat2(vec2(cos(turn),-sin(turn)),vec2(sin(turn),cos(turn)));
	mat2 pitch=mat2(vec2(cos(spin),-sin(spin)),vec2(sin(spin),cos(spin)));
	cell.xy=yaw*cell.xy;
	cell.yz=pitch*cell.yz;
	normal.xy=yaw*normal.xy;
	normal.yz=pitch*normal.yz;
	// Scale around each chip's center as it approaches the eye. A close hit
	// must not project a giant block across the sight or clip half a face.
	vec4 eye=VIEW_MATRIX*vec4(start+move,1.);
	float near_scale=smoothstep(.25,1.35,-eye.z);
	eye.xyz+=mat3(VIEW_MATRIX)*(cell*shrink*near_scale);
	POSITION=PROJECTION_MATRIX*eye;
	ink=COLOR.rgb*(.74+.29*max(.0,dot(normal,normalize(vec3(.23,.88,.55))))+.16*(1.-life));
}
void fragment(){ALBEDO=ink;}
