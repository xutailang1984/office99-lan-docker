shader_type spatial;
render_mode diffuse_burley,specular_schlick_ggx;
uniform float hit_flash = 0.0;
varying vec3 pigments;

void vertex(){
    vec3 c=max(COLOR.rgb,vec3(0.0));
    pigments=OUTPUT_IS_SRGB ? mix(c*12.92,1.055*pow(c,vec3(1.0/2.4))-0.055,step(vec3(.0031308),c)) : c;
}
void fragment(){
    vec3 n=normalize(NORMAL);
    float brass=smoothstep(.50,.66,UV.x)*(1.-smoothstep(.77,.87,UV.x));
    float glass=smoothstep(.83,.935,UV.x);
    vec3 pigment=pigments;
    float rim=pow(1.-clamp(dot(n,VIEW),0.,1.),2.5);
    float lit=pow(max(0.,dot(n,normalize(VIEW+vec3(-.39,.78,.32)))),22.);
    ALBEDO=pigment*.911;
    METALLIC=.16*brass;
    ROUGHNESS=mix(.84,.459,brass);
    SPECULAR=.17+.14*brass;
    EMISSION=pigment*(.115+.625*glass)+vec3(.44,.72,1.)*rim*.176+vec3(1.,.814,.54)*brass*lit*.5
        +vec3(1.,.61,.33)*hit_flash*.48;
}
