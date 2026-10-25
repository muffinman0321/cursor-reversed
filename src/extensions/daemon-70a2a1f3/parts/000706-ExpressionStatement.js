SCMPullRequestCommit = class _SCMPullRequestCommit extends __protoMessage3144 {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.additions = 0;
        this.deletions = 0;
        this.authors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestCommit, a, b2);
      }
      static $() {
        return ["SCMPullRequestCommit|1 sha 9|2 message 9|3 committed_date 9?|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0?|8 committer #0?|9 authors #0*", SCMPullRequestCommitUser];
      }
    };
    SCMPullRequestCommitUser = class _SCMPullRequestCommitUser extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestCommitUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestCommitUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestCommitUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestCommitUser, a, b2);
      }
      static $() {
        return ["SCMPullRequestCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
      }
    };
    GetSCMPullRequestTimelineEventsRequest = class _GetSCMPullRequestTimelineEventsRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestTimelineEventsRequest, a, b2);
      }
      static $() {
        return ["GetSCMPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?|3 skip_cache 8"];
      }
    };
    GetSCMPullRequestTimelineEventsResponse = class _GetSCMPullRequestTimelineEventsResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.events = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestTimelineEventsResponse, a, b2);
      }
      static $() {
        return ["GetSCMPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", SCMPullRequestTimelineEvent];
      }
    };
    SCMPullRequestTimelineEvent = class _SCMPullRequestTimelineEvent extends __protoMessage3144 {
      constructor(data) {
        super();
        this.id = "";
        this.eventType = "";
        this.createdAt = "";
        this.systemActor = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestTimelineEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestTimelineEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestTimelineEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestTimelineEvent, a, b2);
      }
      static $() {
        return ["SCMPullRequestTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?|7 system_actor 8", SCMPullRequestTimelineActor];
      }
    };
    SCMPullRequestTimelineActor = class _SCMPullRequestTimelineActor extends __protoMessage3144 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestTimelineActor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestTimelineActor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestTimelineActor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestTimelineActor, a, b2);
      }
      static $() {
        return ["SCMPullRequestTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
      }
    };
    GetPullRequestDiffResponse = class _GetPullRequestDiffResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.files = [];
        this.baseSha = "";
        this.headSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestDiffResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestDiffResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestDiffResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiffResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestDiffResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_ref_name 9?|5 head_ref_name 9?", SCMPullRequestDiffFile];
      }
    };
    StreamPullRequestDiffResponse = class _StreamPullRequestDiffResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestDiffResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestDiffResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestDiffResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestDiffResponse, a, b2);
      }
      static $() {
        return ["StreamPullRequestDiffResponse|1 start #0 event|2 files #1 event|3 end #2 event|4 patch_append #3 event", StreamPullRequestDiffStart, StreamPullRequestDiffFiles, StreamPullRequestDiffEnd, StreamPullRequestDiffPatchAppend];
      }
    };
    StreamPullRequestDiffStart = class _StreamPullRequestDiffStart extends __protoMessage3144 {
      constructor(data) {
        super();
        this.baseSha = "";
        this.headSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestDiffStart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestDiffStart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestDiffStart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestDiffStart, a, b2);
      }
      static $() {
        return ["StreamPullRequestDiffStart|1 base_sha 9|2 head_sha 9|3 base_ref_name 9?|4 head_ref_name 9?"];
      }
    };
    StreamPullRequestDiffFiles = class _StreamPullRequestDiffFiles extends __protoMessage3144 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestDiffFiles().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestDiffFiles().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestDiffFiles().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestDiffFiles, a, b2);
      }
      static $() {
        return ["StreamPullRequestDiffFiles|1 files #0*", SCMPullRequestDiffFile];
      }
    };
    StreamPullRequestDiffEnd = class _StreamPullRequestDiffEnd extends __protoMessage3144 {
      constructor(data) {
        super();
        this.fileCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestDiffEnd().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestDiffEnd().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestDiffEnd().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestDiffEnd, a, b2);
      }
      static $() {
        return ["StreamPullRequestDiffEnd|1 file_count 13"];
      }
    };
    StreamPullRequestDiffPatchAppend = class _StreamPullRequestDiffPatchAppend extends __protoMessage3144 {
      constructor(data) {
        super();
        this.patch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestDiffPatchAppend().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestDiffPatchAppend().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestDiffPatchAppend().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestDiffPatchAppend, a, b2);
      }
      static $() {
        return ["StreamPullRequestDiffPatchAppend|1 patch 9"];
      }
    };
    GetBranchComparisonRequest = class _GetBranchComparisonRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBranchComparisonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBranchComparisonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBranchComparisonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBranchComparisonRequest, a, b2);
      }
      static $() {
        return ["GetBranchComparisonRequest|1 repo_url 9|2 branch_name 9|3 base_branch 9?"];
      }
    };
    GetBranchComparisonResponse = class _GetBranchComparisonResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.files = [];
        this.baseSha = "";
        this.headSha = "";
        this.baseBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBranchComparisonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBranchComparisonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBranchComparisonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBranchComparisonResponse, a, b2);
      }
      static $() {
        return ["GetBranchComparisonResponse|1 files #0*|2 base_sha 9|3 head_sha 9|4 base_branch 9", SCMPullRequestDiffFile];
      }
    };
    SCMGetPullRequestForBranchRequest = class _SCMGetPullRequestForBranchRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMGetPullRequestForBranchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMGetPullRequestForBranchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMGetPullRequestForBranchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMGetPullRequestForBranchRequest, a, b2);
      }
      static $() {
        return ["SCMGetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
      }
    };
    SCMGetPullRequestForBranchResponse = class _SCMGetPullRequestForBranchResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMGetPullRequestForBranchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMGetPullRequestForBranchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMGetPullRequestForBranchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMGetPullRequestForBranchResponse, a, b2);
      }
      static $() {
        return ["SCMGetPullRequestForBranchResponse|1 pr_urls 9*"];
      }
    };
    SCMBranchRef = class _SCMBranchRef extends __protoMessage3144 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMBranchRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMBranchRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMBranchRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBranchRef, a, b2);
      }
      static $() {
        return ["SCMBranchRef|1 repo_url 9|2 branch_name 9"];
      }
    };
    SCMBatchGetPullRequestForBranchRequest = class _SCMBatchGetPullRequestForBranchRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.branches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBatchGetPullRequestForBranchRequest, a, b2);
      }
      static $() {
        return ["SCMBatchGetPullRequestForBranchRequest|1 branches #0*|2 skip_cache 8?", SCMBranchRef];
      }
    };
    SCMBranchPullRequests = class _SCMBranchPullRequests extends __protoMessage3144 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMBranchPullRequests().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMBranchPullRequests().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMBranchPullRequests().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBranchPullRequests, a, b2);
      }
      static $() {
        return ["SCMBranchPullRequests|1 repo_url 9|2 branch_name 9|3 pr_urls 9*"];
      }
    };
    SCMBatchGetPullRequestForBranchResponse = class _SCMBatchGetPullRequestForBranchResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBatchGetPullRequestForBranchResponse, a, b2);
      }
      static $() {
        return ["SCMBatchGetPullRequestForBranchResponse|1 results #0*", SCMBranchPullRequests];
      }
    };
    SCMPullRequestDiffFile = class _SCMPullRequestDiffFile extends __protoMessage3144 {
      constructor(data) {
        super();
        this.filename = "";
        this.status = SCMPullRequestDiffFileStatus.SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMPullRequestDiffFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMPullRequestDiffFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMPullRequestDiffFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestDiffFile, a, b2);
      }
      static $() {
        return ["SCMPullRequestDiffFile|1 filename 9|2 previous_filename 9?|3 status #0|4 original_contents 9?|5 modified_contents 9?|6 patch 9?|7 is_generated 8?", SCMPullRequestDiffFileStatus];
      }
    };
    SCMMergePullRequestRequest = class _SCMMergePullRequestRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mergeMethod = SCMMergeMethod.SCM_MERGE_METHOD_UNSPECIFIED;
        this.useMergeQueue = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMMergePullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMMergePullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMMergePullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMergePullRequestRequest, a, b2);
      }
      static $() {
        return ["SCMMergePullRequestRequest|1 pr_url 9|2 merge_method #0|3 use_merge_queue 8", SCMMergeMethod];
      }
    };
    SCMMergePullRequestResponse = class _SCMMergePullRequestResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        this.wasEnqueued = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMMergePullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMMergePullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMMergePullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMergePullRequestResponse, a, b2);
      }
      static $() {
        return ["SCMMergePullRequestResponse|1 success 8|2 error 9|3 pr_node_id 9?|4 was_enqueued 8|5 merge_queue #0?", SCMMergeQueueStatus];
      }
    };
    SCMUpdatePullRequestTitleRequest = class _SCMUpdatePullRequestTitleRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMUpdatePullRequestTitleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMUpdatePullRequestTitleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMUpdatePullRequestTitleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMUpdatePullRequestTitleRequest, a, b2);
      }
      static $() {
        return ["SCMUpdatePullRequestTitleRequest|1 pr_url 9|2 title 9"];
      }
    };
    SCMUpdatePullRequestTitleResponse = class _SCMUpdatePullRequestTitleResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMUpdatePullRequestTitleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMUpdatePullRequestTitleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMUpdatePullRequestTitleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMUpdatePullRequestTitleResponse, a, b2);
      }
      static $() {
        return ["SCMUpdatePullRequestTitleResponse|1 success 8|2 error 9"];
      }
    };
    SCMMakePullRequestReadyRequest = class _SCMMakePullRequestReadyRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMMakePullRequestReadyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMMakePullRequestReadyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMMakePullRequestReadyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMakePullRequestReadyRequest, a, b2);
      }
      static $() {
        return ["SCMMakePullRequestReadyRequest|1 pr_url 9"];
      }
    };
    SCMMakePullRequestReadyResponse = class _SCMMakePullRequestReadyResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMMakePullRequestReadyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMMakePullRequestReadyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMMakePullRequestReadyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMakePullRequestReadyResponse, a, b2);
      }
      static $() {
        return ["SCMMakePullRequestReadyResponse|1 success 8|2 error 9"];
      }
    };
    SCMClosePullRequestRequest = class _SCMClosePullRequestRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMClosePullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMClosePullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMClosePullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMClosePullRequestRequest, a, b2);
      }
      static $() {
        return ["SCMClosePullRequestRequest|1 pr_url 9"];
      }
    };
    SCMClosePullRequestResponse = class _SCMClosePullRequestResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMClosePullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMClosePullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMClosePullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMClosePullRequestResponse, a, b2);
      }
      static $() {
        return ["SCMClosePullRequestResponse|1 success 8|2 error 9"];
      }
    };
    SCMReopenPullRequestRequest = class _SCMReopenPullRequestRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMReopenPullRequestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMReopenPullRequestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMReopenPullRequestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMReopenPullRequestRequest, a, b2);
      }
      static $() {
        return ["SCMReopenPullRequestRequest|1 pr_url 9"];
      }
    };
    SCMReopenPullRequestResponse = class _SCMReopenPullRequestResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMReopenPullRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMReopenPullRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMReopenPullRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMReopenPullRequestResponse, a, b2);
      }
      static $() {
        return ["SCMReopenPullRequestResponse|1 success 8|2 error 9"];
      }
    };
    SCMEnablePullRequestAutoMergeRequest = class _SCMEnablePullRequestAutoMergeRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mergeMethod = SCMMergeMethod.SCM_MERGE_METHOD_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMEnablePullRequestAutoMergeRequest, a, b2);
      }
      static $() {
        return ["SCMEnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method #0", SCMMergeMethod];
      }
    };
    SCMEnablePullRequestAutoMergeResponse = class _SCMEnablePullRequestAutoMergeResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMEnablePullRequestAutoMergeResponse, a, b2);
      }
      static $() {
        return ["SCMEnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    };
    SCMDisablePullRequestAutoMergeRequest = class _SCMDisablePullRequestAutoMergeRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMDisablePullRequestAutoMergeRequest, a, b2);
      }
      static $() {
        return ["SCMDisablePullRequestAutoMergeRequest|1 pr_url 9"];
      }
    };
    SCMDisablePullRequestAutoMergeResponse = class _SCMDisablePullRequestAutoMergeResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMDisablePullRequestAutoMergeResponse, a, b2);
      }
      static $() {
        return ["SCMDisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    };
    SCMRemovePullRequestFromMergeQueueRequest = class _SCMRemovePullRequestFromMergeQueueRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMRemovePullRequestFromMergeQueueRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMRemovePullRequestFromMergeQueueRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMRemovePullRequestFromMergeQueueRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMRemovePullRequestFromMergeQueueRequest, a, b2);
      }
      static $() {
        return ["SCMRemovePullRequestFromMergeQueueRequest|1 pr_url 9"];
      }
    };
    SCMRemovePullRequestFromMergeQueueResponse = class _SCMRemovePullRequestFromMergeQueueResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SCMRemovePullRequestFromMergeQueueResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SCMRemovePullRequestFromMergeQueueResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SCMRemovePullRequestFromMergeQueueResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMRemovePullRequestFromMergeQueueResponse, a, b2);
      }
      static $() {
        return ["SCMRemovePullRequestFromMergeQueueResponse|1 success 8|2 error 9|3 merge_queue #0?", SCMMergeQueueStatus];
      }
    };
    GetPullRequestCheckLogExcerptRequest = class _GetPullRequestCheckLogExcerptRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.provider = "";
        this.providerCheckId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCheckLogExcerptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCheckLogExcerptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCheckLogExcerptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCheckLogExcerptRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestCheckLogExcerptRequest|1 pr_url 9|2 provider 9|3 provider_check_id 9|4 max_bytes 13?"];
      }
    };
    GetPullRequestCodeownersRequest = class _GetPullRequestCodeownersRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.paths = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCodeownersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCodeownersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCodeownersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCodeownersRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestCodeownersRequest|1 pr_url 9|2 paths 9*|3 skip_cache 8"];
      }
    };