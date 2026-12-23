#version 140
// Smears the picture along one direction. Run twice, across then down.
in mediump vec2 var_texcoord0;
out vec4 out_fragColor;
uniform mediump sampler2D tex0;
uniform fs_uniforms { mediump vec4 way; };

void main()
{
    vec3 sum = texture(tex0, var_texcoord0).rgb * 0.16;
    float weight = 0.14;
    for (int i = 1; i < 6; ++i) {
        vec2 step = way.xy * (float(i) * 1.5 - 0.5);
        sum += (texture(tex0, var_texcoord0 + step).rgb + texture(tex0, var_texcoord0 - step).rgb) * weight;
        weight *= 0.72;
    }
    out_fragColor = vec4(sum, 1.0);
}
