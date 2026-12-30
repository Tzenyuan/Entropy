components {
  id: "script"
  component: "/scenery/floating.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"storm_rock1\"\nmaterial: \"/builtins/materials/sprite.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/storm.atlas\"\n}\n"
  position { x: 0 y: 0 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
