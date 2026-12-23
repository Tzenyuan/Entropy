components {
  id: "script"
  component: "/scenery/floating.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"crate\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/things.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/things_normal.atlas\"\n}\n"
  position { x: 0 y: 0 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
