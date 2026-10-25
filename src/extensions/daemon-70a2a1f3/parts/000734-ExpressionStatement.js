AdminListTeamNamedAgentsRequest = class _AdminListTeamNamedAgentsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListTeamNamedAgentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListTeamNamedAgentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListTeamNamedAgentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListTeamNamedAgentsRequest, a, b2);
      }
      static $() {
        return ["AdminListTeamNamedAgentsRequest|1 team_id 5"];
      }
    };
    AdminNamedAgentSession = class _AdminNamedAgentSession extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.sessionKey = "";
        this.sessionKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminNamedAgentSession().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminNamedAgentSession().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminNamedAgentSession().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminNamedAgentSession, a, b2);
      }
      static $() {
        return ["AdminNamedAgentSession|1 bc_id 9|2 session_key 9|3 session_kind 9"];
      }
    };
    AdminNamedAgent = class _AdminNamedAgent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.createdAt = "";
        this.updatedAt = "";
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminNamedAgent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminNamedAgent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminNamedAgent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminNamedAgent, a, b2);
      }
      static $() {
        return ["AdminNamedAgent|1 named_agent_id 9|2 name 9?|3 profile_picture_url 9?|4 owning_user 5?|5 owning_team 5?|6 created_at 9|7 updated_at 9|8 sessions #0*", AdminNamedAgentSession];
      }
    };
    AdminListTeamNamedAgentsResponse = class _AdminListTeamNamedAgentsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListTeamNamedAgentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListTeamNamedAgentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListTeamNamedAgentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListTeamNamedAgentsResponse, a, b2);
      }
      static $() {
        return ["AdminListTeamNamedAgentsResponse|1 named_agents #0*", AdminNamedAgent];
      }
    };
    AdminDeleteNamedAgentRequest = class _AdminDeleteNamedAgentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminDeleteNamedAgentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminDeleteNamedAgentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminDeleteNamedAgentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminDeleteNamedAgentRequest, a, b2);
      }
      static $() {
        return ["AdminDeleteNamedAgentRequest|1 named_agent_id 9|2 team_id 5"];
      }
    };
    AdminDeleteNamedAgentResponse = class _AdminDeleteNamedAgentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deletedBcIds = [];
        this.failedBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminDeleteNamedAgentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminDeleteNamedAgentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminDeleteNamedAgentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminDeleteNamedAgentResponse, a, b2);
      }
      static $() {
        return ["AdminDeleteNamedAgentResponse|1 deleted_bc_ids 9*|2 failed_bc_ids 9*"];
      }
    };
    GetCloudAgentMemoryDbLogsRequest = class _GetCloudAgentMemoryDbLogsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentMemoryDbLogsRequest, a, b2);
      }
      static $() {
        return ["GetCloudAgentMemoryDbLogsRequest|1 bc_id 9|2 worker_index 13?|3 limit 5?"];
      }
    };
    GetCloudAgentMemoryDbLogsResponse = class _GetCloudAgentMemoryDbLogsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.entries = [];
        this.truncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentMemoryDbLogsResponse, a, b2);
      }
      static $() {
        return ["GetCloudAgentMemoryDbLogsResponse|1 entries #0*|2 truncated 8", CloudAgentMemoryDbLogEntry];
      }
    };
    CloudAgentMemoryDbLogEntry = class _CloudAgentMemoryDbLogEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.source = CloudAgentMemoryDbLogSource.UNSPECIFIED;
        this.log = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentMemoryDbLogEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentMemoryDbLogEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentMemoryDbLogEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentMemoryDbLogEntry, a, b2);
      }
      static $() {
        return ["CloudAgentMemoryDbLogEntry|2 source #0|3 worker_index 13?|4 event #1 log|5 waterfall_update #2 log", CloudAgentMemoryDbLogSource, PodEvent, WaterfallUpdate];
      }
    };
    CreateAgentShareRequest = class _CreateAgentShareRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentShareRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentShareRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentShareRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentShareRequest, a, b2);
      }
      static $() {
        return ["CreateAgentShareRequest|1 bc_id 9"];
      }
    };
    CreateAgentShareResponse = class _CreateAgentShareResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentShareResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentShareResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentShareResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentShareResponse, a, b2);
      }
      static $() {
        return ["CreateAgentShareResponse|1 share_id 9|2 share_url 9"];
      }
    };
    GetAgentSharePreviewRequest = class _GetAgentSharePreviewRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentSharePreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentSharePreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentSharePreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentSharePreviewRequest, a, b2);
      }
      static $() {
        return ["GetAgentSharePreviewRequest|1 share_id 9|2 include_preview_image 8?"];
      }
    };
    GetAgentSharePreviewResponse = class _GetAgentSharePreviewResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.shareId = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentSharePreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentSharePreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentSharePreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentSharePreviewResponse, a, b2);
      }
      static $() {
        return ["GetAgentSharePreviewResponse|1 share_id 9|2 bc_id 9|3 name 9?|4 summary 9?|5 status 9?|6 error_message 9?|7 repo_url 9?|8 branch_name 9?|9 artifact_image_url 9?|10 preview_image_png 12?"];
      }
    };
    ListPrivateWorkersRequest = class _ListPrivateWorkersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.statusFilter = PrivateWorkerStatusFilter.UNSPECIFIED;
        this.pageSize = 0;
        this.listScope = PrivateWorkerListScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrivateWorkersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrivateWorkersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrivateWorkersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkersRequest, a, b2);
      }
      static $() {
        return ["ListPrivateWorkersRequest|1 status_filter #0|2 page_size 5|3 page_token 9?|4 list_scope #1", PrivateWorkerStatusFilter, PrivateWorkerListScope];
      }
    };
    ListPrivateWorkersResponse = class _ListPrivateWorkersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workers = [];
        this.nextPageToken = "";
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrivateWorkersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrivateWorkersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrivateWorkersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkersResponse, a, b2);
      }
      static $() {
        return ["ListPrivateWorkersResponse|1 workers #0*|2 next_page_token 9|3 total_count 5", PrivateWorker];
      }
    };
    AdminListUserPrivateWorkersRequest = class _AdminListUserPrivateWorkersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListUserPrivateWorkersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListUserPrivateWorkersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListUserPrivateWorkersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListUserPrivateWorkersRequest, a, b2);
      }
      static $() {
        return ["AdminListUserPrivateWorkersRequest|1 auth_id 9?|2 user_id 5?|3 email 9?"];
      }
    };
    AdminListUserPrivateWorkersResponse = class _AdminListUserPrivateWorkersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.userId = 0;
        this.authId = "";
        this.email = "";
        this.teamIds = [];
        this.privateWorkers = [];
        this.remoteControlEnabled = false;
        this.teamRemoteControlAllowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListUserPrivateWorkersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListUserPrivateWorkersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListUserPrivateWorkersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListUserPrivateWorkersResponse, a, b2);
      }
      static $() {
        return ["AdminListUserPrivateWorkersResponse|1 user_id 5|2 auth_id 9|3 email 9|4 team_ids 5*|5 private_workers #0*|7 remote_control_enabled 8|8 team_remote_control_allowed 8", PrivateWorker];
      }
    };
    AdminKillBackgroundComposerRequest = class _AdminKillBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.expectedOwningUserId = 0;
        this.operatorEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminKillBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminKillBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminKillBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminKillBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["AdminKillBackgroundComposerRequest|1 bc_id 9|2 expected_owning_user_id 5|3 operator_email 9"];
      }
    };
    AdminKillBackgroundComposerResponse = class _AdminKillBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.signalOutcome = AdminKillBackgroundComposerSignalOutcome.UNSPECIFIED;
        this.workerReleaseSucceeded = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminKillBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminKillBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminKillBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminKillBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["AdminKillBackgroundComposerResponse|1 signal_outcome #0|2 worker_release_succeeded 8", AdminKillBackgroundComposerSignalOutcome];
      }
    };
    AdminSettleInteractionRequest = class _AdminSettleInteractionRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.interactionId = "";
        this.state = OpenInteractionState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminSettleInteractionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminSettleInteractionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminSettleInteractionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminSettleInteractionRequest, a, b2);
      }
      static $() {
        return ["AdminSettleInteractionRequest|1 bc_id 9|2 interaction_id 9|3 state #0", OpenInteractionState];
      }
    };
    AdminSettleInteractionResponse = class _AdminSettleInteractionResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminSettleInteractionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminSettleInteractionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminSettleInteractionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminSettleInteractionResponse, a, b2);
      }
      static $() {
        return ["AdminSettleInteractionResponse"];
      }
    };
    AdminUnparkFollowupsRequest = class _AdminUnparkFollowupsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminUnparkFollowupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminUnparkFollowupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminUnparkFollowupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminUnparkFollowupsRequest, a, b2);
      }
      static $() {
        return ["AdminUnparkFollowupsRequest|1 bc_id 9"];
      }
    };
    AdminUnparkFollowupsResponse = class _AdminUnparkFollowupsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminUnparkFollowupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminUnparkFollowupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminUnparkFollowupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminUnparkFollowupsResponse, a, b2);
      }
      static $() {
        return ["AdminUnparkFollowupsResponse"];
      }
    };
    AdminActiveBackgroundComposer = class _AdminActiveBackgroundComposer extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAt = "";
        this.source = "";
        this.workflowStatus = "";
        this.executionEnvironment = AdminActiveBackgroundComposerExecutionEnvironment.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminActiveBackgroundComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminActiveBackgroundComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminActiveBackgroundComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminActiveBackgroundComposer, a, b2);
      }
      static $() {
        return ["AdminActiveBackgroundComposer|1 bc_id 9|2 created_at 9|3 source 9|4 workflow_status 9|5 execution_environment #0|6 parent_bc_id 9?", AdminActiveBackgroundComposerExecutionEnvironment];
      }
    };
    AdminListActiveBackgroundComposersRequest = class _AdminListActiveBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.expectedOwningUserId = 0;
        this.pageSize = 0;
        this.pageToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListActiveBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListActiveBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListActiveBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListActiveBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["AdminListActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 page_size 5|3 page_token 9"];
      }
    };
    AdminListActiveBackgroundComposersResponse = class _AdminListActiveBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.agents = [];
        this.nextPageToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminListActiveBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminListActiveBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminListActiveBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListActiveBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["AdminListActiveBackgroundComposersResponse|1 agents #0*|2 next_page_token 9", AdminActiveBackgroundComposer];
      }
    };
    AdminKillAllActiveBackgroundComposersRequest = class _AdminKillAllActiveBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.expectedOwningUserId = 0;
        this.operatorEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminKillAllActiveBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminKillAllActiveBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminKillAllActiveBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminKillAllActiveBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposersRequest|1 expected_owning_user_id 5|2 operator_email 9"];
      }
    };
    AdminKillAllActiveBackgroundComposerFailure = class _AdminKillAllActiveBackgroundComposerFailure extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminKillAllActiveBackgroundComposerFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminKillAllActiveBackgroundComposerFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminKillAllActiveBackgroundComposerFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminKillAllActiveBackgroundComposerFailure, a, b2);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposerFailure|1 bc_id 9|2 message 9"];
      }
    };
    AdminKillAllActiveBackgroundComposersResponse = class _AdminKillAllActiveBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.matchedCount = 0;
        this.killedCount = 0;
        this.alreadyKilledCount = 0;
        this.partialCleanupCount = 0;
        this.failures = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminKillAllActiveBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminKillAllActiveBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminKillAllActiveBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminKillAllActiveBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["AdminKillAllActiveBackgroundComposersResponse|1 matched_count 5|2 killed_count 5|3 already_killed_count 5|4 partial_cleanup_count 5|5 failures #0*", AdminKillAllActiveBackgroundComposerFailure];
      }
    };
    ListPendingPrivateWorkerRequestsRequest = class _ListPendingPrivateWorkerRequestsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.pageSize = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingPrivateWorkerRequestsRequest, a, b2);
      }
      static $() {
        return ["ListPendingPrivateWorkerRequestsRequest|1 page_size 5|2 page_token 9?|3 repository 9?|4 pool 9?"];
      }
    };
    ListPendingPrivateWorkerRequestsResponse = class _ListPendingPrivateWorkerRequestsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.requests = [];
        this.nextPageToken = "";
        this.totalCount = 0;
        this.streamCursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingPrivateWorkerRequestsResponse, a, b2);
      }
      static $() {
        return ["ListPendingPrivateWorkerRequestsResponse|1 requests #0*|2 next_page_token 9|3 total_count 5|4 stream_cursor 9", PendingPrivateWorkerRequest];
      }
    };
    PendingPrivateWorkerRequest = class _PendingPrivateWorkerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.userId = 0;
        this.labels = [];
        this.createdAtMs = 0;
        this.repoUrls = [];
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PendingPrivateWorkerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PendingPrivateWorkerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PendingPrivateWorkerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingPrivateWorkerRequest, a, b2);
      }
      static $() {
        return ["PendingPrivateWorkerRequest|1 bc_id 9|2 user_id 5|3 service_account_id 9?|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 labels #0*|8 created_at_ms 1|9 user_email 9?|10 repo_urls 9*|11 claimed_worker_id 9?|12 wake_timeout_ms 1?|13 repos #1*", PrivateWorkerLabel, PrivateWorkerRequestRepo];
      }
    };
    PrivateWorkerRequestRepo = class _PrivateWorkerRequestRepo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.primary = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerRequestRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerRequestRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerRequestRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerRequestRepo, a, b2);
      }
      static $() {
        return ["PrivateWorkerRequestRepo|1 repo_url 9|2 ref 9?|3 primary 8"];
      }
    };
    StreamPendingPrivateWorkerRequestsRequest = class _StreamPendingPrivateWorkerRequestsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPendingPrivateWorkerRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPendingPrivateWorkerRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPendingPrivateWorkerRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPendingPrivateWorkerRequestsRequest, a, b2);
      }
      static $() {
        return ["StreamPendingPrivateWorkerRequestsRequest|1 repository 9?|2 cursor 9?|3 pool 9?"];
      }
    };
    StreamPendingPrivateWorkerRequestsResponse = class _StreamPendingPrivateWorkerRequestsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.type = PendingPrivateWorkerRequestEventType.UNSPECIFIED;
        this.cursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPendingPrivateWorkerRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPendingPrivateWorkerRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPendingPrivateWorkerRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPendingPrivateWorkerRequestsResponse, a, b2);
      }
      static $() {
        return ["StreamPendingPrivateWorkerRequestsResponse|1 type #0|2 request #1|3 cursor 9", PendingPrivateWorkerRequestEventType, PendingPrivateWorkerRequest];
      }
    };
    ClaimPendingPrivateWorkerRequestRequest = class _ClaimPendingPrivateWorkerRequestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimPendingPrivateWorkerRequestRequest, a, b2);
      }
      static $() {
        return ["ClaimPendingPrivateWorkerRequestRequest|1 bc_id 9|2 worker_id 9"];
      }
    };
    ClaimPendingPrivateWorkerRequestResponse = class _ClaimPendingPrivateWorkerRequestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimPendingPrivateWorkerRequestResponse, a, b2);
      }
      static $() {
        return ["ClaimPendingPrivateWorkerRequestResponse|1 bc_id 9|2 worker_id 9"];
      }
    };