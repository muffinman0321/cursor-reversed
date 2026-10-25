var init_record_screen_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/record_screen_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage36 = "agent.v1.";
    __protoMessage336 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage36;
      }
    };
    RecordingMode = enumType2(proto3, __protoPackage36, "RecordingMode", [[0, "UNSPECIFIED"], [1, "START_RECORDING"], [2, "SAVE_RECORDING"], [3, "DISCARD_RECORDING"]], 1);
    RequestedFilePathRejectedReason = enumType2(proto3, __protoPackage36, "RequestedFilePathRejectedReason", [[0, "UNSPECIFIED"], [1, "SLASHES_NOT_ALLOWED"]], 1);
    RecordScreenArgs = class _RecordScreenArgs extends __protoMessage336 {
      constructor(data) {
        super();
        this.mode = RecordingMode.UNSPECIFIED;
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenArgs, a, b2);
      }
      static $() {
        return ["RecordScreenArgs|1 mode #0|2 tool_call_id 9|3 save_as_filename 9?", RecordingMode];
      }
    };
    RecordScreenResult = class _RecordScreenResult extends __protoMessage336 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenResult, a, b2);
      }
      static $() {
        return ["RecordScreenResult|1 start_success #0 result|2 save_success #1 result|3 discard_success #2 result|4 failure #3 result", RecordScreenStartSuccess, RecordScreenSaveSuccess, RecordScreenDiscardSuccess, RecordScreenFailure];
      }
    };
    RecordScreenStartSuccess = class _RecordScreenStartSuccess extends __protoMessage336 {
      constructor(data) {
        super();
        this.wasPriorRecordingCancelled = false;
        this.wasSaveAsFilenameIgnored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenStartSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenStartSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenStartSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenStartSuccess, a, b2);
      }
      static $() {
        return ["RecordScreenStartSuccess|1 was_prior_recording_cancelled 8|2 was_save_as_filename_ignored 8"];
      }
    };
    RecordScreenSaveSuccess = class _RecordScreenSaveSuccess extends __protoMessage336 {
      constructor(data) {
        super();
        this.path = "";
        this.recordingDurationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenSaveSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenSaveSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenSaveSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenSaveSuccess, a, b2);
      }
      static $() {
        return ["RecordScreenSaveSuccess|1 path 9|2 recording_duration_ms 3|3 requested_file_path_rejected_reason #0?", RequestedFilePathRejectedReason];
      }
    };
    RecordScreenDiscardSuccess = class _RecordScreenDiscardSuccess extends __protoMessage336 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenDiscardSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenDiscardSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenDiscardSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenDiscardSuccess, a, b2);
      }
      static $() {
        return ["RecordScreenDiscardSuccess"];
      }
    };
    RecordScreenFailure = class _RecordScreenFailure extends __protoMessage336 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenFailure, a, b2);
      }
      static $() {
        return ["RecordScreenFailure|1 error 9"];
      }
    };
  }
});
var __protoPackage37, __protoMessage337, RecordScreenToolCall;
var init_record_screen_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/record_screen_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_record_screen_exec_pb();
    init_compact();
    __protoPackage37 = "agent.v1.";
    __protoMessage337 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage37;
      }
    };
    RecordScreenToolCall = class _RecordScreenToolCall extends __protoMessage337 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenToolCall, a, b2);
      }
      static $() {
        return ["RecordScreenToolCall|1 args #0|2 result #1", RecordScreenArgs, RecordScreenResult];
      }
    };
  }
});
var __protoPackage38, __protoMessage338, MouseButton, ScrollDirection, KeyStroke, ComputerUseDriver, Coordinate, ComputerUseArgs, NativeX11Driver, ComputerUseAction, MouseMoveAction, ClickAction, MouseDownAction, MouseUpAction, DragAction, ScrollAction, TypeAction, KeyAction, WaitAction, ScreenshotAction, CursorPositionAction, ComputerUseResult, ComputerUseSuccess, ComputerUseError, ComputerUseToolCall;
var init_computer_use_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/computer_use_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage38 = "agent.v1.";
    __protoMessage338 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage38;
      }
    };
    MouseButton = enumType2(proto3, __protoPackage38, "MouseButton", [[0, "UNSPECIFIED"], [1, "LEFT"], [2, "RIGHT"], [3, "MIDDLE"], [4, "BACK"], [5, "FORWARD"]], 1);
    ScrollDirection = enumType2(proto3, __protoPackage38, "ScrollDirection", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "LEFT"], [4, "RIGHT"]], 1);
    KeyStroke = enumType2(proto3, __protoPackage38, "KeyStroke", [[0, "UNSPECIFIED"], [1, "TAP"], [2, "DOWN"], [3, "UP"]], 1);
    ComputerUseDriver = enumType2(proto3, __protoPackage38, "ComputerUseDriver", [[0, "UNSPECIFIED"], [1, "XDOTOOL"], [2, "NATIVE_X11"]], 1);
    Coordinate = class _Coordinate extends __protoMessage338 {
      constructor(data) {
        super();
        this.x = 0;
        this.y = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Coordinate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Coordinate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Coordinate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Coordinate, a, b2);
      }
      static $() {
        return ["Coordinate|1 x 5|2 y 5"];
      }
    };
    ComputerUseArgs = class _ComputerUseArgs extends __protoMessage338 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseArgs, a, b2);
      }
      static $() {
        return ["ComputerUseArgs|1 tool_call_id 9|2 actions #0*|3 description 9?|4 bind_unmapped_characters 8?|5 desktop_lease_actor_id 9?|6 screenshot_settle_ms 5?|10 native_x11_driver #1?", ComputerUseAction, NativeX11Driver];
      }
    };
    NativeX11Driver = class _NativeX11Driver extends __protoMessage338 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NativeX11Driver().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NativeX11Driver().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NativeX11Driver().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NativeX11Driver, a, b2);
      }
      static $() {
        return ["NativeX11Driver|1 typing_delay_ms 5?|2 allow_fallback 8?"];
      }
    };
    ComputerUseAction = class _ComputerUseAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseAction, a, b2);
      }
      static $() {
        return ["ComputerUseAction|1 mouse_move #0 action|2 click #1 action|3 mouse_down #2 action|4 mouse_up #3 action|5 drag #4 action|6 scroll #5 action|7 type #6 action|8 key #7 action|9 wait #8 action|10 screenshot #9 action|11 cursor_position #10 action", MouseMoveAction, ClickAction, MouseDownAction, MouseUpAction, DragAction, ScrollAction, TypeAction, KeyAction, WaitAction, ScreenshotAction, CursorPositionAction];
      }
    };
    MouseMoveAction = class _MouseMoveAction extends __protoMessage338 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MouseMoveAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MouseMoveAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MouseMoveAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MouseMoveAction, a, b2);
      }
      static $() {
        return ["MouseMoveAction|1 coordinate #0", Coordinate];
      }
    };
    ClickAction = class _ClickAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.button = MouseButton.UNSPECIFIED;
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClickAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClickAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClickAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClickAction, a, b2);
      }
      static $() {
        return ["ClickAction|1 coordinate #0?|2 button #1|3 count 5|4 modifier_keys 9?", Coordinate, MouseButton];
      }
    };
    MouseDownAction = class _MouseDownAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.button = MouseButton.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MouseDownAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MouseDownAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MouseDownAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MouseDownAction, a, b2);
      }
      static $() {
        return ["MouseDownAction|1 button #0", MouseButton];
      }
    };
    MouseUpAction = class _MouseUpAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.button = MouseButton.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MouseUpAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MouseUpAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MouseUpAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MouseUpAction, a, b2);
      }
      static $() {
        return ["MouseUpAction|1 button #0", MouseButton];
      }
    };
    DragAction = class _DragAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.path = [];
        this.button = MouseButton.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DragAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DragAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DragAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DragAction, a, b2);
      }
      static $() {
        return ["DragAction|1 path #0*|2 button #1|3 modifier_keys 9?", Coordinate, MouseButton];
      }
    };
    ScrollAction = class _ScrollAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.direction = ScrollDirection.UNSPECIFIED;
        this.amount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScrollAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScrollAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScrollAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScrollAction, a, b2);
      }
      static $() {
        return ["ScrollAction|1 coordinate #0?|2 direction #1|3 amount 5|4 modifier_keys 9?", Coordinate, ScrollDirection];
      }
    };
    TypeAction = class _TypeAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TypeAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TypeAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TypeAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TypeAction, a, b2);
      }
      static $() {
        return ["TypeAction|1 text 9"];
      }
    };
    KeyAction = class _KeyAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.key = "";
        this.stroke = KeyStroke.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeyAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeyAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeyAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeyAction, a, b2);
      }
      static $() {
        return ["KeyAction|1 key 9|2 hold_duration_ms 5?|3 stroke #0", KeyStroke];
      }
    };
    WaitAction = class _WaitAction extends __protoMessage338 {
      constructor(data) {
        super();
        this.durationMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WaitAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WaitAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WaitAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WaitAction, a, b2);
      }
      static $() {
        return ["WaitAction|1 duration_ms 5"];
      }
    };
    ScreenshotAction = class _ScreenshotAction extends __protoMessage338 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScreenshotAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScreenshotAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScreenshotAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScreenshotAction, a, b2);
      }
      static $() {
        return ["ScreenshotAction"];
      }
    };
    CursorPositionAction = class _CursorPositionAction extends __protoMessage338 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorPositionAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorPositionAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorPositionAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPositionAction, a, b2);
      }
      static $() {
        return ["CursorPositionAction"];
      }
    };
    ComputerUseResult = class _ComputerUseResult extends __protoMessage338 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseResult, a, b2);
      }
      static $() {
        return ["ComputerUseResult|1 success #0 result|2 error #1 result", ComputerUseSuccess, ComputerUseError];
      }
    };
    ComputerUseSuccess = class _ComputerUseSuccess extends __protoMessage338 {
      constructor(data) {
        super();
        this.actionCount = 0;
        this.durationMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseSuccess, a, b2);
      }
      static $() {
        return ["ComputerUseSuccess|1 action_count 5|2 duration_ms 5|3 screenshot 9?|4 log 9?|5 screenshot_path 9?|6 cursor_position #0?|7 settle_ms 5?|9 driver #1?", Coordinate, ComputerUseDriver];
      }
    };
    ComputerUseError = class _ComputerUseError extends __protoMessage338 {
      constructor(data) {
        super();
        this.error = "";
        this.actionCount = 0;
        this.durationMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseError, a, b2);
      }
      static $() {
        return ["ComputerUseError|1 error 9|2 action_count 5|3 duration_ms 5|4 log 9?|5 screenshot 9?|6 screenshot_path 9?|7 driver #0?", ComputerUseDriver];
      }
    };
    ComputerUseToolCall = class _ComputerUseToolCall extends __protoMessage338 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseToolCall, a, b2);
      }
      static $() {
        return ["ComputerUseToolCall|1 args #0|2 result #1", ComputerUseArgs, ComputerUseResult];
      }
    };
  }
});
var __protoPackage39, __protoMessage339, BackgroundShellSpawnArgs, BackgroundShellSpawnResult, BackgroundShellSpawnSuccess, BackgroundShellSpawnError, WriteShellStdinArgs, WriteShellStdinResult, WriteShellStdinSuccess, WriteShellStdinError;
var init_background_shell_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/background_shell_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_shell_exec_pb();
    init_sandbox_pb();
    init_utils_pb();
    init_compact();
    __protoPackage39 = "agent.v1.";
    __protoMessage339 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage39;
      }
    };
    BackgroundShellSpawnArgs = class _BackgroundShellSpawnArgs extends __protoMessage339 {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        this.toolCallId = "";
        this.enableWriteShellStdinTool = false;
        this.skipApproval = false;
        this.adminCommandDenylist = [];
        this.suppressStdinLogging = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnArgs, a, b2);
      }
      static $() {
        return ["BackgroundShellSpawnArgs|1 command 9|2 working_directory 9|3 tool_call_id 9|4 parsing_result #0|5 sandbox_policy #1?|6 enable_write_shell_stdin_tool 8|7 description 9?|8 classifier_result #2?|9 output_notification #3?|10 smart_mode_approval #4?|11 hook_approval_requirement #5?|12 skip_approval 8|13 conversation_id 9?|14 admin_command_denylist 9*|15 request_id 9?|16 suppress_stdin_logging 8|17 secret_scope_id 9?", ShellCommandParsingResult, SandboxPolicy, CommandClassifierResult, ShellOutputNotificationConfig, SmartModeApproval, ShellHookApprovalRequirement];
      }
    };
    BackgroundShellSpawnResult = class _BackgroundShellSpawnResult extends __protoMessage339 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnResult, a, b2);
      }
      static $() {
        return ["BackgroundShellSpawnResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result|5 sandbox_unsupported #4 result", BackgroundShellSpawnSuccess, BackgroundShellSpawnError, ShellRejected, ShellPermissionDenied, ShellSandboxUnsupported];
      }
    };
    BackgroundShellSpawnSuccess = class _BackgroundShellSpawnSuccess extends __protoMessage339 {
      constructor(data) {
        super();
        this.shellId = 0;
        this.command = "";
        this.workingDirectory = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnSuccess, a, b2);
      }
      static $() {
        return ["BackgroundShellSpawnSuccess|1 shell_id 13|2 command 9|3 working_directory 9|4 pid 13?"];
      }
    };
    BackgroundShellSpawnError = class _BackgroundShellSpawnError extends __protoMessage339 {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnError, a, b2);
      }
      static $() {
        return ["BackgroundShellSpawnError|1 command 9|2 working_directory 9|3 error 9"];
      }
    };
    WriteShellStdinArgs = class _WriteShellStdinArgs extends __protoMessage339 {
      constructor(data) {
        super();
        this.shellId = 0;
        this.chars = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinArgs, a, b2);
      }
      static $() {
        return ["WriteShellStdinArgs|1 shell_id 13|2 chars 9"];
      }
    };
    WriteShellStdinResult = class _WriteShellStdinResult extends __protoMessage339 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinResult, a, b2);
      }
      static $() {
        return ["WriteShellStdinResult|1 success #0 result|2 error #1 result", WriteShellStdinSuccess, WriteShellStdinError];
      }
    };
    WriteShellStdinSuccess = class _WriteShellStdinSuccess extends __protoMessage339 {
      constructor(data) {
        super();
        this.shellId = 0;
        this.terminalFileLengthBeforeInputWritten = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinSuccess, a, b2);
      }
      static $() {
        return ["WriteShellStdinSuccess|1 shell_id 13|2 terminal_file_length_before_input_written 13"];
      }
    };
    WriteShellStdinError = class _WriteShellStdinError extends __protoMessage339 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinError, a, b2);
      }
      static $() {
        return ["WriteShellStdinError|1 error 9"];
      }
    };
  }
});
var __protoPackage40, __protoMessage340, WriteShellStdinToolCall;
var init_write_shell_stdin_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/write_shell_stdin_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_background_shell_exec_pb();
    init_compact();
    __protoPackage40 = "agent.v1.";
    __protoMessage340 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage40;
      }
    };
    WriteShellStdinToolCall = class _WriteShellStdinToolCall extends __protoMessage340 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinToolCall, a, b2);
      }
      static $() {
        return ["WriteShellStdinToolCall|1 args #0|2 result #1", WriteShellStdinArgs, WriteShellStdinResult];
      }
    };
  }
});
var __protoPackage41, __protoMessage341, ReflectArgs, ReflectResult, ReflectSuccess, ReflectError, ReflectToolCall;