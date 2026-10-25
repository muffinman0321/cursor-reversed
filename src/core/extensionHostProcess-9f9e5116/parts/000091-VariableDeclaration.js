var ion = t.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvArgs", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lon = t.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvResult", () => [{
    no: 1,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  mon = t.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsArgs", []),
  con = t.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsResult", () => [{
    no: 1,
    name: "skill_dirs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "user_home_directory",
    kind: "scalar",
    T: 9
  }]),
  don = t.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsArgs", () => [{
    no: 1,
    name: "parent_conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "child_conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "register_local_shell_mounts",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  uon = t.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsResult", () => [{
    no: 1,
    name: "applied",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "inherited_source_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  pon = t.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsArgs", () => [{
    no: 1,
    name: "child_conversation_id",
    kind: "scalar",
    T: 9
  }]),
  _on = t.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsResult", []),
  Ton = t.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentArgs", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  gon = t.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentResult", []),
  kon = t.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsArgs", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mount",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "sync_agent_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_project_store",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  von = t.makeMessageType("agent.v1.AgentHostAgentStoreScopeDescriptor", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "root_link_policy",
    kind: "scalar",
    T: 9
  }]),
  hon = t.makeMessageType("agent.v1.AgentHostAgentStoreScopeUnavailable", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  fon = t.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsResult", () => [{
    no: 1,
    name: "scopes",
    kind: "message",
    T: von,
    repeated: !0
  }, {
    no: 2,
    name: "unavailable_scopes",
    kind: "message",
    T: hon,
    repeated: !0
  }]),
  cX = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEvent", () => [{
    no: 1,
    name: "v",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "journal_epoch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "ts_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "original_rel_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "conflict_rel_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "original_abs_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "conflict_abs_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "preserved_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 13,
    name: "scope_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "limit_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 15,
    name: "usage_bytes",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 16,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "remote_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Eon = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeSyncAndPeekArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "written_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "timeout_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "eager",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Ron = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticePeekArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Son = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeAckArgs", () => [{
    no: 1,
    name: "event_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yon = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeReleaseArgs", () => [{
    no: 1,
    name: "event_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Con = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeNoteDeferredArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "written_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Ion = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCompleted", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: cX,
    repeated: !0
  }, {
    no: 2,
    name: "reminder",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "gap",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Aon = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeTimedOut", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: cX,
    repeated: !0
  }, {
    no: 2,
    name: "reminder",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Non = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  dX = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEmpty", []),
  tw = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCount", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 13
  }]),
  Mon = t.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: Ion,
    oneof: "result"
  }, {
    no: 2,
    name: "not_applicable",
    kind: "message",
    T: dX,
    oneof: "result"
  }, {
    no: 3,
    name: "mount_passive",
    kind: "message",
    T: dX,
    oneof: "result"
  }, {
    no: 4,
    name: "timed_out",
    kind: "message",
    T: Aon,
    oneof: "result"
  }, {
    no: 5,
    name: "failed",
    kind: "message",
    T: Non,
    oneof: "result"
  }, {
    no: 6,
    name: "acked",
    kind: "message",
    T: tw,
    oneof: "result"
  }, {
    no: 7,
    name: "released",
    kind: "message",
    T: tw,
    oneof: "result"
  }, {
    no: 8,
    name: "noted",
    kind: "message",
    T: tw,
    oneof: "result"
  }]),
  Oon = t.makeEnum("agent.v1.AgentExecApprovalMode", [{
    no: 0,
    name: "AGENT_EXEC_APPROVAL_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_EXEC_APPROVAL_MODE_UNRESTRICTED",
    localName: "UNRESTRICTED"
  }, {
    no: 2,
    name: "AGENT_EXEC_APPROVAL_MODE_ALLOWLIST",
    localName: "ALLOWLIST"
  }, {
    no: 3,
    name: "AGENT_EXEC_APPROVAL_MODE_ASK_EVERY_TIME",
    localName: "ASK_EVERY_TIME"
  }]),
  Pon = t.makeEnum("agent.v1.AgentReadBoundary", [{
    no: 0,
    name: "AGENT_READ_BOUNDARY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_READ_BOUNDARY_SYSTEM",
    localName: "SYSTEM"
  }, {
    no: 2,
    name: "AGENT_READ_BOUNDARY_WORKSPACE",
    localName: "WORKSPACE"
  }]),
  bon = t.makeMessageType("agent.v1.OpenAgentHostSurfaceChannelRequest", () => [{
    no: 1,
    name: "client_instance_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Don = t.makeMessageType("agent.v1.AgentHostSurfaceChannelEvent", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: Lon,
    oneof: "event"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: Uon,
    oneof: "event"
  }, {
    no: 3,
    name: "auth_refresh",
    kind: "message",
    T: won,
    oneof: "event"
  }]),
  Uon = t.makeMessageType("agent.v1.AgentHostSurfaceChannelHeartbeat", () => [{
    no: 1,
    name: "epoch_ms",
    kind: "scalar",
    T: 4
  }]),
  won = t.makeMessageType("agent.v1.AgentHostSurfaceAuthRefreshRequest", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Lon = t.makeMessageType("agent.v1.AgentHostSurfaceCallbackInvocation", () => [{
    no: 1,
    name: "callback_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_client_instance_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "root_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "permissions_pull",
    kind: "message",
    T: Hon,
    oneof: "kind"
  }, {
    no: 14,
    name: "conversation_search",
    kind: "message",
    T: Won,
    oneof: "kind"
  }, {
    no: 15,
    name: "file_change_notify",
    kind: "message",
    T: $on,
    oneof: "kind"
  }, {
    no: 16,
    name: "hook",
    kind: "message",
    T: zon,
    oneof: "kind"
  }, {
    no: 17,
    name: "git",
    kind: "message",
    T: jon,
    oneof: "kind"
  }, {
    no: 18,
    name: "canvas",
    kind: "message",
    T: Jon,
    oneof: "kind"
  }, {
    no: 19,
    name: "agent_host_plugins",
    kind: "message",
    T: Zon,
    oneof: "kind"
  }, {
    no: 20,
    name: "agent_host_agent_store",
    kind: "message",
    T: nin,
    oneof: "kind"
  }, {
    no: 21,
    name: "mcp_writer",
    kind: "message",
    T: tin,
    oneof: "kind"
  }, {
    no: 22,
    name: "cloud_subagent",
    kind: "message",
    T: iin,
    oneof: "kind"
  }, {
    no: 24,
    name: "saved_model_parameters",
    kind: "message",
    T: Tin,
    oneof: "kind"
  }, {
    no: 25,
    name: "required_global_commands",
    kind: "message",
    T: kin,
    oneof: "kind"
  }, {
    no: 26,
    name: "find_subagent",
    kind: "message",
    T: hin,
    oneof: "kind"
  }, {
    no: 27,
    name: "request_context",
    kind: "message",
    T: Rin,
    oneof: "kind"
  }]),
  Gon = t.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackRequest", () => [{
    no: 1,
    name: "callback_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_instance_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "permissions",
    kind: "message",
    T: Von,
    oneof: "result"
  }, {
    no: 13,
    name: "conversation_search",
    kind: "message",
    T: Kon,
    oneof: "result"
  }, {
    no: 14,
    name: "hook",
    kind: "message",
    T: Yon,
    oneof: "result"
  }, {
    no: 15,
    name: "git",
    kind: "message",
    T: Xon,
    oneof: "result"
  }, {
    no: 16,
    name: "canvas",
    kind: "message",
    T: Qon,
    oneof: "result"
  }, {
    no: 17,
    name: "agent_host_plugins",
    kind: "message",
    T: ein,
    oneof: "result"
  }, {
    no: 18,
    name: "agent_host_agent_store",
    kind: "message",
    T: ain,
    oneof: "result"
  }, {
    no: 19,
    name: "mcp_writer",
    kind: "message",
    T: rin,
    oneof: "result"
  }, {
    no: 20,
    name: "cloud_subagent",
    kind: "message",
    T: _in,
    oneof: "result"
  }, {
    no: 22,
    name: "saved_model_parameters",
    kind: "message",
    T: gin,
    oneof: "result"
  }, {
    no: 23,
    name: "required_global_commands",
    kind: "message",
    T: vin,
    oneof: "result"
  }, {
    no: 24,
    name: "find_subagent",
    kind: "message",
    T: fin,
    oneof: "result"
  }, {
    no: 25,
    name: "request_context",
    kind: "message",
    T: Sin,
    oneof: "result"
  }, {
    no: 99,
    name: "error",
    kind: "message",
    T: qon,
    oneof: "result"
  }]),
  xon = t.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  Bon = t.makeMessageType("agent.v1.PushAgentHostSessionPermissionsRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_instance_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "permissions",
    kind: "message",
    T: uX
  }]),
  Fon = t.makeMessageType("agent.v1.PushAgentHostSessionPermissionsResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  qon = t.makeMessageType("agent.v1.AgentHostSurfaceCallbackError", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  Hon = t.makeMessageType("agent.v1.AgentHostSurfacePermissionsPullRequest", []),
  Von = t.makeMessageType("agent.v1.AgentHostSurfacePermissionsSnapshot", () => [{
    no: 1,
    name: "permissions",
    kind: "message",
    T: uX
  }]),
  uX = t.makeMessageType("agent.v1.AgentExecPermissions", () => [{
    no: 1,
    name: "allow",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "deny",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "approval_mode",
    kind: "enum",
    T: t.getEnumType(Oon)
  }, {
    no: 4,
    name: "read_boundary",
    kind: "enum",
    T: t.getEnumType(Pon),
    opt: !0
  }, {
    no: 5,
    name: "user_sandbox_data_folder_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "user_configured_policy",
    kind: "message",
    T: Qs
  }, {
    no: 7,
    name: "dashboard_terminal_allowlist_overridden_by_permissions_file",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "smart_allowlist_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "smart_allowlist_denylist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "prompt_workspace_writes",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Won = t.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: DU
  }]),
  Kon = t.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: UU
  }]),
  $on = t.makeMessageType("agent.v1.AgentHostSurfaceFileChangeNotify", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "before",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "after",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  zon = t.makeMessageType("agent.v1.AgentHostSurfaceHookRequest", () => [{
    no: 1,
    name: "step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: iX
  }]),
  Yon = t.makeMessageType("agent.v1.AgentHostSurfaceHookResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: lX
  }]),
  jon = t.makeMessageType("agent.v1.AgentHostSurfaceGitRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: zd,
    oneof: "request"
  }]),
  Xon = t.makeMessageType("agent.v1.AgentHostSurfaceGitResult", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: Yd,
    oneof: "result"
  }]),
  Jon = t.makeMessageType("agent.v1.AgentHostSurfaceCanvasRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: nX
  }]),
  Qon = t.makeMessageType("agent.v1.AgentHostSurfaceCanvasResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: aX
  }]),
  Zon = t.makeMessageType("agent.v1.AgentHostSurfacePluginsRequest", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: ron,
    oneof: "operation"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: son,
    oneof: "operation"
  }]),
  ein = t.makeMessageType("agent.v1.AgentHostSurfacePluginsResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: mX,
    oneof: "result"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: oon,
    oneof: "result"
  }]),
  nin = t.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreRequest", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: ion,
    oneof: "operation"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: mon,
    oneof: "operation"
  }, {
    no: 3,
    name: "conflict_notice_sync_and_peek",
    kind: "message",
    T: Eon,
    oneof: "operation"
  }, {
    no: 4,
    name: "conflict_notice_peek",
    kind: "message",
    T: Ron,
    oneof: "operation"
  }, {
    no: 5,
    name: "conflict_notice_ack",
    kind: "message",
    T: Son,
    oneof: "operation"
  }, {
    no: 6,
    name: "conflict_notice_release",
    kind: "message",
    T: yon,
    oneof: "operation"
  }, {
    no: 7,
    name: "conflict_notice_note_deferred",
    kind: "message",
    T: Con,
    oneof: "operation"
  }, {
    no: 8,
    name: "apply_subagent_mounts",
    kind: "message",
    T: don,
    oneof: "operation"
  }, {
    no: 9,
    name: "clear_subagent_mounts",
    kind: "message",
    T: pon,
    oneof: "operation"
  }, {
    no: 10,
    name: "flush_subagent",
    kind: "message",
    T: Ton,
    oneof: "operation"
  }, {
    no: 11,
    name: "scope_paths",
    kind: "message",
    T: kon,
    oneof: "operation"
  }]),
  ain = t.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreResult", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: lon,
    oneof: "result"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: con,
    oneof: "result"
  }, {
    no: 3,
    name: "conflict_notice",
    kind: "message",
    T: Mon,
    oneof: "result"
  }, {
    no: 4,
    name: "apply_subagent_mounts",
    kind: "message",
    T: uon,
    oneof: "result"
  }, {
    no: 5,
    name: "clear_subagent_mounts",
    kind: "message",
    T: _on,
    oneof: "result"
  }, {
    no: 6,
    name: "flush_subagent",
    kind: "message",
    T: gon,
    oneof: "result"
  }, {
    no: 7,
    name: "scope_paths",
    kind: "message",
    T: fon,
    oneof: "result"
  }]),
  tin = t.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterRequest", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: IU,
    oneof: "operation"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: AU,
    oneof: "operation"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: MU,
    oneof: "operation"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: tX,
    oneof: "operation"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: FY,
    oneof: "operation"
  }]),
  rin = t.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterResult", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: ry,
    oneof: "result"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: NU,
    oneof: "result"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: OU,
    oneof: "result"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: rX,
    oneof: "result"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: qY,
    oneof: "result"
  }]),
  sin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResume", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ZU
  }]),
  oin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRun", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "message",
    T: ZU
  }]),
  iin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRequest", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: sin,
    oneof: "operation"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: oin,
    oneof: "operation"
  }]),
  lin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResumeResult", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  min = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCompleted", () => [{
    no: 1,
    name: "final_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  cin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentBackground", () => [{
    no: 1,
    name: "background_reason",
    kind: "enum",
    T: t.getEnumType(rU)
  }, {
    no: 2,
    name: "transcript_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "final_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_call_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  din = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentAborted", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  pin = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRunResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: min,
    oneof: "outcome"
  }, {
    no: 2,
    name: "background",
    kind: "message",
    T: cin,
    oneof: "outcome"
  }, {
    no: 3,
    name: "aborted",
    kind: "message",
    T: din,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failed",
    kind: "message",
    T: uin,
    oneof: "outcome"
  }]),
  _in = t.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentResult", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: lin,
    oneof: "result"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: pin,
    oneof: "result"
  }]),
  Tin = t.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersRequest", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "root_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gin = t.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersResult", () => [{
    no: 1,
    name: "parameters",
    kind: "message",
    T: Ka,
    repeated: !0
  }]),
  kin = t.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsRequest", () => [{
    no: 1,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "root_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vin = t.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsResult", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: Ein,
    repeated: !0
  }]),
  hin = t.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentRequest", []),
  fin = t.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentResult", []),
  Ein = t.makeMessageType("agent.v1.AgentHostSurfaceGlobalCommand", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  Rin = t.makeMessageType("agent.v1.AgentHostSurfaceRequestContextRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: cj
  }]),
  Sin = t.makeMessageType("agent.v1.AgentHostSurfaceRequestContextResult", () => [{
    no: 1,
    name: "request_context",
    kind: "message",
    T: gs
  }]),
  yin = {
    typeName: "agent.v1.AgentHostService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: qj,
        O: Unn,
        kind: c.Unary
      },
      forkSession: {
        name: "ForkSession",
        I: wnn,
        O: Lnn,
        kind: c.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: Gnn,
        O: xnn,
        kind: c.Unary
      },
      hasSession: {
        name: "HasSession",
        I: Fnn,
        O: qnn,
        kind: c.Unary
      },
      watchSessions: {
        name: "WatchSessions",
        I: Bnn,
        O: Vnn,
        kind: c.ServerStreaming
      },
      listWorkspaces: {
        name: "ListWorkspaces",
        I: Ynn,
        O: jnn,
        kind: c.Unary
      },
      listSkills: {
        name: "ListSkills",
        I: Xnn,
        O: Jnn,
        kind: c.Unary
      },
      listModels: {
        name: "ListModels",
        I: ean,
        O: nan,
        kind: c.Unary
      },
      resolveModel: {
        name: "ResolveModel",
        I: oan,
        O: ian,
        kind: c.Unary
      },
      sendMessage: {
        name: "SendMessage",
        I: lan,
        O: _an,
        kind: c.Unary
      },
      sendAction: {
        name: "SendAction",
        I: man,
        O: Tan,
        kind: c.Unary
      },
      deleteSession: {
        name: "DeleteSession",
        I: Vj,
        O: gan,
        kind: c.Unary
      },
      interruptTurn: {
        name: "InterruptTurn",
        I: kan,
        O: van,
        kind: c.Unary
      },
      cancelQueuedTurn: {
        name: "CancelQueuedTurn",
        I: han,
        O: fan,
        kind: c.Unary
      },
      reorderQueuedTurns: {
        name: "ReorderQueuedTurns",
        I: Ean,
        O: Ran,
        kind: c.Unary
      },
      editQueuedTurn: {
        name: "EditQueuedTurn",
        I: San,
        O: Aan,
        kind: c.Unary
      },
      respondToInteraction: {
        name: "RespondToInteraction",
        I: Lan,
        O: Gan,
        kind: c.Unary
      },
      watchSessionInteractions: {
        name: "WatchSessionInteractions",
        I: xan,
        O: Ban,
        kind: c.ServerStreaming
      },
      watchSessionBackgroundWork: {
        name: "WatchSessionBackgroundWork",
        I: Han,
        O: Van,
        kind: c.ServerStreaming
      },
      watchSessionTurnLifecycle: {
        name: "WatchSessionTurnLifecycle",
        I: Wan,
        O: Kan,
        kind: c.ServerStreaming
      },
      watchTurns: {
        name: "WatchTurns",
        I: jan,
        O: Xan,
        kind: c.ServerStreaming
      },
      abortBackgroundWork: {
        name: "AbortBackgroundWork",
        I: Zan,
        O: etn,
        kind: c.Unary
      },
      abortAllBackgroundWork: {
        name: "AbortAllBackgroundWork",
        I: ntn,
        O: atn,
        kind: c.Unary
      },
      watchAgentHostSessionShellOutput: {
        name: "WatchAgentHostSessionShellOutput",
        I: ttn,
        O: rtn,
        kind: c.ServerStreaming
      },
      writeAgentHostSessionShellInput: {
        name: "WriteAgentHostSessionShellInput",
        I: ltn,
        O: mtn,
        kind: c.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: ctn,
        O: Ptn,
        kind: c.ServerStreaming
      },
      getSessionBlobs: {
        name: "GetSessionBlobs",
        I: dtn,
        O: ptn,
        kind: c.Unary
      },
      readFile: {
        name: "ReadFile",
        I: _tn,
        O: Ttn,
        kind: c.ServerStreaming
      },
      getDaemonInfo: {
        name: "GetDaemonInfo",
        I: htn,
        O: ftn,
        kind: c.Unary
      },
      shutdownDaemon: {
        name: "ShutdownDaemon",
        I: Etn,
        O: Rtn,
        kind: c.Unary
      },
      updateDaemonAuth: {
        name: "UpdateDaemonAuth",
        I: Stn,
        O: ytn,
        kind: c.Unary
      },
      setSessionTitle: {
        name: "SetSessionTitle",
        I: Ctn,
        O: Itn,
        kind: c.Unary
      },
      pauseGoal: {
        name: "PauseGoal",
        I: Atn,
        O: Ntn,
        kind: c.Unary
      },
      resumeGoal: {
        name: "ResumeGoal",
        I: Mtn,
        O: Otn,
        kind: c.Unary
      },
      openAgentHostSurfaceChannel: {
        name: "OpenAgentHostSurfaceChannel",
        I: bon,
        O: Don,
        kind: c.ServerStreaming
      },
      respondAgentHostSurfaceCallback: {
        name: "RespondAgentHostSurfaceCallback",
        I: Gon,
        O: xon,
        kind: c.Unary
      },
      pushAgentHostSessionPermissions: {
        name: "PushAgentHostSessionPermissions",
        I: Bon,
        O: Fon,
        kind: c.Unary
      }
    }
  };
T(), T(), T();