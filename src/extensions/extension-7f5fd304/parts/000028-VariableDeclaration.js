const Jo = pa.makeMessageType("agent.v1.Range", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: xo
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: xo
    }]),
    xo = pa.makeMessageType("agent.v1.Position", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 13
    }, {
      no: 2,
      name: "column",
      kind: "scalar",
      T: 13
    }]),
    Bo = pa.makeMessageType("agent.v1.OutputLocation", () => [{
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
    }]),
    Vo = pa.makeEnum("agent.v1.DiagnosticSeverity", [{
      no: 0,
      name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DIAGNOSTIC_SEVERITY_ERROR",
      localName: "ERROR"
    }, {
      no: 2,
      name: "DIAGNOSTIC_SEVERITY_WARNING",
      localName: "WARNING"
    }, {
      no: 3,
      name: "DIAGNOSTIC_SEVERITY_INFORMATION",
      localName: "INFORMATION"
    }, {
      no: 4,
      name: "DIAGNOSTIC_SEVERITY_HINT",
      localName: "HINT"
    }]),
    jo = pa.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    Go = pa.makeMessageType("agent.v1.DiagnosticsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Yo,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: $o,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Wo,
      oneof: "result"
    }, {
      no: 4,
      name: "file_not_found",
      kind: "message",
      T: Xo,
      oneof: "result"
    }, {
      no: 5,
      name: "permission_denied",
      kind: "message",
      T: Ko,
      oneof: "result"
    }]),
    Yo = pa.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: qo,
      repeated: !0
    }, {
      no: 3,
      name: "total_diagnostics",
      kind: "scalar",
      T: 5
    }]),
    qo = pa.makeMessageType("agent.v1.Diagnostic", () => [{
      no: 1,
      name: "severity",
      kind: "enum",
      T: pa.getEnumType(Vo)
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Jo
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "is_stale",
      kind: "scalar",
      T: 8
    }]),
    $o = pa.makeMessageType("agent.v1.DiagnosticsError", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Wo = pa.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Xo = pa.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    Ko = pa.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]);
  const Ho = pa.makeEnum("aiserver.v1.EmbeddingModel", [{
      no: 0,
      name: "EMBEDDING_MODEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EMBEDDING_MODEL_VOYAGE_CODE_2",
      localName: "VOYAGE_CODE_2"
    }, {
      no: 2,
      name: "EMBEDDING_MODEL_TEXT_EMBEDDINGS_LARGE_3",
      localName: "TEXT_EMBEDDINGS_LARGE_3"
    }, {
      no: 3,
      name: "EMBEDDING_MODEL_QWEN_1_5B_CUSTOM",
      localName: "QWEN_1_5B_CUSTOM"
    }, {
      no: 4,
      name: "EMBEDDING_MODEL_MOCK_CHUNKER_ERROR",
      localName: "MOCK_CHUNKER_ERROR"
    }, {
      no: 5,
      name: "EMBEDDING_MODEL_QWEN_1_5B_0618_CUSTOM",
      localName: "QWEN_1_5B_0618_CUSTOM"
    }, {
      no: 6,
      name: "EMBEDDING_MODEL_QWEN_1_5B_0618_FP8_MM_CUSTOM",
      localName: "QWEN_1_5B_0618_FP8_MM_CUSTOM"
    }]),
    zo = pa.makeMessageType("aiserver.v1.CursorPosition", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "column",
      kind: "scalar",
      T: 5
    }]),
    Qo = pa.makeMessageType("aiserver.v1.EnvironmentInfo", () => [{
      no: 1,
      name: "exthost_platform",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "exthost_arch",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "exthost_release",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "exthost_shell",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "local_timestamp",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "workspace_uris",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "cursor_version",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "is_remote",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "local_os_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "home_directory",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "local_timezone",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Zo = pa.makeMessageType("aiserver.v1.LineRange", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_number_inclusive",
      kind: "scalar",
      T: 5
    }]),
    es = pa.makeMessageType("aiserver.v1.CursorRange", () => [{
      no: 1,
      name: "start_position",
      kind: "message",
      T: zo
    }, {
      no: 2,
      name: "end_position",
      kind: "message",
      T: zo
    }]),
    ns = pa.makeMessageType("aiserver.v1.DetailedLine", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "is_signature",
      kind: "scalar",
      T: 8
    }]),
    ts = pa.makeMessageType("aiserver.v1.CodeBlock", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_contents",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "file_contents_length",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: es
    }, {
      no: 4,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "signatures",
      kind: "message",
      T: as
    }, {
      no: 6,
      name: "override_contents",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "original_contents",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "detailed_lines",
      kind: "message",
      T: ns,
      repeated: !0
    }, {
      no: 10,
      name: "file_git_context",
      kind: "message",
      T: os
    }]),
    as = pa.makeMessageType("aiserver.v1.CodeBlock.Signatures", () => [{
      no: 1,
      name: "ranges",
      kind: "message",
      T: es,
      repeated: !0
    }], {
      localName: "CodeBlock_Signatures"
    }),
    rs = pa.makeMessageType("aiserver.v1.GitCommit", () => [{
      no: 1,
      name: "commit",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "author",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "date",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    os = pa.makeMessageType("aiserver.v1.FileGit", () => [{
      no: 1,
      name: "commits",
      kind: "message",
      T: rs,
      repeated: !0
    }]),
    ss = pa.makeMessageType("aiserver.v1.File", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "file_git_context",
      kind: "message",
      T: os
    }]),
    is = pa.makeEnum("aiserver.v1.Diagnostic.DiagnosticSeverity", [{
      no: 0,
      name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DIAGNOSTIC_SEVERITY_ERROR",
      localName: "ERROR"
    }, {
      no: 2,
      name: "DIAGNOSTIC_SEVERITY_WARNING",
      localName: "WARNING"
    }, {
      no: 3,
      name: "DIAGNOSTIC_SEVERITY_INFORMATION",
      localName: "INFORMATION"
    }, {
      no: 4,
      name: "DIAGNOSTIC_SEVERITY_HINT",
      localName: "HINT"
    }]),
    ls = pa.makeMessageType("aiserver.v1.Diagnostic.RelatedInformation", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: es
    }], {
      localName: "Diagnostic_RelatedInformation"
    }),
    cs = pa.makeMessageType("aiserver.v1.LinterError", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: es
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "related_information",
      kind: "message",
      T: ls,
      repeated: !0
    }, {
      no: 5,
      name: "severity",
      kind: "enum",
      T: pa.getEnumType(is),
      opt: !0
    }, {
      no: 6,
      name: "is_stale",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    ms = pa.makeMessageType("aiserver.v1.LinterErrors", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "errors",
      kind: "message",
      T: cs,
      repeated: !0
    }, {
      no: 3,
      name: "file_contents",
      kind: "scalar",
      T: 9
    }]),
    us = pa.makeMessageType("aiserver.v1.CursorRule", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "body",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "is_from_glob",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "always_apply",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 6,
      name: "attach_to_background_agents",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "full_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "environments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 9,
      name: "disabled_environments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 10,
      name: "plugin",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "marketplace",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ds = pa.makeMessageType("aiserver.v1.ExplicitContext", () => [{
      no: 1,
      name: "context",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_context",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "rules",
      kind: "message",
      T: us,
      repeated: !0
    }, {
      no: 4,
      name: "mode_specific_context",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "mcp_instructions",
      kind: "message",
      T: ps,
      repeated: !0
    }]),
    ps = pa.makeMessageType("aiserver.v1.MCPInstructions", () => [{
      no: 1,
      name: "server_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "instructions",
      kind: "scalar",
      T: 9
    }]),
    fs = pa.makeMessageType("aiserver.v1.ImageProto", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 12
    }, {
      no: 2,
      name: "dimension",
      kind: "message",
      T: Ts
    }, {
      no: 3,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "task_specific_description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ts = pa.makeMessageType("aiserver.v1.ImageProto.Dimension", () => [{
      no: 1,
      name: "width",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "height",
      kind: "scalar",
      T: 5
    }], {
      localName: "ImageProto_Dimension"
    });
  const gs = pa.makeMessageType("agent.v1.NetworkPolicyLoggingConfig", () => [{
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
    }]),
    _s = pa.makeMessageType("agent.v1.NetworkPolicy", () => [{
      no: 1,
      name: "version",
      kind: "scalar",
      T: 13,
      opt: !0
    }, {
      no: 2,
      name: "default_action",
      kind: "enum",
      T: pa.getEnumType(ys),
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
      T: gs,
      opt: !0
    }]),
    ys = pa.makeEnum("agent.v1.NetworkPolicy.DefaultAction", [{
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
    }]),
    hs = pa.makeMessageType("agent.v1.SandboxPolicy", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: pa.getEnumType(Es)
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
      T: _s,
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
      T: pa.getEnumType(ks)
    }, {
      no: 15,
      name: "additional_read_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Es = pa.makeEnum("agent.v1.SandboxPolicy.Type", [{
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
    }]),
    ks = pa.makeEnum("agent.v1.SandboxPolicy.ReadBoundaryMode", [{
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
  const Ns = pa.makeMessageType("agent.v1.CommandClassifierResult", () => [{
      no: 1,
      name: "commands",
      kind: "message",
      T: vs,
      repeated: !0
    }, {
      no: 2,
      name: "suggested_sandbox_mode",
      kind: "enum",
      T: pa.getEnumType(Ss)
    }, {
      no: 3,
      name: "classification_failed",
      kind: "scalar",
      T: 8
    }]),
    Ss = pa.makeEnum("agent.v1.CommandClassifierResult.SuggestedSandboxMode", [{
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
    }]),
    vs = pa.makeMessageType("agent.v1.CommandClassifierResult.ClassifiedCommand", () => [{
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
    });
  const Is = pa.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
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
    ws = pa.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Os,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: bs,
      oneof: "result"
    }]),
    Os = pa.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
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
    bs = pa.makeMessageType("agent.v1.WriteShellStdinError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Rs = pa.makeEnum("agent.v1.RecordingMode", [{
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
    Ps = pa.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
      no: 0,
      name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
      localName: "SLASHES_NOT_ALLOWED"
    }]),
    Ds = pa.makeMessageType("agent.v1.RecordScreenArgs", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: pa.getEnumType(Rs)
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
    Fs = pa.makeMessageType("agent.v1.RecordScreenResult", () => [{
      no: 1,
      name: "start_success",
      kind: "message",
      T: Ms,
      oneof: "result"
    }, {
      no: 2,
      name: "save_success",
      kind: "message",
      T: As,
      oneof: "result"
    }, {
      no: 3,
      name: "discard_success",
      kind: "message",
      T: Ls,
      oneof: "result"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: Cs,
      oneof: "result"
    }]),
    Ms = pa.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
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
    As = pa.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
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
      T: pa.getEnumType(Ps),
      opt: !0
    }]),
    Ls = pa.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []),
    Cs = pa.makeMessageType("agent.v1.RecordScreenFailure", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);
  const Us = pa.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Js,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Vs,
      oneof: "result"
    }]),
    Js = pa.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
      no: 1,
      name: "applied_changes",
      kind: "message",
      T: xs,
      repeated: !0
    }]),
    xs = pa.makeMessageType("agent.v1.AppliedAgentChange", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "change_type",
      kind: "enum",
      T: pa.getEnumType(Bs)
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
    }]),
    Bs = pa.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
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
    }]),
    Vs = pa.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "applied_changes",
      kind: "message",
      T: xs,
      repeated: !0
    }]);
  const js = pa.makeMessageType("agent.v1.GenerateImageResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Gs,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ys,
      oneof: "result"
    }]),
    Gs = pa.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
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
    Ys = pa.makeMessageType("agent.v1.GenerateImageError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);
  const qs = pa.makeMessageType("agent.v1.AiAttributionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: $s,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ws,
      oneof: "result"
    }]),
    $s = pa.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
      no: 1,
      name: "attribution_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: Bo,
      opt: !0
    }]),
    Ws = pa.makeMessageType("agent.v1.AiAttributionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);
  const Xs = pa.makeEnum("aiserver.v1.DatabaseProvider", [{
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
    }]),
    Ks = pa.makeMessageType("aiserver.v1.CodeResult", () => [{
      no: 1,
      name: "code_block",
      kind: "message",
      T: ts
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    Hs = pa.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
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
      T: pa.getEnumType(Ho),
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
      T: pa.getEnumType(Xs),
      opt: !0
    }]);
  const zs = pa.makeEnum("agent.v1.TaskMode", [{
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
  }]);
  const Qs = pa.makeMessageType("agent.v1.TerminalMetadata", () => [{
      no: 1,
      name: "cwd",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "last_commands",
      kind: "message",
      T: Zs,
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
      T: Zs,
      opt: !0
    }]),
    Zs = pa.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
  const ei = pa.makeEnum("agent.v1.MouseButton", [{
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
    ni = pa.makeEnum("agent.v1.ScrollDirection", [{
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
    ti = pa.makeEnum("agent.v1.KeyStroke", [{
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
    ai = pa.makeEnum("agent.v1.ComputerUseDriver", [{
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
    ri = pa.makeMessageType("agent.v1.Coordinate", () => [{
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
    oi = pa.makeMessageType("agent.v1.ComputerUseAction", () => [{
      no: 1,
      name: "mouse_move",
      kind: "message",
      T: si,
      oneof: "action"
    }, {
      no: 2,
      name: "click",
      kind: "message",
      T: ii,
      oneof: "action"
    }, {
      no: 3,
      name: "mouse_down",
      kind: "message",
      T: li,
      oneof: "action"
    }, {
      no: 4,
      name: "mouse_up",
      kind: "message",
      T: ci,
      oneof: "action"
    }, {
      no: 5,
      name: "drag",
      kind: "message",
      T: mi,
      oneof: "action"
    }, {
      no: 6,
      name: "scroll",
      kind: "message",
      T: ui,
      oneof: "action"
    }, {
      no: 7,
      name: "type",
      kind: "message",
      T: di,
      oneof: "action"
    }, {
      no: 8,
      name: "key",
      kind: "message",
      T: pi,
      oneof: "action"
    }, {
      no: 9,
      name: "wait",
      kind: "message",
      T: fi,
      oneof: "action"
    }, {
      no: 10,
      name: "screenshot",
      kind: "message",
      T: Ti,
      oneof: "action"
    }, {
      no: 11,
      name: "cursor_position",
      kind: "message",
      T: gi,
      oneof: "action"
    }]),
    si = pa.makeMessageType("agent.v1.MouseMoveAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ri
    }]),
    ii = pa.makeMessageType("agent.v1.ClickAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ri,
      opt: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: pa.getEnumType(ei)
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
    li = pa.makeMessageType("agent.v1.MouseDownAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: pa.getEnumType(ei)
    }]),
    ci = pa.makeMessageType("agent.v1.MouseUpAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: pa.getEnumType(ei)
    }]),
    mi = pa.makeMessageType("agent.v1.DragAction", () => [{
      no: 1,
      name: "path",
      kind: "message",
      T: ri,
      repeated: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: pa.getEnumType(ei)
    }, {
      no: 3,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ui = pa.makeMessageType("agent.v1.ScrollAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: ri,
      opt: !0
    }, {
      no: 2,
      name: "direction",
      kind: "enum",
      T: pa.getEnumType(ni)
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
    di = pa.makeMessageType("agent.v1.TypeAction", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    pi = pa.makeMessageType("agent.v1.KeyAction", () => [{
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
      T: pa.getEnumType(ti)
    }]),
    fi = pa.makeMessageType("agent.v1.WaitAction", () => [{
      no: 1,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }]),
    Ti = pa.makeMessageType("agent.v1.ScreenshotAction", []),
    gi = pa.makeMessageType("agent.v1.CursorPositionAction", []),
    _i = pa.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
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
      T: ri,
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
      T: pa.getEnumType(ai),
      opt: !0
    }]),
    yi = pa.makeMessageType("agent.v1.ComputerUseError", () => [{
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
      T: pa.getEnumType(ai),
      opt: !0
    }]);
  const hi = pa.makeEnum("agent.v1.BugfixVerdict", [{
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
    Ei = pa.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
      T: pa.getEnumType(hi)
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
    ki = pa.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Ei,
      repeated: !0
    }]),
    Ni = pa.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);