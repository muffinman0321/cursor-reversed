AutomationsService = {
    typeName: "aiserver.v1.AutomationsService",
    methods: {
      createAutomation: {
        name: "CreateAutomation",
        I: CreateAutomationRequest,
        O: CreateAutomationResponse,
        kind: MethodKind.Unary
      },
      listAutomations: {
        name: "ListAutomations",
        I: ListAutomationsRequest,
        O: ListAutomationsResponse,
        kind: MethodKind.Unary
      },
      getAutomation: {
        name: "GetAutomation",
        I: GetAutomationRequest,
        O: GetAutomationResponse,
        kind: MethodKind.Unary
      },
      updateAutomation: {
        name: "UpdateAutomation",
        I: UpdateAutomationRequest,
        O: UpdateAutomationResponse,
        kind: MethodKind.Unary
      },
      createSandAutomation: {
        name: "CreateSandAutomation",
        I: CreateAutomationRequest,
        O: CreateAutomationResponse,
        kind: MethodKind.Unary
      },
      listSandAutomations: {
        name: "ListSandAutomations",
        I: ListSandAutomationsRequest,
        O: ListAutomationsResponse,
        kind: MethodKind.Unary
      },
      getSandAutomation: {
        name: "GetSandAutomation",
        I: GetAutomationRequest,
        O: GetAutomationResponse,
        kind: MethodKind.Unary
      },
      updateSandAutomation: {
        name: "UpdateSandAutomation",
        I: UpdateAutomationRequest,
        O: UpdateAutomationResponse,
        kind: MethodKind.Unary
      },
      deleteSandAutomation: {
        name: "DeleteSandAutomation",
        I: DeleteAutomationRequest,
        O: DeleteAutomationResponse,
        kind: MethodKind.Unary
      },
      reassignAutomationOwner: {
        name: "ReassignAutomationOwner",
        I: ReassignAutomationOwnerRequest,
        O: ReassignAutomationOwnerResponse,
        kind: MethodKind.Unary
      },
      updateAutomationAuthoringMode: {
        name: "UpdateAutomationAuthoringMode",
        I: UpdateAutomationAuthoringModeRequest,
        O: UpdateAutomationAuthoringModeResponse,
        kind: MethodKind.Unary
      },
      validateAutomationSpec: {
        name: "ValidateAutomationSpec",
        I: ValidateAutomationSpecRequest,
        O: ValidateAutomationSpecResponse,
        kind: MethodKind.Unary
      },
      applyAutomationSpec: {
        name: "ApplyAutomationSpec",
        I: ApplyAutomationSpecRequest,
        O: ApplyAutomationSpecResponse,
        kind: MethodKind.Unary
      },
      deleteAutomation: {
        name: "DeleteAutomation",
        I: DeleteAutomationRequest,
        O: DeleteAutomationResponse,
        kind: MethodKind.Unary
      },
      testAutomation: {
        name: "TestAutomation",
        I: TestAutomationRequest,
        O: TestAutomationResponse,
        kind: MethodKind.Unary
      },
      testAutomationFilter: {
        name: "TestAutomationFilter",
        I: TestAutomationFilterRequest,
        O: TestAutomationFilterResponse,
        kind: MethodKind.Unary
      },
      listAutomationRuns: {
        name: "ListAutomationRuns",
        I: ListAutomationRunsRequest,
        O: ListAutomationRunsResponse,
        kind: MethodKind.Unary
      },
      getAutomationRun: {
        name: "GetAutomationRun",
        I: GetAutomationRunRequest,
        O: GetAutomationRunResponse,
        kind: MethodKind.Unary
      },
      listAllRuns: {
        name: "ListAllRuns",
        I: ListAllRunsRequest,
        O: ListAllRunsResponse,
        kind: MethodKind.Unary
      },
      listAgentSdkAutomationRuns: {
        name: "ListAgentSdkAutomationRuns",
        I: ListAgentSdkAutomationRunsRequest,
        O: ListAgentSdkAutomationRunsResponse,
        kind: MethodKind.Unary
      },
      getRunSummary: {
        name: "GetRunSummary",
        I: GetRunSummaryRequest,
        O: GetRunSummaryResponse,
        kind: MethodKind.Unary
      },
      getSecuritybotResolutionStats: {
        name: "GetSecuritybotResolutionStats",
        I: GetSecuritybotResolutionStatsRequest,
        O: GetSecuritybotResolutionStatsResponse,
        kind: MethodKind.Unary
      },
      getApprovalAgentAnalytics: {
        name: "GetApprovalAgentAnalytics",
        I: GetApprovalAgentAnalyticsRequest,
        O: GetApprovalAgentAnalyticsResponse,
        kind: MethodKind.Unary
      },
      getManagedAutomationTeamSettings: {
        name: "GetManagedAutomationTeamSettings",
        I: GetManagedAutomationTeamSettingsRequest,
        O: GetManagedAutomationTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      updateManagedAutomationTeamSettings: {
        name: "UpdateManagedAutomationTeamSettings",
        I: UpdateManagedAutomationTeamSettingsRequest,
        O: UpdateManagedAutomationTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      getChangeMonitorTeamSettings: {
        name: "GetChangeMonitorTeamSettings",
        I: GetChangeMonitorTeamSettingsRequest,
        O: GetChangeMonitorTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      cancelAutomationRun: {
        name: "CancelAutomationRun",
        I: CancelAutomationRunRequest,
        O: CancelAutomationRunResponse,
        kind: MethodKind.Unary
      },
      cancelAllAutomationRuns: {
        name: "CancelAllAutomationRuns",
        I: CancelAllAutomationRunsRequest,
        O: CancelAllAutomationRunsResponse,
        kind: MethodKind.Unary
      },
      retryAutomationRun: {
        name: "RetryAutomationRun",
        I: RetryAutomationRunRequest,
        O: RetryAutomationRunResponse,
        kind: MethodKind.Unary
      },
      listAutomationMemories: {
        name: "ListAutomationMemories",
        I: ListAutomationMemoriesRequest,
        O: ListAutomationMemoriesResponse,
        kind: MethodKind.Unary
      },
      getAutomationMemory: {
        name: "GetAutomationMemory",
        I: GetAutomationMemoryRequest,
        O: GetAutomationMemoryResponse,
        kind: MethodKind.Unary
      },
      updateAutomationMemory: {
        name: "UpdateAutomationMemory",
        I: UpdateAutomationMemoryRequest,
        O: UpdateAutomationMemoryResponse,
        kind: MethodKind.Unary
      },
      deleteAutomationMemory: {
        name: "DeleteAutomationMemory",
        I: DeleteAutomationMemoryRequest,
        O: DeleteAutomationMemoryResponse,
        kind: MethodKind.Unary
      },
      listHostedFlaggedVulnerabilities: {
        name: "ListHostedFlaggedVulnerabilities",
        I: ListHostedFlaggedVulnerabilitiesRequest,
        O: ListHostedFlaggedVulnerabilitiesResponse,
        kind: MethodKind.Unary
      },
      updateHostedFlaggedVulnerability: {
        name: "UpdateHostedFlaggedVulnerability",
        I: UpdateHostedFlaggedVulnerabilityRequest,
        O: UpdateHostedFlaggedVulnerabilityResponse,
        kind: MethodKind.Unary
      },
      listWorkflowTemplates: {
        name: "ListWorkflowTemplates",
        I: ListWorkflowTemplatesRequest,
        O: ListWorkflowTemplatesResponse,
        kind: MethodKind.Unary
      },
      getWorkflowTemplate: {
        name: "GetWorkflowTemplate",
        I: GetWorkflowTemplateRequest,
        O: GetWorkflowTemplateResponse,
        kind: MethodKind.Unary
      },
      createWorkflowFromTemplate: {
        name: "CreateWorkflowFromTemplate",
        I: CreateWorkflowFromTemplateRequest,
        O: CreateWorkflowFromTemplateResponse,
        kind: MethodKind.Unary
      },
      validateAutomationTools: {
        name: "ValidateAutomationTools",
        I: ValidateAutomationToolsRequest,
        O: ValidateAutomationToolsResponse,
        kind: MethodKind.Unary
      },
      builderCompletion: {
        name: "BuilderCompletion",
        I: BuilderCompletionRequest,
        O: BuilderCompletionResponse,
        kind: MethodKind.Unary
      },
      disableAutomationForTeamShutdown: {
        name: "DisableAutomationForTeamShutdown",
        I: DisableAutomationForTeamShutdownRequest,
        O: DisableAutomationForTeamShutdownResponse,
        kind: MethodKind.Unary
      },
      getSentryAuthUrl: {
        name: "GetSentryAuthUrl",
        I: GetSentryAuthUrlRequest,
        O: GetSentryAuthUrlResponse,
        kind: MethodKind.Unary
      },
      connectSentryCallback: {
        name: "ConnectSentryCallback",
        I: ConnectSentryCallbackRequest,
        O: ConnectSentryCallbackResponse,
        kind: MethodKind.Unary
      },
      getSentryStatus: {
        name: "GetSentryStatus",
        I: GetSentryStatusRequest,
        O: GetSentryStatusResponse,
        kind: MethodKind.Unary
      },
      getSentryProjects: {
        name: "GetSentryProjects",
        I: GetSentryProjectsRequest,
        O: GetSentryProjectsResponse,
        kind: MethodKind.Unary
      },
      disconnectSentry: {
        name: "DisconnectSentry",
        I: DisconnectSentryRequest,
        O: DisconnectSentryResponse,
        kind: MethodKind.Unary
      }
    }
  },
  SubAgent = proto3.makeEnum("aiserver.v1.SubAgent", [{
    no: 0,
    name: "SUB_AGENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SUB_AGENT_TERMINAL_AGENT",
    localName: "TERMINAL_AGENT"
  }, {
    no: 2,
    name: "SUB_AGENT_WEB_AGENT",
    localName: "WEB_AGENT"
  }, {
    no: 3,
    name: "SUB_AGENT_PROGRAMMER_AGENT",
    localName: "PROGRAMMER_AGENT"
  }]),
  AutopilotResponse = proto3.makeMessageType("aiserver.v1.AutopilotResponse", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: AutopilotActionResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: AutopilotDone,
    oneof: "response"
  }, {
    no: 3,
    name: "stream_thought",
    kind: "message",
    T: AutopilotStreamThought,
    oneof: "response"
  }, {
    no: 4,
    name: "start_sub_agent",
    kind: "message",
    T: AutopilotStartSubAgent,
    oneof: "response"
  }, {
    no: 5,
    name: "done_sub_agent",
    kind: "message",
    T: AutopilotDoneSubAgent,
    oneof: "response"
  }, {
    no: 10,
    name: "raw_response",
    kind: "message",
    T: RawResponse,
    oneof: "response"
  }, {
    no: 11,
    name: "paused",
    kind: "message",
    T: AutopilotPaused,
    oneof: "response"
  }]),
  AutopilotActionResponse = proto3.makeMessageType("aiserver.v1.AutopilotActionResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: TerminalCommandResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: WebSearchResponse,
    oneof: "response"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: AskUserResponse,
    oneof: "response"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: AskOracleResponse,
    oneof: "response"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: FileEditResponse,
    oneof: "response"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: OpenFileResponse,
    oneof: "response"
  }]),
  RawResponse = proto3.makeMessageType("aiserver.v1.RawResponse", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  AutopilotRequest = proto3.makeMessageType("aiserver.v1.AutopilotRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "working_directory",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "current_directory_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "related_files",
    kind: "message",
    T: AutopilotFile,
    repeated: !0
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: AutopilotActionRequest,
    oneof: "request"
  }, {
    no: 5,
    name: "start",
    kind: "message",
    T: AutopilotStart,
    oneof: "request"
  }, {
    no: 11,
    name: "pause",
    kind: "message",
    T: AutopilotPause,
    oneof: "request"
  }, {
    no: 6,
    name: "done",
    kind: "message",
    T: AutopilotDone,
    oneof: "request"
  }, {
    no: 12,
    name: "continue",
    kind: "message",
    T: AutopilotContinue,
    oneof: "request"
  }, {
    no: 10,
    name: "error",
    kind: "message",
    T: AutopilotError,
    oneof: "request"
  }]),
  AutopilotFile = proto3.makeMessageType("aiserver.v1.AutopilotFile", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  AutopilotActionRequest = proto3.makeMessageType("aiserver.v1.AutopilotActionRequest", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: TerminalCommandRequest,
    oneof: "type"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: WebSearchRequest,
    oneof: "type"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: AskUserRequest,
    oneof: "type"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: AskOracleRequest,
    oneof: "type"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: FileEditRequest,
    oneof: "type"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: OpenFileRequest,
    oneof: "type"
  }]),
  AutopilotError = proto3.makeMessageType("aiserver.v1.AutopilotError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  OpenFileRequest = proto3.makeMessageType("aiserver.v1.OpenFileRequest", () => [{
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  OpenFileResponse = proto3.makeMessageType("aiserver.v1.OpenFileResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  FileEditRequest = proto3.makeMessageType("aiserver.v1.FileEditRequest", () => [{
    no: 1,
    name: "diff",
    kind: "scalar",
    T: 9
  }]),
  FileEditResponse = proto3.makeMessageType("aiserver.v1.FileEditResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  AskOracleRequest = proto3.makeMessageType("aiserver.v1.AskOracleRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  AskOracleResponse = proto3.makeMessageType("aiserver.v1.AskOracleResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "original_sub_agent",
    kind: "enum",
    T: proto3.getEnumType(SubAgent)
  }]),
  AskUserRequest = proto3.makeMessageType("aiserver.v1.AskUserRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  AskUserResponse = proto3.makeMessageType("aiserver.v1.AskUserResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }]),
  WebSearchRequest = proto3.makeMessageType("aiserver.v1.WebSearchRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  WebSearchResponse = proto3.makeMessageType("aiserver.v1.WebSearchResponse", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  TerminalCommandRequest = proto3.makeMessageType("aiserver.v1.TerminalCommandRequest", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  TerminalCommandResponse = proto3.makeMessageType("aiserver.v1.TerminalCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timeout",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "is_run_server",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AutopilotPaused = proto3.makeMessageType("aiserver.v1.AutopilotPaused", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  AutopilotPause = proto3.makeMessageType("aiserver.v1.AutopilotPause", []),
  AutopilotStart = proto3.makeMessageType("aiserver.v1.AutopilotStart", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }]),
  AutopilotContinue = proto3.makeMessageType("aiserver.v1.AutopilotContinue", []),
  AutopilotDone = proto3.makeMessageType("aiserver.v1.AutopilotDone", []),
  AutopilotDoneSubAgent = proto3.makeMessageType("aiserver.v1.AutopilotDoneSubAgent", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  AutopilotStartSubAgent = proto3.makeMessageType("aiserver.v1.AutopilotStartSubAgent", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sub_agent",
    kind: "enum",
    T: proto3.getEnumType(SubAgent)
  }]),
  AutopilotStreamThought = proto3.makeMessageType("aiserver.v1.AutopilotStreamThought", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }]),
  AutopilotService = {
    typeName: "aiserver.v1.AutopilotService",
    methods: {
      streamAutopilot: {
        name: "StreamAutopilot",
        I: AutopilotRequest,
        O: AutopilotResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  FullSelfDrivingMode = proto3.makeEnum("aiserver.v1.FullSelfDrivingMode", [{
    no: 0,
    name: "FULL_SELF_DRIVING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_MODE_SUGGEST",
    localName: "SUGGEST"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_MODE_APPLY",
    localName: "APPLY"
  }]),
  FullSelfDrivingRunSuggestionState = proto3.makeEnum("aiserver.v1.FullSelfDrivingRunSuggestionState", [{
    no: 0,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NO_CHANGES",
    localName: "NO_CHANGES"
  }, {
    no: 3,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_READY",
    localName: "READY"
  }, {
    no: 4,
    name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NOT_SUGGEST_MODE",
    localName: "NOT_SUGGEST_MODE"
  }]),
  FullSelfDrivingCloudCommandAction = proto3.makeEnum("aiserver.v1.FullSelfDrivingCloudCommandAction", [{
    no: 0,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_SPAWNED",
    localName: "SPAWNED"
  }, {
    no: 2,
    name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_FOLLOWED_UP",
    localName: "FOLLOWED_UP"
  }]),
  SetFullSelfDrivingConfigRequest = proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }]),
  SetFullSelfDrivingConfigResponse = proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }, {
    no: 3,
    name: "spawned_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "auto_started",
    kind: "scalar",
    T: 8
  }]),
  GetFullSelfDrivingConfigRequest = proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  GetFullSelfDrivingConfigResponse = proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigResponse", () => [{
    no: 1,
    name: "has_config",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }, {
    no: 4,
    name: "auto_started",
    kind: "scalar",
    T: 8
  }]),
  ListFullSelfDrivingRunsRequest = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  FullSelfDrivingRunLiveStatus = proto3.makeMessageType("aiserver.v1.FullSelfDrivingRunLiveStatus", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "loading_messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  FullSelfDrivingRun = proto3.makeMessageType("aiserver.v1.FullSelfDrivingRun", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 4,
    name: "first_finished_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "auto_branch",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "files_changed",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "active_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "latest_status_update",
    kind: "message",
    T: FullSelfDrivingRunLiveStatus,
    opt: !0
  }]),
  ListFullSelfDrivingRunsResponse = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: FullSelfDrivingRun,
    repeated: !0
  }]),
  ListFullSelfDrivingFindingsRequest = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "include_superseded",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  FullSelfDrivingFinding = proto3.makeMessageType("aiserver.v1.FullSelfDrivingFinding", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 3,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "payload",
    kind: "message",
    T: Struct
  }, {
    no: 11,
    name: "superseded_by_stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "superseded_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "dismissed_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "dedupe_key",
    kind: "scalar",
    T: 9
  }]),
  ListFullSelfDrivingFindingsResponse = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsResponse", () => [{
    no: 1,
    name: "findings",
    kind: "message",
    T: FullSelfDrivingFinding,
    repeated: !0
  }]),
  FullSelfDrivingOutputInput = proto3.makeMessageType("aiserver.v1.FullSelfDrivingOutputInput", () => [{
    no: 1,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "payload",
    kind: "message",
    T: Struct
  }]),
  DismissFullSelfDrivingOutputRequest = proto3.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DismissFullSelfDrivingOutputResponse = proto3.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: FullSelfDrivingFinding
  }]),
  UndoFullSelfDrivingOutputRequest = proto3.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }]),
  UndoFullSelfDrivingOutputResponse = proto3.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: FullSelfDrivingFinding
  }]),
  GetFullSelfDrivingRunSuggestionRequest = proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GetFullSelfDrivingRunSuggestionResponse = proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingRunSuggestionState)
  }, {
    no: 2,
    name: "side_branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "create_pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "already_applied",
    kind: "scalar",
    T: 8
  }]),
  ApplyFullSelfDrivingSuggestionRequest = proto3.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "preview_base_commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ApplyFullSelfDrivingSuggestionResponse = proto3.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionResponse", () => [{
    no: 1,
    name: "new_pr_head_sha",
    kind: "scalar",
    T: 9
  }]),
  UpdateFullSelfDrivingFindingStatusRequest = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }]),
  UpdateFullSelfDrivingFindingStatusResponse = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusResponse", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: FullSelfDrivingFinding
  }]),
  RunFullSelfDrivingWorkflowSuggestionRequest = proto3.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "event_id",
    kind: "scalar",
    T: 9
  }]),
  RunFullSelfDrivingWorkflowSuggestionResponse = proto3.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionResponse", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "spawned_new_run",
    kind: "scalar",
    T: 8
  }]),
  RunFullSelfDrivingCloudCommandRequest = proto3.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }, {
    no: 3,
    name: "user_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "trigger_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "model_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RunFullSelfDrivingCloudCommandResponse = proto3.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandResponse", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingCloudCommandAction)
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }]),
  EnrollExternalFullSelfDrivingRunRequest = proto3.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode)
  }, {
    no: 4,
    name: "enable_config",
    kind: "scalar",
    T: 8
  }]),
  EnrollExternalFullSelfDrivingRunResponse = proto3.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunResponse", () => [{
    no: 1,
    name: "enrolled",
    kind: "scalar",
    T: 8
  }]),
  FullSelfDrivingPrScopedSuggestion = proto3.makeMessageType("aiserver.v1.FullSelfDrivingPrScopedSuggestion", () => [{
    no: 1,
    name: "finding",
    kind: "message",
    T: FullSelfDrivingFinding
  }, {
    no: 2,
    name: "producer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "producer_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_by_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "created_by_team_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  RecordFullSelfDrivingPrScopedSuggestionRequest = proto3.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "producer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "producer_run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "output",
    kind: "message",
    T: FullSelfDrivingOutputInput
  }]),
  RecordFullSelfDrivingPrScopedSuggestionResponse = proto3.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionResponse", () => [{
    no: 1,
    name: "suggestion",
    kind: "message",
    T: FullSelfDrivingPrScopedSuggestion
  }]),
  ListFullSelfDrivingPrScopedSuggestionsRequest = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "include_superseded",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListFullSelfDrivingPrScopedSuggestionsResponse = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: FullSelfDrivingPrScopedSuggestion,
    repeated: !0
  }]),
  UpdateFullSelfDrivingPrScopedSuggestionStatusRequest = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateFullSelfDrivingPrScopedSuggestionStatusResponse = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusResponse", () => [{
    no: 1,
    name: "suggestion",
    kind: "message",
    T: FullSelfDrivingPrScopedSuggestion
  }]),
  ApplyFullSelfDrivingPrScopedSuggestionRequest = proto3.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stable_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "event_id",
    kind: "scalar",
    T: 9
  }]),
  ApplyFullSelfDrivingPrScopedSuggestionResponse = proto3.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionResponse", () => [{
    no: 1,
    name: "new_pr_head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "suggestion",
    kind: "message",
    T: FullSelfDrivingPrScopedSuggestion
  }]),
  FullSelfDrivingAutoApplyConfig = proto3.makeMessageType("aiserver.v1.FullSelfDrivingAutoApplyConfig", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "producer",
    kind: "scalar",
    T: 9
  }]),
  RecordFullSelfDrivingAutoApplyConfigRequest = proto3.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigRequest", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RecordFullSelfDrivingAutoApplyConfigResponse = proto3.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: FullSelfDrivingAutoApplyConfig
  }]),
  DeleteFullSelfDrivingAutoApplyConfigRequest = proto3.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigRequest", () => [{
    no: 1,
    name: "match_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteFullSelfDrivingAutoApplyConfigResponse = proto3.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigResponse", () => [{
    no: 1,
    name: "deleted",
    kind: "scalar",
    T: 8
  }]),
  ListFullSelfDrivingAutoApplyConfigsRequest = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsRequest", () => [{
    no: 1,
    name: "repo_owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "producer",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListFullSelfDrivingAutoApplyConfigsResponse = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsResponse", () => [{
    no: 1,
    name: "configs",
    kind: "message",
    T: FullSelfDrivingAutoApplyConfig,
    repeated: !0
  }])