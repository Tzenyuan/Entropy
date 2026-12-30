components {
  id: "script"
  component: "/player/player.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"idle\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/hero.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/hero_normal.atlas\"\n}\n"
  position { x: 2 y: 30 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
embedded_components {
  id: "bare"
  type: "sprite"
  data: "default_animation: \"idle\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/hero_bare.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/hero_bare_normal.atlas\"\n}\n"
  position { x: 2 y: 30 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
embedded_components {
  id: "shadow"
  type: "sprite"
  data: "default_animation: \"shadow\"\nmaterial: \"/builtins/materials/sprite.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/effects.atlas\"\n}\n"
  position { x: 0 y: 0 z: -0.02 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
embedded_components {
  id: "body"
  type: "collisionobject"
  data: "type: COLLISION_OBJECT_TYPE_KINEMATIC\nmass: 0.0\nfriction: 0.0\nrestitution: 0.0\ngroup: \"player\"\nmask: \"ground\"\nmask: \"platform\"\nmask: \"ledge\"\nembedded_collision_shape {\n  shapes {\n    shape_type: TYPE_BOX\n    position { x: 0.0 y: 23.0 }\n    rotation { }\n    index: 0\n    count: 3\n  }\n  data: 7.0\n  data: 23.0\n  data: 10.0\n}\n"
}
