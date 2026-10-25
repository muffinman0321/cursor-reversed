Qg = g({
    "subagents_pb.js"() {
      "use strict";

      p(), U(), uJ = c.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
        no: 0,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_DEFAULT",
        localName: "DEFAULT"
      }, {
        no: 2,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_READONLY",
        localName: "READONLY"
      }, {
        no: 3,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_AGENT_ONLY",
        localName: "AGENT_ONLY"
      }]), yw = c.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
        no: 0,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_LOCAL",
        localName: "LOCAL"
      }, {
        no: 2,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_CLOUD",
        localName: "CLOUD"
      }]), mJ = c.makeEnum("agent.v1.SubagentBackgroundReason", [{
        no: 0,
        name: "SUBAGENT_BACKGROUND_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_BACKGROUND_REASON_AGENT_REQUEST",
        localName: "AGENT_REQUEST"
      }, {
        no: 2,
        name: "SUBAGENT_BACKGROUND_REASON_USER_REQUEST",
        localName: "USER_REQUEST"
      }, {
        no: 3,
        name: "SUBAGENT_BACKGROUND_REASON_QUEUED_FOLLOW_UP",
        localName: "QUEUED_FOLLOW_UP"
      }]), CN = c.makeEnum("agent.v1.BackgroundTaskCompletionReason", [{
        no: 0,
        name: "BACKGROUND_TASK_COMPLETION_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BACKGROUND_TASK_COMPLETION_REASON_TASK_FINISHED",
        localName: "TASK_FINISHED"
      }, {
        no: 2,
        name: "BACKGROUND_TASK_COMPLETION_REASON_TASK_PROGRESS",
        localName: "TASK_PROGRESS"
      }, {
        no: 3,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_REPARENTED",
        localName: "WORKER_REPARENTED"
      }, {
        no: 4,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_MESSAGE",
        localName: "WORKER_MESSAGE"
      }, {
        no: 5,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_NEEDS_ATTENTION",
        localName: "WORKER_NEEDS_ATTENTION"
      }]), IN = c.makeEnum("agent.v1.TaskMode", [{
        no: 0,
        name: "TASK_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TASK_MODE_AGENT",
        localName: "AGENT"
      }, {
        no: 2,
        name: "TASK_MODE_PLAN",
        localName: "PLAN"
      }]), AN = c.makeMessageType("agent.v1.SubagentType", () => [{
        no: 1,
        name: "unspecified",
        kind: "message",
        T: pJ,
        oneof: "type"
      }, {
        no: 2,
        name: "computer_use",
        kind: "message",
        T: hJ,
        oneof: "type"
      }, {
        no: 3,
        name: "custom",
        kind: "message",
        T: EJ,
        oneof: "type"
      }, {
        no: 4,
        name: "explore",
        kind: "message",
        T: gJ,
        oneof: "type"
      }, {
        no: 5,
        name: "media_review",
        kind: "message",
        T: fJ,
        oneof: "type"
      }, {
        no: 6,
        name: "bash",
        kind: "message",
        T: _J,
        oneof: "type"
      }, {
        no: 7,
        name: "browser_use",
        kind: "message",
        T: TJ,
        oneof: "type"
      }, {
        no: 8,
        name: "shell",
        kind: "message",
        T: vJ,
        oneof: "type"
      }, {
        no: 9,
        name: "vm_setup_helper",
        kind: "message",
        T: kJ,
        oneof: "type"
      }, {
        no: 10,
        name: "debug",
        kind: "message",
        T: SJ,
        oneof: "type"
      }, {
        no: 11,
        name: "cursor_guide",
        kind: "message",
        T: yJ,
        oneof: "type"
      }, {
        no: 12,
        name: "watch_video",
        kind: "message",
        T: wJ,
        oneof: "type"
      }]), pJ = c.makeMessageType("agent.v1.SubagentTypeUnspecified", []), hJ = c.makeMessageType("agent.v1.SubagentTypeComputerUse", []), gJ = c.makeMessageType("agent.v1.SubagentTypeExplore", []), fJ = c.makeMessageType("agent.v1.SubagentTypeMediaReview", []), _J = c.makeMessageType("agent.v1.SubagentTypeBash", []), vJ = c.makeMessageType("agent.v1.SubagentTypeShell", []), TJ = c.makeMessageType("agent.v1.SubagentTypeBrowserUse", []), kJ = c.makeMessageType("agent.v1.SubagentTypeVmSetupHelper", []), SJ = c.makeMessageType("agent.v1.SubagentTypeDebug", []), yJ = c.makeMessageType("agent.v1.SubagentTypeCursorGuide", []), wJ = c.makeMessageType("agent.v1.SubagentTypeWatchVideo", []), EJ = c.makeMessageType("agent.v1.SubagentTypeCustom", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), MN = c.makeMessageType("agent.v1.CustomSubagent", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "tools",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "model",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "permission_mode",
        kind: "enum",
        T: c.getEnumType(uJ)
      }, {
        no: 8,
        name: "is_background",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "force_default_model",
        kind: "scalar",
        T: 8
      }, {
        no: 14,
        name: "source",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  bJ,
  RJ,
  CJ,
  Cu,
  IJ,
  AJ,
  MJ,
  PJ,
  PN,
  NN,
  Zg = g({
    "ls_exec_pb.js"() {
      "use strict";

      p(), U(), Jg(), bJ = c.makeMessageType("agent.v1.LsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ignore",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "sandbox_policy",
        kind: "message",
        T: Pa,
        opt: !0
      }, {
        no: 5,
        name: "timeout_ms",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), RJ = c.makeMessageType("agent.v1.LsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: CJ,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: AJ,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: MJ,
        oneof: "result"
      }, {
        no: 4,
        name: "timeout",
        kind: "message",
        T: PJ,
        oneof: "result"
      }]), CJ = c.makeMessageType("agent.v1.LsSuccess", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: Cu
      }]), Cu = c.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: Cu,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: IJ,
        repeated: !0
      }, {
        no: 4,
        name: "children_were_processed",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "full_subtree_extension_counts",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 5
        }
      }, {
        no: 6,
        name: "num_files",
        kind: "scalar",
        T: 5
      }]), IJ = c.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: PN,
        opt: !0
      }], {
        localName: "LsDirectoryTreeNode_File"
      }), AJ = c.makeMessageType("agent.v1.LsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), MJ = c.makeMessageType("agent.v1.LsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), PJ = c.makeMessageType("agent.v1.LsTimeout", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: Cu
      }]), PN = c.makeMessageType("agent.v1.TerminalMetadata", () => [{
        no: 1,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "last_commands",
        kind: "message",
        T: NN,
        repeated: !0
      }, {
        no: 3,
        name: "last_modified_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "current_command",
        kind: "message",
        T: NN,
        opt: !0
      }]), NN = c.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "timestamp_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "duration_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }], {
        localName: "TerminalMetadata_Command"
      });
    }
  }),
  ef,
  NJ,
  DJ,
  DN,
  Iu,
  OJ,
  LJ,
  ON,
  UJ,
  xJ,
  FJ,
  WJ,
  BJ,
  GJ,
  VJ,
  $J,
  jJ,
  HJ,
  qJ,
  KJ,
  LN,
  UN,
  zJ,
  xN = g({
    "computer_use_tool_pb.js"() {
      "use strict";

      p(), U(), ef = c.makeEnum("agent.v1.MouseButton", [{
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
      }]), NJ = c.makeEnum("agent.v1.ScrollDirection", [{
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
      }]), DJ = c.makeEnum("agent.v1.KeyStroke", [{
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
      }]), DN = c.makeEnum("agent.v1.ComputerUseDriver", [{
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
      }]), Iu = c.makeMessageType("agent.v1.Coordinate", () => [{
        no: 1,
        name: "x",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "y",
        kind: "scalar",
        T: 5
      }]), OJ = c.makeMessageType("agent.v1.ComputerUseArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: ON,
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
        T: LJ,
        opt: !0
      }]), LJ = c.makeMessageType("agent.v1.NativeX11Driver", () => [{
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
      }]), ON = c.makeMessageType("agent.v1.ComputerUseAction", () => [{
        no: 1,
        name: "mouse_move",
        kind: "message",
        T: UJ,
        oneof: "action"
      }, {
        no: 2,
        name: "click",
        kind: "message",
        T: xJ,
        oneof: "action"
      }, {
        no: 3,
        name: "mouse_down",
        kind: "message",
        T: FJ,
        oneof: "action"
      }, {
        no: 4,
        name: "mouse_up",
        kind: "message",
        T: WJ,
        oneof: "action"
      }, {
        no: 5,
        name: "drag",
        kind: "message",
        T: BJ,
        oneof: "action"
      }, {
        no: 6,
        name: "scroll",
        kind: "message",
        T: GJ,
        oneof: "action"
      }, {
        no: 7,
        name: "type",
        kind: "message",
        T: VJ,
        oneof: "action"
      }, {
        no: 8,
        name: "key",
        kind: "message",
        T: $J,
        oneof: "action"
      }, {
        no: 9,
        name: "wait",
        kind: "message",
        T: jJ,
        oneof: "action"
      }, {
        no: 10,
        name: "screenshot",
        kind: "message",
        T: HJ,
        oneof: "action"
      }, {
        no: 11,
        name: "cursor_position",
        kind: "message",
        T: qJ,
        oneof: "action"
      }]), UJ = c.makeMessageType("agent.v1.MouseMoveAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: Iu
      }]), xJ = c.makeMessageType("agent.v1.ClickAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: Iu,
        opt: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: c.getEnumType(ef)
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
      }]), FJ = c.makeMessageType("agent.v1.MouseDownAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: c.getEnumType(ef)
      }]), WJ = c.makeMessageType("agent.v1.MouseUpAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: c.getEnumType(ef)
      }]), BJ = c.makeMessageType("agent.v1.DragAction", () => [{
        no: 1,
        name: "path",
        kind: "message",
        T: Iu,
        repeated: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: c.getEnumType(ef)
      }, {
        no: 3,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), GJ = c.makeMessageType("agent.v1.ScrollAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: Iu,
        opt: !0
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: c.getEnumType(NJ)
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
      }]), VJ = c.makeMessageType("agent.v1.TypeAction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]), $J = c.makeMessageType("agent.v1.KeyAction", () => [{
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
        T: c.getEnumType(DJ)
      }]), jJ = c.makeMessageType("agent.v1.WaitAction", () => [{
        no: 1,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }]), HJ = c.makeMessageType("agent.v1.ScreenshotAction", []), qJ = c.makeMessageType("agent.v1.CursorPositionAction", []), KJ = c.makeMessageType("agent.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: UN,
        oneof: "result"
      }]), LN = c.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
        T: Iu,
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
        T: c.getEnumType(DN),
        opt: !0
      }]), UN = c.makeMessageType("agent.v1.ComputerUseError", () => [{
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
        T: c.getEnumType(DN),
        opt: !0
      }]), zJ = c.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: OJ
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: KJ
      }]);
    }
  }),
  YJ,
  ww,
  JJ,
  FN,
  WN,
  XJ,
  QJ,
  ZJ = g({
    "report_bugfix_results_tool_pb.js"() {
      "use strict";

      p(), U(), YJ = c.makeEnum("agent.v1.BugfixVerdict", [{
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
      }]), ww = c.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
        T: c.getEnumType(YJ)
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
      }]), JJ = c.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "results",
        kind: "message",
        T: ww,
        repeated: !0
      }]), FN = c.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: ww,
        repeated: !0
      }]), WN = c.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), XJ = c.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: FN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: WN,
        oneof: "result"
      }]), QJ = c.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: JJ
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: XJ
      }]);
    }
  }),
  tf,
  eX,
  tX,
  nX,
  rX,
  sX,
  iX,
  aX,
  Ew,
  oX,
  cX,
  BN,
  GN,
  lX,
  dX,
  uX,
  mX,
  pX,
  hX,
  gX,
  fX,
  _X,
  vX,
  TX,
  kX,
  rl,
  SX,
  yX,
  wX,
  EX,
  bX,
  RX,
  bw,
  CX,
  IX,
  AX,
  MX,
  PX,
  NX,
  VN,
  DX,
  OX,
  LX,
  UX,
  xX,
  FX,
  WX,
  BX,
  GX,
  VX,
  $X,
  jX,
  $N,
  HX,
  qX,
  KX,
  zX,
  YX,
  JX,
  XX,
  QX,
  ZX,
  eQ,
  tQ,
  jN,
  nQ,
  rQ,
  sQ,
  iQ,
  aQ,
  oQ,
  cQ,
  lQ,
  dQ,
  uQ,
  HN,
  mQ,
  qN,
  KN,
  pQ,
  hQ,
  gQ,
  fQ,
  _Q,
  vQ,
  TQ,
  kQ,
  SQ,
  zN,
  yQ,
  wQ,
  EQ,
  YN,
  bQ,
  RQ,
  CQ,
  IQ,
  AQ,
  MQ,
  PQ,
  NQ,
  DQ,
  OQ,
  LQ,
  UQ,
  xQ,
  FQ,
  JN,
  WQ,
  BQ,
  GQ,
  VQ,
  $Q,
  jQ,
  HQ,
  qQ,
  KQ,
  zQ,
  YQ,
  JQ,
  XQ,
  QQ,
  ZQ,
  eZ,
  tZ,
  nZ,
  rZ,
  sZ,
  iZ,
  aZ,
  oZ,
  cZ,
  lZ,
  dZ,
  XN,
  uZ,
  mZ,
  pZ,
  hZ,
  gZ,
  fZ,
  _Z,
  vZ,
  QN,
  TZ,
  kZ,
  SZ,
  yZ,
  wZ,
  EZ,
  bZ,
  ZN,
  RZ,
  CZ,
  IZ,
  AZ,
  MZ,
  PZ,
  NZ,
  DZ,
  OZ,
  eD,
  LZ,
  UZ,
  xZ,
  FZ,
  WZ,
  BZ,
  GZ,
  VZ,
  $Z,
  jZ,
  HZ,
  qZ,
  KZ,
  Ys,
  zZ,
  YZ,
  JZ,
  XZ,
  QZ,
  ZZ,
  tD,
  nD,
  eee,
  tee,
  rD,
  nee,
  ree,
  see,
  iee,
  aee,
  oee,
  cee,
  lee,
  dee,
  uee,
  mee,
  pee,
  hee,
  gee,
  fee,
  _ee,
  vee,
  Tee,
  kee,
  See,
  yee,
  wee,
  Eee,
  bee,
  Ree,
  sD,
  Cee,
  Iee,
  Aee,
  Mee,
  Pee,
  iD,
  Nee,
  Dee,
  aD,
  Oee,
  Lee,
  Uee,
  oD,
  xee,
  Fee,
  cD,
  Wee,
  Bee,
  Gee,
  Vee,
  $ee,
  jee,
  Hee,
  qee,
  Kee,
  zee