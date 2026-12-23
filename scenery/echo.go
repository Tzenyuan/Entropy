components {
  id: "script"
  component: "/scenery/echo.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"echo_watch\"\nmaterial: \"/builtins/materials/sprite.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/echo.atlas\"\n}\n"
  position { x: 0 y: 45 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
