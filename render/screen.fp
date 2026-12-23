#version 140
// Fits the finished 1280 x 720 picture to the window, keeping pixels sharp.
in mediump vec2 var_texcoord0;
out vec4 out_fragColor;
uniform mediump sampler2D tex0;
uniform fs_uniforms { highp vec4 size; };     // window pixels per art pixel

void main()
{
    highp vec2 spot = var_texcoord0 * vec2(1280.0, 720.0) - 0.5;
    highp vec2 whole = floor(spot);
    vec2 part = clamp((fract(spot) - 0.5) * max(size.x, 1.0) + 0.5, 0.0, 1.0);
    out_fragColor = vec4(texture(tex0, (whole + part + 0.5) / vec2(1280.0, 720.0)).rgb, 1.0);
}
