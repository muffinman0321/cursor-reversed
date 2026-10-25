PreWarmPodResponse = class _PreWarmPodResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreWarmPodResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreWarmPodResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreWarmPodResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreWarmPodResponse, a, b2);
      }
      static $() {
        return ["PreWarmPodResponse"];
      }
    };
    WakeBackgroundComposerRequest = class _WakeBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.reason = WakeBackgroundComposerReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WakeBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WakeBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WakeBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WakeBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["WakeBackgroundComposerRequest|1 bc_id 9|2 reason #0", WakeBackgroundComposerReason];
      }
    };
    WakeBackgroundComposerResponse = class _WakeBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.signaled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WakeBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WakeBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WakeBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WakeBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["WakeBackgroundComposerResponse|1 signaled 8"];
      }
    };
    AttachBackgroundComposerPodRequest = class _AttachBackgroundComposerPodRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.podId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerPodRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerPodRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerPodRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodRequest, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerPodRequest|1 pod_id 9|2 last_event_id 9?"];
      }
    };
    AttachBackgroundComposerPodResponse = class _AttachBackgroundComposerPodResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerPodResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerPodResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerPodResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodResponse, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerPodResponse|1 event #0|2 updated_status #1", AttachBackgroundComposerPodResponse_Event, PodStatus];
      }
    };
    AttachBackgroundComposerPodResponse_Event = class _AttachBackgroundComposerPodResponse_Event extends __protoMessage3146 {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerPodResponse_Event().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerPodResponse_Event().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerPodResponse_Event().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodResponse_Event, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerPodResponse.Event|1 event_id 9|2 event #0", PodEvent];
      }
    };
    CreateBackgroundComposerPodSnapshotRequest = class _CreateBackgroundComposerPodSnapshotRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.podId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodSnapshotRequest, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerPodSnapshotRequest|1 pod_id 9|2 visibility #0|3 bc_id 9?", ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility];
      }
    };
    CreateBackgroundComposerPodSnapshotResponse = class _CreateBackgroundComposerPodSnapshotResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodSnapshotResponse, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerPodSnapshotResponse|1 snapshot_id 9"];
      }
    };
    ChangeBackgroundComposerSnapshotVisibilityRequest = class _ChangeBackgroundComposerSnapshotVisibilityRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeBackgroundComposerSnapshotVisibilityRequest, a, b2);
      }
      static $() {
        return ["ChangeBackgroundComposerSnapshotVisibilityRequest|1 snapshot_id 9|2 visibility #0|3 repo_url 9", ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility];
      }
    };
    ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility = enumType2(proto3, __protoPackage155, "ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [[0, "UNSPECIFIED"], [1, "USER"], [2, "REPO_READ_WRITE"], [4, "PUBLIC"], [5, "TEAM"]], 1);
    ChangeBackgroundComposerSnapshotVisibilityResponse = class _ChangeBackgroundComposerSnapshotVisibilityResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeBackgroundComposerSnapshotVisibilityResponse, a, b2);
      }
      static $() {
        return ["ChangeBackgroundComposerSnapshotVisibilityResponse"];
      }
    };
    GetBackgroundComposerSnapshotInfoRequest = class _GetBackgroundComposerSnapshotInfoRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotInfoRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotInfoRequest|1 snapshot_id 9"];
      }
    };
    GetBackgroundComposerSnapshotInfoResponse = class _GetBackgroundComposerSnapshotInfoResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.repoUrl = "";
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotInfoResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotInfoResponse|1 snapshot_id 9|2 visibility #0|3 repo_url 9|4 created_at_ms 1", ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility];
      }
    };
    ListBackgroundComposerSnapshotsByBcIdRequest = class _ListBackgroundComposerSnapshotsByBcIdRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotsByBcIdRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotsByBcIdRequest|1 bc_id 9|2 use_primary 8?|3 limit 13?"];
      }
    };
    BackgroundComposerSnapshotSummary = class _BackgroundComposerSnapshotSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerSnapshotSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerSnapshotSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerSnapshotSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSnapshotSummary, a, b2);
      }
      static $() {
        return ["BackgroundComposerSnapshotSummary|1 snapshot_id 9|2 visibility #0|3 created_at_ms 1", ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility];
      }
    };
    ListBackgroundComposerSnapshotsByBcIdResponse = class _ListBackgroundComposerSnapshotsByBcIdResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshots = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotsByBcIdResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotsByBcIdResponse|1 snapshots #0*", BackgroundComposerSnapshotSummary];
      }
    };
    ListBackgroundComposerSnapshotStatusesByBcIdsRequest = class _ListBackgroundComposerSnapshotStatusesByBcIdsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotStatusesByBcIdsRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotStatusesByBcIdsRequest|1 bc_ids 9*|2 use_primary 8?"];
      }
    };
    BackgroundComposerSnapshotStatusByBcId = class _BackgroundComposerSnapshotStatusByBcId extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSnapshotStatusByBcId, a, b2);
      }
      static $() {
        return ["BackgroundComposerSnapshotStatusByBcId|1 bc_id 9|2 snapshot_id 9?|3 visibility #0?|4 created_at_ms 1?", ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility];
      }
    };
    ListBackgroundComposerSnapshotStatusesByBcIdsResponse = class _ListBackgroundComposerSnapshotStatusesByBcIdsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotStatusesByBcIdsResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSnapshotStatusesByBcIdsResponse|1 snapshot_statuses #0*", BackgroundComposerSnapshotStatusByBcId];
      }
    };
    GetBackgroundComposerSnapshotStateRequest = class _GetBackgroundComposerSnapshotStateRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotStateRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
      }
    };
    GetBackgroundComposerSnapshotStateResponse = class _GetBackgroundComposerSnapshotStateResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.state = SnapshotState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotStateResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", SnapshotState];
      }
    };
    WatchBackgroundComposerSnapshotStateRequest = class _WatchBackgroundComposerSnapshotStateRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchBackgroundComposerSnapshotStateRequest, a, b2);
      }
      static $() {
        return ["WatchBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
      }
    };
    WatchBackgroundComposerSnapshotStateResponse = class _WatchBackgroundComposerSnapshotStateResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.state = SnapshotState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchBackgroundComposerSnapshotStateResponse, a, b2);
      }
      static $() {
        return ["WatchBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", SnapshotState];
      }
    };
    GetBackgroundComposerChangesHashRequest = class _GetBackgroundComposerChangesHashRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerChangesHashRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerChangesHashRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerChangesHashRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerChangesHashRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerChangesHashRequest|1 bc_id 9|2 branch_name 9?"];
      }
    };
    GetBackgroundComposerChangesHashResponse = class _GetBackgroundComposerChangesHashResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.hash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerChangesHashResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerChangesHashResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerChangesHashResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerChangesHashResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerChangesHashResponse|1 hash 9"];
      }
    };
    GetBackgroundComposerDiffDetailsRequest = class _GetBackgroundComposerDiffDetailsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerDiffDetailsRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerDiffDetailsRequest|1 bc_id 9|2 branch_name 9?|3 repo_url 9?"];
      }
    };
    BackgroundComposerFullDiff = class _BackgroundComposerFullDiff extends __protoMessage3146 {
      constructor(data) {
        super();
        this.path = "";
        this.originalContent = "";
        this.modifiedContent = "";
        this.fullPath = "";
        this.baseRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFullDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFullDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFullDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFullDiff, a, b2);
      }
      static $() {
        return ["BackgroundComposerFullDiff|1 path 9|2 original_content 9|3 modified_content 9|4 submodule_path 9?|5 git_diff #0|6 full_path 9|7 base_ref 9", GitDiff];
      }
    };
    GetBackgroundComposerDiffDetailsResponse = class _GetBackgroundComposerDiffDetailsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.branchName = "";
        this.baseBranch = "";
        this.diffs = [];
        this.gitDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerDiffDetailsResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerDiffDetailsResponse|1 branch_name 9|2 base_branch 9|3 diffs #0*|4 git_diffs #1*", BackgroundComposerFullDiff, GitDiff];
      }
    };
    SideChatInfo = class _SideChatInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.parentBcId = "";
        this.seedTurnCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SideChatInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SideChatInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SideChatInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SideChatInfo, a, b2);
      }
      static $() {
        return ["SideChatInfo|1 parent_bc_id 9|2 seed_turn_count 5"];
      }
    };
    StartSideChatBackgroundComposerRequest = class _StartSideChatBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.parentBcId = "";
        this.creationSource = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSideChatBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSideChatBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSideChatBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSideChatBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["StartSideChatBackgroundComposerRequest|1 parent_bc_id 9|2 name 9?|3 creation_source #0|4 creation_id 9?", BackgroundComposerSource];
      }
    };
    StartSideChatBackgroundComposerResponse = class _StartSideChatBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSideChatBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSideChatBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSideChatBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSideChatBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["StartSideChatBackgroundComposerResponse|1 composer #0", BackgroundComposer];
      }
    };
    ListBackgroundComposerChildrenRequest = class _ListBackgroundComposerChildrenRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.parentBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerChildrenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerChildrenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerChildrenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerChildrenRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerChildrenRequest|1 parent_bc_id 9"];
      }
    };
    ListBackgroundComposerChildrenResponse = class _ListBackgroundComposerChildrenResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.composers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerChildrenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerChildrenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerChildrenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerChildrenResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerChildrenResponse|1 composers #0*", BackgroundComposer];
      }
    };
    OwnerIdentifier = class _OwnerIdentifier extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.ownerType = OwnerType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OwnerIdentifier().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OwnerIdentifier().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OwnerIdentifier().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OwnerIdentifier, a, b2);
      }
      static $() {
        return ["OwnerIdentifier|1 id 9|2 owner_type #0", OwnerType];
      }
    };
    OwnerFilter = class _OwnerFilter extends __protoMessage3146 {
      constructor(data) {
        super();
        this.owners = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OwnerFilter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OwnerFilter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OwnerFilter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OwnerFilter, a, b2);
      }
      static $() {
        return ["OwnerFilter|1 owners #0*", OwnerIdentifier];
      }
    };
    PrAgentView = class _PrAgentView extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrAgentView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrAgentView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrAgentView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrAgentView, a, b2);
      }
      static $() {
        return ["PrAgentView|1 pr_url 9|2 head_sha 9?|3 code_tour #0?", ComposerCapabilityContext_GithubPRContext_CodeTourContext];
      }
    };
    ListPrBackgroundComposersRequest = class _ListPrBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.pageSize = 0;
        this.involvedPageToken = "";
        this.otherPageToken = "";
        this.includeAgentKinds = false;
        this.includeWatchers = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["ListPrBackgroundComposersRequest|1 pr_url 9|2 expected_scope #0|3 page_size 5|4 involved_page_token 9|5 other_page_token 9|6 selected_bc_id 9?|7 include_agent_kinds 8|8 include_watchers 8", CloudAgentRequestScope];
      }
    };