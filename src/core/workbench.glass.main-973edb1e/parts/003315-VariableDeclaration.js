var TCE = x.makeEnum("agent.v1.AgentHostPluginSource", [{
    no: 0,
    name: "AGENT_HOST_PLUGIN_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_PLUGIN_SOURCE_CLAUDE_PLUGIN",
    localName: "CLAUDE_PLUGIN"
  }, {
    no: 2,
    name: "AGENT_HOST_PLUGIN_SOURCE_CURSOR_FIRST_PARTY",
    localName: "CURSOR_FIRST_PARTY"
  }, {
    no: 3,
    name: "AGENT_HOST_PLUGIN_SOURCE_CURSOR_THIRD_PARTY",
    localName: "CURSOR_THIRD_PARTY"
  }, {
    no: 4,
    name: "AGENT_HOST_PLUGIN_SOURCE_USER_LOCAL",
    localName: "USER_LOCAL"
  }, {
    no: 5,
    name: "AGENT_HOST_PLUGIN_SOURCE_EXTENSION",
    localName: "EXTENSION"
  }]),
  ECE = x.makeEnum("agent.v1.AgentHostCCPluginSourceType", [{
    no: 0,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_MARKETPLACE"
  }, {
    no: 2,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_GITHUB"
  }, {
    no: 3,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_URL"
  }, {
    no: 4,
    name: "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_LOCAL"
  }]),
  ICE = x.makeEnum("agent.v1.AgentHostPluginLoadFailureErrorType", [{
    no: 0,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_CLONE",
    localName: "CLONE"
  }, {
    no: 2,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_INSTALL",
    localName: "INSTALL"
  }, {
    no: 3,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_PARSE",
    localName: "PARSE"
  }, {
    no: 4,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_MANIFEST",
    localName: "MANIFEST"
  }, {
    no: 5,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 6,
    name: "AGENT_HOST_PLUGIN_LOAD_FAILURE_ERROR_TYPE_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  xCE = x.makeMessageType("agent.v1.AgentHostCCPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_type",
    kind: "enum",
    T: x.getEnumType(ECE)
  }, {
    no: 3,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "github_repo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "git_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "local_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "raw",
    kind: "scalar",
    T: 9
  }]),
  ACE = x.makeMessageType("agent.v1.AgentHostCursorPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "plugin_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "configured_variables",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "marketplace_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "is_team_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RCE = x.makeMessageType("agent.v1.AgentHostUserLocalPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_path",
    kind: "scalar",
    T: 9
  }]),
  PCE = x.makeMessageType("agent.v1.AgentHostExtensionPluginSourceInfo", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "extension_id",
    kind: "scalar",
    T: 9
  }]),
  MCE = x.makeMessageType("agent.v1.AgentHostPluginIdentifier", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: x.getEnumType(TCE)
  }, {
    no: 2,
    name: "claude_plugin",
    kind: "message",
    T: xCE,
    oneof: "source_info"
  }, {
    no: 3,
    name: "cursor_marketplace",
    kind: "message",
    T: ACE,
    oneof: "source_info"
  }, {
    no: 4,
    name: "user_local",
    kind: "message",
    T: RCE,
    oneof: "source_info"
  }, {
    no: 5,
    name: "extension",
    kind: "message",
    T: PCE,
    oneof: "source_info"
  }]),
  DCE = x.makeMessageType("agent.v1.AgentHostPluginDescriptor", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: MCE
  }, {
    no: 2,
    name: "install_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "load_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "author_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "configured_variables",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  NCE = x.makeMessageType("agent.v1.AgentHostPluginLoadFailure", () => [{
    no: 1,
    name: "plugin_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugin_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "plugin_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "marketplace_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "error_type",
    kind: "enum",
    T: x.getEnumType(ICE)
  }]),
  LCE = x.makeMessageType("agent.v1.AgentHostPluginsSnapshotArgs", []),
  B_b = x.makeMessageType("agent.v1.AgentHostPluginsSnapshotResult", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: DCE,
    repeated: !0
  }, {
    no: 2,
    name: "incomplete",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "failures",
    kind: "message",
    T: NCE,
    repeated: !0
  }]),
  OCE = x.makeMessageType("agent.v1.AgentHostPluginsReloadArgs", []),
  FCE = x.makeMessageType("agent.v1.AgentHostPluginsReloadResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: B_b
  }]);
