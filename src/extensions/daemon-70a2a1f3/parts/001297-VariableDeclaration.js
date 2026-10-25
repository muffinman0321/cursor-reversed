var init_remote_agent_host_presence_connect = __esm({
  "../proto/dist/generated/aiserver/v1/remote_agent_host_presence_connect.js"() {
    "use strict";

    init_remote_agent_host_tunnel_pb();
    init_esm2();
    init_remote_agent_host_presence_pb();
    RemoteAgentHostPresenceService = {
      typeName: "aiserver.v1.RemoteAgentHostPresenceService",
      methods: {
        connectTarget: {
          name: "ConnectTarget",
          I: RemoteAgentHostFrame,
          O: RemoteAgentHostFrame,
          kind: MethodKind.BiDiStreaming
        },
        listSharedTargets: {
          name: "ListSharedTargets",
          I: ListSharedTargetsRequest,
          O: ListSharedTargetsResponse,
          kind: MethodKind.Unary
        },
        revokeSharedTarget: {
          name: "RevokeSharedTarget",
          I: RevokeSharedTargetRequest,
          O: RevokeSharedTargetResponse,
          kind: MethodKind.Unary
        },
        getSharedTargetRegistrationState: {
          name: "GetSharedTargetRegistrationState",
          I: GetSharedTargetRegistrationStateRequest,
          O: GetSharedTargetRegistrationStateResponse,
          kind: MethodKind.Unary
        },
        enableSharedTarget: {
          name: "EnableSharedTarget",
          I: EnableSharedTargetRequest,
          O: EnableSharedTargetResponse,
          kind: MethodKind.Unary
        },
        callAgentHost: {
          name: "CallAgentHost",
          I: CallAgentHostRequest,
          O: CallAgentHostResponse,
          kind: MethodKind.Unary
        },
        streamAgentHost: {
          name: "StreamAgentHost",
          I: StreamAgentHostRequest,
          O: StreamAgentHostResponse,
          kind: MethodKind.ServerStreaming
        },
        trustController: {
          name: "TrustController",
          I: TrustControllerRequest,
          O: TrustControllerResponse,
          kind: MethodKind.Unary
        },
        getControllerTrustStatus: {
          name: "GetControllerTrustStatus",
          I: GetControllerTrustStatusRequest,
          O: GetControllerTrustStatusResponse,
          kind: MethodKind.Unary
        },
        listPendingControllerApprovals: {
          name: "ListPendingControllerApprovals",
          I: ListPendingControllerApprovalsRequest,
          O: ListPendingControllerApprovalsResponse,
          kind: MethodKind.Unary
        },
        approveController: {
          name: "ApproveController",
          I: ApproveControllerRequest,
          O: ApproveControllerResponse,
          kind: MethodKind.Unary
        },
        rejectController: {
          name: "RejectController",
          I: RejectControllerRequest,
          O: RejectControllerResponse,
          kind: MethodKind.Unary
        },
        listControllers: {
          name: "ListControllers",
          I: ListControllersRequest,
          O: ListControllersResponse,
          kind: MethodKind.Unary
        },
        revokeController: {
          name: "RevokeController",
          I: RevokeControllerRequest,
          O: RevokeControllerResponse,
          kind: MethodKind.Unary
        },
        unpairController: {
          name: "UnpairController",
          I: UnpairControllerRequest,
          O: UnpairControllerResponse,
          kind: MethodKind.Unary
        },
        getRemoteControlV2UserSettings: {
          name: "GetRemoteControlV2UserSettings",
          I: GetRemoteControlV2UserSettingsRequest,
          O: GetRemoteControlV2UserSettingsResponse,
          kind: MethodKind.Unary
        },
        updateRemoteControlV2UserSettings: {
          name: "UpdateRemoteControlV2UserSettings",
          I: UpdateRemoteControlV2UserSettingsRequest,
          O: UpdateRemoteControlV2UserSettingsResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
var RepositoryService, GitIndexService;
var init_repository_connect = __esm({
  "../proto/dist/generated/aiserver/v1/repository_connect.js"() {
    "use strict";

    init_repository_pb();
    init_esm2();
    RepositoryService = {
      typeName: "aiserver.v1.RepositoryService",
      methods: {
        fastRepoInitHandshake: {
          name: "FastRepoInitHandshake",
          I: FastRepoInitHandshakeRequest,
          O: FastRepoInitHandshakeResponse,
          kind: MethodKind.Unary
        },
        syncMerkleSubtree: {
          name: "SyncMerkleSubtree",
          I: SyncMerkleSubtreeRequest,
          O: SyncMerkleSubtreeResponse,
          kind: MethodKind.Unary
        },
        fastUpdateFile: {
          name: "FastUpdateFile",
          I: FastUpdateFileRequest,
          O: FastUpdateFileResponse,
          kind: MethodKind.Unary
        },
        searchRepositoryV2: {
          name: "SearchRepositoryV2",
          I: SearchRepositoryRequest,
          O: SearchRepositoryResponse,
          kind: MethodKind.Unary
        },
        removeRepositoryV2: {
          name: "RemoveRepositoryV2",
          I: RemoveRepositoryRequest,
          O: RemoveRepositoryResponse,
          kind: MethodKind.Unary
        },
        fastRepoInitHandshakeV2: {
          name: "FastRepoInitHandshakeV2",
          I: FastRepoInitHandshakeV2Request,
          O: FastRepoInitHandshakeV2Response,
          kind: MethodKind.Unary
        },
        syncMerkleSubtreeV2: {
          name: "SyncMerkleSubtreeV2",
          I: SyncMerkleSubtreeV2Request,
          O: SyncMerkleSubtreeV2Response,
          kind: MethodKind.Unary
        },
        fastUpdateFileV2: {
          name: "FastUpdateFileV2",
          I: FastUpdateFileV2Request,
          O: FastUpdateFileV2Response,
          kind: MethodKind.Unary
        },
        fastRepoSyncComplete: {
          name: "FastRepoSyncComplete",
          I: FastRepoSyncCompleteRequest,
          O: FastRepoSyncCompleteResponse,
          kind: MethodKind.Unary
        },
        semSearchFast: {
          name: "SemSearchFast",
          I: SemSearchRequest,
          O: SemSearchResponse,
          kind: MethodKind.ServerStreaming
        },
        semSearch: {
          name: "SemSearch",
          I: SemSearchRequest,
          O: SemSearchResponse,
          kind: MethodKind.ServerStreaming
        },
        ensureIndexCreated: {
          name: "EnsureIndexCreated",
          I: EnsureIndexCreatedRequest,
          O: EnsureIndexCreatedResponse,
          kind: MethodKind.Unary
        },
        getHighLevelFolderDescription: {
          name: "GetHighLevelFolderDescription",
          I: GetHighLevelFolderDescriptionRequest,
          O: GetHighLevelFolderDescriptionResponse,
          kind: MethodKind.Unary
        },
        getEmbeddings: {
          name: "GetEmbeddings",
          I: GetEmbeddingsRequest,
          O: GetEmbeddingsResponse,
          kind: MethodKind.Unary
        },
        getUploadLimits: {
          name: "GetUploadLimits",
          I: GetUploadLimitsRequest,
          O: GetUploadLimitsResponse,
          kind: MethodKind.Unary
        },
        getNumFilesToSend: {
          name: "GetNumFilesToSend",
          I: GetNumFilesToSendRequest,
          O: GetNumFilesToSendResponse,
          kind: MethodKind.Unary
        },
        getAvailableChunkingStrategies: {
          name: "GetAvailableChunkingStrategies",
          I: GetAvailableChunkingStrategiesRequest,
          O: GetAvailableChunkingStrategiesResponse,
          kind: MethodKind.Unary
        },
        getLineNumberClassifications: {
          name: "GetLineNumberClassifications",
          I: GetLineNumberClassificationsRequest,
          O: GetLineNumberClassificationsResponse,
          kind: MethodKind.ServerStreaming
        },
        getCopyStatus: {
          name: "GetCopyStatus",
          I: GetCopyStatusRequest,
          O: GetCopyStatusResponse,
          kind: MethodKind.Unary
        }
      }
    };
    GitIndexService = {
      typeName: "aiserver.v1.GitIndexService",
      methods: {
        repoHistoryInitHandshake: {
          name: "RepoHistoryInitHandshake",
          I: RepoHistoryInitHandshakeRequest,
          O: RepoHistoryInitHandshakeResponse,
          kind: MethodKind.Unary
        },
        repoHistorySyncOne: {
          name: "RepoHistorySyncOne",
          I: RepoHistorySyncOneRequest,
          O: RepoHistorySyncOneResponse,
          kind: MethodKind.Unary
        },
        repoHistorySyncComplete: {
          name: "RepoHistorySyncComplete",
          I: RepoHistorySyncCompleteRequest,
          O: RepoHistorySyncCompleteResponse,
          kind: MethodKind.Unary
        },
        removeRepoHistory: {
          name: "RemoveRepoHistory",
          I: RemoveRepoHistoryRequest,
          O: RemoveRepoHistoryResponse,
          kind: MethodKind.Unary
        },
        searchPRHistory: {
          name: "SearchPRHistory",
          I: SearchPRHistoryRequest,
          O: SearchPRHistoryResponse,
          kind: MethodKind.Unary
        },
        getPRIndexingStatus: {
          name: "GetPRIndexingStatus",
          I: GetPRIndexingStatusRequest,
          O: GetPRIndexingStatusResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
var __protoPackage166, __protoMessage3157, BugConfigResponse, BugConfigResponse_LinterStrategyV1, BugConfigResponse_LinterStrategyV2, BugConfigResponse_BugBotV1;
var init_review_pb = __esm({
  "../proto/dist/generated/aiserver/v1/review_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage166 = "aiserver.v1.";
    __protoMessage3157 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage166;
      }
    };
    BugConfigResponse = class _BugConfigResponse extends __protoMessage3157 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugConfigResponse, a, b2);
      }
      static $() {
        return ["BugConfigResponse|1 linter_strategy_v1 #0|2 bug_bot_v1 #1|3 linter_strategy_v2 #2", BugConfigResponse_LinterStrategyV1, BugConfigResponse_BugBotV1, BugConfigResponse_LinterStrategyV2];
      }
    };
    BugConfigResponse_LinterStrategyV1 = class _BugConfigResponse_LinterStrategyV1 extends __protoMessage3157 {
      constructor(data) {
        super();
        this.enabled = false;
        this.tryTriggerOnSave = false;
        this.waitBetweenTriggersMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugConfigResponse_LinterStrategyV1().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugConfigResponse_LinterStrategyV1().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugConfigResponse_LinterStrategyV1().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugConfigResponse_LinterStrategyV1, a, b2);
      }
      static $() {
        return ["BugConfigResponse.LinterStrategyV1|1 enabled 8|2 try_trigger_on_save 8|3 wait_between_triggers_ms 1"];
      }
    };
    BugConfigResponse_LinterStrategyV2 = class _BugConfigResponse_LinterStrategyV2 extends __protoMessage3157 {
      constructor(data) {
        super();
        this.enabled = false;
        this.waitBetweenTriggersMs = 0;
        this.debounceTriggersMs = 0;
        this.keepLinesAroundChunk = 0;
        this.preventTriggeringForFilesWithThisManyLines = 0;
        this.preventTriggeringWhenLints = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugConfigResponse_LinterStrategyV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugConfigResponse_LinterStrategyV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugConfigResponse_LinterStrategyV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugConfigResponse_LinterStrategyV2, a, b2);
      }
      static $() {
        return ["BugConfigResponse.LinterStrategyV2|1 enabled 8|2 wait_between_triggers_ms 1|3 debounce_triggers_ms 1|4 keep_lines_around_chunk 5|5 prevent_triggering_for_files_with_this_many_lines 5|6 prevent_triggering_when_lints 8"];
      }
    };
    BugConfigResponse_BugBotV1 = class _BugConfigResponse_BugBotV1 extends __protoMessage3157 {
      constructor(data) {
        super();
        this.enabled = false;
        this.isSubsidized = false;
        this.backgroundCallFrequencyMs = 0;
        this.killSwitch = false;
        this.showIntrusiveNotificationOnlyIfLastTimeWasMoreThanMsAgo = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugConfigResponse_BugBotV1().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugConfigResponse_BugBotV1().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugConfigResponse_BugBotV1().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugConfigResponse_BugBotV1, a, b2);
      }
      static $() {
        return ["BugConfigResponse.BugBotV1|1 enabled 8|2 is_subsidized 8|3 background_call_frequency_ms 5|4 kill_switch 8|5 show_intrusive_notification_only_if_last_time_was_more_than_ms_ago 1|6 background_diff_absolute_max_tokens 5?|7 background_diff_min_min_token_threshold 5?|8 background_diff_min_max_token_threshold 5?|9 background_diff_last_commit_less_than_this_many_ms_ago 1?|15 background_unified_context_lines 5?|16 background_diff_include_uncommitted 8?|10 default_diff_context_lines 5?|11 diff_absolute_max_tokens 5?|12 custom_instructions_max_char_length 5?|13 default_fallback_iterations 5?|14 threshold_for_expensive_run_modal_cents 5?|17 cheap_model_name 9?|18 cheap_absolute_max_tokens 5?|19 expensive_absolute_max_tokens 5?"];
      }
    };
  }
});
var __protoPackage167, __protoMessage3158, HeapProfileConfig, CpuProfileConfig, ProfileConfig, ProfileScheduleConfig, ProfileScheduleConfig_ScheduleConfig, ProfilingConfig;
var init_profiling_config_pb = __esm({
  "../proto/dist/generated/aiserver/v1/profiling_config_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage167 = "aiserver.v1.";
    __protoMessage3158 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage167;
      }
    };
    HeapProfileConfig = class _HeapProfileConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.samplingInterval = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeapProfileConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeapProfileConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeapProfileConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeapProfileConfig, a, b2);
      }
      static $() {
        return ["HeapProfileConfig|1 sampling_interval 5|2 include_objects_collected_by_major_gc 8?|3 include_objects_collected_by_minor_gc 8?"];
      }
    };
    CpuProfileConfig = class _CpuProfileConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.interval = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CpuProfileConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CpuProfileConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CpuProfileConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CpuProfileConfig, a, b2);
      }
      static $() {
        return ["CpuProfileConfig|1 interval 5"];
      }
    };
    ProfileConfig = class _ProfileConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProfileConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProfileConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProfileConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProfileConfig, a, b2);
      }
      static $() {
        return ["ProfileConfig|1 id 9|2 heap #0?|3 cpu #1?", HeapProfileConfig, CpuProfileConfig];
      }
    };
    ProfileScheduleConfig = class _ProfileScheduleConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.id = "";
        this.process = "";
        this.configId = "";
        this.activityTimeout = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProfileScheduleConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProfileScheduleConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProfileScheduleConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProfileScheduleConfig, a, b2);
      }
      static $() {
        return ["ProfileScheduleConfig|1 id 9|2 process 9|3 config_id 9|4 schedule #0|5 activity_timeout 5", ProfileScheduleConfig_ScheduleConfig];
      }
    };
    ProfileScheduleConfig_ScheduleConfig = class _ProfileScheduleConfig_ScheduleConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.interval = 0;
        this.duration = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProfileScheduleConfig_ScheduleConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProfileScheduleConfig_ScheduleConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProfileScheduleConfig_ScheduleConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProfileScheduleConfig_ScheduleConfig, a, b2);
      }
      static $() {
        return ["ProfileScheduleConfig.ScheduleConfig|1 interval 5|2 duration 5"];
      }
    };
    ProfilingConfig = class _ProfilingConfig extends __protoMessage3158 {
      constructor(data) {
        super();
        this.enabled = false;
        this.configs = [];
        this.schedules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProfilingConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProfilingConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProfilingConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProfilingConfig, a, b2);
      }
      static $() {
        return ["ProfilingConfig|1 enabled 8|2 configs #0*|3 schedules #1*", ProfileConfig, ProfileScheduleConfig];
      }
    };
  }
});
var __protoPackage168, __protoMessage3159, OnlineMetricsConfig;
var init_online_metrics_pb = __esm({
  "../proto/dist/generated/aiserver/v1/online_metrics_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage168 = "aiserver.v1.";
    __protoMessage3159 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage168;
      }
    };
    OnlineMetricsConfig = class _OnlineMetricsConfig extends __protoMessage3159 {
      constructor(data) {
        super();
        this.enabled = false;
        this.maxRequestsTracked = 0;
        this.maxRequestsTrackedMb = 0;
        this.maxRequestRetentionSeconds = 0;
        this.sendOriginalFileContentsForInitialSnapshot = false;
        this.sendFullAddedLinesInDiffChanges = false;
        this.numCommitsTracked = 0;
        this.timeIntervalsTrackedMinutes = [];
        this.tooBigFileSizeBytes = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OnlineMetricsConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OnlineMetricsConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OnlineMetricsConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OnlineMetricsConfig, a, b2);
      }
      static $() {
        return ["OnlineMetricsConfig|1 enabled 8|2 max_requests_tracked 5|3 max_requests_tracked_mb 5|4 max_request_retention_seconds 1|5 send_original_file_contents_for_initial_snapshot 8|6 send_full_added_lines_in_diff_changes 8|7 num_commits_tracked 5|8 time_intervals_tracked_minutes 5*|9 too_big_file_size_bytes 5"];
      }
    };
  }
});
var __protoPackage169, __protoMessage3160, ButtonType, DisplayMode, ClientUpdateLevel, ClientSurface, Http2Config, RetrievalKeepAliveConfig, BugbotPlanType, NewRepoFlowProbeInterpreter, NewRepoFlowFact, NewRepoFlowStepPresentation, NewRepoFlowPluginAuthTarget, InferenceProviderWarningTrigger, ModalDisplayConfig, InAppAd, AdHeader, AdContent, AdSection, AdButton, ClientVersionStatus, IndexingConfig, GitIndexingConfig, ClientTracingConfig, ChatConfig, MetricsConfig, BackgroundComposerConfig, AutoContextConfig, MemoryMonitorConfig, UpdateConfig, UpdateConfig_UpdateMode, PerformanceEventsConfig, InteractionConfig, AgentTelemetryConfig, TraceConfig, ModelMigration, FolderSizeLimit, RunTerminalServerConfig, AgentLayoutPolicy, TerminalTipConfig, OnboardingConfig, BugbotConfig, CodebaseTelemetryConfig, NewRepoFlowProbe, NewRepoFlowCondition, NewRepoFlowInstallPluginAction, NewRepoFlowSubmitFollowupAction, NewRepoFlowDismissAction, NewRepoFlowMcpAuthenticateAction, NewRepoFlowStepButton, NewRepoFlowStep, NewRepoFlowConfig, GetServerConfigResponse, GoogleWorkspaceMcpOAuthClient, InferenceProviderWarning, AgentUrlConfig;