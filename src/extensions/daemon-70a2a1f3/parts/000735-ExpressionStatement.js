ReleasePrivateWorkerClaimRequest = class _ReleasePrivateWorkerClaimRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleasePrivateWorkerClaimRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleasePrivateWorkerClaimRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleasePrivateWorkerClaimRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerClaimRequest, a, b2);
      }
      static $() {
        return ["ReleasePrivateWorkerClaimRequest|1 bc_id 9"];
      }
    };
    ReleasePrivateWorkerClaimResponse = class _ReleasePrivateWorkerClaimResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleasePrivateWorkerClaimResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleasePrivateWorkerClaimResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleasePrivateWorkerClaimResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerClaimResponse, a, b2);
      }
      static $() {
        return ["ReleasePrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
      }
    };
    FailPrivateWorkerClaimRequest = class _FailPrivateWorkerClaimRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FailPrivateWorkerClaimRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FailPrivateWorkerClaimRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FailPrivateWorkerClaimRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FailPrivateWorkerClaimRequest, a, b2);
      }
      static $() {
        return ["FailPrivateWorkerClaimRequest|1 bc_id 9|2 message 9"];
      }
    };
    FailPrivateWorkerClaimResponse = class _FailPrivateWorkerClaimResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FailPrivateWorkerClaimResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FailPrivateWorkerClaimResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FailPrivateWorkerClaimResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FailPrivateWorkerClaimResponse, a, b2);
      }
      static $() {
        return ["FailPrivateWorkerClaimResponse|1 bc_id 9|2 worker_id 9"];
      }
    };
    PrivateWorkerRepo = class _PrivateWorkerRepo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.owner = "";
        this.name = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerRepo, a, b2);
      }
      static $() {
        return ["PrivateWorkerRepo|1 owner 9|2 name 9|3 url 9"];
      }
    };
    PrivateWorker = class _PrivateWorker extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerId = "";
        this.repoOwner = "";
        this.repoName = "";
        this.workspaceRootPath = "";
        this.connectedAtMs = 0;
        this.userId = 0;
        this.isInUse = false;
        this.labels = [];
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorker, a, b2);
      }
      static $() {
        return ["PrivateWorker|1 worker_id 9|2 repo_owner 9|3 repo_name 9|4 workspace_root_path 9|5 connected_at_ms 1|6 user_id 5|7 team_id 5?|8 service_account_id 9?|9 is_in_use 8|10 active_bc_id 9?|11 labels #0*|12 repo_url 9?|13 display_name 9?|14 machine_id 9?|15 machine_display_name 9?|16 repos #1*", PrivateWorkerLabel, PrivateWorkerRepo];
      }
    };
    PrivateWorkerLabel = class _PrivateWorkerLabel extends __protoMessage3146 {
      constructor(data) {
        super();
        this.key = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerLabel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerLabel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerLabel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerLabel, a, b2);
      }
      static $() {
        return ["PrivateWorkerLabel|1 key 9|2 value 9"];
      }
    };
    PrivateWorkerPool = class _PrivateWorkerPool extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.ownerId = 0;
        this.poolName = "";
        this.connectedWorkerCount = 0;
        this.inUseWorkerCount = 0;
        this.firstSeenAtMs = 0;
        this.lastSeenAtMs = 0;
        this.isStale = false;
        this.workerReadyTimeoutSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerPool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerPool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerPool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerPool, a, b2);
      }
      static $() {
        return ["PrivateWorkerPool|1 scope #0|2 owner_id 5|3 pool_name 9|4 repo_owner 9?|5 repo_name 9?|6 repo_url 9?|7 connected_worker_count 5|8 in_use_worker_count 5|9 first_seen_at_ms 1|10 last_seen_at_ms 1|11 is_stale 8|12 worker_ready_timeout_seconds 5|13 request_counts #1?", PrivateWorkerPoolScope, PrivateWorkerPoolRequestCounts];
      }
    };
    PrivateWorkerPoolRequestCounts = class _PrivateWorkerPoolRequestCounts extends __protoMessage3146 {
      constructor(data) {
        super();
        this.pending = 0;
        this.waking = 0;
        this.claimed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerPoolRequestCounts().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerPoolRequestCounts().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerPoolRequestCounts().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerPoolRequestCounts, a, b2);
      }
      static $() {
        return ["PrivateWorkerPoolRequestCounts|1 pending 5|2 waking 5|3 claimed 5"];
      }
    };
    ListPrivateWorkerPoolsRequest = class _ListPrivateWorkerPoolsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.listScope = PrivateWorkerListScope.UNSPECIFIED;
        this.includeStale = false;
        this.includeRequestCounts = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrivateWorkerPoolsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrivateWorkerPoolsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrivateWorkerPoolsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkerPoolsRequest, a, b2);
      }
      static $() {
        return ["ListPrivateWorkerPoolsRequest|1 list_scope #0|2 include_stale 8|3 include_request_counts 8", PrivateWorkerListScope];
      }
    };
    ListPrivateWorkerPoolsResponse = class _ListPrivateWorkerPoolsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.pools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrivateWorkerPoolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrivateWorkerPoolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrivateWorkerPoolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkerPoolsResponse, a, b2);
      }
      static $() {
        return ["ListPrivateWorkerPoolsResponse|1 pools #0*", PrivateWorkerPool];
      }
    };
    PlacementGrantTarget = class _PlacementGrantTarget extends __protoMessage3146 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantTarget, a, b2);
      }
      static $() {
        return ["PlacementGrantTarget|1 worker_id 9 target|2 pool_name 9 target|3 environment_public_id 9 target|4 repo_url 9 target"];
      }
    };
    PlacementGrantConnectedWorker = class _PlacementGrantConnectedWorker extends __protoMessage3146 {
      constructor(data) {
        super();
        this.inUse = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantConnectedWorker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantConnectedWorker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantConnectedWorker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantConnectedWorker, a, b2);
      }
      static $() {
        return ["PlacementGrantConnectedWorker|1 repo 9?|2 in_use 8"];
      }
    };
    PlacementGrantOfflineWorker = class _PlacementGrantOfflineWorker extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantOfflineWorker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantOfflineWorker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantOfflineWorker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantOfflineWorker, a, b2);
      }
      static $() {
        return ["PlacementGrantOfflineWorker"];
      }
    };
    PlacementGrantPool = class _PlacementGrantPool extends __protoMessage3146 {
      constructor(data) {
        super();
        this.connectedWorkerCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantPool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantPool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantPool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantPool, a, b2);
      }
      static $() {
        return ["PlacementGrantPool|1 connected_worker_count 13"];
      }
    };
    PlacementGrantEnvironment = class _PlacementGrantEnvironment extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantEnvironment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantEnvironment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantEnvironment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantEnvironment, a, b2);
      }
      static $() {
        return ["PlacementGrantEnvironment"];
      }
    };
    PlacementGrantRepo = class _PlacementGrantRepo extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantRepo, a, b2);
      }
      static $() {
        return ["PlacementGrantRepo"];
      }
    };
    PlacementGrantEntry = class _PlacementGrantEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.label = "";
        this.allowed = false;
        this.connection = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantEntry, a, b2);
      }
      static $() {
        return ["PlacementGrantEntry|1 target #0|2 label 9|3 allowed 8|4 connected #1 connection|5 offline #2 connection|6 pool #3 connection|7 environment #4 connection|8 repo #5 connection", PlacementGrantTarget, PlacementGrantConnectedWorker, PlacementGrantOfflineWorker, PlacementGrantPool, PlacementGrantEnvironment, PlacementGrantRepo];
      }
    };
    PlacementGrantsView = class _PlacementGrantsView extends __protoMessage3146 {
      constructor(data) {
        super();
        this.enabled = false;
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlacementGrantsView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlacementGrantsView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlacementGrantsView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlacementGrantsView, a, b2);
      }
      static $() {
        return ["PlacementGrantsView|1 enabled 8|2 entries #0*", PlacementGrantEntry];
      }
    };
    ListPlacementGrantsRequest = class _ListPlacementGrantsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPlacementGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPlacementGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPlacementGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPlacementGrantsRequest, a, b2);
      }
      static $() {
        return ["ListPlacementGrantsRequest|1 bc_id 9"];
      }
    };
    ListPlacementGrantsResponse = class _ListPlacementGrantsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPlacementGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPlacementGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPlacementGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPlacementGrantsResponse, a, b2);
      }
      static $() {
        return ["ListPlacementGrantsResponse|1 view #0", PlacementGrantsView];
      }
    };
    UpdatePlacementGrantsRequest = class _UpdatePlacementGrantsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.allow = [];
        this.revoke = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePlacementGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePlacementGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePlacementGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePlacementGrantsRequest, a, b2);
      }
      static $() {
        return ["UpdatePlacementGrantsRequest|1 bc_id 9|2 allow #0*|3 revoke #0*", PlacementGrantTarget];
      }
    };
    UpdatePlacementGrantsResponse = class _UpdatePlacementGrantsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePlacementGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePlacementGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePlacementGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePlacementGrantsResponse, a, b2);
      }
      static $() {
        return ["UpdatePlacementGrantsResponse|1 view #0", PlacementGrantsView];
      }
    };
    RegisterPrivateWorkerPoolRequest = class _RegisterPrivateWorkerPoolRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.poolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterPrivateWorkerPoolRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterPrivateWorkerPoolRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterPrivateWorkerPoolRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPrivateWorkerPoolRequest, a, b2);
      }
      static $() {
        return ["RegisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?|5 repo_url 9?|6 worker_ready_timeout_seconds 5?", PrivateWorkerPoolScope];
      }
    };
    RegisterPrivateWorkerPoolResponse = class _RegisterPrivateWorkerPoolResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.registered = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterPrivateWorkerPoolResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterPrivateWorkerPoolResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterPrivateWorkerPoolResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPrivateWorkerPoolResponse, a, b2);
      }
      static $() {
        return ["RegisterPrivateWorkerPoolResponse|1 registered 8"];
      }
    };
    DeregisterPrivateWorkerPoolRequest = class _DeregisterPrivateWorkerPoolRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.poolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeregisterPrivateWorkerPoolRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeregisterPrivateWorkerPoolRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeregisterPrivateWorkerPoolRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeregisterPrivateWorkerPoolRequest, a, b2);
      }
      static $() {
        return ["DeregisterPrivateWorkerPoolRequest|1 scope #0|2 pool_name 9|3 repo_owner 9?|4 repo_name 9?", PrivateWorkerPoolScope];
      }
    };
    DeregisterPrivateWorkerPoolResponse = class _DeregisterPrivateWorkerPoolResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deregistered = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeregisterPrivateWorkerPoolResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeregisterPrivateWorkerPoolResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeregisterPrivateWorkerPoolResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeregisterPrivateWorkerPoolResponse, a, b2);
      }
      static $() {
        return ["DeregisterPrivateWorkerPoolResponse|1 deregistered 8"];
      }
    };
    PrivateWorkerOwnerFilter = class _PrivateWorkerOwnerFilter extends __protoMessage3146 {
      constructor(data) {
        super();
        this.ownerCursorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkerOwnerFilter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkerOwnerFilter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkerOwnerFilter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerOwnerFilter, a, b2);
      }
      static $() {
        return ["PrivateWorkerOwnerFilter|1 owner_cursor_user_id 5"];
      }
    };
    GetPrivateWorkersSummaryRequest = class _GetPrivateWorkersSummaryRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrivateWorkersSummaryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrivateWorkersSummaryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrivateWorkersSummaryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkersSummaryRequest, a, b2);
      }
      static $() {
        return ["GetPrivateWorkersSummaryRequest"];
      }
    };
    GetPrivateWorkersSummaryResponse = class _GetPrivateWorkersSummaryResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrivateWorkersSummaryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrivateWorkersSummaryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrivateWorkersSummaryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkersSummaryResponse, a, b2);
      }
      static $() {
        return ["GetPrivateWorkersSummaryResponse|1 user_summary #0?|2 team_summary #1?|3 team_limit_summary #2?", UserWorkerSummary, TeamWorkerSummary, TeamWorkerLimitSummary];
      }
    };
    UserWorkerSummary = class _UserWorkerSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.inUse = 0;
        this.teamWorkersInUseByUser = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserWorkerSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserWorkerSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserWorkerSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserWorkerSummary, a, b2);
      }
      static $() {
        return ["UserWorkerSummary|1 total_connected 5|2 in_use 5|3 team_workers_in_use_by_user 5"];
      }
    };
    TeamWorkerSummary = class _TeamWorkerSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.inUse = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamWorkerSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamWorkerSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamWorkerSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamWorkerSummary, a, b2);
      }
      static $() {
        return ["TeamWorkerSummary|1 total_connected 5|2 in_use 5"];
      }
    };
    TeamWorkerLimitSummary = class _TeamWorkerLimitSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.maxWorkers = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamWorkerLimitSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamWorkerLimitSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamWorkerLimitSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamWorkerLimitSummary, a, b2);
      }
      static $() {
        return ["TeamWorkerLimitSummary|1 total_connected 5|2 max_workers 5"];
      }
    };
    GetPrivateWorkerRequest = class _GetPrivateWorkerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrivateWorkerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrivateWorkerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrivateWorkerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkerRequest, a, b2);
      }
      static $() {
        return ["GetPrivateWorkerRequest|1 worker_id 9"];
      }
    };
    GetPrivateWorkerResponse = class _GetPrivateWorkerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrivateWorkerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrivateWorkerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrivateWorkerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkerResponse, a, b2);
      }
      static $() {
        return ["GetPrivateWorkerResponse|1 worker #0", PrivateWorker];
      }
    };
    ReleasePrivateWorkerRequest = class _ReleasePrivateWorkerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleasePrivateWorkerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleasePrivateWorkerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleasePrivateWorkerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerRequest, a, b2);
      }
      static $() {
        return ["ReleasePrivateWorkerRequest|1 worker_id 9"];
      }
    };
    ReleasePrivateWorkerResponse = class _ReleasePrivateWorkerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReleasePrivateWorkerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReleasePrivateWorkerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReleasePrivateWorkerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerResponse, a, b2);
      }
      static $() {
        return ["ReleasePrivateWorkerResponse"];
      }
    };
    BatchRefreshPullRequestStatusRequest = class _BatchRefreshPullRequestStatusRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchRefreshPullRequestStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchRefreshPullRequestStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchRefreshPullRequestStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchRefreshPullRequestStatusRequest, a, b2);
      }
      static $() {
        return ["BatchRefreshPullRequestStatusRequest|1 bc_ids 9*"];
      }
    };
    BatchRefreshPullRequestStatusResponse = class _BatchRefreshPullRequestStatusResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.results = {};
        this.failedBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchRefreshPullRequestStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchRefreshPullRequestStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchRefreshPullRequestStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchRefreshPullRequestStatusResponse, a, b2);
      }
      static $() {
        return ["BatchRefreshPullRequestStatusResponse|1 results 9,#0|2 failed_bc_ids 9*", GetDetailedPullRequestStatusResponse];
      }
    };
    AttachAgentStartupTraceRequest = class _AttachAgentStartupTraceRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachAgentStartupTraceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachAgentStartupTraceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachAgentStartupTraceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachAgentStartupTraceRequest, a, b2);
      }
      static $() {
        return ["AttachAgentStartupTraceRequest|1 bc_id 9|2 last_event_id 9?"];
      }
    };