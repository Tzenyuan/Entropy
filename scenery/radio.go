components {
  id: "script"
  component: "/scenery/radio.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"radio\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/radio.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/radio_normal.atlas\"\n}\n"
  position { x: 0 y: 25 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
