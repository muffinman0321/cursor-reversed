ReplyToReviewThreadResponse = class _ReplyToReviewThreadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplyToReviewThreadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplyToReviewThreadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplyToReviewThreadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplyToReviewThreadResponse, a, b2);
      }
      static $() {
        return ["ReplyToReviewThreadResponse|1 thread #0?", PRReviewThread];
      }
    };
    ResolveReviewThreadRequest = class _ResolveReviewThreadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveReviewThreadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveReviewThreadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveReviewThreadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveReviewThreadRequest, a, b2);
      }
      static $() {
        return ["ResolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
      }
    };
    ResolveReviewThreadResponse = class _ResolveReviewThreadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveReviewThreadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveReviewThreadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveReviewThreadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveReviewThreadResponse, a, b2);
      }
      static $() {
        return ["ResolveReviewThreadResponse|1 success 8"];
      }
    };
    UnresolveReviewThreadRequest = class _UnresolveReviewThreadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnresolveReviewThreadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnresolveReviewThreadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnresolveReviewThreadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnresolveReviewThreadRequest, a, b2);
      }
      static $() {
        return ["UnresolveReviewThreadRequest|1 pr_url 9|2 thread_id 9"];
      }
    };
    UnresolveReviewThreadResponse = class _UnresolveReviewThreadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnresolveReviewThreadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnresolveReviewThreadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnresolveReviewThreadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnresolveReviewThreadResponse, a, b2);
      }
      static $() {
        return ["UnresolveReviewThreadResponse|1 success 8"];
      }
    };
    DeletePullRequestReviewCommentRequest = class _DeletePullRequestReviewCommentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.commentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePullRequestReviewCommentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePullRequestReviewCommentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePullRequestReviewCommentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePullRequestReviewCommentRequest, a, b2);
      }
      static $() {
        return ["DeletePullRequestReviewCommentRequest|1 pr_url 9|2 comment_id 9|3 comment_kind 9?"];
      }
    };
    DeletePullRequestReviewCommentResponse = class _DeletePullRequestReviewCommentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePullRequestReviewCommentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePullRequestReviewCommentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePullRequestReviewCommentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePullRequestReviewCommentResponse, a, b2);
      }
      static $() {
        return ["DeletePullRequestReviewCommentResponse|1 success 8"];
      }
    };
    AddPullRequestReviewCommentRequest = class _AddPullRequestReviewCommentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.path = "";
        this.body = "";
        this.line = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddPullRequestReviewCommentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddPullRequestReviewCommentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddPullRequestReviewCommentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddPullRequestReviewCommentRequest, a, b2);
      }
      static $() {
        return ["AddPullRequestReviewCommentRequest|1 pr_url 9|2 path 9|3 body 9|4 line 5|5 start_line 5?|6 diff_side 9?|7 commit_oid 9?"];
      }
    };
    AddPullRequestReviewCommentResponse = class _AddPullRequestReviewCommentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddPullRequestReviewCommentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddPullRequestReviewCommentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddPullRequestReviewCommentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddPullRequestReviewCommentResponse, a, b2);
      }
      static $() {
        return ["AddPullRequestReviewCommentResponse|1 thread #0?", PRReviewThread];
      }
    };
    MergePullRequestRequest = class _MergePullRequestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.useMergeQueue = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergePullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergePullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergePullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergePullRequestRequest, a, b2);
      }
      static $() {
        return ["MergePullRequestRequest|1 pr_url 9|2 merge_method 9?|3 use_merge_queue 8"];
      }
    };
    MergePullRequestResponse = class _MergePullRequestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        this.wasEnqueued = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergePullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergePullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergePullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergePullRequestResponse, a, b2);
      }
      static $() {
        return ["MergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", SCMMergeQueueStatus];
      }
    };
    EnablePullRequestAutoMergeRequest = class _EnablePullRequestAutoMergeRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnablePullRequestAutoMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnablePullRequestAutoMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnablePullRequestAutoMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnablePullRequestAutoMergeRequest, a, b2);
      }
      static $() {
        return ["EnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method 9?"];
      }
    };
    EnablePullRequestAutoMergeResponse = class _EnablePullRequestAutoMergeResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnablePullRequestAutoMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnablePullRequestAutoMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnablePullRequestAutoMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnablePullRequestAutoMergeResponse, a, b2);
      }
      static $() {
        return ["EnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    };
    DisablePullRequestAutoMergeRequest = class _DisablePullRequestAutoMergeRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisablePullRequestAutoMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisablePullRequestAutoMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisablePullRequestAutoMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisablePullRequestAutoMergeRequest, a, b2);
      }
      static $() {
        return ["DisablePullRequestAutoMergeRequest|1 pr_url 9"];
      }
    };
    DisablePullRequestAutoMergeResponse = class _DisablePullRequestAutoMergeResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisablePullRequestAutoMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisablePullRequestAutoMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisablePullRequestAutoMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisablePullRequestAutoMergeResponse, a, b2);
      }
      static $() {
        return ["DisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    };
    EnvironmentPort = class _EnvironmentPort extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.port = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentPort().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentPort().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentPort().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentPort, a, b2);
      }
      static $() {
        return ["EnvironmentPort|1 name 9|2 port 5"];
      }
    };
    RegisterPushNotificationTokenRequest = class _RegisterPushNotificationTokenRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.token = "";
        this.platform = PushPlatform.UNSPECIFIED;
        this.deviceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterPushNotificationTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterPushNotificationTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterPushNotificationTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPushNotificationTokenRequest, a, b2);
      }
      static $() {
        return ["RegisterPushNotificationTokenRequest|1 token 9|2 platform #0|3 device_id 9|4 bundle_id 9?", PushPlatform];
      }
    };
    RegisterPushNotificationTokenResponse = class _RegisterPushNotificationTokenResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterPushNotificationTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterPushNotificationTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterPushNotificationTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPushNotificationTokenResponse, a, b2);
      }
      static $() {
        return ["RegisterPushNotificationTokenResponse"];
      }
    };
    DeletePushNotificationTokenRequest = class _DeletePushNotificationTokenRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePushNotificationTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePushNotificationTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePushNotificationTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePushNotificationTokenRequest, a, b2);
      }
      static $() {
        return ["DeletePushNotificationTokenRequest|1 device_id 9|2 platform #0", PushPlatform];
      }
    };
    DeletePushNotificationTokenResponse = class _DeletePushNotificationTokenResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePushNotificationTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePushNotificationTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePushNotificationTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePushNotificationTokenResponse, a, b2);
      }
      static $() {
        return ["DeletePushNotificationTokenResponse"];
      }
    };
    ResolveOriginAgentApprovalRequest = class _ResolveOriginAgentApprovalRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.approvalId = "";
        this.resolution = OriginAgentApprovalResolution.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOriginAgentApprovalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOriginAgentApprovalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOriginAgentApprovalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOriginAgentApprovalRequest, a, b2);
      }
      static $() {
        return ["ResolveOriginAgentApprovalRequest|1 approval_id 9|2 resolution #0", OriginAgentApprovalResolution];
      }
    };
    ResolveOriginAgentApprovalResponse = class _ResolveOriginAgentApprovalResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.accepted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOriginAgentApprovalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOriginAgentApprovalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOriginAgentApprovalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOriginAgentApprovalResponse, a, b2);
      }
      static $() {
        return ["ResolveOriginAgentApprovalResponse|1 accepted 8"];
      }
    };
    GetOriginAgentApprovalRequest = class _GetOriginAgentApprovalRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.approvalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOriginAgentApprovalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOriginAgentApprovalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOriginAgentApprovalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOriginAgentApprovalRequest, a, b2);
      }
      static $() {
        return ["GetOriginAgentApprovalRequest|1 approval_id 9"];
      }
    };
    GetOriginAgentApprovalResponse = class _GetOriginAgentApprovalResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOriginAgentApprovalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOriginAgentApprovalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOriginAgentApprovalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOriginAgentApprovalResponse, a, b2);
      }
      static $() {
        return ["GetOriginAgentApprovalResponse|1 summary 9|2 approval #0?", BackgroundComposerApprovalUpdate];
      }
    };
    LiveActivityAgentEntry = class _LiveActivityAgentEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.title = "";
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.startedAtEpochSeconds = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LiveActivityAgentEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LiveActivityAgentEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LiveActivityAgentEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveActivityAgentEntry, a, b2);
      }
      static $() {
        return ["LiveActivityAgentEntry|1 bc_id 9|2 title 9|3 status #0|4 started_at_epoch_seconds 3|5 repo_label 9?|6 branch_name 9?|7 finished_at_epoch_seconds 3?|8 result_type 9?|9 lines_added 5?|10 lines_removed 5?|11 changed_files 5?|12 project_started_at_epoch_seconds 3?", BackgroundComposerStatus];
      }
    };
    LiveActivityContentState = class _LiveActivityContentState extends __protoMessage3146 {
      constructor(data) {
        super();
        this.agents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LiveActivityContentState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LiveActivityContentState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LiveActivityContentState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveActivityContentState, a, b2);
      }
      static $() {
        return ["LiveActivityContentState|1 agents #0*", LiveActivityAgentEntry];
      }
    };
    SyncLiveActivityRequest = class _SyncLiveActivityRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        this.activityPushToken = "";
        this.stateVersion = protoInt64.zero;
        this.bundleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncLiveActivityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncLiveActivityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncLiveActivityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncLiveActivityRequest, a, b2);
      }
      static $() {
        return ["SyncLiveActivityRequest|1 device_id 9|2 platform #0|3 activity_push_token 9|4 content_state #1|5 state_version 4|6 bundle_id 9", PushPlatform, LiveActivityContentState];
      }
    };
    SyncLiveActivityResponse = class _SyncLiveActivityResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SyncLiveActivityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SyncLiveActivityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SyncLiveActivityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncLiveActivityResponse, a, b2);
      }
      static $() {
        return ["SyncLiveActivityResponse"];
      }
    };
    DeleteLiveActivityRequest = class _DeleteLiveActivityRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteLiveActivityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteLiveActivityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteLiveActivityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteLiveActivityRequest, a, b2);
      }
      static $() {
        return ["DeleteLiveActivityRequest|1 device_id 9|2 platform #0", PushPlatform];
      }
    };
    DeleteLiveActivityResponse = class _DeleteLiveActivityResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteLiveActivityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteLiveActivityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteLiveActivityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteLiveActivityResponse, a, b2);
      }
      static $() {
        return ["DeleteLiveActivityResponse"];
      }
    };
    VerifyBackgroundComposerAccessRequest = class _VerifyBackgroundComposerAccessRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.accessType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyBackgroundComposerAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyBackgroundComposerAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyBackgroundComposerAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyBackgroundComposerAccessRequest, a, b2);
      }
      static $() {
        return ["VerifyBackgroundComposerAccessRequest|1 bc_id 9|2 access_type 9"];
      }
    };
    VerifyBackgroundComposerAccessResponse = class _VerifyBackgroundComposerAccessResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.hasAccess = false;
        this.denialReason = BackgroundComposerAccessDenialReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyBackgroundComposerAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyBackgroundComposerAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyBackgroundComposerAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyBackgroundComposerAccessResponse, a, b2);
      }
      static $() {
        return ["VerifyBackgroundComposerAccessResponse|1 has_access 8|2 denial_reason #0|3 owner 9?", BackgroundComposerAccessDenialReason];
      }
    };
    ConvertPullRequestFromDraftRequest = class _ConvertPullRequestFromDraftRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertPullRequestFromDraftRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertPullRequestFromDraftRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertPullRequestFromDraftRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertPullRequestFromDraftRequest, a, b2);
      }
      static $() {
        return ["ConvertPullRequestFromDraftRequest|1 bc_id 9|2 pr_url 9?"];
      }
    };
    ConvertPullRequestFromDraftResponse = class _ConvertPullRequestFromDraftResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertPullRequestFromDraftResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertPullRequestFromDraftResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertPullRequestFromDraftResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertPullRequestFromDraftResponse, a, b2);
      }
      static $() {
        return ["ConvertPullRequestFromDraftResponse|1 success 8|2 error 9"];
      }
    };
    UpdatePullRequestBranchRequest = class _UpdatePullRequestBranchRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePullRequestBranchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePullRequestBranchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePullRequestBranchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePullRequestBranchRequest, a, b2);
      }
      static $() {
        return ["UpdatePullRequestBranchRequest|1 pr_url 9"];
      }
    };
    UpdatePullRequestBranchResponse = class _UpdatePullRequestBranchResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePullRequestBranchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePullRequestBranchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePullRequestBranchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePullRequestBranchResponse, a, b2);
      }
      static $() {
        return ["UpdatePullRequestBranchResponse|1 success 8|2 error 9|3 new_head_sha 9?"];
      }
    };