#version 140
// Lights one pixel of a sprite. The normal map says which way that pixel
// faces (red, green) and how much it glows by itself (blue).
in mediump vec2 var_texcoord0;
in mediump vec2 var_texcoord1;
in highp vec2 var_world;
out vec4 out_fragColor;
uniform mediump sampler2D texture_sampler;
uniform mediump sampler2D normal_map;
uniform fs_uniforms
{
    mediump vec4 tint;
    mediump vec4 facing;        // x is -1 when the sprite is flipped
    mediump vec4 ambient;
    highp vec4 light_pos[16];   // x, y, height, radius
    mediump vec4 light_col[16];
};

void main()
{
    vec4 paint = texture(texture_sampler, var_texcoord0);
    if (paint.a < 0.004) discard;
    vec3 data = texture(normal_map, var_texcoord1).rgb;
    vec2 tilt = (data.rg - 0.5) * 2.0;
    vec3 normal = vec3(tilt.x * facing.x, tilt.y, sqrt(max(0.0, 1.0 - dot(tilt, tilt))));

    vec3 light = ambient.rgb;
    for (int i = 0; i < 16; ++i) {
        float radius = light_pos[i].w;
        if (radius < 1.0) break;
        vec2 to_light = light_pos[i].xy - var_world;
        float far = dot(to_light, to_light) / (radius * radius);
        if (far < 1.0) {
            float fade = (1.0 - far) * (1.0 - far);
            float hit = max(0.0, dot(normal, normalize(vec3(to_light, light_pos[i].z))));
            light += light_col[i].rgb * fade * (0.3 + 0.9 * hit);
        }
    }
    vec3 colour = paint.rgb * (light + data.b * 1.5);
    out_fragColor = vec4(colour * tint.rgb, paint.a) * tint.a;
}
