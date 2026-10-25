AskQuestionError = proto3.makeMessageType("agent.v1.AskQuestionError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  AskQuestionRejected = proto3.makeMessageType("agent.v1.AskQuestionRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  FetchArgs = proto3.makeMessageType("agent.v1.FetchArgs", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  FetchResult = proto3.makeMessageType("agent.v1.FetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: FetchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: FetchError,
    oneof: "result"
  }]),
  FetchSuccess = proto3.makeMessageType("agent.v1.FetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status_code",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  FetchError = proto3.makeMessageType("agent.v1.FetchError", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  FetchToolCall = proto3.makeMessageType("agent.v1.FetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: FetchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: FetchResult
  }]),
  SwitchModeArgs = proto3.makeMessageType("agent.v1.SwitchModeArgs", () => [{
    no: 1,
    name: "target_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeResult = proto3.makeMessageType("agent.v1.SwitchModeResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SwitchModeSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SwitchModeError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: SwitchModeRejected,
    oneof: "result"
  }]),
  SwitchModeSuccess = proto3.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
    no: 1,
    name: "from_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_mode_id",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeError = proto3.makeMessageType("agent.v1.SwitchModeError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeRejected = proto3.makeMessageType("agent.v1.SwitchModeRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeToolCall = proto3.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SwitchModeArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SwitchModeResult
  }]),
  SwitchModeRequestResponse = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: SwitchModeRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: SwitchModeRequestResponse_Rejected,
    oneof: "result"
  }]),
  SwitchModeRequestResponse_Approved = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
    localName: "SwitchModeRequestResponse_Approved"
  }),
  SwitchModeRequestResponse_Rejected = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "SwitchModeRequestResponse_Rejected"
  }),
  GenerateImageArgs = proto3.makeMessageType("agent.v1.GenerateImageArgs", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "reference_image_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "aspect_ratio",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GenerateImageResult = proto3.makeMessageType("agent.v1.GenerateImageResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GenerateImageSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GenerateImageError,
    oneof: "result"
  }]),
  GenerateImageSuccess = proto3.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "image_data",
    kind: "scalar",
    T: 9
  }]),
  GenerateImageError = proto3.makeMessageType("agent.v1.GenerateImageError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GenerateImageToolCall = proto3.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GenerateImageArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GenerateImageResult
  }]),
  GenerateImageRequestResponse = proto3.makeMessageType("agent.v1.GenerateImageRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: GenerateImageRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: GenerateImageRequestResponse_Rejected,
    oneof: "result"
  }]),
  GenerateImageRequestResponse_Approved = proto3.makeMessageType("agent.v1.GenerateImageRequestResponse.Approved", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }], {
    localName: "GenerateImageRequestResponse_Approved"
  }),
  GenerateImageRequestResponse_Rejected = proto3.makeMessageType("agent.v1.GenerateImageRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "GenerateImageRequestResponse_Rejected"
  }),
  RecordingMode = proto3.makeEnum("agent.v1.RecordingMode", [{
    no: 0,
    name: "RECORDING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RECORDING_MODE_START_RECORDING",
    localName: "START_RECORDING"
  }, {
    no: 2,
    name: "RECORDING_MODE_SAVE_RECORDING",
    localName: "SAVE_RECORDING"
  }, {
    no: 3,
    name: "RECORDING_MODE_DISCARD_RECORDING",
    localName: "DISCARD_RECORDING"
  }]),
  RequestedFilePathRejectedReason = proto3.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
    no: 0,
    name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
    localName: "SLASHES_NOT_ALLOWED"
  }]),
  RecordScreenArgs = proto3.makeMessageType("agent.v1.RecordScreenArgs", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(RecordingMode)
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "save_as_filename",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RecordScreenResult = proto3.makeMessageType("agent.v1.RecordScreenResult", () => [{
    no: 1,
    name: "start_success",
    kind: "message",
    T: RecordScreenStartSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "save_success",
    kind: "message",
    T: RecordScreenSaveSuccess,
    oneof: "result"
  }, {
    no: 3,
    name: "discard_success",
    kind: "message",
    T: RecordScreenDiscardSuccess,
    oneof: "result"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: RecordScreenFailure,
    oneof: "result"
  }]),
  RecordScreenStartSuccess = proto3.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
    no: 1,
    name: "was_prior_recording_cancelled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "was_save_as_filename_ignored",
    kind: "scalar",
    T: 8
  }]),
  RecordScreenSaveSuccess = proto3.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "recording_duration_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "requested_file_path_rejected_reason",
    kind: "enum",
    T: proto3.getEnumType(RequestedFilePathRejectedReason),
    opt: !0
  }]),
  RecordScreenDiscardSuccess = proto3.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []),
  RecordScreenFailure = proto3.makeMessageType("agent.v1.RecordScreenFailure", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  RecordScreenToolCall = proto3.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: RecordScreenArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: RecordScreenResult
  }]),
  MouseButton = proto3.makeEnum("agent.v1.MouseButton", [{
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
  ScrollDirection = proto3.makeEnum("agent.v1.ScrollDirection", [{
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
  KeyStroke = proto3.makeEnum("agent.v1.KeyStroke", [{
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
  ComputerUseDriver = proto3.makeEnum("agent.v1.ComputerUseDriver", [{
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
  Coordinate = proto3.makeMessageType("agent.v1.Coordinate", () => [{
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
  ComputerUseArgs = proto3.makeMessageType("agent.v1.ComputerUseArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actions",
    kind: "message",
    T: ComputerUseAction,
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
    T: NativeX11Driver,
    opt: !0
  }]),
  NativeX11Driver = proto3.makeMessageType("agent.v1.NativeX11Driver", () => [{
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
  ComputerUseAction = proto3.makeMessageType("agent.v1.ComputerUseAction", () => [{
    no: 1,
    name: "mouse_move",
    kind: "message",
    T: MouseMoveAction,
    oneof: "action"
  }, {
    no: 2,
    name: "click",
    kind: "message",
    T: ClickAction,
    oneof: "action"
  }, {
    no: 3,
    name: "mouse_down",
    kind: "message",
    T: MouseDownAction,
    oneof: "action"
  }, {
    no: 4,
    name: "mouse_up",
    kind: "message",
    T: MouseUpAction,
    oneof: "action"
  }, {
    no: 5,
    name: "drag",
    kind: "message",
    T: DragAction,
    oneof: "action"
  }, {
    no: 6,
    name: "scroll",
    kind: "message",
    T: ScrollAction,
    oneof: "action"
  }, {
    no: 7,
    name: "type",
    kind: "message",
    T: TypeAction,
    oneof: "action"
  }, {
    no: 8,
    name: "key",
    kind: "message",
    T: KeyAction,
    oneof: "action"
  }, {
    no: 9,
    name: "wait",
    kind: "message",
    T: WaitAction,
    oneof: "action"
  }, {
    no: 10,
    name: "screenshot",
    kind: "message",
    T: ScreenshotAction,
    oneof: "action"
  }, {
    no: 11,
    name: "cursor_position",
    kind: "message",
    T: CursorPositionAction,
    oneof: "action"
  }]),
  MouseMoveAction = proto3.makeMessageType("agent.v1.MouseMoveAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: Coordinate
  }]),
  ClickAction = proto3.makeMessageType("agent.v1.ClickAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: Coordinate,
    opt: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: proto3.getEnumType(MouseButton)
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
  MouseDownAction = proto3.makeMessageType("agent.v1.MouseDownAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: proto3.getEnumType(MouseButton)
  }]),
  MouseUpAction = proto3.makeMessageType("agent.v1.MouseUpAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: proto3.getEnumType(MouseButton)
  }]),
  DragAction = proto3.makeMessageType("agent.v1.DragAction", () => [{
    no: 1,
    name: "path",
    kind: "message",
    T: Coordinate,
    repeated: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: proto3.getEnumType(MouseButton)
  }, {
    no: 3,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ScrollAction = proto3.makeMessageType("agent.v1.ScrollAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: Coordinate,
    opt: !0
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: proto3.getEnumType(ScrollDirection)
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
  TypeAction = proto3.makeMessageType("agent.v1.TypeAction", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  KeyAction = proto3.makeMessageType("agent.v1.KeyAction", () => [{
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
    T: proto3.getEnumType(KeyStroke)
  }]),
  WaitAction = proto3.makeMessageType("agent.v1.WaitAction", () => [{
    no: 1,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }]),
  ScreenshotAction = proto3.makeMessageType("agent.v1.ScreenshotAction", []),
  CursorPositionAction = proto3.makeMessageType("agent.v1.CursorPositionAction", []),
  ComputerUseResult = proto3.makeMessageType("agent.v1.ComputerUseResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ComputerUseSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ComputerUseError,
    oneof: "result"
  }]),
  ComputerUseSuccess = proto3.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
    T: Coordinate,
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
    T: proto3.getEnumType(ComputerUseDriver),
    opt: !0
  }]),
  ComputerUseError = proto3.makeMessageType("agent.v1.ComputerUseError", () => [{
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
    T: proto3.getEnumType(ComputerUseDriver),
    opt: !0
  }]),
  ComputerUseToolCall = proto3.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ComputerUseArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ComputerUseResult
  }]),
  WriteShellStdinArgs = proto3.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
    no: 1,
    name: "shell_id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "chars",
    kind: "scalar",
    T: 9
  }]),
  WriteShellStdinResult = proto3.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WriteShellStdinSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: WriteShellStdinError,
    oneof: "result"
  }]),
  WriteShellStdinSuccess = proto3.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
    no: 1,
    name: "shell_id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "terminal_file_length_before_input_written",
    kind: "scalar",
    T: 13
  }]),
  WriteShellStdinError = proto3.makeMessageType("agent.v1.WriteShellStdinError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WriteShellStdinToolCall = proto3.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WriteShellStdinArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WriteShellStdinResult
  }]),
  ReflectArgs = proto3.makeMessageType("agent.v1.ReflectArgs", () => [{
    no: 1,
    name: "unexpected_action_outcomes",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relevant_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scenario_analysis",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "critical_synthesis",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "next_steps",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  ReflectResult = proto3.makeMessageType("agent.v1.ReflectResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReflectSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReflectError,
    oneof: "result"
  }]),
  ReflectSuccess = proto3.makeMessageType("agent.v1.ReflectSuccess", []),
  ReflectError = proto3.makeMessageType("agent.v1.ReflectError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReflectToolCall = proto3.makeMessageType("agent.v1.ReflectToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReflectArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReflectResult
  }]),
  SetupVmEnvironmentArgs = proto3.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
    no: 2,
    name: "install_command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_command",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dockerfile_contents",
    kind: "scalar",
    T: 9
  }]),
  SetupVmEnvironmentResult = proto3.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SetupVmEnvironmentSuccess,
    oneof: "result"
  }]),
  SetupVmEnvironmentSuccess = proto3.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
  SetupVmEnvironmentToolCall = proto3.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SetupVmEnvironmentArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SetupVmEnvironmentResult
  }]),
  StartGrindExecutionArgs = proto3.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrindExecutionResult = proto3.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: StartGrindExecutionSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: StartGrindExecutionError,
    oneof: "result"
  }]),
  StartGrindExecutionSuccess = proto3.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
  StartGrindExecutionError = proto3.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  StartGrindExecutionToolCall = proto3.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: StartGrindExecutionArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: StartGrindExecutionResult
  }]),
  StartGrindPlanningArgs = proto3.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrindPlanningResult = proto3.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: StartGrindPlanningSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: StartGrindPlanningError,
    oneof: "result"
  }]),
  StartGrindPlanningSuccess = proto3.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
  StartGrindPlanningError = proto3.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  StartGrindPlanningToolCall = proto3.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: StartGrindPlanningArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: StartGrindPlanningResult
  }]),
  WebFetchArgs = proto3.makeMessageType("agent.v1.WebFetchArgs", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  WebFetchResult = proto3.makeMessageType("agent.v1.WebFetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WebFetchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: WebFetchError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: WebFetchRejected,
    oneof: "result"
  }]),
  WebFetchSuccess = proto3.makeMessageType("agent.v1.WebFetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_location",
    kind: "message",
    T: OutputLocation,
    opt: !0
  }]),
  WebFetchError = proto3.makeMessageType("agent.v1.WebFetchError", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WebFetchRejected = proto3.makeMessageType("agent.v1.WebFetchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  WebFetchToolCall = proto3.makeMessageType("agent.v1.WebFetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebFetchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WebFetchResult
  }]),
  WebFetchRequestResponse = proto3.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: WebFetchRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: WebFetchRequestResponse_Rejected,
    oneof: "result"
  }]),
  WebFetchRequestResponse_Approved = proto3.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
    localName: "WebFetchRequestResponse_Approved"
  }),
  WebFetchRequestResponse_Rejected = proto3.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebFetchRequestResponse_Rejected"
  }),
  BugfixVerdict = proto3.makeEnum("agent.v1.BugfixVerdict", [{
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
  BugfixResultItem = proto3.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
    T: proto3.getEnumType(BugfixVerdict)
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
  ReportBugfixResultsArgs = proto3.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "results",
    kind: "message",
    T: BugfixResultItem,
    repeated: !0
  }]),
  ReportBugfixResultsSuccess = proto3.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BugfixResultItem,
    repeated: !0
  }]),
  ReportBugfixResultsError = proto3.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReportBugfixResultsResult = proto3.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReportBugfixResultsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReportBugfixResultsError,
    oneof: "result"
  }]),
  ReportBugfixResultsToolCall = proto3.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReportBugfixResultsArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReportBugfixResultsResult
  }]),
  AiAttributionArgs = proto3.makeMessageType("agent.v1.AiAttributionArgs", () => [{
    no: 5,
    name: "file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "output_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "max_commits",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "include_line_ranges",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AiAttributionResult = proto3.makeMessageType("agent.v1.AiAttributionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: AiAttributionSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: AiAttributionError,
    oneof: "result"
  }]),
  AiAttributionSuccess = proto3.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
    no: 1,
    name: "attribution_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_location",
    kind: "message",
    T: OutputLocation,
    opt: !0
  }]),
  AiAttributionError = proto3.makeMessageType("agent.v1.AiAttributionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  AiAttributionToolCall = proto3.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AiAttributionArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AiAttributionResult
  }]),
  MergePrMode = proto3.makeEnum("agent.v1.MergePrMode", [{
    no: 0,
    name: "MERGE_PR_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_MODE_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_MODE_AUTO",
    localName: "AUTO"
  }, {
    no: 3,
    name: "MERGE_PR_MODE_DISABLE_AUTO",
    localName: "DISABLE_AUTO"
  }]),
  MergePrMethod = proto3.makeEnum("agent.v1.MergePrMethod", [{
    no: 0,
    name: "MERGE_PR_METHOD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_METHOD_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_METHOD_SQUASH",
    localName: "SQUASH"
  }]),
  PullRequestStatus = proto3.makeEnum("agent.v1.PullRequestStatus", [{
    no: 0,
    name: "PULL_REQUEST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PULL_REQUEST_STATUS_OPEN",
    localName: "OPEN"
  }, {
    no: 2,
    name: "PULL_REQUEST_STATUS_CLOSED",
    localName: "CLOSED"
  }]),
  PrManagementArgs = proto3.makeMessageType("agent.v1.PrManagementArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "create_pr",
    kind: "message",
    T: CreatePrAction,
    oneof: "action"
  }, {
    no: 3,
    name: "update_pr",
    kind: "message",
    T: UpdatePrAction,
    oneof: "action"
  }, {
    no: 4,
    name: "post_comment",
    kind: "message",
    T: PostCommentAction,
    oneof: "action"
  }, {
    no: 5,
    name: "resolve_comment",
    kind: "message",
    T: ResolveCommentAction,
    oneof: "action"
  }, {
    no: 6,
    name: "get_ci_status",
    kind: "message",
    T: GetCiStatusAction,
    oneof: "action"
  }, {
    no: 7,
    name: "set_pr_status",
    kind: "message",
    T: SetPrStatusAction,
    oneof: "action"
  }, {
    no: 8,
    name: "merge_pr",
    kind: "message",
    T: MergePrAction,
    oneof: "action"
  }]),
  CreatePrAction = proto3.makeMessageType("agent.v1.CreatePrAction", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "skip_branch_prefix_check",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  UpdatePrAction = proto3.makeMessageType("agent.v1.UpdatePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "remove_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "clear_stack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  PostCommentAction = proto3.makeMessageType("agent.v1.PostCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "in_reply_to",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "side",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reply_to_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ResolveCommentAction = proto3.makeMessageType("agent.v1.ResolveCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "comment_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "comment_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCiStatusAction = proto3.makeMessageType("agent.v1.GetCiStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SetPrStatusAction = proto3.makeMessageType("agent.v1.SetPrStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PullRequestStatus)
  }]),
  MergePrAction = proto3.makeMessageType("agent.v1.MergePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(MergePrMode)
  }, {
    no: 5,
    name: "method",
    kind: "enum",
    T: proto3.getEnumType(MergePrMethod)
  }, {
    no: 6,
    name: "expected_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "expected_member_head_shas",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "downstack",
    kind: "scalar",
    T: 8
  }]),
  PrManagementResult = proto3.makeMessageType("agent.v1.PrManagementResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PrManagementSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PrManagementError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: PrManagementRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "registered",
    kind: "message",
    T: PrManagementRegistered,
    oneof: "result"
  }, {
    no: 5,
    name: "needs_confirmation",
    kind: "message",
    T: PrManagementNeedsConfirmation,
    oneof: "result"
  }]),
  PrManagementSuccess = proto3.makeMessageType("agent.v1.PrManagementSuccess", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }])