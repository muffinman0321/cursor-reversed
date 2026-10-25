SyntheticXaiBillingMeter = proto3.makeMessageType("aiserver.v1.SyntheticXaiBillingMeter", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "units",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "list_cost_ticks",
    kind: "scalar",
    T: 3
  }]),
  SyntheticXaiBillingEventInput = proto3.makeMessageType("aiserver.v1.SyntheticXaiBillingEventInput", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "xai_api_key_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "product",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "meters",
    kind: "message",
    T: SyntheticXaiBillingMeter,
    repeated: !0
  }, {
    no: 7,
    name: "event_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 8,
    name: "transaction_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "usage_item_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "is_merged_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  EmitSyntheticXaiBillingEventsRequest = proto3.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: SyntheticXaiBillingEventInput,
    repeated: !0
  }]),
  SyntheticXaiBillingEventAcknowledgment = proto3.makeMessageType("aiserver.v1.SyntheticXaiBillingEventAcknowledgment", () => [{
    no: 1,
    name: "transaction_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "usage_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_time",
    kind: "message",
    T: Timestamp
  }]),
  EmitSyntheticXaiBillingEventsResponse = proto3.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsResponse", () => [{
    no: 1,
    name: "acknowledgments",
    kind: "message",
    T: SyntheticXaiBillingEventAcknowledgment,
    repeated: !0
  }]),
  UsageSimulationService = {
    typeName: "aiserver.v1.UsageSimulationService",
    methods: {
      getSimulation: {
        name: "GetSimulation",
        I: GetSimulationRequest,
        O: GetSimulationResponse,
        kind: MethodKind.Unary
      },
      setSimulation: {
        name: "SetSimulation",
        I: SetSimulationRequest,
        O: SetSimulationResponse,
        kind: MethodKind.Unary
      },
      clearSimulation: {
        name: "ClearSimulation",
        I: ClearSimulationRequest,
        O: ClearSimulationResponse,
        kind: MethodKind.Unary
      },
      getAllSimulations: {
        name: "GetAllSimulations",
        I: GetAllSimulationsRequest,
        O: GetAllSimulationsResponse,
        kind: MethodKind.Unary
      },
      addSyntheticUsage: {
        name: "AddSyntheticUsage",
        I: AddSyntheticUsageRequest,
        O: AddSyntheticUsageResponse,
        kind: MethodKind.Unary
      },
      emitSyntheticXaiBillingEvents: {
        name: "EmitSyntheticXaiBillingEvents",
        I: EmitSyntheticXaiBillingEventsRequest,
        O: EmitSyntheticXaiBillingEventsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  LogLevel2 = proto3.makeEnum("aiserver.v1.LogLevel", [{
    no: 0,
    name: "LOG_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOG_LEVEL_INFO",
    localName: "INFO"
  }, {
    no: 2,
    name: "LOG_LEVEL_DEBUG",
    localName: "DEBUG"
  }, {
    no: 3,
    name: "LOG_LEVEL_WARN",
    localName: "WARN"
  }, {
    no: 4,
    name: "LOG_LEVEL_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "LOG_LEVEL_FATAL",
    localName: "FATAL"
  }]),
  TrackModelRequest = proto3.makeMessageType("aiserver.v1.TrackModelRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  TrackModelResponse = proto3.makeMessageType("aiserver.v1.TrackModelResponse", []),
  CallDiagnosticsExecutorRequest = proto3.makeMessageType("aiserver.v1.CallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics_args",
    kind: "message",
    T: DiagnosticsArgs
  }]),
  CallDiagnosticsExecutorResponse = proto3.makeMessageType("aiserver.v1.CallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: DiagnosticsResult
  }]),
  ExecRequest2 = proto3.makeMessageType("aiserver.v1.ExecRequest", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  ExecResponse2 = proto3.makeMessageType("aiserver.v1.ExecResponse", () => [{
    no: 1,
    name: "stdout",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stderr",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }]),
  WarmCursorServerRequest = proto3.makeMessageType("aiserver.v1.WarmCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "connection_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  WarmCursorServerResponse = proto3.makeMessageType("aiserver.v1.WarmCursorServerResponse", []),
  GetExplicitContextRequest = proto3.makeMessageType("aiserver.v1.GetExplicitContextRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  GetExplicitContextResponse = proto3.makeMessageType("aiserver.v1.GetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }]),
  GetEnvironmentInfoRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentInfoRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentInfoResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: EnvironmentInfo
  }]),
  GetFileStatsRequest = proto3.makeMessageType("aiserver.v1.GetFileStatsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetFileStatsResponse = proto3.makeMessageType("aiserver.v1.GetFileStatsResponse", () => [{
    no: 1,
    name: "file_stats",
    kind: "message",
    T: GetFileStatsResponse_Stat,
    repeated: !0
  }]),
  GetFileStatsResponse_Stat = proto3.makeMessageType("aiserver.v1.GetFileStatsResponse.Stat", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_file",
    kind: "scalar",
    T: 8
  }], {
    localName: "GetFileStatsResponse_Stat"
  }),
  CompileRepoIncludeExcludePatternsRequest = proto3.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: SwCompileRepoIncludeExcludePatternsRequest
  }]),
  CompileRepoIncludeExcludePatternsResponse = proto3.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsResponse", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: SwCompileRepoIncludeExcludePatternsResponse
  }]),
  ProvideTemporaryAccessTokenRequest = proto3.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  ProvideTemporaryAccessTokenResponse = proto3.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenResponse", []),
  PingRequest2 = proto3.makeMessageType("aiserver.v1.PingRequest", []),
  PingResponse2 = proto3.makeMessageType("aiserver.v1.PingResponse", []),
  ReadTextFileRequest2 = proto3.makeMessageType("aiserver.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  ReadTextFileResponse2 = proto3.makeMessageType("aiserver.v1.ReadTextFileResponse", () => [{
    no: 1,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path_does_not_exist",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "was_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_not_a_file",
    kind: "scalar",
    T: 8
  }]),
  WriteTextFileRequest2 = proto3.makeMessageType("aiserver.v1.WriteTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "get_new_linter_errors",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  WriteTextFileResponse2 = proto3.makeMessageType("aiserver.v1.WriteTextFileResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }]),
  SyncIndexRequest = proto3.makeMessageType("aiserver.v1.SyncIndexRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_info",
    kind: "message",
    T: RepositoryInfo
  }, {
    no: 3,
    name: "path_encryption_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "indexing_progress_threshold",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "async",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SyncIndexResponse = proto3.makeMessageType("aiserver.v1.SyncIndexResponse", []),
  UpgradeRequest = proto3.makeMessageType("aiserver.v1.UpgradeRequest", []),
  UpgradeResponse = proto3.makeMessageType("aiserver.v1.UpgradeResponse", () => [{
    no: 1,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_port",
    kind: "scalar",
    T: 9
  }]),
  CallClientSideV2ToolRequest = proto3.makeMessageType("aiserver.v1.CallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: ClientSideToolV2Call
  }, {
    no: 2,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }]),
  CallClientSideV2ToolResponse = proto3.makeMessageType("aiserver.v1.CallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: ClientSideToolV2Result
  }]),
  RefreshGitHubAccessTokenRequest = proto3.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenRequest", () => [{
    no: 1,
    name: "github_access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }]),
  RefreshGitHubAccessTokenResponse = proto3.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenResponse", []),
  GetWorkspaceChangesHashRequest2 = proto3.makeMessageType("aiserver.v1.GetWorkspaceChangesHashRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }]),
  GetWorkspaceChangesHashResponse2 = proto3.makeMessageType("aiserver.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  GetLinterErrorsRequest = proto3.makeMessageType("aiserver.v1.GetLinterErrorsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  GetLinterErrorsResponse = proto3.makeMessageType("aiserver.v1.GetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: LinterErrors,
    repeated: !0
  }]),
  GetLogsRequest = proto3.makeMessageType("aiserver.v1.GetLogsRequest", () => [{
    no: 1,
    name: "max_num_logs",
    kind: "scalar",
    T: 13
  }]),
  LogEntry = proto3.makeMessageType("aiserver.v1.LogEntry", () => [{
    no: 1,
    name: "log_timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "log_level",
    kind: "enum",
    T: proto3.getEnumType(LogLevel2)
  }, {
    no: 3,
    name: "log_data",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "context",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  GetLogsResponse = proto3.makeMessageType("aiserver.v1.GetLogsResponse", () => [{
    no: 1,
    name: "log_entries",
    kind: "message",
    T: LogEntry,
    repeated: !0
  }, {
    no: 2,
    name: "has_more_logs",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "num_dropped_logs",
    kind: "scalar",
    T: 13
  }]),
  InstallExtensionsRequest = proto3.makeMessageType("aiserver.v1.InstallExtensionsRequest", () => [{
    no: 1,
    name: "extensions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "devcontainer_directory",
    kind: "scalar",
    T: 9
  }]),
  InstallExtensionsResponse = proto3.makeMessageType("aiserver.v1.InstallExtensionsResponse", () => [{
    no: 1,
    name: "installed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "failed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetMcpToolsRequest = proto3.makeMessageType("aiserver.v1.GetMcpToolsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "browser_integration_preference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetMcpToolsResponse = proto3.makeMessageType("aiserver.v1.GetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: MCPParams_Tool,
    repeated: !0
  }]),
  VmDaemonService = {
    typeName: "aiserver.v1.VmDaemonService",
    methods: {
      syncIndex: {
        name: "SyncIndex",
        I: SyncIndexRequest,
        O: SyncIndexResponse,
        kind: MethodKind.Unary
      },
      compileRepoIncludeExcludePatterns: {
        name: "CompileRepoIncludeExcludePatterns",
        I: CompileRepoIncludeExcludePatternsRequest,
        O: CompileRepoIncludeExcludePatternsResponse,
        kind: MethodKind.Unary
      },
      upgrade: {
        name: "Upgrade",
        I: UpgradeRequest,
        O: UpgradeResponse,
        kind: MethodKind.Unary
      },
      ping: {
        name: "Ping",
        I: PingRequest2,
        O: PingResponse2,
        kind: MethodKind.Unary
      },
      exec: {
        name: "Exec",
        I: ExecRequest2,
        O: ExecResponse2,
        kind: MethodKind.Unary
      },
      callClientSideV2Tool: {
        name: "CallClientSideV2Tool",
        I: CallClientSideV2ToolRequest,
        O: CallClientSideV2ToolResponse,
        kind: MethodKind.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: ReadTextFileRequest2,
        O: ReadTextFileResponse2,
        kind: MethodKind.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: WriteTextFileRequest2,
        O: WriteTextFileResponse2,
        kind: MethodKind.Unary
      },
      getFileStats: {
        name: "GetFileStats",
        I: GetFileStatsRequest,
        O: GetFileStatsResponse,
        kind: MethodKind.Unary
      },
      getExplicitContext: {
        name: "GetExplicitContext",
        I: GetExplicitContextRequest,
        O: GetExplicitContextResponse,
        kind: MethodKind.Unary
      },
      getEnvironmentInfo: {
        name: "GetEnvironmentInfo",
        I: GetEnvironmentInfoRequest,
        O: GetEnvironmentInfoResponse,
        kind: MethodKind.Unary
      },
      provideTemporaryAccessToken: {
        name: "ProvideTemporaryAccessToken",
        I: ProvideTemporaryAccessTokenRequest,
        O: ProvideTemporaryAccessTokenResponse,
        kind: MethodKind.Unary
      },
      warmCursorServer: {
        name: "WarmCursorServer",
        I: WarmCursorServerRequest,
        O: WarmCursorServerResponse,
        kind: MethodKind.Unary
      },
      refreshGitHubAccessToken: {
        name: "RefreshGitHubAccessToken",
        I: RefreshGitHubAccessTokenRequest,
        O: RefreshGitHubAccessTokenResponse,
        kind: MethodKind.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: GetWorkspaceChangesHashRequest2,
        O: GetWorkspaceChangesHashResponse2,
        kind: MethodKind.Unary
      },
      getDiff: {
        name: "GetDiff",
        I: GetDiffRequest,
        O: GetDiffResponse,
        kind: MethodKind.Unary
      },
      getLinterErrors: {
        name: "GetLinterErrors",
        I: GetLinterErrorsRequest,
        O: GetLinterErrorsResponse,
        kind: MethodKind.Unary
      },
      getLogs: {
        name: "GetLogs",
        I: GetLogsRequest,
        O: GetLogsResponse,
        kind: MethodKind.Unary
      },
      installExtensions: {
        name: "InstallExtensions",
        I: InstallExtensionsRequest,
        O: InstallExtensionsResponse,
        kind: MethodKind.Unary
      },
      getMcpTools: {
        name: "GetMcpTools",
        I: GetMcpToolsRequest,
        O: GetMcpToolsResponse,
        kind: MethodKind.Unary
      },
      trackModel: {
        name: "TrackModel",
        I: TrackModelRequest,
        O: TrackModelResponse,
        kind: MethodKind.Unary
      },
      callDiagnosticsExecutor: {
        name: "CallDiagnosticsExecutor",
        I: CallDiagnosticsExecutorRequest,
        O: CallDiagnosticsExecutorResponse,
        kind: MethodKind.Unary
      }
    }
  },
  SERVICE_NAME_MAP_AISERVER_V1 = {
    "aiserver.v1.AgentStoreService": AgentStoreService,
    "aiserver.v1.RepositoryService": RepositoryService,
    "aiserver.v1.GitIndexService": GitIndexService,
    "aiserver.v1.AiProjectService": AiProjectService,
    "aiserver.v1.ShadowWorkspaceService": ShadowWorkspaceService,
    "aiserver.v1.AiBranchService": AiBranchService,
    "aiserver.v1.BidiService": BidiService,
    "aiserver.v1.BugbotService": BugbotService,
    "aiserver.v1.ChatService": ChatService,
    "aiserver.v1.ReplayChatService": ReplayChatService,
    "aiserver.v1.FileSyncService": FileSyncService,
    "aiserver.v1.CppService": CppService,
    "aiserver.v1.CmdKService": CmdKService,
    "aiserver.v1.FastApplyService": FastApplyService,
    "aiserver.v1.LinterService": LinterService,
    "aiserver.v1.MetricsService": MetricsService,
    "aiserver.v1.PerformanceEventService": PerformanceEventService,
    "aiserver.v1.ProfilingService": ProfilingService,
    "aiserver.v1.WebProfilingService": WebProfilingService,
    "aiserver.v1.TraceService": TraceService,
    "aiserver.v1.ToolCallEventService": ToolCallEventService,
    "aiserver.v1.ChatRequestEventService": ChatRequestEventService,
    "aiserver.v1.AiService": AiService,
    "aiserver.v1.AnalyticsService": AnalyticsService,
    "aiserver.v1.AppPublishService": AppPublishService,
    "aiserver.v1.AuthService": AuthService,
    "aiserver.v1.AutomationsService": AutomationsService,
    "aiserver.v1.AutopilotService": AutopilotService,
    "aiserver.v1.FullSelfDrivingService": FullSelfDrivingService,
    "aiserver.v1.MCPRegistryService": MCPRegistryService,
    "aiserver.v1.DashboardService": DashboardService,
    "aiserver.v1.SCMService": SCMService,
    "aiserver.v1.BackgroundComposerService": BackgroundComposerService,
    "aiserver.v1.BugbotAdminService": BugbotAdminService,
    "aiserver.v1.CiMetricsService": CiMetricsService,
    "aiserver.v1.ClientLoggerService": ClientLoggerService,
    "aiserver.v1.CodebaseProtectionService": CodebaseProtectionService,
    "aiserver.v1.CodebaseSnapshotService": CodebaseSnapshotService,
    "aiserver.v1.ConversationsService": ConversationsService,
    "aiserver.v1.CursorPredictionService": CursorPredictionService,
    "aiserver.v1.CustomerEvalsService": CustomerEvalsService,
    "aiserver.v1.DebuggerService": DebuggerService,
    "aiserver.v1.DeeplinkService": DeeplinkService,
    "aiserver.v1.EnterpriseAdminService": EnterpriseAdminService,
    "aiserver.v1.EvalTrackingService": EvalTrackingService,
    "aiserver.v1.GitGraphService": GitGraphService,
    "aiserver.v1.GkwService": GkwService,
    "aiserver.v1.SandBoxService": SandBoxService,
    "aiserver.v1.GrokBotService": GrokBotService,
    "aiserver.v1.HallucinatedFunctionsService": HallucinatedFunctionsService,
    "aiserver.v1.HealthService": HealthService,
    "aiserver.v1.InAppAdService": InAppAdService,
    "aiserver.v1.InferenceService": InferenceService,
    "aiserver.v1.MarketplaceService": MarketplaceService,
    "aiserver.v1.McpToolService": McpToolService,
    "aiserver.v1.NetworkService": NetworkService,
    "aiserver.v1.OnboardingChecklistService": OnboardingChecklistService,
    "aiserver.v1.OnlineMetricsService": OnlineMetricsService,
    "aiserver.v1.PrivateInferenceService": PrivateInferenceService,
    "aiserver.v1.RecommendedActionsService": RecommendedActionsService,
    "aiserver.v1.RelayService": RelayService,
    "aiserver.v1.RemoteAgentHostPresenceService": RemoteAgentHostPresenceService,
    "aiserver.v1.RequestReplayService": RequestReplayService,
    "aiserver.v1.ReviewService": ReviewService,
    "aiserver.v1.SandLimitSimulationService": SandLimitSimulationService,
    "aiserver.v1.SchedulerService": SchedulerService,
    "aiserver.v1.DistributorService": DistributorService,
    "aiserver.v1.ServerConfigService": ServerConfigService,
    "aiserver.v1.SuperGrokPairReleaseService": SuperGrokPairReleaseService,
    "aiserver.v1.TeamCreditsService": TeamCreditsService,
    "aiserver.v1.ChatRequestEventV2Service": ChatRequestEventV2Service,
    "aiserver.v1.UnifiedDashboardService": UnifiedDashboardService,
    "aiserver.v1.XaiUnificationPartnerService": XaiUnificationPartnerService,
    "aiserver.v1.UploadService": UploadService,
    "aiserver.v1.UsageSimulationService": UsageSimulationService,
    "aiserver.v1.VmDaemonService": VmDaemonService
  },
  ClientRepoIdentifier = proto3.makeMessageType("origin.v1.ClientRepoIdentifier", () => [{
    no: 1,
    name: "org",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  GithubRepoIdentifier = proto3.makeMessageType("origin.v1.GithubRepoIdentifier", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enterprise_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListHostedReposOrderBy = proto3.makeEnum("origin.v1.ListHostedReposOrderBy", [{
    no: 0,
    name: "LIST_HOSTED_REPOS_ORDER_BY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LIST_HOSTED_REPOS_ORDER_BY_NAME_ASC",
    localName: "NAME_ASC"
  }, {
    no: 2,
    name: "LIST_HOSTED_REPOS_ORDER_BY_NAME_DESC",
    localName: "NAME_DESC"
  }, {
    no: 3,
    name: "LIST_HOSTED_REPOS_ORDER_BY_LAST_PUSHED_DESC",
    localName: "LAST_PUSHED_DESC"
  }, {
    no: 4,
    name: "LIST_HOSTED_REPOS_ORDER_BY_LAST_PUSHED_ASC",
    localName: "LAST_PUSHED_ASC"
  }, {
    no: 5,
    name: "LIST_HOSTED_REPOS_ORDER_BY_ID_ASC",
    localName: "ID_ASC"
  }, {
    no: 6,
    name: "LIST_HOSTED_REPOS_ORDER_BY_ID_DESC",
    localName: "ID_DESC"
  }]),
  RepoKind = proto3.makeEnum("origin.v1.RepoKind", [{
    no: 0,
    name: "REPO_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_KIND_STANDARD",
    localName: "STANDARD"
  }, {
    no: 2,
    name: "REPO_KIND_CURSOR_MARKETPLACE",
    localName: "CURSOR_MARKETPLACE"
  }, {
    no: 3,
    name: "REPO_KIND_ORIGIN_NATIVE_CURSOR_MARKETPLACE",
    localName: "ORIGIN_NATIVE_CURSOR_MARKETPLACE"
  }, {
    no: 4,
    name: "REPO_KIND_AGENT_TEMP",
    localName: "AGENT_TEMP"
  }]),
  RepoVisibility = proto3.makeEnum("origin.v1.RepoVisibility", [{
    no: 0,
    name: "REPO_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_VISIBILITY_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 2,
    name: "REPO_VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }, {
    no: 3,
    name: "REPO_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }]),
  RepoMirrorTransition = proto3.makeEnum("origin.v1.RepoMirrorTransition", [{
    no: 0,
    name: "REPO_MIRROR_TRANSITION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_MIRROR_TRANSITION_INBOUND_TO_OUTBOUND",
    localName: "INBOUND_TO_OUTBOUND"
  }, {
    no: 2,
    name: "REPO_MIRROR_TRANSITION_OUTBOUND_TO_INBOUND",
    localName: "OUTBOUND_TO_INBOUND"
  }, {
    no: 3,
    name: "REPO_MIRROR_TRANSITION_INITIAL_TO_INBOUND",
    localName: "INITIAL_TO_INBOUND"
  }]),
  RepoMirrorTransitionJobStatus = proto3.makeEnum("origin.v1.RepoMirrorTransitionJobStatus", [{
    no: 0,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_QUEUED",
    localName: "QUEUED"
  }, {
    no: 2,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 3,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 4,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_FAILED_ROLLED_BACK",
    localName: "FAILED_ROLLED_BACK"
  }, {
    no: 5,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_REQUIRES_ATTENTION",
    localName: "REQUIRES_ATTENTION"
  }, {
    no: 6,
    name: "REPO_MIRROR_TRANSITION_JOB_STATUS_SUPERSEDED",
    localName: "SUPERSEDED"
  }]),
  RepoMirrorTransitionJobPhase = proto3.makeEnum("origin.v1.RepoMirrorTransitionJobPhase", [{
    no: 0,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_QUEUED",
    localName: "QUEUED"
  }, {
    no: 2,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_STARTING",
    localName: "STARTING"
  }, {
    no: 3,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_DRAINING_WRITES",
    localName: "DRAINING_WRITES"
  }, {
    no: 4,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_FINALIZING_MIRROR_FETCH",
    localName: "FINALIZING_MIRROR_FETCH"
  }, {
    no: 5,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_FINALIZING_MIRROR_PUSH",
    localName: "FINALIZING_MIRROR_PUSH"
  }, {
    no: 6,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_COMMITTING_TARGET_STATUS",
    localName: "COMMITTING_TARGET_STATUS"
  }, {
    no: 7,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_ROLLING_BACK",
    localName: "ROLLING_BACK"
  }, {
    no: 8,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 9,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_INITIALIZING_MIRROR_FETCH",
    localName: "INITIALIZING_MIRROR_FETCH"
  }, {
    no: 10,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_ENABLING_GITHUB_FENCE",
    localName: "ENABLING_GITHUB_FENCE"
  }, {
    no: 11,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_VERIFYING_INTEGRITY",
    localName: "VERIFYING_INTEGRITY"
  }, {
    no: 12,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_REOPENING_INBOUND_MIRROR",
    localName: "REOPENING_INBOUND_MIRROR"
  }, {
    no: 13,
    name: "REPO_MIRROR_TRANSITION_JOB_PHASE_SNAPSHOTTING_REFS",
    localName: "SNAPSHOTTING_REFS"
  }]),
  MirrorStatus = proto3.makeEnum("origin.v1.MirrorStatus", [{
    no: 0,
    name: "MIRROR_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MIRROR_STATUS_TRANSITIONING_TO_INBOUND",
    localName: "TRANSITIONING_TO_INBOUND"
  }, {
    no: 2,
    name: "MIRROR_STATUS_INBOUND",
    localName: "INBOUND"
  }, {
    no: 3,
    name: "MIRROR_STATUS_OUTBOUND",
    localName: "OUTBOUND"
  }, {
    no: 4,
    name: "MIRROR_STATUS_TRANSITIONING_INBOUND_TO_OUTBOUND",
    localName: "TRANSITIONING_INBOUND_TO_OUTBOUND"
  }, {
    no: 5,
    name: "MIRROR_STATUS_TRANSITIONING_OUTBOUND_TO_INBOUND",
    localName: "TRANSITIONING_OUTBOUND_TO_INBOUND"
  }, {
    no: 6,
    name: "MIRROR_STATUS_INITIAL_SYNC_PENDING",
    localName: "INITIAL_SYNC_PENDING"
  }]),
  OriginNamespaceOwnerType = proto3.makeEnum("origin.v1.OriginNamespaceOwnerType", [{
    no: 0,
    name: "ORIGIN_NAMESPACE_OWNER_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_NAMESPACE_OWNER_TYPE_TEAM",
    localName: "TEAM"
  }, {
    no: 2,
    name: "ORIGIN_NAMESPACE_OWNER_TYPE_USER",
    localName: "USER"
  }]),
  AuthorizedNamespaceAccessReason = proto3.makeEnum("origin.v1.AuthorizedNamespaceAccessReason", [{
    no: 0,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_TEAM_OWNERSHIP",
    localName: "TEAM_OWNERSHIP"
  }, {
    no: 2,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_USER_OWNERSHIP",
    localName: "USER_OWNERSHIP"
  }, {
    no: 3,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_EXPLICIT_GRANT",
    localName: "EXPLICIT_GRANT"
  }, {
    no: 4,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_NAMESPACE_GRANT",
    localName: "NAMESPACE_GRANT"
  }, {
    no: 5,
    name: "AUTHORIZED_NAMESPACE_ACCESS_REASON_REPOSITORY_GRANT",
    localName: "REPOSITORY_GRANT"
  }]),
  RepoSummary = proto3.makeMessageType("origin.v1.RepoSummary", () => [{
    no: 1,
    name: "org",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "clone_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "github_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "github_enterprise_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "mirror_status",
    kind: "enum",
    T: proto3.getEnumType(MirrorStatus)
  }, {
    no: 10,
    name: "last_pushed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 11,
    name: "forge_environment",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "allow_merge_commit",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "allow_squash_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility)
  }, {
    no: 16,
    name: "github_mirror_info",
    kind: "message",
    T: RepoGithubMirrorInfo,
    opt: !0
  }, {
    no: 17,
    name: "deleted_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 18,
    name: "repo_kind",
    kind: "enum",
    T: proto3.getEnumType(RepoKind)
  }, {
    no: 19,
    name: "owner_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 20,
    name: "delete_branch_on_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 21,
    name: "created_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 22,
    name: "updated_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 23,
    name: "github_installation_id",
    kind: "scalar",
    T: 4,
    opt: !0
  }]),
  ListHostedReposRequest = proto3.makeMessageType("origin.v1.ListHostedReposRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "search",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "order_by",
    kind: "enum",
    T: proto3.getEnumType(ListHostedReposOrderBy)
  }, {
    no: 5,
    name: "namespace",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "include_github_mirror_info",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "apply_repository_picker_policy",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "include_external_collaborator_repos",
    kind: "scalar",
    T: 8
  }]),
  ListHostedReposResponse = proto3.makeMessageType("origin.v1.ListHostedReposResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: RepoSummary,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "total_count",
    kind: "scalar",
    T: 13
  }]),
  ListReposForAppInstallRequest = proto3.makeMessageType("origin.v1.ListReposForAppInstallRequest", () => [{
    no: 1,
    name: "namespace",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "search",
    kind: "scalar",
    T: 9
  }]),
  CreateRepoRequest = proto3.makeMessageType("origin.v1.CreateRepoRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "default_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "forge_environment",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "repo_kind",
    kind: "enum",
    T: proto3.getEnumType(RepoKind),
    opt: !0
  }, {
    no: 8,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility),
    opt: !0
  }]),
  CreateRepoResponse = proto3.makeMessageType("origin.v1.CreateRepoResponse", () => [{
    no: 3,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  PublishAgentTempRepoRequest = proto3.makeMessageType("origin.v1.PublishAgentTempRepoRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "new_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility),
    opt: !0
  }]),
  PublishAgentTempRepoResponse = proto3.makeMessageType("origin.v1.PublishAgentTempRepoResponse", () => [{
    no: 1,
    name: "published",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  CreateMirroredRepoRequest = proto3.makeMessageType("origin.v1.CreateMirroredRepoRequest", () => [{
    no: 1,
    name: "github_source",
    kind: "message",
    T: GithubRepoIdentifier
  }, {
    no: 2,
    name: "target_namespace",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "forge_environment",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "repo_kind",
    kind: "enum",
    T: proto3.getEnumType(RepoKind),
    opt: !0
  }, {
    no: 6,
    name: "github_installation_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  FilterMirrorableGithubReposRequest = proto3.makeMessageType("origin.v1.FilterMirrorableGithubReposRequest", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: GithubRepoIdentifier,
    repeated: !0
  }, {
    no: 2,
    name: "org_admin_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  FilterMirrorableGithubReposResponse = proto3.makeMessageType("origin.v1.FilterMirrorableGithubReposResponse", () => [{
    no: 1,
    name: "mirrorable_repos",
    kind: "message",
    T: GithubRepoIdentifier,
    repeated: !0
  }]),
  DetachRepoMirrorRequest = proto3.makeMessageType("origin.v1.DetachRepoMirrorRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  DetachRepoMirrorResponse = proto3.makeMessageType("origin.v1.DetachRepoMirrorResponse", []),
  ReattachRepoMirrorRequest = proto3.makeMessageType("origin.v1.ReattachRepoMirrorRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "allow_overwrite",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "wait_for_catch_up",
    kind: "scalar",
    T: 8
  }])