ListPrBackgroundComposersResponse = class _ListPrBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.involvedComposers = [];
        this.otherComposers = [];
        this.nextInvolvedPageToken = "";
        this.nextOtherPageToken = "";
        this.involvedCountCapped = 0;
        this.selectedHasDirectActivity = false;
        this.participants = [];
        this.participantDetailsUnavailable = false;
        this.subscribedBcIds = [];
        this.watchingComposers = [];
        this.coordinatorComposers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPrBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPrBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPrBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["ListPrBackgroundComposersResponse|1 involved_composers #0*|2 other_composers #0*|3 next_involved_page_token 9|4 next_other_page_token 9|5 involved_count_capped 13|6 sole_involved_bc_id 9?|7 selected_composer #0?|8 selected_has_direct_activity 8|9 participants #1*|10 participant_details_unavailable 8|11 subscribed_bc_ids 9*|12 watching_composers #0*|13 coordinator_composers #0*", BackgroundComposer, BackgroundComposerParticipant];
      }
    };
    ListDetailedBackgroundComposersRequest = class _ListDetailedBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.includeTeamWide = false;
        this.includeDiff = false;
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDetailedBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDetailedBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDetailedBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDetailedBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["ListDetailedBackgroundComposersRequest|1 include_team_wide 8|2 bc_id 9?|3 n 5?|4 include_diff 8|5 cursor 9?|6 bc_ids 9*|7 owner_filter #0?|8 repo_url_prefix 9?|9 pr_url 9?|10 include_archived 8?|11 status_only 8?|12 expected_scope #1|13 descendant_prs_as_refs 8?", OwnerFilter, CloudAgentRequestScope];
      }
    };
    ListDetailedBackgroundComposersResponse = class _ListDetailedBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.composers = [];
        this.participants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDetailedBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDetailedBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDetailedBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDetailedBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["ListDetailedBackgroundComposersResponse|1 composers #0*|2 participants #1*", DetailedBackgroundComposer, BackgroundComposerParticipant];
      }
    };
    CloudAgentDashboardRunSort = class _CloudAgentDashboardRunSort extends __protoMessage3146 {
      constructor(data) {
        super();
        this.field = CloudAgentDashboardRunSortField.UNSPECIFIED;
        this.direction = CloudAgentDashboardRunSortDirection.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentDashboardRunSort().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentDashboardRunSort().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentDashboardRunSort().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunSort, a, b2);
      }
      static $() {
        return ["CloudAgentDashboardRunSort|1 field #0|2 direction #1", CloudAgentDashboardRunSortField, CloudAgentDashboardRunSortDirection];
      }
    };
    CloudAgentRunsCursor = class _CloudAgentRunsCursor extends __protoMessage3146 {
      constructor(data) {
        super();
        this.createdAtMs = protoInt64.zero;
        this.bcId = "";
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentRunsCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentRunsCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentRunsCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentRunsCursor, a, b2);
      }
      static $() {
        return ["CloudAgentRunsCursor|1 created_at_ms 3|2 bc_id 9|3 id 3"];
      }
    };
    CloudAgentDashboardRunFilter = class _CloudAgentDashboardRunFilter extends __protoMessage3146 {
      constructor(data) {
        super();
        this.createdAfterMs = protoInt64.zero;
        this.createdBeforeMs = protoInt64.zero;
        this.triggers = [];
        this.statuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentDashboardRunFilter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentDashboardRunFilter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentDashboardRunFilter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunFilter, a, b2);
      }
      static $() {
        return ["CloudAgentDashboardRunFilter|1 team_id 9?|2 created_after_ms 3|3 created_before_ms 3|4 triggers #0*|5 statuses #1*|6 created_by_user_id 3?", CloudAgentSourceCategory, CloudAgentDashboardRunStatus];
      }
    };
    ListCloudAgentRunsForDashboardRequest = class _ListCloudAgentRunsForDashboardRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCloudAgentRunsForDashboardRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCloudAgentRunsForDashboardRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCloudAgentRunsForDashboardRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunsForDashboardRequest, a, b2);
      }
      static $() {
        return ["ListCloudAgentRunsForDashboardRequest|1 filter #0|2 sort #1|3 cursor #2?", CloudAgentDashboardRunFilter, CloudAgentDashboardRunSort, CloudAgentRunsCursor];
      }
    };
    CloudAgentDashboardRunRow = class _CloudAgentDashboardRunRow extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = protoInt64.zero;
        this.trigger = CloudAgentSourceCategory.UNSPECIFIED;
        this.status = CloudAgentDashboardRunStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentDashboardRunRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentDashboardRunRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentDashboardRunRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunRow, a, b2);
      }
      static $() {
        return ["CloudAgentDashboardRunRow|1 bc_id 9|2 created_at_ms 3|3 trigger #0|4 created_by_user_id 3?|5 created_by_display 9?|6 environment_name 9?|7 environment_public_id 9?|8 repo_url 9?|9 status #1", CloudAgentSourceCategory, CloudAgentDashboardRunStatus];
      }
    };
    ListCloudAgentRunsForDashboardResponse = class _ListCloudAgentRunsForDashboardResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.rows = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCloudAgentRunsForDashboardResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCloudAgentRunsForDashboardResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCloudAgentRunsForDashboardResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunsForDashboardResponse, a, b2);
      }
      static $() {
        return ["ListCloudAgentRunsForDashboardResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?", CloudAgentDashboardRunRow, CloudAgentRunsCursor];
      }
    };
    AggregateCloudAgentRunsForDashboardRequest = class _AggregateCloudAgentRunsForDashboardRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.tzOffsetMinutes = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AggregateCloudAgentRunsForDashboardRequest, a, b2);
      }
      static $() {
        return ["AggregateCloudAgentRunsForDashboardRequest|1 filter #0|2 tz_offset_minutes 5", CloudAgentDashboardRunFilter];
      }
    };
    CloudAgentDashboardRunDayBucket = class _CloudAgentDashboardRunDayBucket extends __protoMessage3146 {
      constructor(data) {
        super();
        this.dayStartMs = protoInt64.zero;
        this.successCount = protoInt64.zero;
        this.warningCount = protoInt64.zero;
        this.failureCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentDashboardRunDayBucket().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentDashboardRunDayBucket().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentDashboardRunDayBucket().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunDayBucket, a, b2);
      }
      static $() {
        return ["CloudAgentDashboardRunDayBucket|1 day_start_ms 3|2 success_count 3|3 warning_count 3|4 failure_count 3"];
      }
    };
    AggregateCloudAgentRunsForDashboardResponse = class _AggregateCloudAgentRunsForDashboardResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buckets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AggregateCloudAgentRunsForDashboardResponse, a, b2);
      }
      static $() {
        return ["AggregateCloudAgentRunsForDashboardResponse|1 buckets #0*", CloudAgentDashboardRunDayBucket];
      }
    };
    GetCloudAgentRunForDashboardRequest = class _GetCloudAgentRunForDashboardRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentRunForDashboardRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentRunForDashboardRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentRunForDashboardRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentRunForDashboardRequest, a, b2);
      }
      static $() {
        return ["GetCloudAgentRunForDashboardRequest|1 bc_id 9"];
      }
    };
    GetCloudAgentRunForDashboardResponse = class _GetCloudAgentRunForDashboardResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentRunForDashboardResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentRunForDashboardResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentRunForDashboardResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentRunForDashboardResponse, a, b2);
      }
      static $() {
        return ["GetCloudAgentRunForDashboardResponse|1 row #0|2 name 9", CloudAgentDashboardRunRow];
      }
    };
    CloudAgentRunEvent = class _CloudAgentRunEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        this.createdAtMs = protoInt64.zero;
        this.category = CloudAgentRunEventCategory.UNSPECIFIED;
        this.logLevel = CloudAgentRunEventLogLevel.UNSPECIFIED;
        this.kind = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentRunEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentRunEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentRunEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentRunEvent, a, b2);
      }
      static $() {
        return ["CloudAgentRunEvent|1 public_id 9|2 created_at_ms 3|3 category #0|4 log_level #1|5 kind 9|6 title 9|7 detail 9?|8 link_url 9?", CloudAgentRunEventCategory, CloudAgentRunEventLogLevel];
      }
    };
    ListCloudAgentRunEventsForDashboardRequest = class _ListCloudAgentRunEventsForDashboardRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunEventsForDashboardRequest, a, b2);
      }
      static $() {
        return ["ListCloudAgentRunEventsForDashboardRequest|1 bc_id 9"];
      }
    };
    ListCloudAgentRunEventsForDashboardResponse = class _ListCloudAgentRunEventsForDashboardResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.events = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunEventsForDashboardResponse, a, b2);
      }
      static $() {
        return ["ListCloudAgentRunEventsForDashboardResponse|1 events #0*", CloudAgentRunEvent];
      }
    };
    PauseBackgroundComposerRequest = class _PauseBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PauseBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PauseBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PauseBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["PauseBackgroundComposerRequest|1 bc_id 9|3 source #0|4 run_id 9?|5 expected_scope #1", BackgroundComposerSource, CloudAgentRequestScope];
      }
    };
    PauseBackgroundComposerResponse = class _PauseBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PauseBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PauseBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PauseBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["PauseBackgroundComposerResponse"];
      }
    };
    CancelBackgroundComposerToolCallRequest = class _CancelBackgroundComposerToolCallRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.toolCallId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelBackgroundComposerToolCallRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelBackgroundComposerToolCallRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelBackgroundComposerToolCallRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelBackgroundComposerToolCallRequest, a, b2);
      }
      static $() {
        return ["CancelBackgroundComposerToolCallRequest|1 bc_id 9|2 tool_call_id 9|3 source #0", BackgroundComposerSource];
      }
    };
    CancelBackgroundComposerToolCallResponse = class _CancelBackgroundComposerToolCallResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.accepted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelBackgroundComposerToolCallResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelBackgroundComposerToolCallResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelBackgroundComposerToolCallResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelBackgroundComposerToolCallResponse, a, b2);
      }
      static $() {
        return ["CancelBackgroundComposerToolCallResponse|1 accepted 8"];
      }
    };
    ArchiveBackgroundComposerRequest = class _ArchiveBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.unarchive = false;
        this.onlyNotifyRunner = false;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["ArchiveBackgroundComposerRequest|1 bc_id 9|2 unarchive 8|3 only_notify_runner 8|4 source #0|5 close_pull_request 8?", BackgroundComposerSource];
      }
    };
    ArchiveBackgroundComposerResponse = class _ArchiveBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.closedPullRequest = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["ArchiveBackgroundComposerResponse|1 closed_pull_request 8"];
      }
    };
    ArchiveRepoBackgroundComposersRequest = class _ArchiveRepoBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrls = [];
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.dryRun = false;
        this.removeRepoEnvironmentJson = false;
        this.includeSources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveRepoBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveRepoBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveRepoBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveRepoBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["ArchiveRepoBackgroundComposersRequest|1 repo_urls 9*|2 team_id 5?|3 source #0|4 dry_run 8|5 remove_repo_environment_json 8|6 environment_scope #1?|7 include_sources #0*", BackgroundComposerSource, RepoArchiveEnvironmentScope];
      }
    };
    RepoArchiveEnvironmentScope = class _RepoArchiveEnvironmentScope extends __protoMessage3146 {
      constructor(data) {
        super();
        this.selector = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoArchiveEnvironmentScope().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoArchiveEnvironmentScope().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoArchiveEnvironmentScope().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoArchiveEnvironmentScope, a, b2);
      }
      static $() {
        return ["RepoArchiveEnvironmentScope|1 environment_public_id 9 selector|2 none 8 selector|3 unnamed_or_none 8 selector"];
      }
    };
    ArchiveRepoBackgroundComposersResponse = class _ArchiveRepoBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.archivedBcIds = [];
        this.failedBcIds = [];
        this.remainingCount = 0;
        this.runningCount = 0;
        this.hasRepoEnvironmentJson = false;
        this.removedRepoEnvironmentJson = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ArchiveRepoBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ArchiveRepoBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ArchiveRepoBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveRepoBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["ArchiveRepoBackgroundComposersResponse|1 archived_bc_ids 9*|2 failed_bc_ids 9*|3 remaining_count 5|4 running_count 5|5 has_repo_environment_json 8|6 removed_repo_environment_json 8"];
      }
    };
    DeleteBackgroundComposerRequest = class _DeleteBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["DeleteBackgroundComposerRequest|1 bc_id 9"];
      }
    };
    DeleteBackgroundComposerResponse = class _DeleteBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["DeleteBackgroundComposerResponse"];
      }
    };
    ResumeBackgroundComposerRequest = class _ResumeBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["ResumeBackgroundComposerRequest|1 bc_id 9"];
      }
    };
    ResumeBackgroundComposerResponse = class _ResumeBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["ResumeBackgroundComposerResponse"];
      }
    };
    GetCursorServerUrlRequest = class _GetCursorServerUrlRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.commit = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorServerUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorServerUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorServerUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlRequest, a, b2);
      }
      static $() {
        return ["GetCursorServerUrlRequest|1 bc_id 9|2 commit 9|3 connection_token 9?"];
      }
    };
    GetCursorServerUrlResponse = class _GetCursorServerUrlResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.host = "";
        this.port = 0;
        this.connectionToken = "";
        this.headers = [];
        this.upgradePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorServerUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorServerUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorServerUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlResponse, a, b2);
      }
      static $() {
        return ["GetCursorServerUrlResponse|1 host 9|2 port 5|3 connection_token 9|4 headers #0*|5 upgrade_path 9", GetCursorServerUrlResponse_Header];
      }
    };
    GetCursorServerUrlResponse_Header = class _GetCursorServerUrlResponse_Header extends __protoMessage3146 {
      constructor(data) {
        super();
        this.key = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorServerUrlResponse_Header().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorServerUrlResponse_Header().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorServerUrlResponse_Header().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlResponse_Header, a, b2);
      }
      static $() {
        return ["GetCursorServerUrlResponse.Header|1 key 9|2 value 9"];
      }
    };
    WarmCursorServerDownloadRequest = class _WarmCursorServerDownloadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.commit = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmCursorServerDownloadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmCursorServerDownloadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmCursorServerDownloadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmCursorServerDownloadRequest, a, b2);
      }
      static $() {
        return ["WarmCursorServerDownloadRequest|1 bc_id 9|2 commit 9"];
      }
    };
    WarmCursorServerDownloadResponse = class _WarmCursorServerDownloadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.alreadyDownloaded = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmCursorServerDownloadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmCursorServerDownloadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmCursorServerDownloadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmCursorServerDownloadResponse, a, b2);
      }
      static $() {
        return ["WarmCursorServerDownloadResponse|1 already_downloaded 8"];
      }
    };
    MakePRBackgroundComposerRequest = class _MakePRBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MakePRBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MakePRBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MakePRBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakePRBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["MakePRBackgroundComposerRequest|1 bc_id 9|2 workflow_id 9?|3 branch_name 9?"];
      }
    };