E(), hr();
var BCE = x.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvArgs", () => [{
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
  UCE = x.makeMessageType("agent.v1.AgentHostAgentStoreExtraEnvResult", () => [{
    no: 1,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  jCE = x.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsArgs", []),
  $CE = x.makeMessageType("agent.v1.AgentHostAgentStoreSkillRootsResult", () => [{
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
  HCE = x.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsArgs", () => [{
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
  WCE = x.makeMessageType("agent.v1.AgentHostAgentStoreApplySubagentMountsResult", () => [{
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
  GCE = x.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsArgs", () => [{
    no: 1,
    name: "child_conversation_id",
    kind: "scalar",
    T: 9
  }]),
  qCE = x.makeMessageType("agent.v1.AgentHostAgentStoreClearSubagentMountsResult", []),
  zCE = x.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentArgs", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  VCE = x.makeMessageType("agent.v1.AgentHostAgentStoreFlushSubagentResult", []),
  KCE = x.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsArgs", () => [{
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
  YCE = x.makeMessageType("agent.v1.AgentHostAgentStoreScopeDescriptor", () => [{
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
  XCE = x.makeMessageType("agent.v1.AgentHostAgentStoreScopeUnavailable", () => [{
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
  QCE = x.makeMessageType("agent.v1.AgentHostAgentStoreScopePathsResult", () => [{
    no: 1,
    name: "scopes",
    kind: "message",
    T: YCE,
    repeated: !0
  }, {
    no: 2,
    name: "unavailable_scopes",
    kind: "message",
    T: XCE,
    repeated: !0
  }]),
  U_b = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEvent", () => [{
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
  ZCE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeSyncAndPeekArgs", () => [{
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
  JCE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticePeekArgs", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  eTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeAckArgs", () => [{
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
  tTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeReleaseArgs", () => [{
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
  nTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeNoteDeferredArgs", () => [{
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
  iTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCompleted", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: U_b,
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
  rTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeTimedOut", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: U_b,
    repeated: !0
  }, {
    no: 2,
    name: "reminder",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  sTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  j_b = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeEmpty", []),
  D8c = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeCount", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 13
  }]),
  oTE = x.makeMessageType("agent.v1.AgentHostAgentStoreConflictNoticeResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: iTE,
    oneof: "result"
  }, {
    no: 2,
    name: "not_applicable",
    kind: "message",
    T: j_b,
    oneof: "result"
  }, {
    no: 3,
    name: "mount_passive",
    kind: "message",
    T: j_b,
    oneof: "result"
  }, {
    no: 4,
    name: "timed_out",
    kind: "message",
    T: rTE,
    oneof: "result"
  }, {
    no: 5,
    name: "failed",
    kind: "message",
    T: sTE,
    oneof: "result"
  }, {
    no: 6,
    name: "acked",
    kind: "message",
    T: D8c,
    oneof: "result"
  }, {
    no: 7,
    name: "released",
    kind: "message",
    T: D8c,
    oneof: "result"
  }, {
    no: 8,
    name: "noted",
    kind: "message",
    T: D8c,
    oneof: "result"
  }]);
zke(), SGo(), byt(), Dte(), pZ(), Ote();
var aTE = x.makeEnum("agent.v1.AgentExecApprovalMode", [{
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
  lTE = x.makeEnum("agent.v1.AgentReadBoundary", [{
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
  cTE = x.makeMessageType("agent.v1.OpenAgentHostSurfaceChannelRequest", () => [{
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
  uTE = x.makeMessageType("agent.v1.AgentHostSurfaceChannelEvent", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: pTE,
    oneof: "event"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: dTE,
    oneof: "event"
  }, {
    no: 3,
    name: "auth_refresh",
    kind: "message",
    T: hTE,
    oneof: "event"
  }]),
  dTE = x.makeMessageType("agent.v1.AgentHostSurfaceChannelHeartbeat", () => [{
    no: 1,
    name: "epoch_ms",
    kind: "scalar",
    T: 4
  }]),
  hTE = x.makeMessageType("agent.v1.AgentHostSurfaceAuthRefreshRequest", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  pTE = x.makeMessageType("agent.v1.AgentHostSurfaceCallbackInvocation", () => [{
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
    T: bTE,
    oneof: "kind"
  }, {
    no: 14,
    name: "conversation_search",
    kind: "message",
    T: STE,
    oneof: "kind"
  }, {
    no: 15,
    name: "file_change_notify",
    kind: "message",
    T: wTE,
    oneof: "kind"
  }, {
    no: 16,
    name: "hook",
    kind: "message",
    T: CTE,
    oneof: "kind"
  }, {
    no: 17,
    name: "git",
    kind: "message",
    T: ETE,
    oneof: "kind"
  }, {
    no: 18,
    name: "canvas",
    kind: "message",
    T: xTE,
    oneof: "kind"
  }, {
    no: 19,
    name: "agent_host_plugins",
    kind: "message",
    T: RTE,
    oneof: "kind"
  }, {
    no: 20,
    name: "agent_host_agent_store",
    kind: "message",
    T: MTE,
    oneof: "kind"
  }, {
    no: 21,
    name: "mcp_writer",
    kind: "message",
    T: NTE,
    oneof: "kind"
  }, {
    no: 22,
    name: "cloud_subagent",
    kind: "message",
    T: BTE,
    oneof: "kind"
  }, {
    no: 24,
    name: "saved_model_parameters",
    kind: "message",
    T: zTE,
    oneof: "kind"
  }, {
    no: 25,
    name: "required_global_commands",
    kind: "message",
    T: KTE,
    oneof: "kind"
  }, {
    no: 26,
    name: "find_subagent",
    kind: "message",
    T: XTE,
    oneof: "kind"
  }, {
    no: 27,
    name: "request_context",
    kind: "message",
    T: JTE,
    oneof: "kind"
  }]),
  mTE = x.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackRequest", () => [{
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
    T: yTE,
    oneof: "result"
  }, {
    no: 13,
    name: "conversation_search",
    kind: "message",
    T: kTE,
    oneof: "result"
  }, {
    no: 14,
    name: "hook",
    kind: "message",
    T: TTE,
    oneof: "result"
  }, {
    no: 15,
    name: "git",
    kind: "message",
    T: ITE,
    oneof: "result"
  }, {
    no: 16,
    name: "canvas",
    kind: "message",
    T: ATE,
    oneof: "result"
  }, {
    no: 17,
    name: "agent_host_plugins",
    kind: "message",
    T: PTE,
    oneof: "result"
  }, {
    no: 18,
    name: "agent_host_agent_store",
    kind: "message",
    T: DTE,
    oneof: "result"
  }, {
    no: 19,
    name: "mcp_writer",
    kind: "message",
    T: LTE,
    oneof: "result"
  }, {
    no: 20,
    name: "cloud_subagent",
    kind: "message",
    T: qTE,
    oneof: "result"
  }, {
    no: 22,
    name: "saved_model_parameters",
    kind: "message",
    T: VTE,
    oneof: "result"
  }, {
    no: 23,
    name: "required_global_commands",
    kind: "message",
    T: YTE,
    oneof: "result"
  }, {
    no: 24,
    name: "find_subagent",
    kind: "message",
    T: QTE,
    oneof: "result"
  }, {
    no: 25,
    name: "request_context",
    kind: "message",
    T: eEE,
    oneof: "result"
  }, {
    no: 99,
    name: "error",
    kind: "message",
    T: _TE,
    oneof: "result"
  }]),
  fTE = x.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  gTE = x.makeMessageType("agent.v1.PushAgentHostSessionPermissionsRequest", () => [{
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
    T: $_b
  }]),
  vTE = x.makeMessageType("agent.v1.PushAgentHostSessionPermissionsResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  _TE = x.makeMessageType("agent.v1.AgentHostSurfaceCallbackError", () => [{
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
  bTE = x.makeMessageType("agent.v1.AgentHostSurfacePermissionsPullRequest", []),
  yTE = x.makeMessageType("agent.v1.AgentHostSurfacePermissionsSnapshot", () => [{
    no: 1,
    name: "permissions",
    kind: "message",
    T: $_b
  }]),
  $_b = x.makeMessageType("agent.v1.AgentExecPermissions", () => [{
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
    T: x.getEnumType(aTE)
  }, {
    no: 4,
    name: "read_boundary",
    kind: "enum",
    T: x.getEnumType(lTE),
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
    T: Wke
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
  STE = x.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Usi
  }]),
  kTE = x.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: Vgn
  }]),
  wTE = x.makeMessageType("agent.v1.AgentHostSurfaceFileChangeNotify", () => [{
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
  CTE = x.makeMessageType("agent.v1.AgentHostSurfaceHookRequest", () => [{
    no: 1,
    name: "step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: TGo
  }]),
  TTE = x.makeMessageType("agent.v1.AgentHostSurfaceHookResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: EGo
  }]),
  ETE = x.makeMessageType("agent.v1.AgentHostSurfaceGitRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: N$e,
    oneof: "request"
  }]),
  ITE = x.makeMessageType("agent.v1.AgentHostSurfaceGitResult", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: jke,
    oneof: "result"
  }]),
  xTE = x.makeMessageType("agent.v1.AgentHostSurfaceCanvasRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: vGo
  }]),
  ATE = x.makeMessageType("agent.v1.AgentHostSurfaceCanvasResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: _Go
  }]),
  RTE = x.makeMessageType("agent.v1.AgentHostSurfacePluginsRequest", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: LCE,
    oneof: "operation"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: OCE,
    oneof: "operation"
  }]),
  PTE = x.makeMessageType("agent.v1.AgentHostSurfacePluginsResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: B_b,
    oneof: "result"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: FCE,
    oneof: "result"
  }]),
  MTE = x.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreRequest", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: BCE,
    oneof: "operation"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: jCE,
    oneof: "operation"
  }, {
    no: 3,
    name: "conflict_notice_sync_and_peek",
    kind: "message",
    T: ZCE,
    oneof: "operation"
  }, {
    no: 4,
    name: "conflict_notice_peek",
    kind: "message",
    T: JCE,
    oneof: "operation"
  }, {
    no: 5,
    name: "conflict_notice_ack",
    kind: "message",
    T: eTE,
    oneof: "operation"
  }, {
    no: 6,
    name: "conflict_notice_release",
    kind: "message",
    T: tTE,
    oneof: "operation"
  }, {
    no: 7,
    name: "conflict_notice_note_deferred",
    kind: "message",
    T: nTE,
    oneof: "operation"
  }, {
    no: 8,
    name: "apply_subagent_mounts",
    kind: "message",
    T: HCE,
    oneof: "operation"
  }, {
    no: 9,
    name: "clear_subagent_mounts",
    kind: "message",
    T: GCE,
    oneof: "operation"
  }, {
    no: 10,
    name: "flush_subagent",
    kind: "message",
    T: zCE,
    oneof: "operation"
  }, {
    no: 11,
    name: "scope_paths",
    kind: "message",
    T: KCE,
    oneof: "operation"
  }]),
  DTE = x.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreResult", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: UCE,
    oneof: "result"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: $CE,
    oneof: "result"
  }, {
    no: 3,
    name: "conflict_notice",
    kind: "message",
    T: oTE,
    oneof: "result"
  }, {
    no: 4,
    name: "apply_subagent_mounts",
    kind: "message",
    T: WCE,
    oneof: "result"
  }, {
    no: 5,
    name: "clear_subagent_mounts",
    kind: "message",
    T: qCE,
    oneof: "result"
  }, {
    no: 6,
    name: "flush_subagent",
    kind: "message",
    T: VCE,
    oneof: "result"
  }, {
    no: 7,
    name: "scope_paths",
    kind: "message",
    T: QCE,
    oneof: "result"
  }]),
  NTE = x.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterRequest", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: W$e,
    oneof: "operation"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: fsi,
    oneof: "operation"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: vsi,
    oneof: "operation"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: bGo,
    oneof: "operation"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: tjo,
    oneof: "operation"
  }]),
  LTE = x.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterResult", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: psi,
    oneof: "result"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: gsi,
    oneof: "result"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: _si,
    oneof: "result"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: yGo,
    oneof: "result"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: njo,
    oneof: "result"
  }]),
  OTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResume", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: gyt
  }]),
  FTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRun", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "message",
    T: gyt
  }]),
  BTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRequest", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: OTE,
    oneof: "operation"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: FTE,
    oneof: "operation"
  }]),
  UTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResumeResult", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  jTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCompleted", () => [{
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
  $TE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentBackground", () => [{
    no: 1,
    name: "background_reason",
    kind: "enum",
    T: x.getEnumType(FAe)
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
  HTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentAborted", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRunResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: jTE,
    oneof: "outcome"
  }, {
    no: 2,
    name: "background",
    kind: "message",
    T: $TE,
    oneof: "outcome"
  }, {
    no: 3,
    name: "aborted",
    kind: "message",
    T: HTE,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failed",
    kind: "message",
    T: WTE,
    oneof: "outcome"
  }]),
  qTE = x.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentResult", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: UTE,
    oneof: "result"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: GTE,
    oneof: "result"
  }]),
  zTE = x.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersRequest", () => [{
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
  VTE = x.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersResult", () => [{
    no: 1,
    name: "parameters",
    kind: "message",
    T: F3,
    repeated: !0
  }]),
  KTE = x.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsRequest", () => [{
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
  YTE = x.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsResult", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: ZTE,
    repeated: !0
  }]),
  XTE = x.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentRequest", []),
  QTE = x.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentResult", []),
  ZTE = x.makeMessageType("agent.v1.AgentHostSurfaceGlobalCommand", () => [{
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
  JTE = x.makeMessageType("agent.v1.AgentHostSurfaceRequestContextRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Utt
  }]),
  eEE = x.makeMessageType("agent.v1.AgentHostSurfaceRequestContextResult", () => [{
    no: 1,
    name: "request_context",
    kind: "message",
    T: hZ
  }]),
  rue = {
    typeName: "agent.v1.AgentHostService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: R2n,
        O: pbl,
        kind: Se.Unary
      },
      forkSession: {
        name: "ForkSession",
        I: N3f,
        O: L3f,
        kind: Se.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: mbl,
        O: P2n,
        kind: Se.Unary
      },
      hasSession: {
        name: "HasSession",
        I: O3f,
        O: F3f,
        kind: Se.Unary
      },
      watchSessions: {
        name: "WatchSessions",
        I: Mhs,
        O: rTe,
        kind: Se.ServerStreaming
      },
      listWorkspaces: {
        name: "ListWorkspaces",
        I: fbl,
        O: gbl,
        kind: Se.Unary
      },
      listSkills: {
        name: "ListSkills",
        I: vbl,
        O: _bl,
        kind: Se.Unary
      },
      listModels: {
        name: "ListModels",
        I: j3f,
        O: $3f,
        kind: Se.Unary
      },
      resolveModel: {
        name: "ResolveModel",
        I: z3f,
        O: V3f,
        kind: Se.Unary
      },
      sendMessage: {
        name: "SendMessage",
        I: M2n,
        O: Cbl,
        kind: Se.Unary
      },
      sendAction: {
        name: "SendAction",
        I: klt,
        O: XRi,
        kind: Se.Unary
      },
      deleteSession: {
        name: "DeleteSession",
        I: QRi,
        O: Tbl,
        kind: Se.Unary
      },
      interruptTurn: {
        name: "InterruptTurn",
        I: uMe,
        O: ZRi,
        kind: Se.Unary
      },
      cancelQueuedTurn: {
        name: "CancelQueuedTurn",
        I: rIt,
        O: Bhs,
        kind: Se.Unary
      },
      reorderQueuedTurns: {
        name: "ReorderQueuedTurns",
        I: K3f,
        O: Y3f,
        kind: Se.Unary
      },
      editQueuedTurn: {
        name: "EditQueuedTurn",
        I: X3f,
        O: eNf,
        kind: Se.Unary
      },
      respondToInteraction: {
        name: "RespondToInteraction",
        I: pYt,
        O: JRi,
        kind: Se.Unary
      },
      watchSessionInteractions: {
        name: "WatchSessionInteractions",
        I: D2n,
        O: t2i,
        kind: Se.ServerStreaming
      },
      watchSessionBackgroundWork: {
        name: "WatchSessionBackgroundWork",
        I: Uhs,
        O: jhs,
        kind: Se.ServerStreaming
      },
      watchSessionTurnLifecycle: {
        name: "WatchSessionTurnLifecycle",
        I: $hs,
        O: Hhs,
        kind: Se.ServerStreaming
      },
      watchTurns: {
        name: "WatchTurns",
        I: pNf,
        O: Abl,
        kind: Se.ServerStreaming
      },
      abortBackgroundWork: {
        name: "AbortBackgroundWork",
        I: Rbl,
        O: Pbl,
        kind: Se.Unary
      },
      abortAllBackgroundWork: {
        name: "AbortAllBackgroundWork",
        I: Mbl,
        O: Dbl,
        kind: Se.Unary
      },
      watchAgentHostSessionShellOutput: {
        name: "WatchAgentHostSessionShellOutput",
        I: gNf,
        O: vNf,
        kind: Se.ServerStreaming
      },
      writeAgentHostSessionShellInput: {
        name: "WriteAgentHostSessionShellInput",
        I: SNf,
        O: kNf,
        kind: Se.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: Qze,
        O: q4e,
        kind: Se.ServerStreaming
      },
      getSessionBlobs: {
        name: "GetSessionBlobs",
        I: n2i,
        O: Nbl,
        kind: Se.Unary
      },
      readFile: {
        name: "ReadFile",
        I: Lbl,
        O: CNf,
        kind: Se.ServerStreaming
      },
      getDaemonInfo: {
        name: "GetDaemonInfo",
        I: xNf,
        O: ANf,
        kind: Se.Unary
      },
      shutdownDaemon: {
        name: "ShutdownDaemon",
        I: RNf,
        O: PNf,
        kind: Se.Unary
      },
      updateDaemonAuth: {
        name: "UpdateDaemonAuth",
        I: MNf,
        O: DNf,
        kind: Se.Unary
      },
      setSessionTitle: {
        name: "SetSessionTitle",
        I: NNf,
        O: LNf,
        kind: Se.Unary
      },
      pauseGoal: {
        name: "PauseGoal",
        I: ONf,
        O: FNf,
        kind: Se.Unary
      },
      resumeGoal: {
        name: "ResumeGoal",
        I: BNf,
        O: UNf,
        kind: Se.Unary
      },
      openAgentHostSurfaceChannel: {
        name: "OpenAgentHostSurfaceChannel",
        I: cTE,
        O: uTE,
        kind: Se.ServerStreaming
      },
      respondAgentHostSurfaceCallback: {
        name: "RespondAgentHostSurfaceCallback",
        I: mTE,
        O: fTE,
        kind: Se.Unary
      },
      pushAgentHostSessionPermissions: {
        name: "PushAgentHostSessionPermissions",
        I: gTE,
        O: vTE,
        kind: Se.Unary
      }
    }
  };
_1l(), E(), W2l(), hr(), qu();