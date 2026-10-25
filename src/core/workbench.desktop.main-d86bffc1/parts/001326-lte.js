lte = W({
    "shell_exec_pb.js"() {
      "use strict";

      I(), yi(), VUe(), j1e(), oDn(), CDu = S.makeEnum("agent.v1.TimeoutBehavior", [{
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
      }]), aDn = S.makeEnum("agent.v1.ShellBackgroundReason", [{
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
      }]), dHs = S.makeEnum("agent.v1.ForceBackgroundShellStatus", [{
        no: 0,
        name: "FORCE_BACKGROUND_SHELL_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FORCE_BACKGROUND_SHELL_STATUS_ACCEPTED",
        localName: "ACCEPTED"
      }, {
        no: 2,
        name: "FORCE_BACKGROUND_SHELL_STATUS_NOT_FOUND",
        localName: "NOT_FOUND"
      }]), hHs = S.makeEnum("agent.v1.ShellAbortReason", [{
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
      }]), fkt = S.makeMessageType("agent.v1.ShellCommandParsingResult", () => [{
        no: 1,
        name: "parsing_failed",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "executable_commands",
        kind: "message",
        T: HUi,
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
        T: mHs,
        repeated: !0
      }]), pHs = S.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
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
      }), HUi = S.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "args",
        kind: "message",
        T: pHs,
        repeated: !0
      }, {
        no: 3,
        name: "full_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ShellCommandParsingResult_ExecutableCommand"
      }), mHs = S.makeMessageType("agent.v1.ShellCommandParsingResult.Redirect", () => [{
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
      }), cDn = S.makeMessageType("agent.v1.CommandClassifierResult", () => [{
        no: 1,
        name: "commands",
        kind: "message",
        T: EDu,
        repeated: !0
      }, {
        no: 2,
        name: "suggested_sandbox_mode",
        kind: "enum",
        T: S.getEnumType(TDu)
      }, {
        no: 3,
        name: "classification_failed",
        kind: "scalar",
        T: 8
      }]), TDu = S.makeEnum("agent.v1.CommandClassifierResult.SuggestedSandboxMode", [{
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
      }]), EDu = S.makeMessageType("agent.v1.CommandClassifierResult.ClassifiedCommand", () => [{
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
      }), gHs = S.makeMessageType("agent.v1.ShellOutputNotificationConfig", () => [{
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
      }]), fHs = S.makeMessageType("agent.v1.ForceBackgroundShellArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), IDu = S.makeMessageType("agent.v1.ForceBackgroundShellResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: S.getEnumType(dHs)
      }, {
        no: 2,
        name: "shell_result",
        kind: "message",
        T: z$,
        opt: !0
      }]), vHs = S.makeMessageType("agent.v1.ShellHookApprovalRequirement", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: S.getEnumType(xDu)
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), xDu = S.makeEnum("agent.v1.ShellHookApprovalRequirement.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_FORCE_PROMPT",
        localName: "FORCE_PROMPT"
      }]), qUe = S.makeMessageType("agent.v1.ShellArgs", () => [{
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
        T: fkt
      }, {
        no: 9,
        name: "requested_sandbox_policy",
        kind: "message",
        T: she,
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
        T: S.getEnumType(CDu)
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
        T: cDn,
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
        T: gHs,
        opt: !0
      }, {
        no: 19,
        name: "smart_mode_approval",
        kind: "message",
        T: hHt,
        opt: !0
      }, {
        no: 20,
        name: "hook_approval_requirement",
        kind: "message",
        T: vHs,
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
      }]), z$ = S.makeMessageType("agent.v1.ShellResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: vkt,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: lDn,
        oneof: "result"
      }, {
        no: 3,
        name: "timeout",
        kind: "message",
        T: DDu,
        oneof: "result"
      }, {
        no: 4,
        name: "rejected",
        kind: "message",
        T: _kt,
        oneof: "result"
      }, {
        no: 5,
        name: "spawn_error",
        kind: "message",
        T: uDn,
        oneof: "result"
      }, {
        no: 7,
        name: "permission_denied",
        kind: "message",
        T: VUi,
        oneof: "result"
      }, {
        no: 101,
        name: "sandbox_policy",
        kind: "message",
        T: she,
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
      }]), _Hs = S.makeMessageType("agent.v1.ShellOomKill", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: S.getEnumType(ADu)
      }, {
        no: 2,
        name: "memory_limit_bytes",
        kind: "scalar",
        T: 4
      }]), ADu = S.makeEnum("agent.v1.ShellOomKill.Kind", [{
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
      }]), WUi = S.makeMessageType("agent.v1.ShellStreamStdout", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), GUi = S.makeMessageType("agent.v1.ShellStreamStderr", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), jUi = S.makeMessageType("agent.v1.ShellStreamExit", () => [{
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
        T: det,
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
        T: S.getEnumType(hHs),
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
        T: _Hs,
        opt: !0
      }]), bHs = S.makeMessageType("agent.v1.ShellStreamStart", () => [{
        no: 1,
        name: "sandbox_policy",
        kind: "message",
        T: she,
        opt: !0
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), RDu = S.makeMessageType("agent.v1.ShellStreamBackgrounded", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "pid",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 5,
        name: "ms_to_wait",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "reason",
        kind: "enum",
        T: S.getEnumType(aDn),
        opt: !0
      }]), MDu = S.makeMessageType("agent.v1.ShellStreamHookContext", () => [{
        no: 1,
        name: "hook_additional_contexts",
        kind: "message",
        T: gkt,
        repeated: !0
      }]), yHs = S.makeMessageType("agent.v1.ShellSandboxUnsupported", () => [{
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
        name: "sandbox_policy_type",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), SHs = S.makeMessageType("agent.v1.ShellStream", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: WUi,
        oneof: "event"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: GUi,
        oneof: "event"
      }, {
        no: 3,
        name: "exit",
        kind: "message",
        T: jUi,
        oneof: "event"
      }, {
        no: 4,
        name: "start",
        kind: "message",
        T: bHs,
        oneof: "event"
      }, {
        no: 5,
        name: "rejected",
        kind: "message",
        T: _kt,
        oneof: "event"
      }, {
        no: 6,
        name: "permission_denied",
        kind: "message",
        T: VUi,
        oneof: "event"
      }, {
        no: 7,
        name: "backgrounded",
        kind: "message",
        T: RDu,
        oneof: "event"
      }, {
        no: 8,
        name: "hook_context",
        kind: "message",
        T: MDu,
        oneof: "event"
      }, {
        no: 9,
        name: "sandbox_unsupported",
        kind: "message",
        T: yHs,
        oneof: "event"
      }]), vkt = S.makeMessageType("agent.v1.ShellSuccess", () => [{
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
        T: det,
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
        T: S.getEnumType(aDn),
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
      }]), lDn = S.makeMessageType("agent.v1.ShellFailure", () => [{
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
        T: det,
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
        T: S.getEnumType(hHs),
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
        T: _Hs,
        opt: !0
      }]), DDu = S.makeMessageType("agent.v1.ShellTimeout", () => [{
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
      }]), _kt = S.makeMessageType("agent.v1.ShellRejected", () => [{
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
      }]), VUi = S.makeMessageType("agent.v1.ShellPermissionDenied", () => [{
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
      }]), uDn = S.makeMessageType("agent.v1.ShellSpawnError", () => [{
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
  PDu,
  kHs,
  LDu,
  NDu,
  zUe,
  bkt,
  ODu,
  FDu,
  het = W({
    "background_shell_exec_pb.js"() {
      "use strict";

      I(), yi(), lte(), VUe(), j1e(), PDu = S.makeMessageType("agent.v1.BackgroundShellSpawnArgs", () => [{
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
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "parsing_result",
        kind: "message",
        T: fkt
      }, {
        no: 5,
        name: "sandbox_policy",
        kind: "message",
        T: she,
        opt: !0
      }, {
        no: 6,
        name: "enable_write_shell_stdin_tool",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "classifier_result",
        kind: "message",
        T: cDn,
        opt: !0
      }, {
        no: 9,
        name: "output_notification",
        kind: "message",
        T: gHs,
        opt: !0
      }, {
        no: 10,
        name: "smart_mode_approval",
        kind: "message",
        T: hHt,
        opt: !0
      }, {
        no: 11,
        name: "hook_approval_requirement",
        kind: "message",
        T: vHs,
        opt: !0
      }, {
        no: 12,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "admin_command_denylist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 15,
        name: "request_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "suppress_stdin_logging",
        kind: "scalar",
        T: 8
      }, {
        no: 17,
        name: "secret_scope_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), kHs = S.makeMessageType("agent.v1.BackgroundShellSpawnResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LDu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NDu,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: _kt,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: VUi,
        oneof: "result"
      }, {
        no: 5,
        name: "sandbox_unsupported",
        kind: "message",
        T: yHs,
        oneof: "result"
      }]), LDu = S.makeMessageType("agent.v1.BackgroundShellSpawnSuccess", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "pid",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), NDu = S.makeMessageType("agent.v1.BackgroundShellSpawnError", () => [{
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
      }]), zUe = S.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "chars",
        kind: "scalar",
        T: 9
      }]), bkt = S.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ODu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: FDu,
        oneof: "result"
      }]), ODu = S.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "terminal_file_length_before_input_written",
        kind: "scalar",
        T: 13
      }]), FDu = S.makeMessageType("agent.v1.WriteShellStdinError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  dDn,
  BDu,
  pet,
  pHt,
  UDu,
  $Du,
  HDu,
  WDu,
  ykt = W({
    "record_screen_exec_pb.js"() {
      "use strict";

      I(), yi(), dDn = S.makeEnum("agent.v1.RecordingMode", [{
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
      }]), BDu = S.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
        no: 0,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
        localName: "SLASHES_NOT_ALLOWED"
      }]), pet = S.makeMessageType("agent.v1.RecordScreenArgs", () => [{
        no: 1,
        name: "mode",
        kind: "enum",
        T: S.getEnumType(dDn)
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
      }]), pHt = S.makeMessageType("agent.v1.RecordScreenResult", () => [{
        no: 1,
        name: "start_success",
        kind: "message",
        T: UDu,
        oneof: "result"
      }, {
        no: 2,
        name: "save_success",
        kind: "message",
        T: $Du,
        oneof: "result"
      }, {
        no: 3,
        name: "discard_success",
        kind: "message",
        T: HDu,
        oneof: "result"
      }, {
        no: 4,
        name: "failure",
        kind: "message",
        T: WDu,
        oneof: "result"
      }]), UDu = S.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
        no: 1,
        name: "was_prior_recording_cancelled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "was_save_as_filename_ignored",
        kind: "scalar",
        T: 8
      }]), $Du = S.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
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
        T: S.getEnumType(BDu),
        opt: !0
      }]), HDu = S.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []), WDu = S.makeMessageType("agent.v1.RecordScreenFailure", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  wHs,
  CHs,
  hDn,
  GDu,
  THs,
  jDu,
  VDu,
  pDn = W({
    "apply_agent_diff_tool_pb.js"() {
      "use strict";

      I(), yi(), wHs = S.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: CHs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hDn
      }]), CHs = S.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]), hDn = S.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: GDu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: VDu,
        oneof: "result"
      }]), GDu = S.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
        no: 1,
        name: "applied_changes",
        kind: "message",
        T: THs,
        repeated: !0
      }]), THs = S.makeMessageType("agent.v1.AppliedAgentChange", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "change_type",
        kind: "enum",
        T: S.getEnumType(jDu)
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
      }]), jDu = S.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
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
      }]), VDu = S.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "applied_changes",
        kind: "message",
        T: THs,
        repeated: !0
      }]);
    }
  }),
  mHt,
  KUe,
  EHs,
  qDu,
  IHs,
  zDu,
  qUi,
  xHs,
  AHs,
  met = W({
    "generate_image_tool_pb.js"() {
      "use strict";

      I(), yi(), mHt = S.makeMessageType("agent.v1.GenerateImageArgs", () => [{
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
      }]), KUe = S.makeMessageType("agent.v1.GenerateImageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: EHs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qDu,
        oneof: "result"
      }]), EHs = S.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "image_data",
        kind: "scalar",
        T: 9
      }]), qDu = S.makeMessageType("agent.v1.GenerateImageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), IHs = S.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mHt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: KUe
      }]), zDu = S.makeMessageType("agent.v1.GenerateImageRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mHt
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), qUi = S.makeMessageType("agent.v1.GenerateImageRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: xHs,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: AHs,
        oneof: "result"
      }]), xHs = S.makeMessageType("agent.v1.GenerateImageRequestResponse.Approved", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Approved"
      }), AHs = S.makeMessageType("agent.v1.GenerateImageRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Rejected"
      });
    }
  }),
  RHs,
  zUi,
  KDu,
  YDu,
  XDu,
  MHs = W({
    "ai_attribution_tool_pb.js"() {
      "use strict";

      I(), yi(), j1e(), RHs = S.makeMessageType("agent.v1.AiAttributionArgs", () => [{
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
      }]), zUi = S.makeMessageType("agent.v1.AiAttributionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: KDu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: YDu,
        oneof: "result"
      }]), KDu = S.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
        no: 1,
        name: "attribution_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: det,
        opt: !0
      }]), YDu = S.makeMessageType("agent.v1.AiAttributionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), XDu = S.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: RHs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: zUi
      }]);
    }
  }),
  ZDu,
  QDu,
  JDu,
  ePu,
  DHs,
  tPu,
  nPu,
  iPu,
  rPu,
  sPu,
  oPu,
  KUi,
  aPu,
  cPu,
  lPu,
  uPu,
  dPu,
  YUi,
  hPu,
  pPu,
  mPu,
  PHs,
  gPu,
  fPu,
  vPu,
  XUi,
  _Pu,
  bPu,
  yPu,
  ZUi,
  SPu,
  LHs,
  NHs,
  OHs,
  FHs,
  kPu,
  wPu,
  CPu,
  TPu,
  EPu,
  QUi,
  IPu,
  mDn,
  xPu