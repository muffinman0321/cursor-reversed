Yxd,
  Xxd,
  Qxd,
  T9o,
  aBt,
  E9o,
  Nwr,
  Zxd,
  Jxd,
  eAd,
  I9o,
  tAd,
  x9o,
  nAd,
  iAd,
  rAd,
  sAd,
  oAd,
  lBt = L({
    "bugbot_pb.js"() {
      "use strict";

      E(), hr(), qu(), Yxd = x.makeEnum("aiserver.v1.BugbotDeeplinkEventKind", [{
        no: 0,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_CLICKED",
        localName: "CLICKED"
      }, {
        no: 2,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_DIALOG_SHOWN",
        localName: "HANDLED_DIALOG_SHOWN"
      }, {
        no: 3,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_CHAT_CREATED",
        localName: "HANDLED_CHAT_CREATED"
      }, {
        no: 4,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_ERROR",
        localName: "ERROR"
      }, {
        no: 5,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_FIX_IN_WEB",
        localName: "HANDLED_FIX_IN_WEB"
      }]), Xxd = x.makeEnum("aiserver.v1.BugbotFeedbackReaction", [{
        no: 0,
        name: "BUGBOT_FEEDBACK_REACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_UP",
        localName: "THUMBS_UP"
      }, {
        no: 2,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_DOWN",
        localName: "THUMBS_DOWN"
      }]), Qxd = x.makeEnum("aiserver.v1.BugBotRunStatus", [{
        no: 0,
        name: "BUG_BOT_RUN_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUG_BOT_RUN_STATUS_NO_RUN",
        localName: "NO_RUN"
      }, {
        no: 2,
        name: "BUG_BOT_RUN_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "BUG_BOT_RUN_STATUS_COMPLETED",
        localName: "COMPLETED"
      }]), T9o = x.makeMessageType("aiserver.v1.BugLocation", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "code_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), aBt = x.makeMessageType("aiserver.v1.BugReport", () => [{
        no: 1,
        name: "locations",
        kind: "message",
        T: T9o,
        repeated: !0
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 5,
        name: "category",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "rationale",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "triggered_by_rule_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "model_confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }]), E9o = x.makeMessageType("aiserver.v1.BugReports", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: aBt,
        repeated: !0
      }]), Nwr = x.makeMessageType("aiserver.v1.StreamBugBotRequest", () => [{
        no: 1,
        name: "git_diff",
        kind: "message",
        T: Oj
      }, {
        no: 13,
        name: "context_files",
        kind: "message",
        T: VN,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Ff
      }, {
        no: 3,
        name: "user_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "bug_detection_guidelines",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "iterations",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 12,
        name: "unified_context_lines",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "in_background_subsidized",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "price_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "has_telemetry",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "constrain_to_file",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "constrain_to_range",
        kind: "message",
        T: Zxd,
        opt: !0
      }, {
        no: 14,
        name: "deep_review",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Zxd = x.makeMessageType("aiserver.v1.StreamBugBotRequest.Range", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_inclusive",
        kind: "scalar",
        T: 5
      }], {
        localName: "StreamBugBotRequest_Range"
      }), Jxd = x.makeMessageType("aiserver.v1.LogDeeplinkEventRequest", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "bug_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "comment_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "event",
        kind: "enum",
        T: x.getEnumType(Yxd)
      }]), eAd = x.makeMessageType("aiserver.v1.LogDeeplinkEventResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), I9o = x.makeMessageType("aiserver.v1.GetEncryptedBugDataRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]), tAd = x.makeMessageType("aiserver.v1.GetEncryptedBugDataResponse", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: aBt
      }]), x9o = x.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]), nAd = x.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleResponse", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: aBt,
        repeated: !0
      }]), iAd = x.makeMessageType("aiserver.v1.AddBugbotFeedbackRequest", () => [{
        no: 1,
        name: "comment_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "reaction",
        kind: "enum",
        T: x.getEnumType(Xxd)
      }, {
        no: 3,
        name: "feedback",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), rAd = x.makeMessageType("aiserver.v1.AddBugbotFeedbackResponse", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }]), sAd = x.makeMessageType("aiserver.v1.GetBugBotRunEtaRequest", () => [{
        no: 1,
        name: "repository_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repository_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "pr_number",
        kind: "scalar",
        T: 5
      }]), oAd = x.makeMessageType("aiserver.v1.GetBugBotRunEtaResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(Qxd)
      }, {
        no: 2,
        name: "estimated_completion_time_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }]);
    }
  }),
  aAd,
  lAd,
  cAd,
  Wke,
  wtt,
  nri,
  Ctt = L({
    "sandbox_pb.js"() {
      "use strict";

      E(), hr(), aAd = x.makeMessageType("agent.v1.NetworkPolicyLoggingConfig", () => [{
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
      }]), lAd = x.makeMessageType("agent.v1.NetworkPolicy", () => [{
        no: 1,
        name: "version",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 2,
        name: "default_action",
        kind: "enum",
        T: x.getEnumType(cAd),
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
        T: aAd,
        opt: !0
      }]), cAd = x.makeEnum("agent.v1.NetworkPolicy.DefaultAction", [{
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
      }]), Wke = x.makeMessageType("agent.v1.SandboxPolicy", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: x.getEnumType(wtt)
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
        T: lAd,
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
        T: x.getEnumType(nri)
      }, {
        no: 15,
        name: "additional_read_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), wtt = x.makeEnum("agent.v1.SandboxPolicy.Type", [{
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
      }]), nri = x.makeEnum("agent.v1.SandboxPolicy.ReadBoundaryMode", [{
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
  i6e,
  kY,
  Hbt,
  Zfn,
  r6e = L({
    "utils_pb.js"() {
      "use strict";

      E(), hr(), i6e = x.makeMessageType("agent.v1.Range", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: kY
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: kY
      }]), kY = x.makeMessageType("agent.v1.Position", () => [{
        no: 1,
        name: "line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "column",
        kind: "scalar",
        T: 13
      }]), Hbt = x.makeMessageType("agent.v1.OutputLocation", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 3
      }]), Zfn = x.makeMessageType("agent.v1.SmartModeApproval", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  cBt,
  iri = L({
    "hook_additional_context_pb.js"() {
      "use strict";

      E(), hr(), cBt = x.makeMessageType("agent.v1.HookAdditionalContext", () => [{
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
  uAd,
  rri,
  A9o,
  R9o,
  uBt,
  P9o,
  Lwr,
  M9o,
  sri,
  dAd,
  hAd,
  D9o,
  N9o,
  pAd,
  L9o,
  mAd,
  B$e,
  Fj,
  O9o,
  fAd,
  Owr,
  Fwr,
  Bwr,
  F9o,
  gAd,
  vAd,
  B9o,
  U9o,
  Ttt,
  Jfn,
  _Ad,
  dBt,
  Uwr,
  ori,
  Mte = L({
    "shell_exec_pb.js"() {
      "use strict";

      E(), hr(), Ctt(), r6e(), iri(), uAd = x.makeEnum("agent.v1.TimeoutBehavior", [{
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
      }]), rri = x.makeEnum("agent.v1.ShellBackgroundReason", [{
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
      }]), A9o = x.makeEnum("agent.v1.ForceBackgroundShellStatus", [{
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
      }]), R9o = x.makeEnum("agent.v1.ShellAbortReason", [{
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
      }]), uBt = x.makeMessageType("agent.v1.ShellCommandParsingResult", () => [{
        no: 1,
        name: "parsing_failed",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "executable_commands",
        kind: "message",
        T: Lwr,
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
        T: M9o,
        repeated: !0
      }]), P9o = x.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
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
      }), Lwr = x.makeMessageType("agent.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "args",
        kind: "message",
        T: P9o,
        repeated: !0
      }, {
        no: 3,
        name: "full_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ShellCommandParsingResult_ExecutableCommand"
      }), M9o = x.makeMessageType("agent.v1.ShellCommandParsingResult.Redirect", () => [{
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
      }), sri = x.makeMessageType("agent.v1.CommandClassifierResult", () => [{
        no: 1,
        name: "commands",
        kind: "message",
        T: hAd,
        repeated: !0
      }, {
        no: 2,
        name: "suggested_sandbox_mode",
        kind: "enum",
        T: x.getEnumType(dAd)
      }, {
        no: 3,
        name: "classification_failed",
        kind: "scalar",
        T: 8
      }]), dAd = x.makeEnum("agent.v1.CommandClassifierResult.SuggestedSandboxMode", [{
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
      }]), hAd = x.makeMessageType("agent.v1.CommandClassifierResult.ClassifiedCommand", () => [{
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
      }), D9o = x.makeMessageType("agent.v1.ShellOutputNotificationConfig", () => [{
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
      }]), N9o = x.makeMessageType("agent.v1.ForceBackgroundShellArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), pAd = x.makeMessageType("agent.v1.ForceBackgroundShellResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(A9o)
      }, {
        no: 2,
        name: "shell_result",
        kind: "message",
        T: Fj,
        opt: !0
      }]), L9o = x.makeMessageType("agent.v1.ShellHookApprovalRequirement", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(mAd)
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), mAd = x.makeEnum("agent.v1.ShellHookApprovalRequirement.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_FORCE_PROMPT",
        localName: "FORCE_PROMPT"
      }]), B$e = x.makeMessageType("agent.v1.ShellArgs", () => [{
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
        T: uBt
      }, {
        no: 9,
        name: "requested_sandbox_policy",
        kind: "message",
        T: Wke,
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
        T: x.getEnumType(uAd)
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
        T: sri,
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
        T: D9o,
        opt: !0
      }, {
        no: 19,
        name: "smart_mode_approval",
        kind: "message",
        T: Zfn,
        opt: !0
      }, {
        no: 20,
        name: "hook_approval_requirement",
        kind: "message",
        T: L9o,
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
      }]), Fj = x.makeMessageType("agent.v1.ShellResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ttt,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Jfn,
        oneof: "result"
      }, {
        no: 3,
        name: "timeout",
        kind: "message",
        T: _Ad,
        oneof: "result"
      }, {
        no: 4,
        name: "rejected",
        kind: "message",
        T: dBt,
        oneof: "result"
      }, {
        no: 5,
        name: "spawn_error",
        kind: "message",
        T: ori,
        oneof: "result"
      }, {
        no: 7,
        name: "permission_denied",
        kind: "message",
        T: Uwr,
        oneof: "result"
      }, {
        no: 101,
        name: "sandbox_policy",
        kind: "message",
        T: Wke,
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
      }]), O9o = x.makeMessageType("agent.v1.ShellOomKill", () => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(fAd)
      }, {
        no: 2,
        name: "memory_limit_bytes",
        kind: "scalar",
        T: 4
      }]), fAd = x.makeEnum("agent.v1.ShellOomKill.Kind", [{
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
      }]), Owr = x.makeMessageType("agent.v1.ShellStreamStdout", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), Fwr = x.makeMessageType("agent.v1.ShellStreamStderr", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
      }]), Bwr = x.makeMessageType("agent.v1.ShellStreamExit", () => [{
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
        T: Hbt,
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
        T: x.getEnumType(R9o),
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
        T: O9o,
        opt: !0
      }]), F9o = x.makeMessageType("agent.v1.ShellStreamStart", () => [{
        no: 1,
        name: "sandbox_policy",
        kind: "message",
        T: Wke,
        opt: !0
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), gAd = x.makeMessageType("agent.v1.ShellStreamBackgrounded", () => [{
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
        T: x.getEnumType(rri),
        opt: !0
      }]), vAd = x.makeMessageType("agent.v1.ShellStreamHookContext", () => [{
        no: 1,
        name: "hook_additional_contexts",
        kind: "message",
        T: cBt,
        repeated: !0
      }]), B9o = x.makeMessageType("agent.v1.ShellSandboxUnsupported", () => [{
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
      }]), U9o = x.makeMessageType("agent.v1.ShellStream", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: Owr,
        oneof: "event"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: Fwr,
        oneof: "event"
      }, {
        no: 3,
        name: "exit",
        kind: "message",
        T: Bwr,
        oneof: "event"
      }, {
        no: 4,
        name: "start",
        kind: "message",
        T: F9o,
        oneof: "event"
      }, {
        no: 5,
        name: "rejected",
        kind: "message",
        T: dBt,
        oneof: "event"
      }, {
        no: 6,
        name: "permission_denied",
        kind: "message",
        T: Uwr,
        oneof: "event"
      }, {
        no: 7,
        name: "backgrounded",
        kind: "message",
        T: gAd,
        oneof: "event"
      }, {
        no: 8,
        name: "hook_context",
        kind: "message",
        T: vAd,
        oneof: "event"
      }, {
        no: 9,
        name: "sandbox_unsupported",
        kind: "message",
        T: B9o,
        oneof: "event"
      }]), Ttt = x.makeMessageType("agent.v1.ShellSuccess", () => [{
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
        T: Hbt,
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
        T: x.getEnumType(rri),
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
      }]), Jfn = x.makeMessageType("agent.v1.ShellFailure", () => [{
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
        T: Hbt,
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
        T: x.getEnumType(R9o),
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
        T: O9o,
        opt: !0
      }]), _Ad = x.makeMessageType("agent.v1.ShellTimeout", () => [{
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
      }]), dBt = x.makeMessageType("agent.v1.ShellRejected", () => [{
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
      }]), Uwr = x.makeMessageType("agent.v1.ShellPermissionDenied", () => [{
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
      }]), ori = x.makeMessageType("agent.v1.ShellSpawnError", () => [{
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
  bAd,
  j9o,
  yAd,
  SAd,
  Ett,
  hBt,
  kAd,
  wAd