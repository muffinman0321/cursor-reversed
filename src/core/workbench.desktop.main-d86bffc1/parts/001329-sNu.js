sNu,
  coe,
  ebe,
  Skt,
  gDn,
  K$,
  ZHs,
  JUi,
  e8i,
  QHs,
  JHs,
  t8i,
  eWs,
  tWs,
  n8i,
  oNu,
  nWs,
  i8i,
  fHt,
  Eq = W({
    "subagents_pb.js"() {
      "use strict";

      I(), yi(), sNu = S.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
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
      }]), coe = S.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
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
      }]), ebe = S.makeEnum("agent.v1.SubagentBackgroundReason", [{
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
      }]), Skt = S.makeEnum("agent.v1.BackgroundTaskCompletionReason", [{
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
      }]), gDn = S.makeEnum("agent.v1.TaskMode", [{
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
      }]), K$ = S.makeMessageType("agent.v1.SubagentType", () => [{
        no: 1,
        name: "unspecified",
        kind: "message",
        T: ZHs,
        oneof: "type"
      }, {
        no: 2,
        name: "computer_use",
        kind: "message",
        T: JUi,
        oneof: "type"
      }, {
        no: 3,
        name: "custom",
        kind: "message",
        T: i8i,
        oneof: "type"
      }, {
        no: 4,
        name: "explore",
        kind: "message",
        T: e8i,
        oneof: "type"
      }, {
        no: 5,
        name: "media_review",
        kind: "message",
        T: QHs,
        oneof: "type"
      }, {
        no: 6,
        name: "bash",
        kind: "message",
        T: JHs,
        oneof: "type"
      }, {
        no: 7,
        name: "browser_use",
        kind: "message",
        T: eWs,
        oneof: "type"
      }, {
        no: 8,
        name: "shell",
        kind: "message",
        T: t8i,
        oneof: "type"
      }, {
        no: 9,
        name: "vm_setup_helper",
        kind: "message",
        T: tWs,
        oneof: "type"
      }, {
        no: 10,
        name: "debug",
        kind: "message",
        T: n8i,
        oneof: "type"
      }, {
        no: 11,
        name: "cursor_guide",
        kind: "message",
        T: oNu,
        oneof: "type"
      }, {
        no: 12,
        name: "watch_video",
        kind: "message",
        T: nWs,
        oneof: "type"
      }]), ZHs = S.makeMessageType("agent.v1.SubagentTypeUnspecified", []), JUi = S.makeMessageType("agent.v1.SubagentTypeComputerUse", []), e8i = S.makeMessageType("agent.v1.SubagentTypeExplore", []), QHs = S.makeMessageType("agent.v1.SubagentTypeMediaReview", []), JHs = S.makeMessageType("agent.v1.SubagentTypeBash", []), t8i = S.makeMessageType("agent.v1.SubagentTypeShell", []), eWs = S.makeMessageType("agent.v1.SubagentTypeBrowserUse", []), tWs = S.makeMessageType("agent.v1.SubagentTypeVmSetupHelper", []), n8i = S.makeMessageType("agent.v1.SubagentTypeDebug", []), oNu = S.makeMessageType("agent.v1.SubagentTypeCursorGuide", []), nWs = S.makeMessageType("agent.v1.SubagentTypeWatchVideo", []), i8i = S.makeMessageType("agent.v1.SubagentTypeCustom", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), fHt = S.makeMessageType("agent.v1.CustomSubagent", () => [{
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
        T: S.getEnumType(sNu)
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
  vHt,
  kkt,
  aNu,
  _Ht,
  cNu,
  fDn,
  lNu,
  uNu,
  r8i,
  vDn,
  YUe = W({
    "ls_exec_pb.js"() {
      "use strict";

      I(), yi(), VUe(), vHt = S.makeMessageType("agent.v1.LsArgs", () => [{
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
        T: she,
        opt: !0
      }, {
        no: 5,
        name: "timeout_ms",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), kkt = S.makeMessageType("agent.v1.LsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: aNu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: fDn,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: lNu,
        oneof: "result"
      }, {
        no: 4,
        name: "timeout",
        kind: "message",
        T: uNu,
        oneof: "result"
      }]), aNu = S.makeMessageType("agent.v1.LsSuccess", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: _Ht
      }]), _Ht = S.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: _Ht,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: cNu,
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
      }]), cNu = S.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: r8i,
        opt: !0
      }], {
        localName: "LsDirectoryTreeNode_File"
      }), fDn = S.makeMessageType("agent.v1.LsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), lNu = S.makeMessageType("agent.v1.LsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), uNu = S.makeMessageType("agent.v1.LsTimeout", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: _Ht
      }]), r8i = S.makeMessageType("agent.v1.TerminalMetadata", () => [{
        no: 1,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "last_commands",
        kind: "message",
        T: vDn,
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
        T: vDn,
        opt: !0
      }]), vDn = S.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
  wkt,
  bHt,
  dNu,
  iWs,
  yHt,
  _Dn,
  hNu,
  rWs,
  pNu,
  mNu,
  gNu,
  fNu,
  vNu,
  _Nu,
  bNu,
  yNu,
  SNu,
  kNu,
  wNu,
  bDn,
  sWs,
  oWs,
  aWs,
  yDn = W({
    "computer_use_tool_pb.js"() {
      "use strict";

      I(), yi(), wkt = S.makeEnum("agent.v1.MouseButton", [{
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
      }]), bHt = S.makeEnum("agent.v1.ScrollDirection", [{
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
      }]), dNu = S.makeEnum("agent.v1.KeyStroke", [{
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
      }]), iWs = S.makeEnum("agent.v1.ComputerUseDriver", [{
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
      }]), yHt = S.makeMessageType("agent.v1.Coordinate", () => [{
        no: 1,
        name: "x",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "y",
        kind: "scalar",
        T: 5
      }]), _Dn = S.makeMessageType("agent.v1.ComputerUseArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: rWs,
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
        T: hNu,
        opt: !0
      }]), hNu = S.makeMessageType("agent.v1.NativeX11Driver", () => [{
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
      }]), rWs = S.makeMessageType("agent.v1.ComputerUseAction", () => [{
        no: 1,
        name: "mouse_move",
        kind: "message",
        T: pNu,
        oneof: "action"
      }, {
        no: 2,
        name: "click",
        kind: "message",
        T: mNu,
        oneof: "action"
      }, {
        no: 3,
        name: "mouse_down",
        kind: "message",
        T: gNu,
        oneof: "action"
      }, {
        no: 4,
        name: "mouse_up",
        kind: "message",
        T: fNu,
        oneof: "action"
      }, {
        no: 5,
        name: "drag",
        kind: "message",
        T: vNu,
        oneof: "action"
      }, {
        no: 6,
        name: "scroll",
        kind: "message",
        T: _Nu,
        oneof: "action"
      }, {
        no: 7,
        name: "type",
        kind: "message",
        T: bNu,
        oneof: "action"
      }, {
        no: 8,
        name: "key",
        kind: "message",
        T: yNu,
        oneof: "action"
      }, {
        no: 9,
        name: "wait",
        kind: "message",
        T: SNu,
        oneof: "action"
      }, {
        no: 10,
        name: "screenshot",
        kind: "message",
        T: kNu,
        oneof: "action"
      }, {
        no: 11,
        name: "cursor_position",
        kind: "message",
        T: wNu,
        oneof: "action"
      }]), pNu = S.makeMessageType("agent.v1.MouseMoveAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yHt
      }]), mNu = S.makeMessageType("agent.v1.ClickAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yHt,
        opt: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: S.getEnumType(wkt)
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
      }]), gNu = S.makeMessageType("agent.v1.MouseDownAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: S.getEnumType(wkt)
      }]), fNu = S.makeMessageType("agent.v1.MouseUpAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: S.getEnumType(wkt)
      }]), vNu = S.makeMessageType("agent.v1.DragAction", () => [{
        no: 1,
        name: "path",
        kind: "message",
        T: yHt,
        repeated: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: S.getEnumType(wkt)
      }, {
        no: 3,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), _Nu = S.makeMessageType("agent.v1.ScrollAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yHt,
        opt: !0
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: S.getEnumType(bHt)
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
      }]), bNu = S.makeMessageType("agent.v1.TypeAction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]), yNu = S.makeMessageType("agent.v1.KeyAction", () => [{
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
        T: S.getEnumType(dNu)
      }]), SNu = S.makeMessageType("agent.v1.WaitAction", () => [{
        no: 1,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }]), kNu = S.makeMessageType("agent.v1.ScreenshotAction", []), wNu = S.makeMessageType("agent.v1.CursorPositionAction", []), bDn = S.makeMessageType("agent.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: sWs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: oWs,
        oneof: "result"
      }]), sWs = S.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
        T: yHt,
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
        T: S.getEnumType(iWs),
        opt: !0
      }]), oWs = S.makeMessageType("agent.v1.ComputerUseError", () => [{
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
        T: S.getEnumType(iWs),
        opt: !0
      }]), aWs = S.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _Dn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bDn
      }]);
    }
  }),
  CNu,
  s8i,
  TNu,
  cWs,
  lWs,
  ENu,
  INu,
  xNu = W({
    "report_bugfix_results_tool_pb.js"() {
      "use strict";

      I(), yi(), CNu = S.makeEnum("agent.v1.BugfixVerdict", [{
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
      }]), s8i = S.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
        T: S.getEnumType(CNu)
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
      }]), TNu = S.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "results",
        kind: "message",
        T: s8i,
        repeated: !0
      }]), cWs = S.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: s8i,
        repeated: !0
      }]), lWs = S.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), ENu = S.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cWs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: lWs,
        oneof: "result"
      }]), INu = S.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: TNu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ENu
      }]);
    }
  }),
  uWs = {}