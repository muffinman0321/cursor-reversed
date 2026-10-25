"use strict";

    init_esm2();
    init_utils_pb2();
    init_privacy_mode_pb();
    init_pod_pb();
    init_pod_event_pb();
    init_snapshot_pb();
    init_composer_pb();
    init_cloud_agent_scope_pb();
    init_cloud_agent_source_pb();
    init_requested_model_pb();
    init_agent_pb();
    init_chat_pb();
    init_aiserver_pb();
    init_agent_skills_pb();
    init_subagents_pb();
    init_agent_store_pb();
    init_system_prompt_pb();
    init_waterfall_update_pb();
    init_ask_question_tool_pb();
    init_tools_pb();
    init_repository_pb();
    init_blob_pb();
    init_selected_context_pb();
    init_common_pb();
    init_dashboard_pb();
    init_scm_pb();
    init_agent_startup_trace_pb();
    init_compact();
    __protoPackage155 = "aiserver.v1.";
    __protoMessage3146 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage155;
      }
    };
    ManagerSpawnKind = enumType2(proto3, __protoPackage155, "ManagerSpawnKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "ADOPTED"], [3, "CREATED_SAME_VM"]], 1);
    ProjectNotJoinableReason = enumType2(proto3, __protoPackage155, "ProjectNotJoinableReason", [[0, "UNSPECIFIED"], [1, "CALLER_IS_OWNER"], [2, "CALLER_NOT_A_PERSON"], [3, "NOT_PERSON_OWNED"], [4, "NO_FOLLOWUP_ACCESS"], [5, "OWNER_GATE_OFF"], [6, "ARCHIVED"], [7, "SELF_HOSTED"], [8, "PRIVACY_MODE"], [9, "UNSUPPORTED_REPOSITORY"], [10, "FULL"], [11, "CHECK_FAILED"]], 1);
    BackgroundComposerUpdateKind = enumType2(proto3, __protoPackage155, "BackgroundComposerUpdateKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "STATUS_CHANGED"], [3, "ARCHIVED"], [4, "UNARCHIVED"], [5, "METADATA_CHANGED"], [6, "MEMBERSHIP_CHANGED"], [7, "VISIBILITY_CHANGED"], [8, "DELETED"], [9, "SUBSCRIPTIONS_CHANGED"], [10, "APPROVAL_CHANGED"], [11, "MACHINE_PRESSURE_CHANGED"], [12, "READ_CURSOR_ADVANCED"], [13, "UNREAD_CHANGED"], [14, "TRACKED_TASKS_CHANGED"]], 1);
    BackgroundComposerMachinePressure = enumType2(proto3, __protoPackage155, "BackgroundComposerMachinePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1);
    BackgroundComposerApprovalState = enumType2(proto3, __protoPackage155, "BackgroundComposerApprovalState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "APPROVED"], [3, "DENIED"], [4, "EXPIRED"], [5, "CANCELLED"]], 1);
    BackgroundComposerApprovalKind = enumType2(proto3, __protoPackage155, "BackgroundComposerApprovalKind", [[0, "UNSPECIFIED"], [1, "ORIGIN_CONTENTS_WRITE"], [2, "MCP_TOOL"]], 1);
    WakeBackgroundComposerReason = enumType2(proto3, __protoPackage155, "WakeBackgroundComposerReason", [[0, "UNSPECIFIED"], [1, "FOLLOWUP_COMPOSE"]], 1);
    BackgroundComposerStatus = enumType2(proto3, __protoPackage155, "BackgroundComposerStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "CREATING"], [5, "EXPIRED"]], 1);
    CloudAgentWorkflowStatus = enumType2(proto3, __protoPackage155, "CloudAgentWorkflowStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "IDLE"], [3, "ERROR"], [4, "ARCHIVED"], [5, "EXPIRED"], [6, "NOT_YET_STARTED"], [7, "WAITING_FOR_BACKGROUND_WORK"]], 1);
    BackgroundComposerSource = enumType2(proto3, __protoPackage155, "BackgroundComposerSource", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "SLACK"], [3, "WEBSITE"], [4, "LINEAR"], [5, "IOS_APP"], [6, "API"], [7, "GITHUB"], [8, "CLI"], [9, "GITHUB_CI_AUTOFIX"], [10, "GITLAB"], [11, "ENVIRONMENT_SETUP_WEB"], [12, "GRIND_WEB"], [13, "BUGBOT_AUTOFIX"], [14, "AUTOMATIONS"], [15, "GRAPHITE_CHAT_WEB"], [16, "GLASS"], [17, "GRAPHITE_FULL_SELF_DRIVING"], [18, "TEAMS"], [19, "LOCAL"], [20, "JIRA"], [21, "SDK"], [22, "FULL_SELF_DRIVING"], [23, "QABOT_FRONTEND"], [24, "AS_SUBAGENT_FROM_LOCAL"], [25, "ENVIRONMENT_SETUP_GLASS"], [26, "SAND_CODING_SUBAGENT"], [27, "BITBUCKET"], [28, "CLOUD_META_AGENT"], [29, "AS_SUBAGENT_FROM_CLOUD"], [30, "ENVIRONMENT_SETUP_ONBOARDING_AUTO"], [31, "ORIGIN"], [32, "AS_SIDE_CHAT_FROM_CLOUD"], [33, "GROK_BOT"], [34, "CLOUD_ONBOARDING_WEB"], [35, "CHANGE_MONITOR_ONBOARDING_WEB"], [36, "MAIN_BOT"]], 1);
    OwnerType = enumType2(proto3, __protoPackage155, "OwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "SERVICE_ACCOUNT"]], 1);
    CloudAgentDashboardRunStatus = enumType2(proto3, __protoPackage155, "CloudAgentDashboardRunStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "INSTALL_FAILED"]], 1);
    CloudAgentDashboardRunSortField = enumType2(proto3, __protoPackage155, "CloudAgentDashboardRunSortField", [[0, "UNSPECIFIED"], [1, "CREATED_AT"]], 1);
    CloudAgentDashboardRunSortDirection = enumType2(proto3, __protoPackage155, "CloudAgentDashboardRunSortDirection", [[0, "UNSPECIFIED"], [1, "DESC"], [2, "ASC"]], 1);
    CloudAgentRunEventCategory = enumType2(proto3, __protoPackage155, "CloudAgentRunEventCategory", [[0, "UNSPECIFIED"], [1, "BUILD"], [2, "AGENT_SETUP"], [3, "AGENT_RUN"]], 1);
    CloudAgentRunEventLogLevel = enumType2(proto3, __protoPackage155, "CloudAgentRunEventLogLevel", [[0, "UNSPECIFIED"], [1, "INFO"], [2, "WARN"], [3, "ERROR"]], 1);
    PRStatus = enumType2(proto3, __protoPackage155, "PRStatus", [[0, "PR_STATUS_UNSPECIFIED"], [1, "PR_STATUS_OPEN"], [2, "PR_STATUS_DRAFT"], [3, "PR_STATUS_MERGED"], [4, "PR_STATUS_CLOSED"]]);
    CloudSubagentParentAgentType = enumType2(proto3, __protoPackage155, "CloudSubagentParentAgentType", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1);
    CloudSubagentParentSpawnKind = enumType2(proto3, __protoPackage155, "CloudSubagentParentSpawnKind", [[0, "UNSPECIFIED"], [1, "TASK"], [2, "EVENT_SUBSCRIPTION"], [3, "ADOPTED"]], 1);
    EnsembleStatus = enumType2(proto3, __protoPackage155, "EnsembleStatus", [[0, "UNSPECIFIED"], [1, "PARENT"], [2, "CHILD"]], 1);
    StartTargetSelection = enumType2(proto3, __protoPackage155, "StartTargetSelection", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT"], [2, "REPOS"], [3, "EXISTING_AGENT"]], 1);
    MainBotImplementation = enumType2(proto3, __protoPackage155, "MainBotImplementation", [[0, "UNSPECIFIED"], [1, "BOT_HARNESS"], [2, "PROJECT_HARNESS"]], 1);
    ForkBackgroundComposerMode = enumType2(proto3, __protoPackage155, "ForkBackgroundComposerMode", [[0, "UNSPECIFIED"], [1, "CONVERSATION"], [2, "POD"]], 1);
    StreamConversationPurpose = enumType2(proto3, __protoPackage155, "StreamConversationPurpose", [[0, "UNSPECIFIED"], [1, "LIVE"], [2, "PREWARM"]], 1);
    StreamConversationView = enumType2(proto3, __protoPackage155, "StreamConversationView", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "HEADER_ONLY"]], 1);
    PlanFollowupType = enumType2(proto3, __protoPackage155, "PlanFollowupType", [[0, "UNSPECIFIED"], [1, "PLAN"], [2, "EXECUTE"]], 1);
    CloudAgentTimingEventType = enumType2(proto3, __protoPackage155, "CloudAgentTimingEventType", [[0, "UNSPECIFIED"], [1, "REQUEST_RECEIVED"], [2, "PREWARMED_POD_RECEIVED"], [3, "POD_REQUESTED"], [4, "POD_READY"], [5, "FIRST_TOKEN"], [6, "STALE_SNAPSHOT_USED"]], 1);
    BackgroundComposerDesktopLeaseAction = enumType2(proto3, __protoPackage155, "BackgroundComposerDesktopLeaseAction", [[0, "UNSPECIFIED"], [1, "ACQUIRE"], [2, "RELEASE"]], 1);
    GithubAccessErrorType = enumType2(proto3, __protoPackage155, "GithubAccessErrorType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "NO_AUTH_TOKEN"], [3, "APP_NOT_INSTALLED"], [4, "USER_NO_ACCESS"], [5, "APP_INSUFFICIENT_PERMS"], [6, "PUBLIC_REPO"]], 1);
    EnvironmentWriteSource = enumType2(proto3, __protoPackage155, "EnvironmentWriteSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD"], [2, "SETUP_FLOW"], [3, "SDK_V1"], [4, "RESTORE"], [5, "PUBLIC_API"]], 1);
    EnvironmentType = enumType2(proto3, __protoPackage155, "EnvironmentType", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
    LogicalEnvironmentScope = enumType2(proto3, __protoPackage155, "LogicalEnvironmentScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"], [3, "REPOSITORY"]], 1);
    EnvironmentIneligibilityReason = enumType2(proto3, __protoPackage155, "EnvironmentIneligibilityReason", [[0, "UNSPECIFIED"], [1, "GITHUB_REPO_REVERSE_MIRRORED"]], 1);
    EnvironmentBuildRowStatus = enumType2(proto3, __protoPackage155, "EnvironmentBuildRowStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "CANCELLED"], [5, "SKIPPED"]], 1);
    EnvironmentBuildRowTriggerType = enumType2(proto3, __protoPackage155, "EnvironmentBuildRowTriggerType", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "RECURRING"], [3, "CONFIG_CHANGE"]], 1);
    EnvironmentBuildRowSource = enumType2(proto3, __protoPackage155, "EnvironmentBuildRowSource", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WEBSITE"], [3, "API"], [4, "AGENT"]], 1);
    EnvironmentBuildRowFailureType = enumType2(proto3, __protoPackage155, "EnvironmentBuildRowFailureType", [[0, "UNSPECIFIED"], [1, "INSTALL_FAILED"], [2, "TERMINAL_FAILURE"]], 1);
    EnvironmentBuildSnapshotReapState = enumType2(proto3, __protoPackage155, "EnvironmentBuildSnapshotReapState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "REAP_REQUESTED"], [3, "DELETED"]], 1);
    MultiRepoEnvironmentReusePolicy = enumType2(proto3, __protoPackage155, "MultiRepoEnvironmentReusePolicy", [[0, "UNSPECIFIED"], [1, "SAME_SCOPE_ONLY"], [2, "ALLOW_TEAM_NAMED_FOR_PERSONAL"]], 1);
    EnvironmentVersionSourceKind = enumType2(proto3, __protoPackage155, "EnvironmentVersionSourceKind", [[0, "UNSPECIFIED"], [1, "REPO_FILE"], [2, "DATABASE_USER"], [3, "DATABASE_TEAM"], [4, "REQUEST_OVERRIDE"]], 1);
    EnvironmentUpdateEventKind = enumType2(proto3, __protoPackage155, "EnvironmentUpdateEventKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "DELETED"], [4, "FORWARD_FILLED"]], 1);
    AutoCreatePrSetting = enumType2(proto3, __protoPackage155, "AutoCreatePrSetting", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1);
    BackgroundComposerQuickActionExecutionMode = enumType2(proto3, __protoPackage155, "BackgroundComposerQuickActionExecutionMode", [[0, "UNSPECIFIED"], [1, "SUBAGENT"], [2, "PARENT_AGENT"]], 1);
    BackgroundComposerQuickActionSubagentTemplateScope = enumType2(proto3, __protoPackage155, "BackgroundComposerQuickActionSubagentTemplateScope", [[0, "UNSPECIFIED"], [1, "BUILTIN"], [2, "USER"], [3, "TEAM"]], 1);
    BackgroundComposerQuickActionSubagentTemplateOperation = enumType2(proto3, __protoPackage155, "BackgroundComposerQuickActionSubagentTemplateOperation", [[0, "UNSPECIFIED"], [1, "CREATE"], [2, "UPDATE"], [3, "DELETE"]], 1);
    PRDeploymentState = enumType2(proto3, __protoPackage155, "PRDeploymentState", [[0, "PR_DEPLOYMENT_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATE_ACTIVE"], [11, "PR_DEPLOYMENT_STATE_ABANDONED"], [12, "PR_DEPLOYMENT_STATE_DESTROYED"], [13, "PR_DEPLOYMENT_STATE_BLOCKED"], [14, "PR_DEPLOYMENT_STATE_CANCELED"]]);
    PRDeploymentStatusState = enumType2(proto3, __protoPackage155, "PRDeploymentStatusState", [[0, "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATUS_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATUS_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATUS_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATUS_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATUS_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATUS_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATUS_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATUS_STATE_BLOCKED"], [11, "PR_DEPLOYMENT_STATUS_STATE_CANCELED"]]);
    PushPlatform = enumType2(proto3, __protoPackage155, "PushPlatform", [[0, "UNSPECIFIED"], [1, "IOS"], [2, "ANDROID"], [3, "WEB"]], 1);
    OriginAgentApprovalResolution = enumType2(proto3, __protoPackage155, "OriginAgentApprovalResolution", [[0, "UNSPECIFIED"], [1, "APPROVED"], [2, "DENIED"]], 1);
    BackgroundComposerAccessDenialReason = enumType2(proto3, __protoPackage155, "BackgroundComposerAccessDenialReason", [[0, "UNSPECIFIED"], [1, "OTHER_OWNER"], [2, "TEAM_POLICY"]], 1);
    StartingMessageType = enumType2(proto3, __protoPackage155, "StartingMessageType", [[0, "UNSPECIFIED"], [1, "USER_MESSAGE"], [2, "PLAN_START"], [3, "PLAN_EXECUTE"]], 1);
    CarriedRequestContextSource = enumType2(proto3, __protoPackage155, "CarriedRequestContextSource", [[0, "UNSPECIFIED"], [1, "TURN_PERSIST"], [2, "POST_JOIN_RECOMPUTE"], [3, "POST_TURN_RECOMPUTE"], [4, "STEP0_LIVE"], [5, "STEP0_BAKE_OVERLAY"], [6, "TURN_DONE_RECOMPUTE"], [7, "STEP0_CARRIED_STALE_MCP"]], 1);
    OpenInteractionState = enumType2(proto3, __protoPackage155, "OpenInteractionState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "ANSWERED"], [3, "SKIPPED"], [4, "RETRACTED"], [5, "SUPERSEDED"], [6, "EXPIRED"]], 1);
    CloudAgentStartupWarningType = enumType2(proto3, __protoPackage155, "CloudAgentStartupWarningType", [[0, "UNSPECIFIED"], [1, "SNAPSHOT_EXPIRED"], [2, "SNAPSHOT_INVALID"], [3, "SNAPSHOT_NOT_FOUND_OR_NO_ACCESS"], [4, "SNAPSHOT_COPY_FAILED"], [5, "POD_CREATE_FAILED_AFTER_TURN"]], 1);
    ModelRoutingLoadTestCancelOutcome = enumType2(proto3, __protoPackage155, "ModelRoutingLoadTestCancelOutcome", [[0, "UNSPECIFIED"], [1, "CANCEL_REQUESTED"], [2, "NOT_FOUND"], [3, "ALREADY_CLOSED"]], 1);
    CloudAgentMemoryDbLogSource = enumType2(proto3, __protoPackage155, "CloudAgentMemoryDbLogSource", [[0, "UNSPECIFIED"], [1, "DOCKER_BUILD"], [2, "SETUP"]], 1);
    PrivateWorkerListScope = enumType2(proto3, __protoPackage155, "PrivateWorkerListScope", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "TEAM_POOL"], [3, "PERSONAL"]], 1);
    AdminKillBackgroundComposerSignalOutcome = enumType2(proto3, __protoPackage155, "AdminKillBackgroundComposerSignalOutcome", [[0, "UNSPECIFIED"], [1, "DELIVERED"], [2, "NOT_RUNNING"], [3, "FAILED"]], 1);
    AdminActiveBackgroundComposerExecutionEnvironment = enumType2(proto3, __protoPackage155, "AdminActiveBackgroundComposerExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "CURSOR_CLOUD"], [2, "SELF_HOSTED_PRIVATE_WORKER"]], 1);
    PendingPrivateWorkerRequestEventType = enumType2(proto3, __protoPackage155, "PendingPrivateWorkerRequestEventType", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "CLAIMED"], [3, "EXPIRED"], [4, "HEARTBEAT"], [5, "CLAIMED_OFFLINE"]], 1);
    PrivateWorkerPoolScope = enumType2(proto3, __protoPackage155, "PrivateWorkerPoolScope", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"]], 1);
    PrivateWorkerStatusFilter = enumType2(proto3, __protoPackage155, "PrivateWorkerStatusFilter", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "IN_USE"], [3, "IDLE"]], 1);
    WriteCanvasFailReason2 = enumType2(proto3, __protoPackage155, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"], [7, "CONFLICT"]], 1);
    ReadCanvasFailReason2 = enumType2(proto3, __protoPackage155, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"]], 1);
    PromptUploadCompletionStatus = enumType2(proto3, __protoPackage155, "PromptUploadCompletionStatus", [[0, "UNSPECIFIED"], [1, "COMPLETED"], [2, "NOT_FOUND"], [3, "NO_PARTS"], [5, "INVALID_PARTS"], [4, "SIZE_MISMATCH"]], 1);
    KeyringScope = enumType2(proto3, __protoPackage155, "KeyringScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
    KeyringListMode = enumType2(proto3, __protoPackage155, "KeyringListMode", [[0, "UNSPECIFIED"], [1, "MANAGE"], [2, "ATTACH"], [3, "ANY_ACCESS"]], 1);
    KeyringPrincipalType = enumType2(proto3, __protoPackage155, "KeyringPrincipalType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "GROUP"]], 1);
    KeyringAccessLevel = enumType2(proto3, __protoPackage155, "KeyringAccessLevel", [[0, "UNSPECIFIED"], [1, "ATTACH"], [2, "MANAGE"]], 1);
    UpdateBackgroundComposerEnvironmentRequest = class _UpdateBackgroundComposerEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.replace = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerEnvironmentRequest, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerEnvironmentRequest|1 bc_id 9|2 replace 8"];
      }
    };
    UpdateBackgroundComposerEnvironmentResponse = class _UpdateBackgroundComposerEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.applied = 0;
        this.removed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerEnvironmentResponse, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerEnvironmentResponse|1 applied 13|2 removed 13"];
      }
    };
    GetOptimizedDiffDetailsRequest = class _GetOptimizedDiffDetailsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.excludeBeforeAfterDiffs = false;
        this.committedOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOptimizedDiffDetailsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOptimizedDiffDetailsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOptimizedDiffDetailsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsRequest, a, b2);
      }
      static $() {
        return ["GetOptimizedDiffDetailsRequest|1 bc_id 9|2 exclude_before_after_diffs 8|3 committed_only 8|4 branch_name 9?|5 repo_url 9?"];
      }
    };
    GetOptimizedDiffDetailsResponse = class _GetOptimizedDiffDetailsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.submoduleDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOptimizedDiffDetailsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOptimizedDiffDetailsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOptimizedDiffDetailsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsResponse, a, b2);
      }
      static $() {
        return ["GetOptimizedDiffDetailsResponse|1 diff #0|2 submodule_diffs #1*", GitDiff, GetOptimizedDiffDetailsResponse_SubmoduleDiff];
      }
    };
    GetOptimizedDiffDetailsResponse_SubmoduleDiff = class _GetOptimizedDiffDetailsResponse_SubmoduleDiff extends __protoMessage3146 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.errored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsResponse_SubmoduleDiff, a, b2);
      }
      static $() {
        return ["GetOptimizedDiffDetailsResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", GitDiff];
      }
    };
    NotifyBackgroundComposerShownRequest = class _NotifyBackgroundComposerShownRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NotifyBackgroundComposerShownRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NotifyBackgroundComposerShownRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NotifyBackgroundComposerShownRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyBackgroundComposerShownRequest, a, b2);
      }
      static $() {
        return ["NotifyBackgroundComposerShownRequest|1 bc_id 9"];
      }
    };
    NotifyBackgroundComposerShownResponse = class _NotifyBackgroundComposerShownResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NotifyBackgroundComposerShownResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NotifyBackgroundComposerShownResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NotifyBackgroundComposerShownResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyBackgroundComposerShownResponse, a, b2);
      }
      static $() {
        return ["NotifyBackgroundComposerShownResponse"];
      }
    };
    RenameBackgroundComposerRequest = class _RenameBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.newName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["RenameBackgroundComposerRequest|1 bc_id 9|2 new_name 9"];
      }
    };
    RenameBackgroundComposerResponse = class _RenameBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["RenameBackgroundComposerResponse|1 name 9"];
      }
    };
    ProjectAppearance = class _ProjectAppearance extends __protoMessage3146 {
      constructor(data) {
        super();
        this.icon = "";
        this.colorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectAppearance().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectAppearance().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectAppearance().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectAppearance, a, b2);
      }
      static $() {
        return ["ProjectAppearance|1 icon 9|2 color_id 9"];
      }
    };
    ProjectMetadata = class _ProjectMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectMetadata, a, b2);
      }
      static $() {
        return ["ProjectMetadata|1 appearance #0?", ProjectAppearance];
      }
    };
    UpdateProjectAppearanceRequest = class _UpdateProjectAppearanceRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectAppearanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectAppearanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectAppearanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectAppearanceRequest, a, b2);
      }
      static $() {
        return ["UpdateProjectAppearanceRequest|1 bc_id 9|2 appearance #0", ProjectAppearance];
      }
    };
    UpdateProjectAppearanceResponse = class _UpdateProjectAppearanceResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectAppearanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectAppearanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectAppearanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectAppearanceResponse, a, b2);
      }
      static $() {
        return ["UpdateProjectAppearanceResponse|1 project_metadata #0", ProjectMetadata];
      }
    };
    StagedProject = class _StagedProject extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.name = "";
        this.description = "";
        this.repoUrl = "";
        this.createdAtMs = protoInt64.zero;
        this.instantCreateEligible = false;
        this.instantCreateIneligibleReason = StagedProject_InstantCreateIneligibleReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StagedProject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StagedProject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StagedProject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StagedProject, a, b2);
      }
      static $() {
        return ["StagedProject|1 bc_id 9|2 name 9|3 description 9|4 appearance #0|5 repo_url 9|6 environment_public_id 9?|7 environment_name 9?|8 created_at_ms 3|9 instant_create_eligible 8|10 instant_create_ineligible_reason #1", ProjectAppearance, StagedProject_InstantCreateIneligibleReason];
      }
    };
    StagedProject_InstantCreateIneligibleReason = enumType2(proto3, __protoPackage155, "StagedProject.InstantCreateIneligibleReason", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_NOT_USABLE"], [2, "REPO_NOT_IN_ENVIRONMENT"], [3, "ACCOUNT_CANNOT_START"], [4, "REPO_ACCESS_UNVERIFIED"], [5, "REPO_PROTECTED_SCOPE"]], 1);
    LocalChatEvidence = class _LocalChatEvidence extends __protoMessage3146 {
      constructor(data) {
        super();
        this.alias = "";
        this.title = "";
        this.branch = "";
        this.repoUrl = "";
        this.createdAtMs = protoInt64.zero;
        this.lastActiveAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalChatEvidence().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalChatEvidence().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalChatEvidence().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalChatEvidence, a, b2);
      }
      static $() {
        return ["LocalChatEvidence|1 alias 9|2 title 9|3 branch 9|4 repo_url 9|5 created_at_ms 3|6 last_active_at_ms 3|7 pr_url 9?|8 local_conversation_id 9?|9 cloud_lineage_bc_id 9?"];
      }
    };
    LocalEvidencePayload = class _LocalEvidencePayload extends __protoMessage3146 {
      constructor(data) {
        super();
        this.schemaVersion = 0;
        this.consent = LocalEvidencePayload_Consent.UNSPECIFIED;
        this.chats = [];
        this.eligibleCount = 0;
        this.droppedNotTopLevel = 0;
        this.droppedProjectLineage = 0;
        this.droppedCloudLineage = 0;
        this.droppedNoRemote = 0;
        this.droppedAmbiguousRepo = 0;
        this.droppedStale = 0;
        this.droppedUntitled = 0;
        this.clientFilterVersion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalEvidencePayload().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalEvidencePayload().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalEvidencePayload().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalEvidencePayload, a, b2);
      }
      static $() {
        return ["LocalEvidencePayload|1 schema_version 13|2 consent #0|3 chats #1*|4 eligible_count 13|5 dropped_not_top_level 13|6 dropped_project_lineage 13|7 dropped_cloud_lineage 13|8 dropped_no_remote 13|9 dropped_ambiguous_repo 13|10 dropped_stale 13|11 dropped_untitled 13|12 client_filter_version 9", LocalEvidencePayload_Consent, LocalChatEvidence];
      }
    };
    LocalEvidencePayload_Consent = enumType2(proto3, __protoPackage155, "LocalEvidencePayload.Consent", [[0, "UNSPECIFIED"], [1, "HEADERS_ONLY"]], 1);
    SeedStagedProjectsRequest = class _SeedStagedProjectsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.allowExistingProjects = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SeedStagedProjectsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SeedStagedProjectsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SeedStagedProjectsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SeedStagedProjectsRequest, a, b2);
      }
      static $() {
        return ["SeedStagedProjectsRequest|1 local_evidence #0|2 allow_existing_projects 8", LocalEvidencePayload];
      }
    };
    SeedStagedProjectsResponse = class _SeedStagedProjectsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = SeedStagedProjectsResponse_Outcome.UNSPECIFIED;
        this.stagedProjects = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SeedStagedProjectsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SeedStagedProjectsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SeedStagedProjectsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SeedStagedProjectsResponse, a, b2);
      }
      static $() {
        return ["SeedStagedProjectsResponse|1 outcome #0|2 staged_projects #1*", SeedStagedProjectsResponse_Outcome, StagedProject];
      }
    };
    SeedStagedProjectsResponse_Outcome = enumType2(proto3, __protoPackage155, "SeedStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "SEEDED"], [2, "ALREADY_SEEDED"], [3, "INELIGIBLE_GATE"], [4, "INELIGIBLE_PRIVACY"], [5, "INELIGIBLE_HAS_PROJECTS"], [6, "INELIGIBLE_NO_EVIDENCE"], [7, "INELIGIBLE_NO_SCM_CONNECTION"], [8, "INELIGIBLE_PLAN"]], 1);
    ListStagedProjectsRequest = class _ListStagedProjectsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListStagedProjectsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListStagedProjectsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListStagedProjectsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListStagedProjectsRequest, a, b2);
      }
      static $() {
        return ["ListStagedProjectsRequest"];
      }
    };
    ListStagedProjectsResponse = class _ListStagedProjectsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.stagedProjects = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListStagedProjectsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListStagedProjectsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListStagedProjectsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListStagedProjectsResponse, a, b2);
      }
      static $() {
        return ["ListStagedProjectsResponse|1 staged_projects #0*", StagedProject];
      }
    };
    DismissStagedProjectRequest = class _DismissStagedProjectRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DismissStagedProjectRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DismissStagedProjectRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DismissStagedProjectRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DismissStagedProjectRequest, a, b2);
      }
      static $() {
        return ["DismissStagedProjectRequest|1 bc_id 9"];
      }
    };