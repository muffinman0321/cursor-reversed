Jg = g({
    "sandbox_pb.js"() {
      "use strict";

      p(), U(), lY = c.makeMessageType("agent.v1.NetworkPolicyLoggingConfig", () => [{
        no: 1,
        name: "decision_log_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "log_format",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), dY = c.makeMessageType("agent.v1.NetworkPolicy", () => [{
        no: 1,
        name: "version",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 2,
        name: "default_action",
        kind: "enum",
        T: c.getEnumType(uY),
        opt: !0
      }, {
        no: 3,
        name: "deny",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "allow",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "logging",
        kind: "message",
        T: lY,
        opt: !0
      }]), uY = c.makeEnum("agent.v1.NetworkPolicy.DefaultAction", [{
        no: 0,
        name: "DEFAULT_ACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DEFAULT_ACTION_ALLOW",
        localName: "ALLOW"
      }, {
        no: 2,
        name: "DEFAULT_ACTION_DENY",
        localName: "DENY"
      }]), Pa = c.makeMessageType("agent.v1.SandboxPolicy", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: c.getEnumType(mY)
      }, {
        no: 2,
        name: "network_access",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "additional_readwrite_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "additional_readonly_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "debug_output_dir",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "disable_tmp_write",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "allowlist_escalated",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "enable_shared_build_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "network_policy",
        kind: "message",
        T: dY,
        opt: !0
      }, {
        no: 11,
        name: "network_policy_strict",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "capture_denies",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 13,
        name: "skip_statsig_defaults",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "read_boundary",
        kind: "enum",
        T: c.getEnumType(pY)
      }, {
        no: 15,
        name: "additional_read_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), mY = c.makeEnum("agent.v1.SandboxPolicy.Type", [{
        no: 0,
        name: "TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TYPE_INSECURE_NONE",
        localName: "INSECURE_NONE"
      }, {
        no: 2,
        name: "TYPE_WORKSPACE_READWRITE",
        localName: "WORKSPACE_READWRITE"
      }, {
        no: 3,
        name: "TYPE_WORKSPACE_READONLY",
        localName: "WORKSPACE_READONLY"
      }]), pY = c.makeEnum("agent.v1.SandboxPolicy.ReadBoundaryMode", [{
        no: 0,
        name: "READ_BOUNDARY_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "READ_BOUNDARY_MODE_SYSTEM",
        localName: "SYSTEM"
      }, {
        no: 2,
        name: "READ_BOUNDARY_MODE_WORKSPACE",
        localName: "WORKSPACE"
      }]);
    }
  }),
  kw,
  uN = g({
    "hook_additional_context_pb.js"() {
      "use strict";

      p(), U(), kw = c.makeMessageType("agent.v1.HookAdditionalContext", () => [{
        no: 1,
        name: "hook_event_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  hY,
  gY,
  mN,
  fY,
  _Y,
  vY,
  TY,
  pN,
  kY,
  SY,
  yY,
  wY,
  EY,
  bY,
  hN,
  gN,
  RY,
  CY,
  IY,
  AY,
  MY,
  PY,
  NY,
  DY,
  OY,
  LY,
  UY,
  bu = g({
    "shell_exec_pb.js"() {
      "use strict";

      p(), U(), Jg(), Io(), uN(), hY = c.makeEnum("agent.v1.TimeoutBehavior", [{
        no: 0,
        name: "TIMEOUT_BEHAVIOR_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TIMEOUT_BEHAVIOR_CANCEL",
        localName: "CANCEL"
      }, {
        no: 2,
        name: "TIMEOUT_BEHAVIOR_BACKGROUND",
        localName: "BACKGROUND"
      }]), gY = c.makeEnum("agent.v1.ShellBackgroundReason", [{
        no: 0,
        name: "SHELL_BACKGROUND_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SHELL_BACKGROUND_REASON_TIMEOUT",
        localName: "TIMEOUT"
      }, {
        no: 2,
        name: "SHELL_BACKGROUND_REASON_USER_REQUEST",
        localName: "USER_REQUEST"
      }]), mN = c.makeEnum("agent.v1.ShellAbortReason", [{
        no: 0,
        name: "SHELL_ABORT_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SHELL_ABORT_REASON_USER_ABORT",
        localName: "USER_ABORT"
      }, {
        no: 2,
        name: "SHELL_ABORT_REASON_TIMEOUT",
        localName: "TIMEOUT"
      }]), fY = c.makeMessageType("agent.v1.ShellCommandParsingResult", () => [{
        no: 1,
        name: "parsing_failed",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "executable_commands",
        kind: "message",
        T: vY,
        repeated: !0
      }, {
        no: 3,
        name: "has_redirects",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "has_command_substitution",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "all_redirects_are_dev_null",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "redirects",
        kind: "message",
        T: TY,
        repeated: !0
      }]), _Y = c.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
      }], {
        localName: "ShellCommandParsingResult_ExecutableCommandArg"
      }), vY = c.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "args",
        kind: "message",
        T: _Y,
        repeated: !0
      }, {
        no: 3,
        name: "full_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ShellCommandParsingResult_ExecutableCommand"
      }), TY = c.makeMessageType("agent.v1.ShellCommandParsingResult.Redirect", () => [{
        no: 1,
        name: "operator",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "destination_fds",
        kind: "scalar",
        T: 13,
        repeated: !0
      }, {
        no: 3,
        name: "target_node_type",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "target_text",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ShellCommandParsingResult_Redirect"
      }), pN = c.makeMessageType("agent.v1.CommandClassifierResult", () => [{
        no: 1,
        name: "commands",
        kind: "message",
        T: SY,
        repeated: !0
      }, {
        no: 2,
        name: "suggested_sandbox_mode",
        kind: "enum",
        T: c.getEnumType(kY)
      }, {
        no: 3,
        name: "classification_failed",
        kind: "scalar",
        T: 8
      }]), kY = c.makeEnum("agent.v1.CommandClassifierResult.SuggestedSandboxMode", [{
        no: 0,
        name: "SUGGESTED_SANDBOX_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUGGESTED_SANDBOX_MODE_SANDBOX",
        localName: "SANDBOX"
      }, {
        no: 2,
        name: "SUGGESTED_SANDBOX_MODE_NO_SANDBOX",
        localName: "NO_SANDBOX"
      }, {
        no: 3,
        name: "SUGGESTED_SANDBOX_MODE_UNDETERMINED",
        localName: "UNDETERMINED"
      }]), SY = c.makeMessageType("agent.v1.CommandClassifierResult.ClassifiedCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "arguments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "suggested_allowlist_entry",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "subcommand_tokens",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "CommandClassifierResult_ClassifiedCommand"
      }), yY = c.makeMessageType("agent.v1.ShellOutputNotificationConfig", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "debounce",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 4,
        name: "notification_limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), wY = c.makeMessageType("agent.v1.ShellHookApprovalRequirement", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: c.getEnumType(EY)
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), EY = c.makeEnum("agent.v1.ShellHookApprovalRequirement.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_FORCE_PROMPT",
        localName: "FORCE_PROMPT"
      }]), bY = c.makeMessageType("agent.v1.ShellArgs", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "timeout",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "simple_commands",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "has_input_redirect",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "has_output_redirect",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "parsing_result",
        kind: "message",
        T: fY
      }, {
        no: 9,
        name: "requested_sandbox_policy",
        kind: "message",
        T: Pa,
        opt: !0
      }, {
        no: 10,
        name: "file_output_threshold_bytes",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 11,
        name: "is_background",
        kind: "scalar",
        T: 8
      }, {
        no: 12,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "timeout_behavior",
        kind: "enum",
        T: c.getEnumType(hY)
      }, {
        no: 14,
        name: "hard_timeout",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 15,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "classifier_result",
        kind: "message",
        T: pN,
        opt: !0
      }, {
        no: 17,
        name: "close_stdin",
        kind: "scalar",
        T: 8
      }, {
        no: 18,
        name: "output_notification",
        kind: "message",
        T: yY,
        opt: !0
      }, {
        no: 19,
        name: "smart_mode_approval",
        kind: "message",
        T: jg,
        opt: !0
      }, {
        no: 20,
        name: "hook_approval_requirement",
        kind: "message",
        T: wY,
        opt: !0
      }, {
        no: 21,
        name: "conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 22,
        name: "admin_command_denylist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 23,
        name: "request_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 24,
        name: "secret_scope_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), hN = c.makeMessageType("agent.v1.ShellResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PY,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: NY,
        oneof: "result"
      }, {
        no: 3,
        name: "timeout",
        kind: "message",
        T: DY,
        oneof: "result"
      }, {
        no: 4,
        name: "rejected",
        kind: "message",
        T: OY,
        oneof: "result"
      }, {
        no: 5,
        name: "spawn_error",
        kind: "message",
        T: UY,
        oneof: "result"
      }, {
        no: 7,
        name: "permission_denied",
        kind: "message",
        T: LY,
        oneof: "result"
      }, {
        no: 101,
        name: "sandbox_policy",
        kind: "message",
        T: Pa,
        opt: !0
      }, {
        no: 102,
        name: "is_background",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 103,
        name: "terminals_folder",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 104,
        name: "pid",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), gN = c.makeMessageType("agent.v1.ShellOomKill", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: c.getEnumType(RY)
      }, {
        no: 2,
        name: "memory_limit_bytes",
        kind: "scalar",
        T: 4
      }]), RY = c.makeEnum("agent.v1.ShellOomKill.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_COMMAND_KILLED",
        localName: "COMMAND_KILLED"
      }, {
        no: 2,
        name: "KIND_COMMAND_FAILED",
        localName: "COMMAND_FAILED"
      }, {
        no: 3,
        name: "KIND_UNCONFIRMED",
        localName: "UNCONFIRMED"
      }]), CY = c.makeMessageType("agent.v1.ShellStreamStdout", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), IY = c.makeMessageType("agent.v1.ShellStreamStderr", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), AY = c.makeMessageType("agent.v1.ShellStreamExit", () => [{
        no: 1,
        name: "code",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "cwd",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "output_location",
        kind: "message",
        T: Co,
        opt: !0
      }, {
        no: 4,
        name: "aborted",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "abort_reason",
        kind: "enum",
        T: c.getEnumType(mN),
        opt: !0
      }, {
        no: 6,
        name: "local_execution_time_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "oom_kill",
        kind: "message",
        T: gN,
        opt: !0
      }]), MY = c.makeMessageType("agent.v1.ShellStreamStart", () => [{
        no: 1,
        name: "sandbox_policy",
        kind: "message",
        T: Pa,
        opt: !0
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), PY = c.makeMessageType("agent.v1.ShellSuccess", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "signal",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "stdout",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "stderr",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "execution_time",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "output_location",
        kind: "message",
        T: Co,
        opt: !0
      }, {
        no: 9,
        name: "shell_id",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 10,
        name: "interleaved_output",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "pid",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 12,
        name: "ms_to_wait",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 13,
        name: "local_execution_time_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 14,
        name: "background_reason",
        kind: "enum",
        T: c.getEnumType(gY),
        opt: !0
      }, {
        no: 15,
        name: "output_head",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "output_tail",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 17,
        name: "elided_chars",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), NY = c.makeMessageType("agent.v1.ShellFailure", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "signal",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "stdout",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "stderr",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "execution_time",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "output_location",
        kind: "message",
        T: Co,
        opt: !0
      }, {
        no: 9,
        name: "interleaved_output",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "abort_reason",
        kind: "enum",
        T: c.getEnumType(mN),
        opt: !0
      }, {
        no: 11,
        name: "aborted",
        kind: "scalar",
        T: 8
      }, {
        no: 12,
        name: "local_execution_time_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 13,
        name: "output_head",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "output_tail",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "elided_chars",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 16,
        name: "oom_kill",
        kind: "message",
        T: gN,
        opt: !0
      }]), DY = c.makeMessageType("agent.v1.ShellTimeout", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "timeout_ms",
        kind: "scalar",
        T: 5
      }]), OY = c.makeMessageType("agent.v1.ShellRejected", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), LY = c.makeMessageType("agent.v1.ShellPermissionDenied", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), UY = c.makeMessageType("agent.v1.ShellSpawnError", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Sw,
  fN,
  xY,
  FY,
  _N = g({
    "background_shell_exec_pb.js"() {
      "use strict";

      p(), U(), bu(), Jg(), Io(), Sw = c.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "chars",
        kind: "scalar",
        T: 9
      }]), fN = c.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xY,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: FY,
        oneof: "result"
      }]), xY = c.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "terminal_file_length_before_input_written",
        kind: "scalar",
        T: 13
      }]), FY = c.makeMessageType("agent.v1.WriteShellStdinError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  WY,
  BY,
  vN,
  TN,
  GY,
  VY,
  $Y,
  jY,
  kN = g({
    "record_screen_exec_pb.js"() {
      "use strict";

      p(), U(), WY = c.makeEnum("agent.v1.RecordingMode", [{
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
      }]), BY = c.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
        no: 0,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
        localName: "SLASHES_NOT_ALLOWED"
      }]), vN = c.makeMessageType("agent.v1.RecordScreenArgs", () => [{
        no: 1,
        name: "mode",
        kind: "enum",
        T: c.getEnumType(WY)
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
      }]), TN = c.makeMessageType("agent.v1.RecordScreenResult", () => [{
        no: 1,
        name: "start_success",
        kind: "message",
        T: GY,
        oneof: "result"
      }, {
        no: 2,
        name: "save_success",
        kind: "message",
        T: VY,
        oneof: "result"
      }, {
        no: 3,
        name: "discard_success",
        kind: "message",
        T: $Y,
        oneof: "result"
      }, {
        no: 4,
        name: "failure",
        kind: "message",
        T: jY,
        oneof: "result"
      }]), GY = c.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
        no: 1,
        name: "was_prior_recording_cancelled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "was_save_as_filename_ignored",
        kind: "scalar",
        T: 8
      }]), VY = c.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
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
        T: c.getEnumType(BY),
        opt: !0
      }]), $Y = c.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []), jY = c.makeMessageType("agent.v1.RecordScreenFailure", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  HY,
  qY,
  SN,
  KY,
  yN,
  zY,
  YY,
  JY = g({
    "apply_agent_diff_tool_pb.js"() {
      "use strict";

      p(), U(), HY = c.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: qY
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: SN
      }]), qY = c.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]), SN = c.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: KY,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: YY,
        oneof: "result"
      }]), KY = c.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
        no: 1,
        name: "applied_changes",
        kind: "message",
        T: yN,
        repeated: !0
      }]), yN = c.makeMessageType("agent.v1.AppliedAgentChange", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "change_type",
        kind: "enum",
        T: c.getEnumType(zY)
      }, {
        no: 3,
        name: "before_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "after_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "message_for_model",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), zY = c.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
        no: 0,
        name: "CHANGE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CHANGE_TYPE_CREATED",
        localName: "CREATED"
      }, {
        no: 2,
        name: "CHANGE_TYPE_MODIFIED",
        localName: "MODIFIED"
      }, {
        no: 3,
        name: "CHANGE_TYPE_DELETED",
        localName: "DELETED"
      }]), YY = c.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "applied_changes",
        kind: "message",
        T: yN,
        repeated: !0
      }]);
    }
  }),
  wN,
  EN,
  XY,
  QY,
  ZY,
  eJ,
  tJ,
  nJ,
  rJ,
  sJ = g({
    "generate_image_tool_pb.js"() {
      "use strict";

      p(), U(), wN = c.makeMessageType("agent.v1.GenerateImageArgs", () => [{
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
      }]), EN = c.makeMessageType("agent.v1.GenerateImageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: XY,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: QY,
        oneof: "result"
      }]), XY = c.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "image_data",
        kind: "scalar",
        T: 9
      }]), QY = c.makeMessageType("agent.v1.GenerateImageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), ZY = c.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: EN
      }]), eJ = c.makeMessageType("agent.v1.GenerateImageRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wN
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), tJ = c.makeMessageType("agent.v1.GenerateImageRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: nJ,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: rJ,
        oneof: "result"
      }]), nJ = c.makeMessageType("agent.v1.GenerateImageRequestResponse.Approved", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Approved"
      }), rJ = c.makeMessageType("agent.v1.GenerateImageRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Rejected"
      });
    }
  }),
  iJ,
  bN,
  aJ,
  oJ,
  cJ,
  lJ = g({
    "ai_attribution_tool_pb.js"() {
      "use strict";

      p(), U(), Io(), iJ = c.makeMessageType("agent.v1.AiAttributionArgs", () => [{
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
      }]), bN = c.makeMessageType("agent.v1.AiAttributionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: aJ,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: oJ,
        oneof: "result"
      }]), aJ = c.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
        no: 1,
        name: "attribution_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Co,
        opt: !0
      }]), oJ = c.makeMessageType("agent.v1.AiAttributionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), cJ = c.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: iJ
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bN
      }]);
    }
  }),
  MXe = g({
    "symbolic_context_pb.js"() {
      "use strict";

      p(), U(), lr();
    }
  }),
  dJ,
  RN,
  Ru,
  Xg,
  nl = g({
    "repository_pb.js"() {
      "use strict";

      p(), U(), lr(), MXe(), dJ = c.makeEnum("aiserver.v1.DatabaseProvider", [{
        no: 0,
        name: "DATABASE_PROVIDER_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DATABASE_PROVIDER_AURORA",
        localName: "AURORA"
      }, {
        no: 2,
        name: "DATABASE_PROVIDER_PLANETSCALE",
        localName: "PLANETSCALE"
      }]), RN = c.makeMessageType("aiserver.v1.QueryOnlyRepoAccess", () => [{
        no: 1,
        name: "owner_auth_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "access_token",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "user_repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "user_repo_name",
        kind: "scalar",
        T: 9
      }]), Ru = c.makeMessageType("aiserver.v1.CodeResult", () => [{
        no: 1,
        name: "code_block",
        kind: "message",
        T: iN
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }]), Xg = c.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "remote_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "remote_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_tracked",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "is_local",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "num_files",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "orthogonal_transform_seed",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 10,
        name: "preferred_embedding_model",
        kind: "enum",
        T: c.getEnumType(Rz),
        opt: !0
      }, {
        no: 11,
        name: "workspace_uri",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "preferred_db_provider",
        kind: "enum",
        T: c.getEnumType(dJ),
        opt: !0
      }]);
    }
  }),
  uJ,
  yw,
  mJ,
  CN,
  IN,
  AN,
  pJ,
  hJ,
  gJ,
  fJ,
  _J,
  vJ,
  TJ,
  kJ,
  SJ,
  yJ,
  wJ,
  EJ,
  MN