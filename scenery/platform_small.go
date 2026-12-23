components {
  id: "script"
  component: "/scenery/floating.script"
}
embedded_components {
  id: "sprite"
  type: "sprite"
  data: "default_animation: \"slab_small\"\nmaterial: \"/render/lit.material\"\ntextures {\n  sampler: \"texture_sampler\"\n  texture: \"/assets/wake_room.atlas\"\n}\ntextures {\n  sampler: \"normal_map\"\n  texture: \"/assets/wake_room_normal.atlas\"\n}\n"
  position { x: 0 y: -24.0 z: 0 }
  scale { x: 0.5 y: 0.5 z: 1.0 }
}
embedded_components {
  id: "body"
  type: "collisionobject"
  data: "type: COLLISION_OBJECT_TYPE_KINEMATIC\nmass: 0.0\nfriction: 0.0\nrestitution: 0.0\ngroup: \"platform\"\nmask: \"player\"\nembedded_collision_shape {\n  shapes {\n    shape_type: TYPE_BOX\n    position { x: 0.0 y: -8.0 }\n    rotation { }\n    index: 0\n    count: 3\n  }\n  data: 32.0\n  data: 8.0\n  data: 10.0\n}\n"
}
