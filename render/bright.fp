#version 140
// Keeps only the brightest parts of the picture. These become the glow.
in mediump vec2 var_texcoord0;
out vec4 out_fragColor;
uniform mediump sampler2D tex0;

void main()
{
    vec3 c = texture(tex0, var_texcoord0).rgb;
    float top = max(c.r, max(c.g, c.b));
    out_fragColor = vec4(c * smoothstep(0.62, 1.0, top), 1.0);
}
