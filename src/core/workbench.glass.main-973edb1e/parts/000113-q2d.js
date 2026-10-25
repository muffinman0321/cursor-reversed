q2d,
  bve,
  FAe,
  mBt,
  dri,
  wY,
  fBo,
  Vwr,
  Kwr,
  gBo,
  vBo,
  Ywr,
  _Bo,
  bBo,
  Xwr,
  z2d,
  yBo,
  Qwr,
  ign,
  Dte = L({
    "subagents_pb.js"() {
      "use strict";

      E(), hr(), q2d = x.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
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
      }]), bve = x.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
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
      }]), FAe = x.makeEnum("agent.v1.SubagentBackgroundReason", [{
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
      }]), mBt = x.makeEnum("agent.v1.BackgroundTaskCompletionReason", [{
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
      }]), dri = x.makeEnum("agent.v1.TaskMode", [{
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
      }]), wY = x.makeMessageType("agent.v1.SubagentType", () => [{
        no: 1,
        name: "unspecified",
        kind: "message",
        T: fBo,
        oneof: "type"
      }, {
        no: 2,
        name: "computer_use",
        kind: "message",
        T: Vwr,
        oneof: "type"
      }, {
        no: 3,
        name: "custom",
        kind: "message",
        T: Qwr,
        oneof: "type"
      }, {
        no: 4,
        name: "explore",
        kind: "message",
        T: Kwr,
        oneof: "type"
      }, {
        no: 5,
        name: "media_review",
        kind: "message",
        T: gBo,
        oneof: "type"
      }, {
        no: 6,
        name: "bash",
        kind: "message",
        T: vBo,
        oneof: "type"
      }, {
        no: 7,
        name: "browser_use",
        kind: "message",
        T: _Bo,
        oneof: "type"
      }, {
        no: 8,
        name: "shell",
        kind: "message",
        T: Ywr,
        oneof: "type"
      }, {
        no: 9,
        name: "vm_setup_helper",
        kind: "message",
        T: bBo,
        oneof: "type"
      }, {
        no: 10,
        name: "debug",
        kind: "message",
        T: Xwr,
        oneof: "type"
      }, {
        no: 11,
        name: "cursor_guide",
        kind: "message",
        T: z2d,
        oneof: "type"
      }, {
        no: 12,
        name: "watch_video",
        kind: "message",
        T: yBo,
        oneof: "type"
      }]), fBo = x.makeMessageType("agent.v1.SubagentTypeUnspecified", []), Vwr = x.makeMessageType("agent.v1.SubagentTypeComputerUse", []), Kwr = x.makeMessageType("agent.v1.SubagentTypeExplore", []), gBo = x.makeMessageType("agent.v1.SubagentTypeMediaReview", []), vBo = x.makeMessageType("agent.v1.SubagentTypeBash", []), Ywr = x.makeMessageType("agent.v1.SubagentTypeShell", []), _Bo = x.makeMessageType("agent.v1.SubagentTypeBrowserUse", []), bBo = x.makeMessageType("agent.v1.SubagentTypeVmSetupHelper", []), Xwr = x.makeMessageType("agent.v1.SubagentTypeDebug", []), z2d = x.makeMessageType("agent.v1.SubagentTypeCursorGuide", []), yBo = x.makeMessageType("agent.v1.SubagentTypeWatchVideo", []), Qwr = x.makeMessageType("agent.v1.SubagentTypeCustom", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), ign = x.makeMessageType("agent.v1.CustomSubagent", () => [{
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
        T: x.getEnumType(q2d)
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
  rgn,
  fBt,
  V2d,
  sgn,
  K2d,
  hri,
  Y2d,
  X2d,
  Zwr,
  pri,
  xtt = L({
    "ls_exec_pb.js"() {
      "use strict";

      E(), hr(), Ctt(), rgn = x.makeMessageType("agent.v1.LsArgs", () => [{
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
        T: Wke,
        opt: !0
      }, {
        no: 5,
        name: "timeout_ms",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), fBt = x.makeMessageType("agent.v1.LsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: V2d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hri,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Y2d,
        oneof: "result"
      }, {
        no: 4,
        name: "timeout",
        kind: "message",
        T: X2d,
        oneof: "result"
      }]), V2d = x.makeMessageType("agent.v1.LsSuccess", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: sgn
      }]), sgn = x.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: sgn,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: K2d,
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
      }]), K2d = x.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: Zwr,
        opt: !0
      }], {
        localName: "LsDirectoryTreeNode_File"
      }), hri = x.makeMessageType("agent.v1.LsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Y2d = x.makeMessageType("agent.v1.LsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), X2d = x.makeMessageType("agent.v1.LsTimeout", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: sgn
      }]), Zwr = x.makeMessageType("agent.v1.TerminalMetadata", () => [{
        no: 1,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "last_commands",
        kind: "message",
        T: pri,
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
        T: pri,
        opt: !0
      }]), pri = x.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
  gBt,
  ogn,
  Q2d,
  SBo,
  agn,
  mri,
  Z2d,
  kBo,
  J2d,
  ePd,
  tPd,
  nPd,
  iPd,
  rPd,
  sPd,
  oPd,
  aPd,
  lPd,
  cPd,
  fri,
  wBo,
  CBo,
  TBo,
  gri = L({
    "computer_use_tool_pb.js"() {
      "use strict";

      E(), hr(), gBt = x.makeEnum("agent.v1.MouseButton", [{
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
      }]), ogn = x.makeEnum("agent.v1.ScrollDirection", [{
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
      }]), Q2d = x.makeEnum("agent.v1.KeyStroke", [{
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
      }]), SBo = x.makeEnum("agent.v1.ComputerUseDriver", [{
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
      }]), agn = x.makeMessageType("agent.v1.Coordinate", () => [{
        no: 1,
        name: "x",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "y",
        kind: "scalar",
        T: 5
      }]), mri = x.makeMessageType("agent.v1.ComputerUseArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: kBo,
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
        T: Z2d,
        opt: !0
      }]), Z2d = x.makeMessageType("agent.v1.NativeX11Driver", () => [{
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
      }]), kBo = x.makeMessageType("agent.v1.ComputerUseAction", () => [{
        no: 1,
        name: "mouse_move",
        kind: "message",
        T: J2d,
        oneof: "action"
      }, {
        no: 2,
        name: "click",
        kind: "message",
        T: ePd,
        oneof: "action"
      }, {
        no: 3,
        name: "mouse_down",
        kind: "message",
        T: tPd,
        oneof: "action"
      }, {
        no: 4,
        name: "mouse_up",
        kind: "message",
        T: nPd,
        oneof: "action"
      }, {
        no: 5,
        name: "drag",
        kind: "message",
        T: iPd,
        oneof: "action"
      }, {
        no: 6,
        name: "scroll",
        kind: "message",
        T: rPd,
        oneof: "action"
      }, {
        no: 7,
        name: "type",
        kind: "message",
        T: sPd,
        oneof: "action"
      }, {
        no: 8,
        name: "key",
        kind: "message",
        T: oPd,
        oneof: "action"
      }, {
        no: 9,
        name: "wait",
        kind: "message",
        T: aPd,
        oneof: "action"
      }, {
        no: 10,
        name: "screenshot",
        kind: "message",
        T: lPd,
        oneof: "action"
      }, {
        no: 11,
        name: "cursor_position",
        kind: "message",
        T: cPd,
        oneof: "action"
      }]), J2d = x.makeMessageType("agent.v1.MouseMoveAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: agn
      }]), ePd = x.makeMessageType("agent.v1.ClickAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: agn,
        opt: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: x.getEnumType(gBt)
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
      }]), tPd = x.makeMessageType("agent.v1.MouseDownAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: x.getEnumType(gBt)
      }]), nPd = x.makeMessageType("agent.v1.MouseUpAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: x.getEnumType(gBt)
      }]), iPd = x.makeMessageType("agent.v1.DragAction", () => [{
        no: 1,
        name: "path",
        kind: "message",
        T: agn,
        repeated: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: x.getEnumType(gBt)
      }, {
        no: 3,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), rPd = x.makeMessageType("agent.v1.ScrollAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: agn,
        opt: !0
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: x.getEnumType(ogn)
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
      }]), sPd = x.makeMessageType("agent.v1.TypeAction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]), oPd = x.makeMessageType("agent.v1.KeyAction", () => [{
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
        T: x.getEnumType(Q2d)
      }]), aPd = x.makeMessageType("agent.v1.WaitAction", () => [{
        no: 1,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }]), lPd = x.makeMessageType("agent.v1.ScreenshotAction", []), cPd = x.makeMessageType("agent.v1.CursorPositionAction", []), fri = x.makeMessageType("agent.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: wBo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CBo,
        oneof: "result"
      }]), wBo = x.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
        T: agn,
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
        T: x.getEnumType(SBo),
        opt: !0
      }]), CBo = x.makeMessageType("agent.v1.ComputerUseError", () => [{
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
        T: x.getEnumType(SBo),
        opt: !0
      }]), TBo = x.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mri
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: fri
      }]);
    }
  }),
  uPd,
  Jwr,
  dPd,
  EBo,
  IBo,
  hPd,
  pPd,
  mPd = L({
    "report_bugfix_results_tool_pb.js"() {
      "use strict";

      E(), hr(), uPd = x.makeEnum("agent.v1.BugfixVerdict", [{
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
      }]), Jwr = x.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
        T: x.getEnumType(uPd)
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
      }]), dPd = x.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "results",
        kind: "message",
        T: Jwr,
        repeated: !0
      }]), EBo = x.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Jwr,
        repeated: !0
      }]), IBo = x.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), hPd = x.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: EBo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: IBo,
        oneof: "result"
      }]), pPd = x.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dPd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hPd
      }]);
    }
  }),
  xBo = {}