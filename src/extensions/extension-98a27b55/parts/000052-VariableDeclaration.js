const oh = Uu.makeEnum("agent.v1.MouseButton", [{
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
      rh = Uu.makeEnum("agent.v1.ScrollDirection", [{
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
      ih = Uu.makeEnum("agent.v1.KeyStroke", [{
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
      mh = Uu.makeEnum("agent.v1.ComputerUseDriver", [{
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
      lh = Uu.makeMessageType("agent.v1.Coordinate", () => [{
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
      ch = Uu.makeMessageType("agent.v1.ComputerUseArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: uh,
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
        T: dh,
        opt: !0
      }]),
      dh = Uu.makeMessageType("agent.v1.NativeX11Driver", () => [{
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
      uh = Uu.makeMessageType("agent.v1.ComputerUseAction", () => [{
        no: 1,
        name: "mouse_move",
        kind: "message",
        T: ph,
        oneof: "action"
      }, {
        no: 2,
        name: "click",
        kind: "message",
        T: Th,
        oneof: "action"
      }, {
        no: 3,
        name: "mouse_down",
        kind: "message",
        T: _h,
        oneof: "action"
      }, {
        no: 4,
        name: "mouse_up",
        kind: "message",
        T: gh,
        oneof: "action"
      }, {
        no: 5,
        name: "drag",
        kind: "message",
        T: kh,
        oneof: "action"
      }, {
        no: 6,
        name: "scroll",
        kind: "message",
        T: fh,
        oneof: "action"
      }, {
        no: 7,
        name: "type",
        kind: "message",
        T: hh,
        oneof: "action"
      }, {
        no: 8,
        name: "key",
        kind: "message",
        T: vh,
        oneof: "action"
      }, {
        no: 9,
        name: "wait",
        kind: "message",
        T: yh,
        oneof: "action"
      }, {
        no: 10,
        name: "screenshot",
        kind: "message",
        T: Eh,
        oneof: "action"
      }, {
        no: 11,
        name: "cursor_position",
        kind: "message",
        T: Sh,
        oneof: "action"
      }]),
      ph = Uu.makeMessageType("agent.v1.MouseMoveAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: lh
      }]),
      Th = Uu.makeMessageType("agent.v1.ClickAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: lh,
        opt: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: Uu.getEnumType(oh)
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
      _h = Uu.makeMessageType("agent.v1.MouseDownAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: Uu.getEnumType(oh)
      }]),
      gh = Uu.makeMessageType("agent.v1.MouseUpAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: Uu.getEnumType(oh)
      }]),
      kh = Uu.makeMessageType("agent.v1.DragAction", () => [{
        no: 1,
        name: "path",
        kind: "message",
        T: lh,
        repeated: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: Uu.getEnumType(oh)
      }, {
        no: 3,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      fh = Uu.makeMessageType("agent.v1.ScrollAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: lh,
        opt: !0
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: Uu.getEnumType(rh)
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
      hh = Uu.makeMessageType("agent.v1.TypeAction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      vh = Uu.makeMessageType("agent.v1.KeyAction", () => [{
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
        T: Uu.getEnumType(ih)
      }]),
      yh = Uu.makeMessageType("agent.v1.WaitAction", () => [{
        no: 1,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }]),
      Eh = Uu.makeMessageType("agent.v1.ScreenshotAction", []),
      Sh = Uu.makeMessageType("agent.v1.CursorPositionAction", []),
      Nh = Uu.makeMessageType("agent.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ih,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Rh,
        oneof: "result"
      }]),
      Ih = Uu.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
        T: lh,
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
        T: Uu.getEnumType(mh),
        opt: !0
      }]),
      Rh = Uu.makeMessageType("agent.v1.ComputerUseError", () => [{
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
        T: Uu.getEnumType(mh),
        opt: !0
      }]);
    const wh = Uu.makeEnum("agent.v1.BugfixVerdict", [{
        no: 0,
        name: "BUGFIX_VERDICT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGFIX_VERDICT_FIXED",
        localName: "FIXED"
      }, {
        no: 2,
        name: "BUGFIX_VERDICT_FALSE_POSITIVE",
        localName: "FALSE_POSITIVE"
      }, {
        no: 3,
        name: "BUGFIX_VERDICT_COULD_NOT_FIX",
        localName: "COULD_NOT_FIX"
      }, {
        no: 4,
        name: "BUGFIX_VERDICT_RESOLVED_BY_OTHER_FIX",
        localName: "RESOLVED_BY_OTHER_FIX"
      }]),
      bh = Uu.makeMessageType("agent.v1.BugfixResultItem", () => [{
        no: 1,
        name: "bug_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bug_title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "verdict",
        kind: "enum",
        T: Uu.getEnumType(wh)
      }, {
        no: 4,
        name: "explanation",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Ch = Uu.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: bh,
        repeated: !0
      }]),
      Oh = Uu.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);