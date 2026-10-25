GetBackgroundComposerInfoResponse = class _GetBackgroundComposerInfoResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerInfoResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerInfoResponse|1 composer #0", DetailedBackgroundComposer];
      }
    };
    GetBackgroundComposerTimingsResponse = class _GetBackgroundComposerTimingsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.events = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerTimingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerTimingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerTimingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerTimingsResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerTimingsResponse|1 events #0*", CloudAgentTimingEvent];
      }
    };
    GetBackgroundComposerRepositoryInfoRequest = class _GetBackgroundComposerRepositoryInfoRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerRepositoryInfoRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerRepositoryInfoRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerRepositoryInfoResponse = class _GetBackgroundComposerRepositoryInfoResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerRepositoryInfoResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerRepositoryInfoResponse|1 repository_info #0|2 path_encryption_key 9?|3 query_only_repo_access #1", RepositoryInfo, QueryOnlyRepoAccess];
      }
    };
    GetMachineRequest = class _GetMachineRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.mintDesktopTicket = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMachineRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMachineRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMachineRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMachineRequest, a, b2);
      }
      static $() {
        return ["GetMachineRequest|1 bc_id 9|2 mint_desktop_ticket 8"];
      }
    };
    PodReference = class _PodReference extends __protoMessage3146 {
      constructor(data) {
        super();
        this.podId = "";
        this.tenantId = "";
        this.networkToken = "";
        this.cluster = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PodReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PodReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PodReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodReference, a, b2);
      }
      static $() {
        return ["PodReference|1 pod_id 9|2 tenant_id 9|3 network_token 9|4 cluster 9|5 exec_daemon_auth_token 9?|6 pty_auth_token 9?"];
      }
    };
    WorkerReference = class _WorkerReference extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerId = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerReference, a, b2);
      }
      static $() {
        return ["WorkerReference|1 worker_id 9|2 workspace_root_path 9|3 desktop #0?|4 cursor_server #1?", WorkerDesktopCapability, WorkerCursorServerCapability];
      }
    };
    WorkerCursorServerCapability = class _WorkerCursorServerCapability extends __protoMessage3146 {
      constructor(data) {
        super();
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerCursorServerCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerCursorServerCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerCursorServerCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerCursorServerCapability, a, b2);
      }
      static $() {
        return ["WorkerCursorServerCapability|1 available 8|2 unavailable_reason 9?"];
      }
    };
    WorkerDesktopCapability = class _WorkerDesktopCapability extends __protoMessage3146 {
      constructor(data) {
        super();
        this.available = false;
        this.controlAllowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerDesktopCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerDesktopCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerDesktopCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerDesktopCapability, a, b2);
      }
      static $() {
        return ["WorkerDesktopCapability|1 available 8|2 ws_url 9?|3 session_id 9?|4 session_secret 9?|5 protocol 9?|6 display_kind 9?|7 auth_scheme 9?|8 control_allowed 8|9 unavailable_reason 9?"];
      }
    };
    MachineReference = class _MachineReference extends __protoMessage3146 {
      constructor(data) {
        super();
        this.reference = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MachineReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MachineReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MachineReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MachineReference, a, b2);
      }
      static $() {
        return ["MachineReference|1 pod #0 reference|2 worker #1 reference", PodReference, WorkerReference];
      }
    };
    GetMachineResponse = class _GetMachineResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMachineResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMachineResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMachineResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMachineResponse, a, b2);
      }
      static $() {
        return ["GetMachineResponse|1 machine #0", MachineReference];
      }
    };
    ListWorkspaceFilesRequest = class _ListWorkspaceFilesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListWorkspaceFilesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListWorkspaceFilesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListWorkspaceFilesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkspaceFilesRequest, a, b2);
      }
      static $() {
        return ["ListWorkspaceFilesRequest|1 bc_id 9"];
      }
    };
    ListWorkspaceFilesResponse = class _ListWorkspaceFilesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.relativePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListWorkspaceFilesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListWorkspaceFilesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListWorkspaceFilesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkspaceFilesResponse, a, b2);
      }
      static $() {
        return ["ListWorkspaceFilesResponse|1 relative_paths 9*"];
      }
    };
    GetMachineResourceUsageRequest = class _GetMachineResourceUsageRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.cursor = "";
        this.omitHistory = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMachineResourceUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMachineResourceUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMachineResourceUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMachineResourceUsageRequest, a, b2);
      }
      static $() {
        return ["GetMachineResourceUsageRequest|1 bc_id 9|2 cursor 9|3 omit_history 8"];
      }
    };
    BackgroundComposerDesktopLeaseRequest = class _BackgroundComposerDesktopLeaseRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.action = BackgroundComposerDesktopLeaseAction.UNSPECIFIED;
        this.surfaceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerDesktopLeaseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerDesktopLeaseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerDesktopLeaseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerDesktopLeaseRequest, a, b2);
      }
      static $() {
        return ["BackgroundComposerDesktopLeaseRequest|1 bc_id 9|2 action #0|3 surface_id 9", BackgroundComposerDesktopLeaseAction];
      }
    };
    BackgroundComposerDesktopLeaseResponse = class _BackgroundComposerDesktopLeaseResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.held = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerDesktopLeaseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerDesktopLeaseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerDesktopLeaseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerDesktopLeaseResponse, a, b2);
      }
      static $() {
        return ["BackgroundComposerDesktopLeaseResponse|1 held 8"];
      }
    };
    GetGithubAccessTokenForReposRequest = class _GetGithubAccessTokenForReposRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.mandatoryRepoUrls = [];
        this.optionalRepoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubAccessTokenForReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubAccessTokenForReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubAccessTokenForReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposRequest, a, b2);
      }
      static $() {
        return ["GetGithubAccessTokenForReposRequest|1 mandatory_repo_urls 9*|2 optional_repo_urls 9*|3 skip_cache 8?"];
      }
    };
    GetGithubAccessTokenForReposResponse = class _GetGithubAccessTokenForReposResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrlStatuses = [];
        this.errorType = GithubAccessErrorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubAccessTokenForReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubAccessTokenForReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubAccessTokenForReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposResponse, a, b2);
      }
      static $() {
        return ["GetGithubAccessTokenForReposResponse|1 has_access 8?|2 error 9?|3 repo_url_statuses #0*|4 error_type #1|5 github_redirect_url 9?", GetGithubAccessTokenForReposResponse_Status, GithubAccessErrorType];
      }
    };
    GetGithubAccessTokenForReposResponse_Status = class _GetGithubAccessTokenForReposResponse_Status extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.hasAccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposResponse_Status, a, b2);
      }
      static $() {
        return ["GetGithubAccessTokenForReposResponse.Status|1 repo_url 9|2 has_access 8|3 error 9?"];
      }
    };
    MakeGithubRequestRequest = class _MakeGithubRequestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.method = "";
        this.path = "";
        this.githubUserToken = "";
        this.caller = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MakeGithubRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MakeGithubRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MakeGithubRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakeGithubRequestRequest, a, b2);
      }
      static $() {
        return ["MakeGithubRequestRequest|1 method 9|2 path 9|3 body_json 9?|4 github_user_token 9|5 caller 9|6 host 9?|7 path_template 9?|8 accept_header 9?"];
      }
    };
    MakeGithubRequestResponse = class _MakeGithubRequestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.status = 0;
        this.statusText = "";
        this.headers = {};
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MakeGithubRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MakeGithubRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MakeGithubRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakeGithubRequestResponse, a, b2);
      }
      static $() {
        return ["MakeGithubRequestResponse|1 status 5|4 status_text 9|2 headers 9,9|3 body 9"];
      }
    };
    GetBackgroundComposerConversationRequest = class _GetBackgroundComposerConversationRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerConversationRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerConversationRequest|1 bc_id 9|2 exchange_only 8?"];
      }
    };
    GetBackgroundComposerConversationResponse = class _GetBackgroundComposerConversationResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerConversationResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerConversationResponse|1 conversation #0*", ConversationMessage];
      }
    };
    GetBackgroundComposerPullRequestRequest = class _GetBackgroundComposerPullRequestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerPullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerPullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerPullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPullRequestRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerPullRequestRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerPullRequestResponse = class _GetBackgroundComposerPullRequestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerPullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerPullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerPullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPullRequestResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerPullRequestResponse|1 pr_url 9"];
      }
    };
    CommitBackgroundComposerRequest = class _CommitBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.commitMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["CommitBackgroundComposerRequest|1 bc_id 9|2 commit_message 9"];
      }
    };
    CommitBackgroundComposerResponse = class _CommitBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.commitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["CommitBackgroundComposerResponse|1 commit_hash 9"];
      }
    };
    LiveEgressReapplyResult = class _LiveEgressReapplyResult extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = LiveEgressReapplyResult_Outcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LiveEgressReapplyResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LiveEgressReapplyResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LiveEgressReapplyResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveEgressReapplyResult, a, b2);
      }
      static $() {
        return ["LiveEgressReapplyResult|1 outcome #0", LiveEgressReapplyResult_Outcome];
      }
    };
    LiveEgressReapplyResult_Outcome = enumType2(proto3, __protoPackage155, "LiveEgressReapplyResult.Outcome", [[0, "UNSPECIFIED"], [1, "APPLIED"], [2, "NOT_APPLICABLE"], [3, "STORED_NOT_APPLIED"], [4, "FAILED"]], 1);
    SetPersonalEnvironmentJsonRequest = class _SetPersonalEnvironmentJsonRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        this.createOnly = false;
        this.applyRename = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPersonalEnvironmentJsonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPersonalEnvironmentJsonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPersonalEnvironmentJsonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPersonalEnvironmentJsonRequest, a, b2);
      }
      static $() {
        return ["SetPersonalEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 write_source #0|4 source_bc_id 9?|5 environment_name 9?|6 repo_config #1?|7 environment_id 3?|8 environment_public_id 9?|9 create_only 8|10 apply_rename 8", EnvironmentWriteSource, EnvironmentRepoConfig];
      }
    };
    SetPersonalEnvironmentJsonResponse = class _SetPersonalEnvironmentJsonResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPersonalEnvironmentJsonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPersonalEnvironmentJsonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPersonalEnvironmentJsonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPersonalEnvironmentJsonResponse, a, b2);
      }
      static $() {
        return ["SetPersonalEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", LogicalEnvironment, LiveEgressReapplyResult];
      }
    };
    GetPersonalEnvironmentJsonRequest = class _GetPersonalEnvironmentJsonRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPersonalEnvironmentJsonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPersonalEnvironmentJsonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPersonalEnvironmentJsonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalEnvironmentJsonRequest, a, b2);
      }
      static $() {
        return ["GetPersonalEnvironmentJsonRequest|1 repo_url 9"];
      }
    };
    GetPersonalEnvironmentJsonResponse = class _GetPersonalEnvironmentJsonResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPersonalEnvironmentJsonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPersonalEnvironmentJsonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPersonalEnvironmentJsonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalEnvironmentJsonResponse, a, b2);
      }
      static $() {
        return ["GetPersonalEnvironmentJsonResponse|1 environment_json 9|2 repo_url 9"];
      }
    };
    GetEnvironmentJsonCandidatesRequest = class _GetEnvironmentJsonCandidatesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.ref = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentJsonCandidatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentJsonCandidatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentJsonCandidatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentJsonCandidatesRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentJsonCandidatesRequest|1 repo_url 9|2 ref 9"];
      }
    };
    GetEnvironmentJsonCandidatesResponse = class _GetEnvironmentJsonCandidatesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentJsonCandidatesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentJsonCandidatesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentJsonCandidatesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentJsonCandidatesResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentJsonCandidatesResponse|1 repo_environment_json 9?|2 personal_environment_json 9?|3 team_environment_json 9?"];
      }
    };
    ListPersonalEnvironmentsRequest = class _ListPersonalEnvironmentsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPersonalEnvironmentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPersonalEnvironmentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPersonalEnvironmentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPersonalEnvironmentsRequest, a, b2);
      }
      static $() {
        return ["ListPersonalEnvironmentsRequest|1 limit 5?"];
      }
    };
    PersonalEnvironment = class _PersonalEnvironment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.environmentJson = "";
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PersonalEnvironment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PersonalEnvironment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PersonalEnvironment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersonalEnvironment, a, b2);
      }
      static $() {
        return ["PersonalEnvironment|1 repo_url 9|2 environment_json 9|3 created_at_ms 3|4 updated_at_ms 3|5 id 3|6 environment_public_id 9?"];
      }
    };
    ListPersonalEnvironmentsResponse = class _ListPersonalEnvironmentsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPersonalEnvironmentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPersonalEnvironmentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPersonalEnvironmentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPersonalEnvironmentsResponse, a, b2);
      }
      static $() {
        return ["ListPersonalEnvironmentsResponse|1 environments #0*", PersonalEnvironment];
      }
    };
    DeletePersonalEnvironmentJsonRequest = class _DeletePersonalEnvironmentJsonRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePersonalEnvironmentJsonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePersonalEnvironmentJsonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePersonalEnvironmentJsonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePersonalEnvironmentJsonRequest, a, b2);
      }
      static $() {
        return ["DeletePersonalEnvironmentJsonRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", EnvironmentWriteSource];
      }
    };
    DeletePersonalEnvironmentJsonResponse = class _DeletePersonalEnvironmentJsonResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePersonalEnvironmentJsonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePersonalEnvironmentJsonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePersonalEnvironmentJsonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePersonalEnvironmentJsonResponse, a, b2);
      }
      static $() {
        return ["DeletePersonalEnvironmentJsonResponse"];
      }
    };