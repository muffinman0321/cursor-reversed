TrackedTask = class _TrackedTask extends __protoMessage3146 {
      constructor(data) {
        super();
        this.key = "";
        this.number = 0;
        this.title = "";
        this.statusId = "";
        this.orderKey = "";
        this.links = [];
        this.statusChangedAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.updatedSeq = protoInt64.zero;
        this.deleted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTask().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTask().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTask().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTask, a, b2);
      }
      static $() {
        return ["TrackedTask|1 key 9|2 number 5|3 title 9|4 status_id 9|5 owner_user_id 3?|6 parent_number 5?|7 order_key 9|8 links #0*|9 status_changed_at_ms 3|10 updated_at_ms 3|11 updated_seq 3|12 deleted 8", TrackedTaskLink];
      }
    };
    TrackedTaskLink = class _TrackedTaskLink extends __protoMessage3146 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskLink, a, b2);
      }
      static $() {
        return ["TrackedTaskLink|1 agent_bc_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", TrackedTaskPrLink, TrackedTaskDocumentLink, TrackedTaskUrlLink];
      }
    };
    TrackedTaskPrLink = class _TrackedTaskPrLink extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        this.source = "";
        this.openedByAgentBcId = "";
        this.countsForCompletion = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskPrLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskPrLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskPrLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskPrLink, a, b2);
      }
      static $() {
        return ["TrackedTaskPrLink|1 url 9|2 source 9|3 opened_by_agent_bc_id 9|4 counts_for_completion 8|5 number 5?"];
      }
    };
    TrackedTaskDocumentLink = class _TrackedTaskDocumentLink extends __protoMessage3146 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskDocumentLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskDocumentLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskDocumentLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskDocumentLink, a, b2);
      }
      static $() {
        return ["TrackedTaskDocumentLink|1 path 9|2 label 9?"];
      }
    };
    TrackedTaskUrlLink = class _TrackedTaskUrlLink extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskUrlLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskUrlLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskUrlLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskUrlLink, a, b2);
      }
      static $() {
        return ["TrackedTaskUrlLink|1 url 9|2 label 9?"];
      }
    };
    TrackedTaskStatus = class _TrackedTaskStatus extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.icon = "";
        this.category = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskStatus, a, b2);
      }
      static $() {
        return ["TrackedTaskStatus|1 id 9|2 label 9|3 icon 9|4 category 9"];
      }
    };
    TrackedTaskMember = class _TrackedTaskMember extends __protoMessage3146 {
      constructor(data) {
        super();
        this.userId = protoInt64.zero;
        this.displayName = "";
        this.isProjectOwner = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskMember, a, b2);
      }
      static $() {
        return ["TrackedTaskMember|1 user_id 3|2 display_name 9|3 avatar_url 9?|4 is_project_owner 8"];
      }
    };
    MutateProjectTrackedTasksRequest = class _MutateProjectTrackedTasksRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.projectBcId = "";
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MutateProjectTrackedTasksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MutateProjectTrackedTasksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MutateProjectTrackedTasksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MutateProjectTrackedTasksRequest, a, b2);
      }
      static $() {
        return ["MutateProjectTrackedTasksRequest|1 project_bc_id 9|3 edits #0*", TrackedTaskEdit];
      }
    };
    TrackedTaskEdit = class _TrackedTaskEdit extends __protoMessage3146 {
      constructor(data) {
        super();
        this.number = 0;
        this.statusId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskEdit, a, b2);
      }
      static $() {
        return ["TrackedTaskEdit|1 number 5|2 status_id 9"];
      }
    };
    MutateProjectTrackedTasksResponse = class _MutateProjectTrackedTasksResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.asOfSeq = protoInt64.zero;
        this.tasks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MutateProjectTrackedTasksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MutateProjectTrackedTasksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MutateProjectTrackedTasksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MutateProjectTrackedTasksResponse, a, b2);
      }
      static $() {
        return ["MutateProjectTrackedTasksResponse|1 as_of_seq 3|2 tasks #0*", TrackedTask];
      }
    };
    ClearWorkerManagerRequest = class _ClearWorkerManagerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClearWorkerManagerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClearWorkerManagerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClearWorkerManagerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearWorkerManagerRequest, a, b2);
      }
      static $() {
        return ["ClearWorkerManagerRequest|1 worker_bc_id 9"];
      }
    };
    ClearWorkerManagerResponse = class _ClearWorkerManagerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClearWorkerManagerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClearWorkerManagerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClearWorkerManagerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearWorkerManagerResponse, a, b2);
      }
      static $() {
        return ["ClearWorkerManagerResponse"];
      }
    };
    ListWorkersForManagerRequest = class _ListWorkersForManagerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.managerBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListWorkersForManagerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListWorkersForManagerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListWorkersForManagerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkersForManagerRequest, a, b2);
      }
      static $() {
        return ["ListWorkersForManagerRequest|1 manager_bc_id 9"];
      }
    };
    WorkerManagerMembership = class _WorkerManagerMembership extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.managerBcId = "";
        this.spawnKind = ManagerSpawnKind.UNSPECIFIED;
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerManagerMembership().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerManagerMembership().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerManagerMembership().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerManagerMembership, a, b2);
      }
      static $() {
        return ["WorkerManagerMembership|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?|5 status #1", ManagerSpawnKind, BackgroundComposerStatus];
      }
    };
    ListWorkersForManagerResponse = class _ListWorkersForManagerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.memberships = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListWorkersForManagerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListWorkersForManagerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListWorkersForManagerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkersForManagerResponse, a, b2);
      }
      static $() {
        return ["ListWorkersForManagerResponse|1 memberships #0*", WorkerManagerMembership];
      }
    };
    ListProjectSubtreesRequest = class _ListProjectSubtreesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.rootBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListProjectSubtreesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListProjectSubtreesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListProjectSubtreesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProjectSubtreesRequest, a, b2);
      }
      static $() {
        return ["ListProjectSubtreesRequest|1 root_bc_ids 9*"];
      }
    };
    ProjectSubtreeStatusCount = class _ProjectSubtreeStatusCount extends __protoMessage3146 {
      constructor(data) {
        super();
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSubtreeStatusCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSubtreeStatusCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSubtreeStatusCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSubtreeStatusCount, a, b2);
      }
      static $() {
        return ["ProjectSubtreeStatusCount|1 status #0|2 count 5", BackgroundComposerStatus];
      }
    };
    ProjectSubtreeNode = class _ProjectSubtreeNode extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.managerBcId = "";
        this.name = "";
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.prUrl = "";
        this.lastActivityAtMs = 0;
        this.depth = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSubtreeNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSubtreeNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSubtreeNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSubtreeNode, a, b2);
      }
      static $() {
        return ["ProjectSubtreeNode|1 bc_id 9|2 manager_bc_id 9|3 name 9|4 status #0|5 pr_url 9|6 last_activity_at_ms 1|7 depth 5|8 subagents_status #0?", BackgroundComposerStatus];
      }
    };
    ProjectSubtree = class _ProjectSubtree extends __protoMessage3146 {
      constructor(data) {
        super();
        this.rootBcId = "";
        this.statusCounts = [];
        this.nodes = [];
        this.omittedCount = 0;
        this.prUrls = [];
        this.truncated = false;
        this.omittedActiveCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSubtree().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSubtree().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSubtree().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSubtree, a, b2);
      }
      static $() {
        return ["ProjectSubtree|1 root_bc_id 9|2 status_counts #0*|3 nodes #1*|4 omitted_count 5|5 pr_urls 9*|6 truncated 8|7 subagents_status #2?|8 omitted_active_count 5", ProjectSubtreeStatusCount, ProjectSubtreeNode, BackgroundComposerStatus];
      }
    };
    ListProjectSubtreesResponse = class _ListProjectSubtreesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.subtrees = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListProjectSubtreesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListProjectSubtreesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListProjectSubtreesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProjectSubtreesResponse, a, b2);
      }
      static $() {
        return ["ListProjectSubtreesResponse|1 subtrees #0*", ProjectSubtree];
      }
    };
    BackgroundComposerApprovalPullRequestFile = class _BackgroundComposerApprovalPullRequestFile extends __protoMessage3146 {
      constructor(data) {
        super();
        this.path = "";
        this.additions = 0;
        this.deletions = 0;
        this.hasStats = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerApprovalPullRequestFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerApprovalPullRequestFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerApprovalPullRequestFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerApprovalPullRequestFile, a, b2);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequestFile|1 path 9|2 additions 5|3 deletions 5|4 has_stats 8"];
      }
    };
    BackgroundComposerApprovalPullRequestAuthor = class _BackgroundComposerApprovalPullRequestAuthor extends __protoMessage3146 {
      constructor(data) {
        super();
        this.login = "";
        this.displayName = "";
        this.avatarUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerApprovalPullRequestAuthor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerApprovalPullRequestAuthor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerApprovalPullRequestAuthor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerApprovalPullRequestAuthor, a, b2);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequestAuthor|1 login 9|2 display_name 9|3 avatar_url 9"];
      }
    };
    BackgroundComposerApprovalPullRequest = class _BackgroundComposerApprovalPullRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.title = "";
        this.summary = "";
        this.baseRef = "";
        this.headRef = "";
        this.additions = 0;
        this.deletions = 0;
        this.changedFiles = 0;
        this.url = "";
        this.number = 0;
        this.repository = "";
        this.fileEntries = [];
        this.mergeMethod = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerApprovalPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerApprovalPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerApprovalPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerApprovalPullRequest, a, b2);
      }
      static $() {
        return ["BackgroundComposerApprovalPullRequest|1 title 9|2 summary 9|3 base_ref 9|4 head_ref 9|5 additions 5|6 deletions 5|7 changed_files 5|9 url 9|10 number 5|11 repository 9|12 author #0?|13 file_entries #1*|14 merge_method 9", BackgroundComposerApprovalPullRequestAuthor, BackgroundComposerApprovalPullRequestFile];
      }
    };
    BackgroundComposerApprovalUpdate = class _BackgroundComposerApprovalUpdate extends __protoMessage3146 {
      constructor(data) {
        super();
        this.approvalId = "";
        this.state = BackgroundComposerApprovalState.UNSPECIFIED;
        this.kind = BackgroundComposerApprovalKind.UNSPECIFIED;
        this.headline = "";
        this.operation = "";
        this.target = "";
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerApprovalUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerApprovalUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerApprovalUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerApprovalUpdate, a, b2);
      }
      static $() {
        return ["BackgroundComposerApprovalUpdate|1 approval_id 9|2 state #0|3 kind #1|4 headline 9|5 operation 9|6 target 9|7 expires_at_ms 3|8 pull_request #2?", BackgroundComposerApprovalState, BackgroundComposerApprovalKind, BackgroundComposerApprovalPullRequest];
      }
    };
    BackgroundComposerUpdateEvent = class _BackgroundComposerUpdateEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.kind = BackgroundComposerUpdateKind.UNSPECIFIED;
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        this.isArchived = false;
        this.isUnread = false;
        this.updatedAtMs = protoInt64.zero;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.hasPendingInteraction = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerUpdateEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerUpdateEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerUpdateEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUpdateEvent, a, b2);
      }
      static $() {
        return ["BackgroundComposerUpdateEvent|1 bc_id 9|2 kind #0|3 workflow_status #1|4 is_archived 8|5 is_unread 8|6 updated_at_ms 3|7 last_message_activity_at_ms 3?|8 source #2|9 manager_bc_id 9?|10 parent_bc_id 9?|11 owning_user_id 3?|12 owning_team_id 5?|13 has_pending_interaction 8|14 manager_spawn_kind 9?|15 approval #3?|16 last_read_at_ms 3?|17 machine_pressure #4?|18 is_subtree_rollup 8?", BackgroundComposerUpdateKind, CloudAgentWorkflowStatus, BackgroundComposerSource, BackgroundComposerApprovalUpdate, BackgroundComposerMachinePressure];
      }
    };
    StreamBackgroundComposerUpdatesRequest = class _StreamBackgroundComposerUpdatesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotIncludeHiddenSources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBackgroundComposerUpdatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBackgroundComposerUpdatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBackgroundComposerUpdatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerUpdatesRequest, a, b2);
      }
      static $() {
        return ["StreamBackgroundComposerUpdatesRequest|1 resume_cursor 9?|2 team_id 5?|3 snapshot_n 5?|4 snapshot_include_archived 8?|5 snapshot_include_hidden_sources #0*|6 snapshot_include_pinned_state 8?|7 snapshot_include_workers 8?|8 snapshot_include_subagents 8?", BackgroundComposerSource];
      }
    };
    StreamBackgroundComposerUpdatesResponse = class _StreamBackgroundComposerUpdatesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBackgroundComposerUpdatesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBackgroundComposerUpdatesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBackgroundComposerUpdatesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerUpdatesResponse, a, b2);
      }
      static $() {
        return ["StreamBackgroundComposerUpdatesResponse|1 snapshot #0 response|2 event #1 response|3 heartbeat #2 response", BackgroundComposerUpdatesSnapshot, BackgroundComposerUpdateEventWithCursor, BackgroundComposerUpdatesHeartbeat];
      }
    };
    BackgroundComposerUpdatesSnapshot = class _BackgroundComposerUpdatesSnapshot extends __protoMessage3146 {
      constructor(data) {
        super();
        this.resumeCursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerUpdatesSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerUpdatesSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerUpdatesSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUpdatesSnapshot, a, b2);
      }
      static $() {
        return ["BackgroundComposerUpdatesSnapshot|1 list #0|2 resume_cursor 9", ListBackgroundComposersResponse];
      }
    };
    BackgroundComposerUpdateEventWithCursor = class _BackgroundComposerUpdateEventWithCursor extends __protoMessage3146 {
      constructor(data) {
        super();
        this.resumeCursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerUpdateEventWithCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerUpdateEventWithCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerUpdateEventWithCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUpdateEventWithCursor, a, b2);
      }
      static $() {
        return ["BackgroundComposerUpdateEventWithCursor|1 event #0|2 resume_cursor 9", BackgroundComposerUpdateEvent];
      }
    };
    BackgroundComposerUpdatesHeartbeat = class _BackgroundComposerUpdatesHeartbeat extends __protoMessage3146 {
      constructor(data) {
        super();
        this.resumeCursor = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerUpdatesHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerUpdatesHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerUpdatesHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUpdatesHeartbeat, a, b2);
      }
      static $() {
        return ["BackgroundComposerUpdatesHeartbeat|1 resume_cursor 9"];
      }
    };
    UpdateBackgroundComposerExperimentalModelOptOutRequest = class _UpdateBackgroundComposerExperimentalModelOptOutRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.useExperimentalModelOptOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerExperimentalModelOptOutRequest, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerExperimentalModelOptOutRequest|1 bc_id 9|2 use_experimental_model_opt_out 8"];
      }
    };
    UpdateBackgroundComposerExperimentalModelOptOutResponse = class _UpdateBackgroundComposerExperimentalModelOptOutResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerExperimentalModelOptOutResponse, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerExperimentalModelOptOutResponse"];
      }
    };
    RefreshGithubAccessTokenInBackgroundComposerRequest = class _RefreshGithubAccessTokenInBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshGithubAccessTokenInBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["RefreshGithubAccessTokenInBackgroundComposerRequest|1 bc_id 9"];
      }
    };
    RefreshGithubAccessTokenInBackgroundComposerResponse = class _RefreshGithubAccessTokenInBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshGithubAccessTokenInBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["RefreshGithubAccessTokenInBackgroundComposerResponse"];
      }
    };
    CreateBackgroundComposerPodRequest = class _CreateBackgroundComposerPodRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.includeSecrets = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerPodRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerPodRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerPodRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodRequest, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerPodRequest|1 devcontainer_starting_point #0|2 include_secrets 8|3 force_cluster 9?|4 force_machine_template 9?|32 client_ip 9?", DevcontainerStartingPoint];
      }
    };
    CreateBackgroundComposerPodResponse = class _CreateBackgroundComposerPodResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.podId = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerPodResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerPodResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerPodResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodResponse, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerPodResponse|1 pod_id 9|2 workspace_root_path 9"];
      }
    };
    PreWarmPodRequest = class _PreWarmPodRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreWarmPodRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreWarmPodRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreWarmPodRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreWarmPodRequest, a, b2);
      }
      static $() {
        return ["PreWarmPodRequest|1 start_request #0", StartBackgroundComposerFromSnapshotRequest];
      }
    };