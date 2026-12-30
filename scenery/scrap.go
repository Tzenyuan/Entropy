components {
  id: "script"
  component: "/scenery/scrap.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"tape\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/signal.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/signal_normal.atlas\"\n}\n"
  position { x: 0 y: 11 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
