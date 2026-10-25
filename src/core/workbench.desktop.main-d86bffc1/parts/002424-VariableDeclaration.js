var IUb = S.makeEnum("agent.v1.AgentExecApprovalMode", [{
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
  xUb = S.makeEnum("agent.v1.AgentReadBoundary", [{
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
  AUb = S.makeMessageType("agent.v1.OpenAgentHostSurfaceChannelRequest", () => [{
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
  RUb = S.makeMessageType("agent.v1.AgentHostSurfaceChannelEvent", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: PUb,
    oneof: "event"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: MUb,
    oneof: "event"
  }, {
    no: 3,
    name: "auth_refresh",
    kind: "message",
    T: DUb,
    oneof: "event"
  }]),
  MUb = S.makeMessageType("agent.v1.AgentHostSurfaceChannelHeartbeat", () => [{
    no: 1,
    name: "epoch_ms",
    kind: "scalar",
    T: 4
  }]),
  DUb = S.makeMessageType("agent.v1.AgentHostSurfaceAuthRefreshRequest", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PUb = S.makeMessageType("agent.v1.AgentHostSurfaceCallbackInvocation", () => [{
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
    T: UUb,
    oneof: "kind"
  }, {
    no: 14,
    name: "conversation_search",
    kind: "message",
    T: HUb,
    oneof: "kind"
  }, {
    no: 15,
    name: "file_change_notify",
    kind: "message",
    T: GUb,
    oneof: "kind"
  }, {
    no: 16,
    name: "hook",
    kind: "message",
    T: jUb,
    oneof: "kind"
  }, {
    no: 17,
    name: "git",
    kind: "message",
    T: qUb,
    oneof: "kind"
  }, {
    no: 18,
    name: "canvas",
    kind: "message",
    T: KUb,
    oneof: "kind"
  }, {
    no: 19,
    name: "agent_host_plugins",
    kind: "message",
    T: XUb,
    oneof: "kind"
  }, {
    no: 20,
    name: "agent_host_agent_store",
    kind: "message",
    T: QUb,
    oneof: "kind"
  }, {
    no: 21,
    name: "mcp_writer",
    kind: "message",
    T: e8b,
    oneof: "kind"
  }, {
    no: 22,
    name: "cloud_subagent",
    kind: "message",
    T: r8b,
    oneof: "kind"
  }, {
    no: 24,
    name: "saved_model_parameters",
    kind: "message",
    T: h8b,
    oneof: "kind"
  }, {
    no: 25,
    name: "required_global_commands",
    kind: "message",
    T: m8b,
    oneof: "kind"
  }, {
    no: 26,
    name: "find_subagent",
    kind: "message",
    T: f8b,
    oneof: "kind"
  }, {
    no: 27,
    name: "request_context",
    kind: "message",
    T: b8b,
    oneof: "kind"
  }]),
  LUb = S.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackRequest", () => [{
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
    T: $Ub,
    oneof: "result"
  }, {
    no: 13,
    name: "conversation_search",
    kind: "message",
    T: WUb,
    oneof: "result"
  }, {
    no: 14,
    name: "hook",
    kind: "message",
    T: VUb,
    oneof: "result"
  }, {
    no: 15,
    name: "git",
    kind: "message",
    T: zUb,
    oneof: "result"
  }, {
    no: 16,
    name: "canvas",
    kind: "message",
    T: YUb,
    oneof: "result"
  }, {
    no: 17,
    name: "agent_host_plugins",
    kind: "message",
    T: ZUb,
    oneof: "result"
  }, {
    no: 18,
    name: "agent_host_agent_store",
    kind: "message",
    T: JUb,
    oneof: "result"
  }, {
    no: 19,
    name: "mcp_writer",
    kind: "message",
    T: t8b,
    oneof: "result"
  }, {
    no: 20,
    name: "cloud_subagent",
    kind: "message",
    T: d8b,
    oneof: "result"
  }, {
    no: 22,
    name: "saved_model_parameters",
    kind: "message",
    T: p8b,
    oneof: "result"
  }, {
    no: 23,
    name: "required_global_commands",
    kind: "message",
    T: g8b,
    oneof: "result"
  }, {
    no: 24,
    name: "find_subagent",
    kind: "message",
    T: v8b,
    oneof: "result"
  }, {
    no: 25,
    name: "request_context",
    kind: "message",
    T: y8b,
    oneof: "result"
  }, {
    no: 99,
    name: "error",
    kind: "message",
    T: BUb,
    oneof: "result"
  }]),
  NUb = S.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  OUb = S.makeMessageType("agent.v1.PushAgentHostSessionPermissionsRequest", () => [{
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
    T: V9p
  }]),
  FUb = S.makeMessageType("agent.v1.PushAgentHostSessionPermissionsResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  BUb = S.makeMessageType("agent.v1.AgentHostSurfaceCallbackError", () => [{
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
  UUb = S.makeMessageType("agent.v1.AgentHostSurfacePermissionsPullRequest", []),
  $Ub = S.makeMessageType("agent.v1.AgentHostSurfacePermissionsSnapshot", () => [{
    no: 1,
    name: "permissions",
    kind: "message",
    T: V9p
  }]),
  V9p = S.makeMessageType("agent.v1.AgentExecPermissions", () => [{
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
    T: S.getEnumType(IUb)
  }, {
    no: 4,
    name: "read_boundary",
    kind: "enum",
    T: S.getEnumType(xUb),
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
    T: she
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
  HUb = S.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: jNn
  }]),
  WUb = S.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: TGt
  }]),
  GUb = S.makeMessageType("agent.v1.AgentHostSurfaceFileChangeNotify", () => [{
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
  jUb = S.makeMessageType("agent.v1.AgentHostSurfaceHookRequest", () => [{
    no: 1,
    name: "step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: pio
  }]),
  VUb = S.makeMessageType("agent.v1.AgentHostSurfaceHookResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: mio
  }]),
  qUb = S.makeMessageType("agent.v1.AgentHostSurfaceGitRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: rDe,
    oneof: "request"
  }]),
  zUb = S.makeMessageType("agent.v1.AgentHostSurfaceGitResult", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: Hue,
    oneof: "result"
  }]),
  KUb = S.makeMessageType("agent.v1.AgentHostSurfaceCanvasRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: sio
  }]),
  YUb = S.makeMessageType("agent.v1.AgentHostSurfaceCanvasResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: oio
  }]),
  XUb = S.makeMessageType("agent.v1.AgentHostSurfacePluginsRequest", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: tUb,
    oneof: "operation"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: nUb,
    oneof: "operation"
  }]),
  ZUb = S.makeMessageType("agent.v1.AgentHostSurfacePluginsResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: W9p,
    oneof: "result"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: iUb,
    oneof: "result"
  }]),
  QUb = S.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreRequest", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: rUb,
    oneof: "operation"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: oUb,
    oneof: "operation"
  }, {
    no: 3,
    name: "conflict_notice_sync_and_peek",
    kind: "message",
    T: _Ub,
    oneof: "operation"
  }, {
    no: 4,
    name: "conflict_notice_peek",
    kind: "message",
    T: bUb,
    oneof: "operation"
  }, {
    no: 5,
    name: "conflict_notice_ack",
    kind: "message",
    T: yUb,
    oneof: "operation"
  }, {
    no: 6,
    name: "conflict_notice_release",
    kind: "message",
    T: SUb,
    oneof: "operation"
  }, {
    no: 7,
    name: "conflict_notice_note_deferred",
    kind: "message",
    T: kUb,
    oneof: "operation"
  }, {
    no: 8,
    name: "apply_subagent_mounts",
    kind: "message",
    T: cUb,
    oneof: "operation"
  }, {
    no: 9,
    name: "clear_subagent_mounts",
    kind: "message",
    T: uUb,
    oneof: "operation"
  }, {
    no: 10,
    name: "flush_subagent",
    kind: "message",
    T: hUb,
    oneof: "operation"
  }, {
    no: 11,
    name: "scope_paths",
    kind: "message",
    T: mUb,
    oneof: "operation"
  }]),
  JUb = S.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreResult", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: sUb,
    oneof: "result"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: aUb,
    oneof: "result"
  }, {
    no: 3,
    name: "conflict_notice",
    kind: "message",
    T: EUb,
    oneof: "result"
  }, {
    no: 4,
    name: "apply_subagent_mounts",
    kind: "message",
    T: lUb,
    oneof: "result"
  }, {
    no: 5,
    name: "clear_subagent_mounts",
    kind: "message",
    T: dUb,
    oneof: "result"
  }, {
    no: 6,
    name: "flush_subagent",
    kind: "message",
    T: pUb,
    oneof: "result"
  }, {
    no: 7,
    name: "scope_paths",
    kind: "message",
    T: vUb,
    oneof: "result"
  }]),
  e8b = S.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterRequest", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: ctt,
    oneof: "operation"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: SNn,
    oneof: "operation"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: wNn,
    oneof: "operation"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: aio,
    oneof: "operation"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: RQs,
    oneof: "operation"
  }]),
  t8b = S.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterResult", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: yNn,
    oneof: "result"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: kNn,
    oneof: "result"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: CNn,
    oneof: "result"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: cio,
    oneof: "result"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: MQs,
    oneof: "result"
  }]),
  n8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResume", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: _tt
  }]),
  i8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRun", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "message",
    T: _tt
  }]),
  r8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRequest", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: n8b,
    oneof: "operation"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: i8b,
    oneof: "operation"
  }]),
  s8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResumeResult", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  o8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCompleted", () => [{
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
  a8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentBackground", () => [{
    no: 1,
    name: "background_reason",
    kind: "enum",
    T: S.getEnumType(ebe)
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
  c8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentAborted", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  l8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  u8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRunResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: o8b,
    oneof: "outcome"
  }, {
    no: 2,
    name: "background",
    kind: "message",
    T: a8b,
    oneof: "outcome"
  }, {
    no: 3,
    name: "aborted",
    kind: "message",
    T: c8b,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failed",
    kind: "message",
    T: l8b,
    oneof: "outcome"
  }]),
  d8b = S.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentResult", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: s8b,
    oneof: "result"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: u8b,
    oneof: "result"
  }]),
  h8b = S.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersRequest", () => [{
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
  p8b = S.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersResult", () => [{
    no: 1,
    name: "parameters",
    kind: "message",
    T: NM,
    repeated: !0
  }]),
  m8b = S.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsRequest", () => [{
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
  g8b = S.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsResult", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: _8b,
    repeated: !0
  }]),
  f8b = S.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentRequest", []),
  v8b = S.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentResult", []),
  _8b = S.makeMessageType("agent.v1.AgentHostSurfaceGlobalCommand", () => [{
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
  b8b = S.makeMessageType("agent.v1.AgentHostSurfaceRequestContextRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: I8e
  }]),
  y8b = S.makeMessageType("agent.v1.AgentHostSurfaceRequestContextResult", () => [{
    no: 1,
    name: "request_context",
    kind: "message",
    T: DG
  }]),
  S8b = {
    typeName: "agent.v1.AgentHostService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: iLo,
        O: s9h,
        kind: se.Unary
      },
      forkSession: {
        name: "ForkSession",
        I: o9h,
        O: a9h,
        kind: se.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: oLo,
        O: aLo,
        kind: se.Unary
      },
      hasSession: {
        name: "HasSession",
        I: c9h,
        O: l9h,
        kind: se.Unary
      },
      watchSessions: {
        name: "WatchSessions",
        I: Arr,
        O: Kit,
        kind: se.ServerStreaming
      },
      listWorkspaces: {
        name: "ListWorkspaces",
        I: dLo,
        O: hLo,
        kind: se.Unary
      },
      listSkills: {
        name: "ListSkills",
        I: d9h,
        O: pLo,
        kind: se.Unary
      },
      listModels: {
        name: "ListModels",
        I: p9h,
        O: m9h,
        kind: se.Unary
      },
      resolveModel: {
        name: "ResolveModel",
        I: b9h,
        O: y9h,
        kind: se.Unary
      },
      sendMessage: {
        name: "SendMessage",
        I: fLo,
        O: yLo,
        kind: se.Unary
      },
      sendAction: {
        name: "SendAction",
        I: AKt,
        O: n4n,
        kind: se.Unary
      },
      deleteSession: {
        name: "DeleteSession",
        I: i4n,
        O: SLo,
        kind: se.Unary
      },
      interruptTurn: {
        name: "InterruptTurn",
        I: Yit,
        O: Prr,
        kind: se.Unary
      },
      cancelQueuedTurn: {
        name: "CancelQueuedTurn",
        I: Lrr,
        O: kLo,
        kind: se.Unary
      },
      reorderQueuedTurns: {
        name: "ReorderQueuedTurns",
        I: S9h,
        O: k9h,
        kind: se.Unary
      },
      editQueuedTurn: {
        name: "EditQueuedTurn",
        I: w9h,
        O: I9h,
        kind: se.Unary
      },
      respondToInteraction: {
        name: "RespondToInteraction",
        I: r4n,
        O: s4n,
        kind: se.Unary
      },
      watchSessionInteractions: {
        name: "WatchSessionInteractions",
        I: Nrr,
        O: Orr,
        kind: se.ServerStreaming
      },
      watchSessionBackgroundWork: {
        name: "WatchSessionBackgroundWork",
        I: Frr,
        O: Brr,
        kind: se.ServerStreaming
      },
      watchSessionTurnLifecycle: {
        name: "WatchSessionTurnLifecycle",
        I: Urr,
        O: $rr,
        kind: se.ServerStreaming
      },
      watchTurns: {
        name: "WatchTurns",
        I: $9h,
        O: ELo,
        kind: se.ServerStreaming
      },
      abortBackgroundWork: {
        name: "AbortBackgroundWork",
        I: ILo,
        O: xLo,
        kind: se.Unary
      },
      abortAllBackgroundWork: {
        name: "AbortAllBackgroundWork",
        I: ALo,
        O: RLo,
        kind: se.Unary
      },
      watchAgentHostSessionShellOutput: {
        name: "WatchAgentHostSessionShellOutput",
        I: G9h,
        O: j9h,
        kind: se.ServerStreaming
      },
      writeAgentHostSessionShellInput: {
        name: "WriteAgentHostSessionShellInput",
        I: K9h,
        O: Y9h,
        kind: se.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: y$e,
        O: wEe,
        kind: se.ServerStreaming
      },
      getSessionBlobs: {
        name: "GetSessionBlobs",
        I: Hrr,
        O: MLo,
        kind: se.Unary
      },
      readFile: {
        name: "ReadFile",
        I: DLo,
        O: Z9h,
        kind: se.ServerStreaming
      },
      getDaemonInfo: {
        name: "GetDaemonInfo",
        I: t6h,
        O: n6h,
        kind: se.Unary
      },
      shutdownDaemon: {
        name: "ShutdownDaemon",
        I: i6h,
        O: r6h,
        kind: se.Unary
      },
      updateDaemonAuth: {
        name: "UpdateDaemonAuth",
        I: s6h,
        O: o6h,
        kind: se.Unary
      },
      setSessionTitle: {
        name: "SetSessionTitle",
        I: a6h,
        O: c6h,
        kind: se.Unary
      },
      pauseGoal: {
        name: "PauseGoal",
        I: l6h,
        O: u6h,
        kind: se.Unary
      },
      resumeGoal: {
        name: "ResumeGoal",
        I: d6h,
        O: h6h,
        kind: se.Unary
      },
      openAgentHostSurfaceChannel: {
        name: "OpenAgentHostSurfaceChannel",
        I: AUb,
        O: RUb,
        kind: se.ServerStreaming
      },
      respondAgentHostSurfaceCallback: {
        name: "RespondAgentHostSurfaceCallback",
        I: LUb,
        O: NUb,
        kind: se.Unary
      },
      pushAgentHostSessionPermissions: {
        name: "PushAgentHostSessionPermissions",
        I: OUb,
        O: FUb,
        kind: se.Unary
      }
    }
  };
T7h(), I(), I(), yi(), Su();