#version 140
// Puts the picture together: zoom, glow, darker corners and a colour wash.
in mediump vec2 var_texcoord0;
out vec4 out_fragColor;
uniform mediump sampler2D tex0;
uniform mediump sampler2D tex1;
uniform fs_uniforms {
    mediump vec4 look;       // zoom, how much glow
    highp vec4 bend;         // a patch of bent air: x, y, radius and power. Power 0 is none
};

void main()
{
    highp vec2 at = 0.5 + (var_texcoord0 - 0.5) / look.x;
    highp vec2 away = (at - bend.xy) * vec2(16.0 / 9.0, 1.0);
    highp float far = length(away) / max(bend.z, 0.001);
    float inside = bend.w * (1.0 - smoothstep(0.0, 1.0, far));
    at -= (at - bend.xy) * inside * 0.55;                       // pull the picture in, like a drop of water
    // Blend only in the last screen pixel between two art pixels, so the art
    // stays sharp at any zoom.
    highp vec2 spot = at * vec2(1280.0, 720.0) - 0.5;
    highp vec2 whole = floor(spot);
    vec2 part = clamp((fract(spot) - 0.5) * look.x + 0.5, 0.0, 1.0);
    vec3 c = texture(tex0, (whole + part + 0.5) / vec2(1280.0, 720.0)).rgb;
    c += texture(tex1, at).rgb * look.y;
    c += vec3(0.10, 0.07, 0.24) * inside * smoothstep(0.35, 0.9, far) * 1.6;   // a faint edge, so it can be seen on plain sky
    c = c / (1.0 + max(vec3(0.0), c - 0.8) * 0.5);             // soften over-bright spots
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.35);                  // a little more contrast
    vec2 middle = var_texcoord0 - 0.5;
    c *= 1.0 - smoothstep(0.32, 0.92, length(middle * vec2(1.0, 0.85))) * 0.75;
    out_fragColor = vec4(c + vec3(0.012, 0.008, 0.03), 1.0);
}
