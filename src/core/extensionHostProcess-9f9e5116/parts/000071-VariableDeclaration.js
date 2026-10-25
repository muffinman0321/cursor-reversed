var ny = t.makeEnum("agent.v1.MouseButton", [{
    no: 0,
    name: "MOUSE_BUTTON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MOUSE_BUTTON_LEFT",
    localName: "LEFT"
  }, {
    no: 2,
    name: "MOUSE_BUTTON_RIGHT",
    localName: "RIGHT"
  }, {
    no: 3,
    name: "MOUSE_BUTTON_MIDDLE",
    localName: "MIDDLE"
  }, {
    no: 4,
    name: "MOUSE_BUTTON_BACK",
    localName: "BACK"
  }, {
    no: 5,
    name: "MOUSE_BUTTON_FORWARD",
    localName: "FORWARD"
  }]),
  R8e = t.makeEnum("agent.v1.ScrollDirection", [{
    no: 0,
    name: "SCROLL_DIRECTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCROLL_DIRECTION_UP",
    localName: "UP"
  }, {
    no: 2,
    name: "SCROLL_DIRECTION_DOWN",
    localName: "DOWN"
  }, {
    no: 3,
    name: "SCROLL_DIRECTION_LEFT",
    localName: "LEFT"
  }, {
    no: 4,
    name: "SCROLL_DIRECTION_RIGHT",
    localName: "RIGHT"
  }]),
  S8e = t.makeEnum("agent.v1.KeyStroke", [{
    no: 0,
    name: "KEY_STROKE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEY_STROKE_TAP",
    localName: "TAP"
  }, {
    no: 2,
    name: "KEY_STROKE_DOWN",
    localName: "DOWN"
  }, {
    no: 3,
    name: "KEY_STROKE_UP",
    localName: "UP"
  }]),
  az = t.makeEnum("agent.v1.ComputerUseDriver", [{
    no: 0,
    name: "COMPUTER_USE_DRIVER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPUTER_USE_DRIVER_XDOTOOL",
    localName: "XDOTOOL"
  }, {
    no: 2,
    name: "COMPUTER_USE_DRIVER_NATIVE_X11",
    localName: "NATIVE_X11"
  }]),
  jT = t.makeMessageType("agent.v1.Coordinate", () => [{
    no: 1,
    name: "x",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "y",
    kind: "scalar",
    T: 5
  }]),
  tz = t.makeMessageType("agent.v1.ComputerUseArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actions",
    kind: "message",
    T: rz,
    repeated: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "bind_unmapped_characters",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "desktop_lease_actor_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "screenshot_settle_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "native_x11_driver",
    kind: "message",
    T: y8e,
    opt: !0
  }]),
  y8e = t.makeMessageType("agent.v1.NativeX11Driver", () => [{
    no: 1,
    name: "typing_delay_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "allow_fallback",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  rz = t.makeMessageType("agent.v1.ComputerUseAction", () => [{
    no: 1,
    name: "mouse_move",
    kind: "message",
    T: C8e,
    oneof: "action"
  }, {
    no: 2,
    name: "click",
    kind: "message",
    T: I8e,
    oneof: "action"
  }, {
    no: 3,
    name: "mouse_down",
    kind: "message",
    T: A8e,
    oneof: "action"
  }, {
    no: 4,
    name: "mouse_up",
    kind: "message",
    T: N8e,
    oneof: "action"
  }, {
    no: 5,
    name: "drag",
    kind: "message",
    T: M8e,
    oneof: "action"
  }, {
    no: 6,
    name: "scroll",
    kind: "message",
    T: O8e,
    oneof: "action"
  }, {
    no: 7,
    name: "type",
    kind: "message",
    T: P8e,
    oneof: "action"
  }, {
    no: 8,
    name: "key",
    kind: "message",
    T: b8e,
    oneof: "action"
  }, {
    no: 9,
    name: "wait",
    kind: "message",
    T: D8e,
    oneof: "action"
  }, {
    no: 10,
    name: "screenshot",
    kind: "message",
    T: U8e,
    oneof: "action"
  }, {
    no: 11,
    name: "cursor_position",
    kind: "message",
    T: w8e,
    oneof: "action"
  }]),
  C8e = t.makeMessageType("agent.v1.MouseMoveAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: jT
  }]),
  I8e = t.makeMessageType("agent.v1.ClickAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: jT,
    opt: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: t.getEnumType(ny)
  }, {
    no: 3,
    name: "count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  A8e = t.makeMessageType("agent.v1.MouseDownAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: t.getEnumType(ny)
  }]),
  N8e = t.makeMessageType("agent.v1.MouseUpAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: t.getEnumType(ny)
  }]),
  M8e = t.makeMessageType("agent.v1.DragAction", () => [{
    no: 1,
    name: "path",
    kind: "message",
    T: jT,
    repeated: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: t.getEnumType(ny)
  }, {
    no: 3,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  O8e = t.makeMessageType("agent.v1.ScrollAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: jT,
    opt: !0
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: t.getEnumType(R8e)
  }, {
    no: 3,
    name: "amount",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  P8e = t.makeMessageType("agent.v1.TypeAction", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  b8e = t.makeMessageType("agent.v1.KeyAction", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hold_duration_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "stroke",
    kind: "enum",
    T: t.getEnumType(S8e)
  }]),
  D8e = t.makeMessageType("agent.v1.WaitAction", () => [{
    no: 1,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }]),
  U8e = t.makeMessageType("agent.v1.ScreenshotAction", []),
  w8e = t.makeMessageType("agent.v1.CursorPositionAction", []),
  sz = t.makeMessageType("agent.v1.ComputerUseResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: oz,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: iz,
    oneof: "result"
  }]),
  oz = t.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
    no: 1,
    name: "action_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "screenshot",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "log",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "screenshot_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "cursor_position",
    kind: "message",
    T: jT,
    opt: !0
  }, {
    no: 7,
    name: "settle_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "driver",
    kind: "enum",
    T: t.getEnumType(az),
    opt: !0
  }]),
  iz = t.makeMessageType("agent.v1.ComputerUseError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "log",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "screenshot",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "screenshot_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "driver",
    kind: "enum",
    T: t.getEnumType(az),
    opt: !0
  }]),
  L8e = t.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: tz
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: sz
  }]);
T();