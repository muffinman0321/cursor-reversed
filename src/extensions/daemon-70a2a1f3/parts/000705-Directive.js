"use strict";

    init_esm2();
    init_cloud_agent_scope_pb();
    init_compact();
    __protoPackage153 = "aiserver.v1.";
    __protoMessage3144 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage153;
      }
    };
    SCMPullRequestState = enumType2(proto3, __protoPackage153, "SCMPullRequestState", [[0, "SCM_PULL_REQUEST_STATE_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_STATE_OPEN"], [2, "SCM_PULL_REQUEST_STATE_CLOSED"], [3, "SCM_PULL_REQUEST_STATE_MERGED"]]);
    SCMMergeability = enumType2(proto3, __protoPackage153, "SCMMergeability", [[0, "SCM_MERGEABILITY_UNSPECIFIED"], [1, "SCM_MERGEABILITY_UNKNOWN"], [2, "SCM_MERGEABILITY_MERGEABLE"], [3, "SCM_MERGEABILITY_CONFLICTING"]]);
    SCMCiStatus = enumType2(proto3, __protoPackage153, "SCMCiStatus", [[0, "SCM_CI_STATUS_UNSPECIFIED"], [1, "SCM_CI_STATUS_UNKNOWN"], [2, "SCM_CI_STATUS_SUCCESS"], [3, "SCM_CI_STATUS_FAILURE"], [4, "SCM_CI_STATUS_PENDING"]]);
    SCMPullRequestDiffFileStatus = enumType2(proto3, __protoPackage153, "SCMPullRequestDiffFileStatus", [[0, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED"], [2, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED"], [3, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED"], [4, "SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED"]]);
    SCMMergeMethod = enumType2(proto3, __protoPackage153, "SCMMergeMethod", [[0, "SCM_MERGE_METHOD_UNSPECIFIED"], [1, "SCM_MERGE_METHOD_MERGE"], [2, "SCM_MERGE_METHOD_SQUASH"], [3, "SCM_MERGE_METHOD_REBASE"]]);
    PrAgentForge = enumType2(proto3, __protoPackage153, "PrAgentForge", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1);
    PrAgentLaunchUnavailableReason = enumType2(proto3, __protoPackage153, "PrAgentLaunchUnavailableReason", [[0, "UNSPECIFIED"], [1, "CLOSED"], [2, "MERGED"], [3, "MISSING_HEAD"], [4, "WRITE_ACCESS_REQUIRED"], [5, "PERMISSION_UNAVAILABLE"], [6, "FORK_TARGET_UNSUPPORTED"], [7, "MIRROR_TARGET_UNSUPPORTED"], [8, "STATE_UNAVAILABLE"]], 1);
    SCMPullRequestStackSource = enumType2(proto3, __protoPackage153, "SCMPullRequestStackSource", [[0, "SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED"], [1, "SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN"], [2, "SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE"], [3, "SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE"]]);
    PullRequestFileContentsStatus = enumType2(proto3, __protoPackage153, "PullRequestFileContentsStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_FOUND"], [3, "TOO_LARGE"], [4, "NOT_SUPPORTED"], [5, "ERROR"]], 1);
    CheckLogExcerptStatus = enumType2(proto3, __protoPackage153, "CheckLogExcerptStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_SUPPORTED"], [3, "NOT_FOUND"], [4, "INSUFFICIENT_PERMISSIONS"], [5, "AUTH_REQUIRED"], [6, "ERROR"]], 1);
    GetPullRequestRequest = class _GetPullRequestRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestRequest|1 pr_url 9|2 skip_cache 8"];
      }
    };
    GetPullRequestResponse = class _GetPullRequestResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestResponse|1 pull_request #0", SCMPullRequest];
      }
    };
    GetPrAgentContextRequest = class _GetPrAgentContextRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrAgentContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrAgentContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrAgentContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrAgentContextRequest, a, b2);
      }
      static $() {
        return ["GetPrAgentContextRequest|1 pr_url 9|2 expected_scope #0?", CloudAgentRequestScope];
      }
    };
    PrAgentRepository = class _PrAgentRepository extends __protoMessage3144 {
      constructor(data) {
        super();
        this.host = "";
        this.owner = "";
        this.name = "";
        this.id = "";
        this.cloneUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrAgentRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrAgentRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrAgentRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrAgentRepository, a, b2);
      }
      static $() {
        return ["PrAgentRepository|1 host 9|2 owner 9|3 name 9|4 id 9|5 clone_url 9"];
      }
    };
    PrAgentRef = class _PrAgentRef extends __protoMessage3144 {
      constructor(data) {
        super();
        this.ref = "";
        this.sha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrAgentRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrAgentRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrAgentRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrAgentRef, a, b2);
      }
      static $() {
        return ["PrAgentRef|1 repository #0|2 ref 9|3 sha 9", PrAgentRepository];
      }
    };
    PrAgentAuthor = class _PrAgentAuthor extends __protoMessage3144 {
      constructor(data) {
        super();
        this.id = "";
        this.login = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrAgentAuthor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrAgentAuthor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrAgentAuthor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrAgentAuthor, a, b2);
      }
      static $() {
        return ["PrAgentAuthor|1 id 9|2 login 9|3 display_name 9"];
      }
    };
    PrAgentContext = class _PrAgentContext extends __protoMessage3144 {
      constructor(data) {
        super();
        this.forge = PrAgentForge.UNSPECIFIED;
        this.prUrl = "";
        this.number = 0;
        this.id = "";
        this.title = "";
        this.body = "";
        this.state = SCMPullRequestState.SCM_PULL_REQUEST_STATE_UNSPECIFIED;
        this.isDraft = false;
        this.launchUnavailableReason = PrAgentLaunchUnavailableReason.UNSPECIFIED;
        this.headBranchMissing = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrAgentContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrAgentContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrAgentContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrAgentContext, a, b2);
      }
      static $() {
        return ["PrAgentContext|1 forge #0|2 pr_url 9|3 number 5|4 id 9|5 title 9|6 body 9|7 author #1|8 state #2|9 is_draft 8|10 base #3|11 head #3|12 viewer_can_write_head 8?|13 launch_unavailable_reason #4|14 git_enterprise_uuid 9?|15 head_branch_missing 8", PrAgentForge, PrAgentAuthor, SCMPullRequestState, PrAgentRef, PrAgentLaunchUnavailableReason];
      }
    };
    GetPrAgentContextResponse = class _GetPrAgentContextResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPrAgentContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPrAgentContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPrAgentContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrAgentContextResponse, a, b2);
      }
      static $() {
        return ["GetPrAgentContextResponse|1 context #0", PrAgentContext];
      }
    };
    GetPullRequestStackRequest = class _GetPullRequestStackRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestStackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestStackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestStackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestStackRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestStackRequest|1 pr_url 9"];
      }
    };
    GetPullRequestStackResponse = class _GetPullRequestStackResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestStackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestStackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestStackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestStackResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestStackResponse|1 stack #0?", SCMPullRequestStack];
      }
    };
    SCMPullRequestStack = class _SCMPullRequestStack extends __protoMessage3144 {
      constructor(data) {
        super();
        this.source = SCMPullRequestStackSource.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED;
        this.members = [];
        this.edges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestStack().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestStack().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestStack().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStack, a, b2);
      }
      static $() {
        return ["SCMPullRequestStack|1 source #0|2 members #1*|3 edges #2*|4 base_ref_name 9?", SCMPullRequestStackSource, SCMPullRequestStackMember, SCMPullRequestStackEdge];
      }
    };
    SCMPullRequestStackMember = class _SCMPullRequestStackMember extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestStackMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestStackMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestStackMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStackMember, a, b2);
      }
      static $() {
        return ["SCMPullRequestStackMember|1 pull_request #0|2 position 5?", SCMPullRequest];
      }
    };
    SCMPullRequestStackEdge = class _SCMPullRequestStackEdge extends __protoMessage3144 {
      constructor(data) {
        super();
        this.parentPrUrl = "";
        this.childPrUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestStackEdge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestStackEdge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestStackEdge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStackEdge, a, b2);
      }
      static $() {
        return ["SCMPullRequestStackEdge|1 parent_pr_url 9|2 child_pr_url 9"];
      }
    };
    BatchGetPullRequestsRequest = class _BatchGetPullRequestsRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrls = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPullRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPullRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPullRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestsRequest, a, b2);
      }
      static $() {
        return ["BatchGetPullRequestsRequest|1 pr_urls 9*|2 skip_cache 8"];
      }
    };
    BatchGetPullRequestsResponse = class _BatchGetPullRequestsResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.pullRequests = {};
        this.failedPrUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPullRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPullRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPullRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestsResponse, a, b2);
      }
      static $() {
        return ["BatchGetPullRequestsResponse|1 pull_requests 9,#0|2 failed_pr_urls 9*", SCMPullRequest];
      }
    };
    BatchGetPullRequestStatusRequest = class _BatchGetPullRequestStatusRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrls = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPullRequestStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPullRequestStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPullRequestStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestStatusRequest, a, b2);
      }
      static $() {
        return ["BatchGetPullRequestStatusRequest|1 pr_urls 9*|2 skip_cache 8"];
      }
    };
    BatchGetPullRequestStatusResponse = class _BatchGetPullRequestStatusResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.statuses = {};
        this.failedPrUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPullRequestStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPullRequestStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPullRequestStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestStatusResponse, a, b2);
      }
      static $() {
        return ["BatchGetPullRequestStatusResponse|1 statuses 9,#0|2 failed_pr_urls 9*", SCMPullRequestStatus];
      }
    };
    SCMPullRequestStatus = class _SCMPullRequestStatus extends __protoMessage3144 {
      constructor(data) {
        super();
        this.title = "";
        this.state = SCMPullRequestState.SCM_PULL_REQUEST_STATE_UNSPECIFIED;
        this.isMerged = false;
        this.isDraft = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStatus, a, b2);
      }
      static $() {
        return ["SCMPullRequestStatus|1 title 9|2 state #0|3 is_merged 8|4 is_draft 8|5 degraded_by_rate_limit 8?|6 updated_at 9?", SCMPullRequestState];
      }
    };
    SCMPullRequest = class _SCMPullRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.id = "";
        this.prUrl = "";
        this.number = 0;
        this.title = "";
        this.state = SCMPullRequestState.SCM_PULL_REQUEST_STATE_UNSPECIFIED;
        this.isMerged = false;
        this.isDraft = false;
        this.repository = "";
        this.mergeable = SCMMergeability.SCM_MERGEABILITY_UNSPECIFIED;
        this.mergeStateStatus = "";
        this.ciStatus = SCMCiStatus.SCM_CI_STATUS_UNSPECIFIED;
        this.isAutoMergeEnabled = false;
        this.reviewers = [];
        this.requestedReviewers = [];
        this.stackSource = SCMPullRequestStackSource.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED;
        this.ciFailuresAwaitAction = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequest, a, b2);
      }
      static $() {
        return ["SCMPullRequest|1 id 9|2 pr_url 9|3 number 5|4 title 9|5 state #0|6 is_merged 8|7 is_draft 8|8 repository 9|9 head_ref_name 9?|10 base_ref_name 9?|11 mergeable #1|12 merge_state_status 9|13 review_decision 9?|14 ci_status #2|15 author_login 9?|16 created_at 9?|17 updated_at 9?|18 merged_at 9?|19 closed_at 9?|20 is_auto_merge_enabled 8|21 viewer_can_enable_auto_merge 8?|22 body 9?|23 commit_count 5?|24 review_count 5?|25 reviewers #3*|26 requested_reviewers #4*|27 merge_status_degraded_by_rate_limit 8?|28 requires_merge_queue 8?|29 is_in_merge_queue 8?|30 author_avatar_url 9?|31 stack_parent_id 9?|32 stack_id 9?|33 stack_source #5|34 stack_position 13?|35 ci_failures_await_action 8|37 mergeability_verdict #6?|38 additions 5?|39 deletions 5?|40 changed_files 5?|41 head_sha 9?|42 merge_queue #7?", SCMPullRequestState, SCMMergeability, SCMCiStatus, SCMPullRequestReviewer, SCMPullRequestRequestedReviewer, SCMPullRequestStackSource, SCMPullRequestMergeabilityVerdict, SCMMergeQueueStatus];
      }
    };
    SCMMergeQueueStatus = class _SCMMergeQueueStatus extends __protoMessage3144 {
      constructor(data) {
        super();
        this.state = "";
        this.stackPrNumbers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMMergeQueueStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMMergeQueueStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMMergeQueueStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMergeQueueStatus, a, b2);
      }
      static $() {
        return ["SCMMergeQueueStatus|1 state 9|2 position 13?|3 reason 9?|4 blocking_pr_number 5?|5 stack_pr_numbers 5*"];
      }
    };
    SCMPullRequestMergeabilityVerdict = class _SCMPullRequestMergeabilityVerdict extends __protoMessage3144 {
      constructor(data) {
        super();
        this.verdict = "";
        this.blockers = [];
        this.landedPullRequestNumbers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestMergeabilityVerdict().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestMergeabilityVerdict().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestMergeabilityVerdict().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestMergeabilityVerdict, a, b2);
      }
      static $() {
        return ["SCMPullRequestMergeabilityVerdict|1 verdict 9|2 blockers #0*|3 landed_pull_request_numbers 5*|4 default_merge_method #1?|5 evaluated_head_sha 9?", SCMPullRequestMergeabilityBlocker, SCMMergeMethod];
      }
    };
    SCMPullRequestMergeabilityBlocker = class _SCMPullRequestMergeabilityBlocker extends __protoMessage3144 {
      constructor(data) {
        super();
        this.kind = "";
        this.message = "";
        this.pullRequestNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestMergeabilityBlocker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestMergeabilityBlocker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestMergeabilityBlocker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestMergeabilityBlocker, a, b2);
      }
      static $() {
        return ["SCMPullRequestMergeabilityBlocker|1 kind 9|2 message 9|3 pull_request_number 5|4 required_checks_state 9?|5 required_approval_count 5?|6 approved_count 5?|7 conflict_inherited_from_downstack 8?|8 invalid_stack_reason 9?"];
      }
    };
    SCMPullRequestReviewer = class _SCMPullRequestReviewer extends __protoMessage3144 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestReviewer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestReviewer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestReviewer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestReviewer, a, b2);
      }
      static $() {
        return ["SCMPullRequestReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 state 9?"];
      }
    };
    SCMPullRequestRequestedReviewer = class _SCMPullRequestRequestedReviewer extends __protoMessage3144 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestRequestedReviewer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestRequestedReviewer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestRequestedReviewer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestRequestedReviewer, a, b2);
      }
      static $() {
        return ["SCMPullRequestRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
      }
    };
    GetPullRequestDiffRequest = class _GetPullRequestDiffRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestDiffRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestDiffRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestDiffRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiffRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestDiffRequest|1 pr_url 9"];
      }
    };
    GetPullRequestFileContentsRequest = class _GetPullRequestFileContentsRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.path = "";
        this.ref = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestFileContentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestFileContentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestFileContentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestFileContentsRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestFileContentsRequest|1 pr_url 9|2 path 9|3 ref 9|4 max_bytes 13?"];
      }
    };
    GetPullRequestFileContentsResponse = class _GetPullRequestFileContentsResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.status = PullRequestFileContentsStatus.UNSPECIFIED;
        this.contentBase64 = "";
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestFileContentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestFileContentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestFileContentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestFileContentsResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestFileContentsResponse|1 status #0|2 content_base64 9|3 size_bytes 4", PullRequestFileContentsStatus];
      }
    };
    GetPullRequestChecksRequest = class _GetPullRequestChecksRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestChecksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestChecksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestChecksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestChecksRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestChecksRequest|1 pr_url 9|2 skip_cache 8"];
      }
    };
    GetPullRequestChecksResponse = class _GetPullRequestChecksResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestChecksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestChecksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestChecksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestChecksResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestChecksResponse|1 check_status #0?", PRCheckStatus];
      }
    };
    PRCheckStatus = class _PRCheckStatus extends __protoMessage3144 {
      constructor(data) {
        super();
        this.overallState = "";
        this.successCount = 0;
        this.failureCount = 0;
        this.pendingCount = 0;
        this.neutralCount = 0;
        this.skippedCount = 0;
        this.totalCount = 0;
        this.checks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRCheckStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRCheckStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRCheckStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheckStatus, a, b2);
      }
      static $() {
        return ["PRCheckStatus|1 overall_state 9|2 success_count 5|3 failure_count 5|4 pending_count 5|5 neutral_count 5|6 skipped_count 5|7 total_count 5|8 checks #0*|9 required_failure_count 5?|10 required_pending_count 5?|11 action_required_count 5?", PRCheck];
      }
    };
    PRCheckAnnotation = class _PRCheckAnnotation extends __protoMessage3144 {
      constructor(data) {
        super();
        this.path = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRCheckAnnotation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRCheckAnnotation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRCheckAnnotation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheckAnnotation, a, b2);
      }
      static $() {
        return ["PRCheckAnnotation|1 path 9|2 start_line 5?|3 end_line 5?|4 annotation_level 9?|5 title 9?|6 message 9"];
      }
    };
    PRCheck = class _PRCheck extends __protoMessage3144 {
      constructor(data) {
        super();
        this.name = "";
        this.status = "";
        this.canRerun = false;
        this.annotations = [];
        this.annotationsTruncated = false;
        this.isRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRCheck().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRCheck().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRCheck().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheck, a, b2);
      }
      static $() {
        return ["PRCheck|1 name 9|2 status 9|3 details_url 9?|4 summary 9?|5 started_at 9?|6 completed_at 9?|7 provider 9?|8 provider_check_id 9?|9 can_rerun 8|10 rerun_disabled_reason 9?|11 annotations #0*|12 annotations_truncated 8|13 is_required 8", PRCheckAnnotation];
      }
    };
    GetSCMPullRequestCommitsRequest = class _GetSCMPullRequestCommitsRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSCMPullRequestCommitsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSCMPullRequestCommitsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSCMPullRequestCommitsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestCommitsRequest, a, b2);
      }
      static $() {
        return ["GetSCMPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?|3 skip_cache 8"];
      }
    };
    GetSCMPullRequestCommitsResponse = class _GetSCMPullRequestCommitsResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.commits = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSCMPullRequestCommitsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSCMPullRequestCommitsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSCMPullRequestCommitsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestCommitsResponse, a, b2);
      }
      static $() {
        return ["GetSCMPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", SCMPullRequestCommit];
      }
    };