AgentHostSurfaceCallbackInvocation = proto3.makeMessageType("agent.v1.AgentHostSurfaceCallbackInvocation", () => [{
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
    T: AgentHostSurfacePermissionsPullRequest,
    oneof: "kind"
  }, {
    no: 14,
    name: "conversation_search",
    kind: "message",
    T: AgentHostSurfaceConversationSearchRequest,
    oneof: "kind"
  }, {
    no: 15,
    name: "file_change_notify",
    kind: "message",
    T: AgentHostSurfaceFileChangeNotify,
    oneof: "kind"
  }, {
    no: 16,
    name: "hook",
    kind: "message",
    T: AgentHostSurfaceHookRequest,
    oneof: "kind"
  }, {
    no: 17,
    name: "git",
    kind: "message",
    T: AgentHostSurfaceGitRequest,
    oneof: "kind"
  }, {
    no: 18,
    name: "canvas",
    kind: "message",
    T: AgentHostSurfaceCanvasRequest,
    oneof: "kind"
  }, {
    no: 19,
    name: "agent_host_plugins",
    kind: "message",
    T: AgentHostSurfacePluginsRequest,
    oneof: "kind"
  }, {
    no: 20,
    name: "agent_host_agent_store",
    kind: "message",
    T: AgentHostSurfaceAgentStoreRequest,
    oneof: "kind"
  }, {
    no: 21,
    name: "mcp_writer",
    kind: "message",
    T: AgentHostSurfaceMcpWriterRequest,
    oneof: "kind"
  }, {
    no: 22,
    name: "cloud_subagent",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentRequest,
    oneof: "kind"
  }, {
    no: 24,
    name: "saved_model_parameters",
    kind: "message",
    T: AgentHostSurfaceSavedModelParametersRequest,
    oneof: "kind"
  }, {
    no: 25,
    name: "required_global_commands",
    kind: "message",
    T: AgentHostSurfaceRequiredGlobalCommandsRequest,
    oneof: "kind"
  }, {
    no: 26,
    name: "find_subagent",
    kind: "message",
    T: AgentHostSurfaceFindSubagentRequest,
    oneof: "kind"
  }, {
    no: 27,
    name: "request_context",
    kind: "message",
    T: AgentHostSurfaceRequestContextRequest,
    oneof: "kind"
  }]),
  RespondAgentHostSurfaceCallbackRequest = proto3.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackRequest", () => [{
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
    T: AgentHostSurfacePermissionsSnapshot,
    oneof: "result"
  }, {
    no: 13,
    name: "conversation_search",
    kind: "message",
    T: AgentHostSurfaceConversationSearchResult,
    oneof: "result"
  }, {
    no: 14,
    name: "hook",
    kind: "message",
    T: AgentHostSurfaceHookResult,
    oneof: "result"
  }, {
    no: 15,
    name: "git",
    kind: "message",
    T: AgentHostSurfaceGitResult,
    oneof: "result"
  }, {
    no: 16,
    name: "canvas",
    kind: "message",
    T: AgentHostSurfaceCanvasResult,
    oneof: "result"
  }, {
    no: 17,
    name: "agent_host_plugins",
    kind: "message",
    T: AgentHostSurfacePluginsResult,
    oneof: "result"
  }, {
    no: 18,
    name: "agent_host_agent_store",
    kind: "message",
    T: AgentHostSurfaceAgentStoreResult,
    oneof: "result"
  }, {
    no: 19,
    name: "mcp_writer",
    kind: "message",
    T: AgentHostSurfaceMcpWriterResult,
    oneof: "result"
  }, {
    no: 20,
    name: "cloud_subagent",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentResult,
    oneof: "result"
  }, {
    no: 22,
    name: "saved_model_parameters",
    kind: "message",
    T: AgentHostSurfaceSavedModelParametersResult,
    oneof: "result"
  }, {
    no: 23,
    name: "required_global_commands",
    kind: "message",
    T: AgentHostSurfaceRequiredGlobalCommandsResult,
    oneof: "result"
  }, {
    no: 24,
    name: "find_subagent",
    kind: "message",
    T: AgentHostSurfaceFindSubagentResult,
    oneof: "result"
  }, {
    no: 25,
    name: "request_context",
    kind: "message",
    T: AgentHostSurfaceRequestContextResult,
    oneof: "result"
  }, {
    no: 99,
    name: "error",
    kind: "message",
    T: AgentHostSurfaceCallbackError,
    oneof: "result"
  }]),
  RespondAgentHostSurfaceCallbackResponse = proto3.makeMessageType("agent.v1.RespondAgentHostSurfaceCallbackResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  PushAgentHostSessionPermissionsRequest = proto3.makeMessageType("agent.v1.PushAgentHostSessionPermissionsRequest", () => [{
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
    T: AgentExecPermissions
  }]),
  PushAgentHostSessionPermissionsResponse = proto3.makeMessageType("agent.v1.PushAgentHostSessionPermissionsResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }]),
  AgentHostSurfaceCallbackError = proto3.makeMessageType("agent.v1.AgentHostSurfaceCallbackError", () => [{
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
  AgentHostSurfacePermissionsPullRequest = proto3.makeMessageType("agent.v1.AgentHostSurfacePermissionsPullRequest", []),
  AgentHostSurfacePermissionsSnapshot = proto3.makeMessageType("agent.v1.AgentHostSurfacePermissionsSnapshot", () => [{
    no: 1,
    name: "permissions",
    kind: "message",
    T: AgentExecPermissions
  }]),
  AgentExecPermissions = proto3.makeMessageType("agent.v1.AgentExecPermissions", () => [{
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
    T: proto3.getEnumType(AgentExecApprovalMode)
  }, {
    no: 4,
    name: "read_boundary",
    kind: "enum",
    T: proto3.getEnumType(AgentReadBoundary),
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
    T: SandboxPolicy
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
  AgentHostSurfaceConversationSearchRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ConversationSearchArgs
  }]),
  AgentHostSurfaceConversationSearchResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceConversationSearchResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: ConversationSearchResult
  }]),
  AgentHostSurfaceFileChangeNotify = proto3.makeMessageType("agent.v1.AgentHostSurfaceFileChangeNotify", () => [{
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
  AgentHostSurfaceHookRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceHookRequest", () => [{
    no: 1,
    name: "step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: ExecuteHookRequest
  }]),
  AgentHostSurfaceHookResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceHookResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: ExecuteHookResponse
  }]),
  AgentHostSurfaceGitRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceGitRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: GetDiffRequest,
    oneof: "request"
  }]),
  AgentHostSurfaceGitResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceGitResult", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: GetDiffResponse,
    oneof: "result"
  }]),
  AgentHostSurfaceCanvasRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceCanvasRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CanvasDiagnosticsArgs
  }]),
  AgentHostSurfaceCanvasResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceCanvasResult", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: CanvasDiagnosticsResult
  }]),
  AgentHostSurfacePluginsRequest = proto3.makeMessageType("agent.v1.AgentHostSurfacePluginsRequest", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: AgentHostPluginsSnapshotArgs,
    oneof: "operation"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: AgentHostPluginsReloadArgs,
    oneof: "operation"
  }]),
  AgentHostSurfacePluginsResult = proto3.makeMessageType("agent.v1.AgentHostSurfacePluginsResult", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: AgentHostPluginsSnapshotResult,
    oneof: "result"
  }, {
    no: 2,
    name: "reload",
    kind: "message",
    T: AgentHostPluginsReloadResult,
    oneof: "result"
  }]),
  AgentHostSurfaceAgentStoreRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreRequest", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: AgentHostAgentStoreExtraEnvArgs,
    oneof: "operation"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: AgentHostAgentStoreSkillRootsArgs,
    oneof: "operation"
  }, {
    no: 3,
    name: "conflict_notice_sync_and_peek",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticeSyncAndPeekArgs,
    oneof: "operation"
  }, {
    no: 4,
    name: "conflict_notice_peek",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticePeekArgs,
    oneof: "operation"
  }, {
    no: 5,
    name: "conflict_notice_ack",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticeAckArgs,
    oneof: "operation"
  }, {
    no: 6,
    name: "conflict_notice_release",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticeReleaseArgs,
    oneof: "operation"
  }, {
    no: 7,
    name: "conflict_notice_note_deferred",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticeNoteDeferredArgs,
    oneof: "operation"
  }, {
    no: 8,
    name: "apply_subagent_mounts",
    kind: "message",
    T: AgentHostAgentStoreApplySubagentMountsArgs,
    oneof: "operation"
  }, {
    no: 9,
    name: "clear_subagent_mounts",
    kind: "message",
    T: AgentHostAgentStoreClearSubagentMountsArgs,
    oneof: "operation"
  }, {
    no: 10,
    name: "flush_subagent",
    kind: "message",
    T: AgentHostAgentStoreFlushSubagentArgs,
    oneof: "operation"
  }, {
    no: 11,
    name: "scope_paths",
    kind: "message",
    T: AgentHostAgentStoreScopePathsArgs,
    oneof: "operation"
  }]),
  AgentHostSurfaceAgentStoreResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceAgentStoreResult", () => [{
    no: 1,
    name: "extra_env",
    kind: "message",
    T: AgentHostAgentStoreExtraEnvResult,
    oneof: "result"
  }, {
    no: 2,
    name: "skill_roots",
    kind: "message",
    T: AgentHostAgentStoreSkillRootsResult,
    oneof: "result"
  }, {
    no: 3,
    name: "conflict_notice",
    kind: "message",
    T: AgentHostAgentStoreConflictNoticeResult,
    oneof: "result"
  }, {
    no: 4,
    name: "apply_subagent_mounts",
    kind: "message",
    T: AgentHostAgentStoreApplySubagentMountsResult,
    oneof: "result"
  }, {
    no: 5,
    name: "clear_subagent_mounts",
    kind: "message",
    T: AgentHostAgentStoreClearSubagentMountsResult,
    oneof: "result"
  }, {
    no: 6,
    name: "flush_subagent",
    kind: "message",
    T: AgentHostAgentStoreFlushSubagentResult,
    oneof: "result"
  }, {
    no: 7,
    name: "scope_paths",
    kind: "message",
    T: AgentHostAgentStoreScopePathsResult,
    oneof: "result"
  }]),
  AgentHostSurfaceMcpWriterRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterRequest", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: McpArgs,
    oneof: "operation"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: ListMcpResourcesExecArgs,
    oneof: "operation"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: ReadMcpResourceExecArgs,
    oneof: "operation"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: McpAllowlistPrecheckArgs,
    oneof: "operation"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: McpStateExecArgs,
    oneof: "operation"
  }]),
  AgentHostSurfaceMcpWriterResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceMcpWriterResult", () => [{
    no: 1,
    name: "mcp",
    kind: "message",
    T: McpResult,
    oneof: "result"
  }, {
    no: 2,
    name: "list_mcp_resources",
    kind: "message",
    T: ListMcpResourcesExecResult,
    oneof: "result"
  }, {
    no: 3,
    name: "read_mcp_resource",
    kind: "message",
    T: ReadMcpResourceExecResult,
    oneof: "result"
  }, {
    no: 4,
    name: "mcp_allowlist_precheck",
    kind: "message",
    T: McpAllowlistPrecheckResult,
    oneof: "result"
  }, {
    no: 5,
    name: "mcp_state",
    kind: "message",
    T: McpStateExecResult,
    oneof: "result"
  }]),
  AgentHostSurfaceCloudSubagentCreateOrResume = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResume", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SubagentArgs
  }]),
  AgentHostSurfaceCloudSubagentRun = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRun", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "message",
    T: SubagentArgs
  }]),
  AgentHostSurfaceCloudSubagentRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRequest", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentCreateOrResume,
    oneof: "operation"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentRun,
    oneof: "operation"
  }]),
  AgentHostSurfaceCloudSubagentCreateOrResumeResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCreateOrResumeResult", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  AgentHostSurfaceCloudSubagentCompleted = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentCompleted", () => [{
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
  AgentHostSurfaceCloudSubagentBackground = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentBackground", () => [{
    no: 1,
    name: "background_reason",
    kind: "enum",
    T: proto3.getEnumType(SubagentBackgroundReason)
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
  AgentHostSurfaceCloudSubagentAborted = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentAborted", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AgentHostSurfaceCloudSubagentFailed = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentFailed", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  AgentHostSurfaceCloudSubagentRunResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentRunResult", () => [{
    no: 1,
    name: "completed",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentCompleted,
    oneof: "outcome"
  }, {
    no: 2,
    name: "background",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentBackground,
    oneof: "outcome"
  }, {
    no: 3,
    name: "aborted",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentAborted,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failed",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentFailed,
    oneof: "outcome"
  }]),
  AgentHostSurfaceCloudSubagentResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceCloudSubagentResult", () => [{
    no: 1,
    name: "create_or_resume",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentCreateOrResumeResult,
    oneof: "result"
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: AgentHostSurfaceCloudSubagentRunResult,
    oneof: "result"
  }]),
  AgentHostSurfaceSavedModelParametersRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersRequest", () => [{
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
  AgentHostSurfaceSavedModelParametersResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceSavedModelParametersResult", () => [{
    no: 1,
    name: "parameters",
    kind: "message",
    T: RequestedModel_ModelParameterValue,
    repeated: !0
  }]),
  AgentHostSurfaceRequiredGlobalCommandsRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsRequest", () => [{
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
  AgentHostSurfaceRequiredGlobalCommandsResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceRequiredGlobalCommandsResult", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: AgentHostSurfaceGlobalCommand,
    repeated: !0
  }]),
  AgentHostSurfaceFindSubagentRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentRequest", []),
  AgentHostSurfaceFindSubagentResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceFindSubagentResult", []),
  AgentHostSurfaceGlobalCommand = proto3.makeMessageType("agent.v1.AgentHostSurfaceGlobalCommand", () => [{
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
  AgentHostSurfaceRequestContextRequest = proto3.makeMessageType("agent.v1.AgentHostSurfaceRequestContextRequest", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: RequestContextArgs
  }]),
  AgentHostSurfaceRequestContextResult = proto3.makeMessageType("agent.v1.AgentHostSurfaceRequestContextResult", () => [{
    no: 1,
    name: "request_context",
    kind: "message",
    T: RequestContext
  }]),
  AgentHostService = {
    typeName: "agent.v1.AgentHostService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: CreateAgentHostSessionRequest,
        O: CreateAgentHostSessionResponse,
        kind: MethodKind.Unary
      },
      forkSession: {
        name: "ForkSession",
        I: ForkAgentHostSessionRequest,
        O: ForkAgentHostSessionResponse,
        kind: MethodKind.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: ListAgentHostSessionsRequest,
        O: ListAgentHostSessionsResponse,
        kind: MethodKind.Unary
      },
      hasSession: {
        name: "HasSession",
        I: HasAgentHostSessionRequest,
        O: HasAgentHostSessionResponse,
        kind: MethodKind.Unary
      },
      watchSessions: {
        name: "WatchSessions",
        I: WatchAgentHostSessionsRequest,
        O: WatchAgentHostSessionsEvent,
        kind: MethodKind.ServerStreaming
      },
      listWorkspaces: {
        name: "ListWorkspaces",
        I: ListAgentHostWorkspacesRequest,
        O: ListAgentHostWorkspacesResponse,
        kind: MethodKind.Unary
      },
      listSkills: {
        name: "ListSkills",
        I: ListAgentHostSkillsRequest,
        O: ListAgentHostSkillsResponse,
        kind: MethodKind.Unary
      },
      listModels: {
        name: "ListModels",
        I: ListAgentHostModelsRequest,
        O: ListAgentHostModelsResponse,
        kind: MethodKind.Unary
      },
      resolveModel: {
        name: "ResolveModel",
        I: ResolveAgentHostModelRequest,
        O: ResolveAgentHostModelResponse,
        kind: MethodKind.Unary
      },
      sendMessage: {
        name: "SendMessage",
        I: SendAgentHostMessageRequest,
        O: SendAgentHostMessageResponse,
        kind: MethodKind.Unary
      },
      sendAction: {
        name: "SendAction",
        I: SendAgentHostActionRequest,
        O: SendAgentHostActionResponse,
        kind: MethodKind.Unary
      },
      deleteSession: {
        name: "DeleteSession",
        I: DeleteAgentHostSessionRequest,
        O: DeleteAgentHostSessionResponse,
        kind: MethodKind.Unary
      },
      interruptTurn: {
        name: "InterruptTurn",
        I: InterruptAgentHostTurnRequest,
        O: InterruptAgentHostTurnResponse,
        kind: MethodKind.Unary
      },
      cancelQueuedTurn: {
        name: "CancelQueuedTurn",
        I: CancelQueuedAgentHostTurnRequest,
        O: CancelQueuedAgentHostTurnResponse,
        kind: MethodKind.Unary
      },
      reorderQueuedTurns: {
        name: "ReorderQueuedTurns",
        I: ReorderQueuedAgentHostTurnsRequest,
        O: ReorderQueuedAgentHostTurnsResponse,
        kind: MethodKind.Unary
      },
      editQueuedTurn: {
        name: "EditQueuedTurn",
        I: EditQueuedAgentHostTurnRequest,
        O: EditQueuedAgentHostTurnResponse,
        kind: MethodKind.Unary
      },
      respondToInteraction: {
        name: "RespondToInteraction",
        I: RespondToAgentHostInteractionRequest,
        O: RespondToAgentHostInteractionResponse,
        kind: MethodKind.Unary
      },
      watchSessionInteractions: {
        name: "WatchSessionInteractions",
        I: WatchAgentHostSessionInteractionsRequest,
        O: WatchAgentHostSessionInteractionsEvent,
        kind: MethodKind.ServerStreaming
      },
      watchSessionBackgroundWork: {
        name: "WatchSessionBackgroundWork",
        I: WatchAgentHostSessionBackgroundWorkRequest,
        O: WatchAgentHostSessionBackgroundWorkEvent,
        kind: MethodKind.ServerStreaming
      },
      watchSessionTurnLifecycle: {
        name: "WatchSessionTurnLifecycle",
        I: WatchAgentHostSessionTurnLifecycleRequest,
        O: WatchAgentHostSessionTurnLifecycleEvent,
        kind: MethodKind.ServerStreaming
      },
      watchTurns: {
        name: "WatchTurns",
        I: WatchAgentHostTurnsRequest,
        O: WatchAgentHostTurnsEvent,
        kind: MethodKind.ServerStreaming
      },
      abortBackgroundWork: {
        name: "AbortBackgroundWork",
        I: AbortAgentHostBackgroundWorkRequest,
        O: AbortAgentHostBackgroundWorkResponse,
        kind: MethodKind.Unary
      },
      abortAllBackgroundWork: {
        name: "AbortAllBackgroundWork",
        I: AbortAllAgentHostBackgroundWorkRequest,
        O: AbortAllAgentHostBackgroundWorkResponse,
        kind: MethodKind.Unary
      },
      watchAgentHostSessionShellOutput: {
        name: "WatchAgentHostSessionShellOutput",
        I: WatchAgentHostSessionShellOutputRequest,
        O: WatchAgentHostSessionShellOutputEvent,
        kind: MethodKind.ServerStreaming
      },
      writeAgentHostSessionShellInput: {
        name: "WriteAgentHostSessionShellInput",
        I: WriteAgentHostSessionShellInputRequest,
        O: WriteAgentHostSessionShellInputResponse,
        kind: MethodKind.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: AttachAgentHostSessionRequest,
        O: AgentHostSessionEvent,
        kind: MethodKind.ServerStreaming
      },
      getSessionBlobs: {
        name: "GetSessionBlobs",
        I: GetAgentHostSessionBlobsRequest,
        O: GetAgentHostSessionBlobsResponse,
        kind: MethodKind.Unary
      },
      readFile: {
        name: "ReadFile",
        I: ReadAgentHostFileRequest,
        O: ReadAgentHostFileResponse,
        kind: MethodKind.ServerStreaming
      },
      getDaemonInfo: {
        name: "GetDaemonInfo",
        I: GetAgentHostDaemonInfoRequest,
        O: GetAgentHostDaemonInfoResponse,
        kind: MethodKind.Unary
      },
      shutdownDaemon: {
        name: "ShutdownDaemon",
        I: ShutdownAgentHostDaemonRequest,
        O: ShutdownAgentHostDaemonResponse,
        kind: MethodKind.Unary
      },
      updateDaemonAuth: {
        name: "UpdateDaemonAuth",
        I: UpdateAgentHostDaemonAuthRequest,
        O: UpdateAgentHostDaemonAuthResponse,
        kind: MethodKind.Unary
      },
      setSessionTitle: {
        name: "SetSessionTitle",
        I: SetAgentHostSessionTitleRequest,
        O: SetAgentHostSessionTitleResponse,
        kind: MethodKind.Unary
      },
      pauseGoal: {
        name: "PauseGoal",
        I: PauseAgentHostGoalRequest,
        O: PauseAgentHostGoalResponse,
        kind: MethodKind.Unary
      },
      resumeGoal: {
        name: "ResumeGoal",
        I: ResumeAgentHostGoalRequest,
        O: ResumeAgentHostGoalResponse,
        kind: MethodKind.Unary
      },
      openAgentHostSurfaceChannel: {
        name: "OpenAgentHostSurfaceChannel",
        I: OpenAgentHostSurfaceChannelRequest,
        O: AgentHostSurfaceChannelEvent,
        kind: MethodKind.ServerStreaming
      },
      respondAgentHostSurfaceCallback: {
        name: "RespondAgentHostSurfaceCallback",
        I: RespondAgentHostSurfaceCallbackRequest,
        O: RespondAgentHostSurfaceCallbackResponse,
        kind: MethodKind.Unary
      },
      pushAgentHostSessionPermissions: {
        name: "PushAgentHostSessionPermissions",
        I: PushAgentHostSessionPermissionsRequest,
        O: PushAgentHostSessionPermissionsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  Error2 = proto3.makeMessageType("agent.v1.Error", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  GetBlobArgs = proto3.makeMessageType("agent.v1.GetBlobArgs", () => [{
    no: 1,
    name: "blob_id",
    kind: "scalar",
    T: 12
  }]),
  GetBlobResult = proto3.makeMessageType("agent.v1.GetBlobResult", () => [{
    no: 1,
    name: "blob_data",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Error2,
    opt: !0
  }]),
  SetBlobArgs = proto3.makeMessageType("agent.v1.SetBlobArgs", () => [{
    no: 1,
    name: "blob_id",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "blob_data",
    kind: "scalar",
    T: 12
  }]),
  SetBlobResult = proto3.makeMessageType("agent.v1.SetBlobResult", () => [{
    no: 1,
    name: "error",
    kind: "message",
    T: Error2,
    opt: !0
  }]),
  KvServerMessage = proto3.makeMessageType("agent.v1.KvServerMessage", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "get_blob_args",
    kind: "message",
    T: GetBlobArgs,
    oneof: "message"
  }, {
    no: 3,
    name: "set_blob_args",
    kind: "message",
    T: SetBlobArgs,
    oneof: "message"
  }, {
    no: 4,
    name: "span_context",
    kind: "message",
    T: SpanContext,
    opt: !0
  }]),
  KvClientMessage = proto3.makeMessageType("agent.v1.KvClientMessage", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "get_blob_result",
    kind: "message",
    T: GetBlobResult,
    oneof: "message"
  }, {
    no: 3,
    name: "set_blob_result",
    kind: "message",
    T: SetBlobResult,
    oneof: "message"
  }]),
  LocalPromptQualityInvocationStatus = proto3.makeEnum("agent.v1.LocalPromptQualityInvocationStatus", [{
    no: 0,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_ERRORED",
    localName: "ERRORED"
  }, {
    no: 3,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_ABORTED",
    localName: "ABORTED"
  }]),
  LocalAgentMailboxGapReason = proto3.makeEnum("agent.v1.LocalAgentMailboxGapReason", [{
    no: 0,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_TRIMMED",
    localName: "TRIMMED"
  }, {
    no: 2,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_LOST",
    localName: "LOST"
  }]),
  LocalAgentMailboxEndedReason = proto3.makeEnum("agent.v1.LocalAgentMailboxEndedReason", [{
    no: 0,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_NO_ACTIVE_SUBSCRIPTIONS",
    localName: "NO_ACTIVE_SUBSCRIPTIONS"
  }, {
    no: 2,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_STORE_DELETED",
    localName: "STORE_DELETED"
  }, {
    no: 3,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_MIGRATED_TO_CLOUD",
    localName: "MIGRATED_TO_CLOUD"
  }]),
  ClientHeartbeat = proto3.makeMessageType("agent.v1.ClientHeartbeat", []),
  PrewarmRequest = proto3.makeMessageType("agent.v1.PrewarmRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails2
  }, {
    no: 9,
    name: "requested_model",
    kind: "message",
    T: RequestedModel,
    opt: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "conversation_state",
    kind: "message",
    T: ConversationStateStructure
  }, {
    no: 4,
    name: "mcp_tools",
    kind: "message",
    T: McpTools
  }, {
    no: 5,
    name: "mcp_file_system_options",
    kind: "message",
    T: McpFileSystemOptions,
    opt: !0
  }, {
    no: 6,
    name: "best_of_n_group_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "try_use_best_of_n_promotion",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "custom_system_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "subagent_type_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "exclude_workspace_context",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "harness",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "selected_subagent_models",
    kind: "message",
    T: RequestedModel,
    repeated: !0
  }, {
    no: 15,
    name: "selected_subagent_model_details",
    kind: "message",
    T: ModelDetails2,
    repeated: !0
  }, {
    no: 16,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "pre_fetched_blobs",
    kind: "message",
    T: PreFetchedBlob,
    repeated: !0
  }, {
    no: 18,
    name: "client_supports_inline_images",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 19,
    name: "subagent_model_overrides",
    kind: "message",
    T: SubagentModelOverride,
    repeated: !0
  }, {
    no: 20,
    name: "can_create_cloud_subagents",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "suppress_subagent_progress_update_tool",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 22,
    name: "client_supports_send_to_user",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 23,
    name: "computer_use_coordinate_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 24,
    name: "agent_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 26,
    name: "client_supports_routed_model_update",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 27,
    name: "client_llm_gateway_credential",
    kind: "message",
    T: ClientLlmGatewayCredential,
    opt: !0
  }, {
    no: 28,
    name: "client_supports_preview_card",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 29,
    name: "started_as_new_project",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 30,
    name: "first_project_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AgentClientMessage = proto3.makeMessageType("agent.v1.AgentClientMessage", () => [{
    no: 1,
    name: "run_request",
    kind: "message",
    T: AgentRunRequest,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_client_message",
    kind: "message",
    T: ExecClientMessage,
    oneof: "message"
  }, {
    no: 5,
    name: "exec_client_control_message",
    kind: "message",
    T: ExecClientControlMessage,
    oneof: "message"
  }, {
    no: 3,
    name: "kv_client_message",
    kind: "message",
    T: KvClientMessage,
    oneof: "message"
  }, {
    no: 4,
    name: "conversation_action",
    kind: "message",
    T: ConversationAction,
    oneof: "message"
  }, {
    no: 6,
    name: "interaction_response",
    kind: "message",
    T: InteractionResponse,
    oneof: "message"
  }, {
    no: 7,
    name: "client_heartbeat",
    kind: "message",
    T: ClientHeartbeat,
    oneof: "message"
  }, {
    no: 8,
    name: "prewarm_request",
    kind: "message",
    T: PrewarmRequest,
    oneof: "message"
  }]),
  TtftBreakdown = proto3.makeMessageType("agent.v1.TtftBreakdown", () => [{
    no: 1,
    name: "server_first_token_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "pre_stream_setup_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "wait_for_first_event_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "provider_ttft_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "slow_pool_wait_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "client_prep_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 7,
    name: "client_clock",
    kind: "scalar",
    T: 8
  }]),
  AgentServerMessage = proto3.makeMessageType("agent.v1.AgentServerMessage", () => [{
    no: 1,
    name: "interaction_update",
    kind: "message",
    T: InteractionUpdate,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_server_message",
    kind: "message",
    T: ExecServerMessage,
    oneof: "message"
  }, {
    no: 5,
    name: "exec_server_control_message",
    kind: "message",
    T: ExecServerControlMessage,
    oneof: "message"
  }, {
    no: 3,
    name: "conversation_checkpoint_update",
    kind: "message",
    T: ConversationStateStructure,
    oneof: "message"
  }, {
    no: 4,
    name: "kv_server_message",
    kind: "message",
    T: KvServerMessage,
    oneof: "message"
  }, {
    no: 7,
    name: "interaction_query",
    kind: "message",
    T: InteractionQuery,
    oneof: "message"
  }, {
    no: 8,
    name: "ttft_breakdown",
    kind: "message",
    T: TtftBreakdown
  }]),
  NameAgentRequest = proto3.makeMessageType("agent.v1.NameAgentRequest", () => [{
    no: 1,
    name: "user_message",
    kind: "scalar",
    T: 9
  }]),
  NameAgentResponse = proto3.makeMessageType("agent.v1.NameAgentResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  UpdateConversationMetadataRequest = proto3.makeMessageType("agent.v1.UpdateConversationMetadataRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "only_set_name_if_empty",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "workspace_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateConversationMetadataResponse = proto3.makeMessageType("agent.v1.UpdateConversationMetadataResponse", []),
  GetPromptContextUsageRequest = proto3.makeMessageType("agent.v1.GetPromptContextUsageRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "root_prompt_messages_json",
    kind: "scalar",
    T: 12,
    repeated: !0
  }, {
    no: 5,
    name: "self_contained",
    kind: "scalar",
    T: 8
  }]),
  GetPromptContextUsageResponse = proto3.makeMessageType("agent.v1.GetPromptContextUsageResponse", () => [{
    no: 2,
    name: "unavailable_blob_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "tree",
    kind: "message",
    T: PromptContextUsageTree
  }]),
  CreateTranscriptOverviewRequest = proto3.makeMessageType("agent.v1.CreateTranscriptOverviewRequest", () => [{
    no: 1,
    name: "formatted_conversation",
    kind: "scalar",
    T: 9
  }])