PublishEnvironmentRequest = class _PublishEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.environmentType = EnvironmentType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishEnvironmentRequest, a, b2);
      }
      static $() {
        return ["PublishEnvironmentRequest|1 id 3|2 environment_type #0", EnvironmentType];
      }
    };
    PublishEnvironmentResponse = class _PublishEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.prUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishEnvironmentResponse, a, b2);
      }
      static $() {
        return ["PublishEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
      }
    };
    PublishPersonalEnvironmentRequest = class _PublishPersonalEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishPersonalEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishPersonalEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishPersonalEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPersonalEnvironmentRequest, a, b2);
      }
      static $() {
        return ["PublishPersonalEnvironmentRequest|1 id 3"];
      }
    };
    PublishPersonalEnvironmentResponse = class _PublishPersonalEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.prUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishPersonalEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishPersonalEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishPersonalEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPersonalEnvironmentResponse, a, b2);
      }
      static $() {
        return ["PublishPersonalEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
      }
    };
    ListTeamEnvironmentsRequest = class _ListTeamEnvironmentsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamEnvironmentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamEnvironmentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamEnvironmentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamEnvironmentsRequest, a, b2);
      }
      static $() {
        return ["ListTeamEnvironmentsRequest|1 limit 5?|2 existence_only 8?"];
      }
    };
    TeamEnvironment = class _TeamEnvironment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.teamId = 0;
        this.repoUrl = "";
        this.environmentJson = "";
        this.createdByUserId = 0;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.scmRepoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamEnvironment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamEnvironment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamEnvironment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamEnvironment, a, b2);
      }
      static $() {
        return ["TeamEnvironment|1 id 3|2 team_id 5|3 repo_url 9|4 environment_json 9|5 created_by_user_id 5|6 created_at_ms 3|7 updated_at_ms 3|8 scm_repo_node_id 9|9 git_enterprise_uuid 9?|10 environment_public_id 9?"];
      }
    };
    ListTeamEnvironmentsResponse = class _ListTeamEnvironmentsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environments = [];
        this.hasEnvironmentsHiddenByRepoAccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamEnvironmentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamEnvironmentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamEnvironmentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamEnvironmentsResponse, a, b2);
      }
      static $() {
        return ["ListTeamEnvironmentsResponse|1 environments #0*|2 has_environments_hidden_by_repo_access 8|3 has_any_team_environment 8?", TeamEnvironment];
      }
    };
    ListEnvironmentsRequest = class _ListEnvironmentsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repositoryScopeRepoUrls = [];
        this.filterRepoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEnvironmentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEnvironmentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEnvironmentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentsRequest, a, b2);
      }
      static $() {
        return ["ListEnvironmentsRequest|1 limit 5?|6 page_token 9?|7 search_query 9?|2 include_environment_json 8?|3 repository_scope_repo_urls 9*|4 include_repository_scope_environments 8?|5 include_environments_without_repo_access 8?|9 filter_repo_urls 9*"];
      }
    };
    LogicalEnvironment = class _LogicalEnvironment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.publicId = "";
        this.name = "";
        this.scope = LogicalEnvironmentScope.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.ineligibleRepoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogicalEnvironment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogicalEnvironment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogicalEnvironment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogicalEnvironment, a, b2);
      }
      static $() {
        return ["LogicalEnvironment|1 id 3|2 public_id 9|3 name 9|4 scope #0|5 owning_team 5?|6 owning_user 5?|7 repo_config #1?|8 created_at_ms 3|9 updated_at_ms 3|10 environment_json 9?|11 latest_environment_version_public_id 9?|12 ineligibility_reason #2?|13 ineligible_repo_urls 9*", LogicalEnvironmentScope, EnvironmentRepoConfig, EnvironmentIneligibilityReason];
      }
    };
    ListEnvironmentsResponse = class _ListEnvironmentsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environments = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEnvironmentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEnvironmentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEnvironmentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentsResponse, a, b2);
      }
      static $() {
        return ["ListEnvironmentsResponse|1 environments #0*|2 dashboard_scope_id 9?|3 has_more 8|4 next_page_token 9?", LogicalEnvironment];
      }
    };
    GetEnvironmentRequest = class _GetEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentRequest|1 public_id 9|2 include_environment_json 8?"];
      }
    };
    GetEnvironmentResponse = class _GetEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentResponse|1 environment #0?", LogicalEnvironment];
      }
    };
    RenameEnvironmentRequest = class _RenameEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameEnvironmentRequest, a, b2);
      }
      static $() {
        return ["RenameEnvironmentRequest|1 public_id 9|2 name 9?|3 write_source #0?", EnvironmentWriteSource];
      }
    };
    RenameEnvironmentResponse = class _RenameEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameEnvironmentResponse, a, b2);
      }
      static $() {
        return ["RenameEnvironmentResponse"];
      }
    };
    MigrateEnvironmentToOriginRequest = class _MigrateEnvironmentToOriginRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateEnvironmentToOriginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateEnvironmentToOriginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateEnvironmentToOriginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateEnvironmentToOriginRequest, a, b2);
      }
      static $() {
        return ["MigrateEnvironmentToOriginRequest|1 public_id 9"];
      }
    };
    MigrateEnvironmentToOriginResponse = class _MigrateEnvironmentToOriginResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.newEnvironmentPublicId = "";
        this.repoUrls = [];
        this.copiedSecretCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateEnvironmentToOriginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateEnvironmentToOriginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateEnvironmentToOriginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateEnvironmentToOriginResponse, a, b2);
      }
      static $() {
        return ["MigrateEnvironmentToOriginResponse|1 new_environment_public_id 9|2 repo_urls 9*|3 copied_secret_count 5"];
      }
    };
    DuplicateEnvironmentRequest = class _DuplicateEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DuplicateEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DuplicateEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DuplicateEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DuplicateEnvironmentRequest, a, b2);
      }
      static $() {
        return ["DuplicateEnvironmentRequest|1 public_id 9|2 name 9?"];
      }
    };
    DuplicateEnvironmentResponse = class _DuplicateEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.newEnvironmentPublicId = "";
        this.name = "";
        this.copiedSecretCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DuplicateEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DuplicateEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DuplicateEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DuplicateEnvironmentResponse, a, b2);
      }
      static $() {
        return ["DuplicateEnvironmentResponse|1 new_environment_public_id 9|2 name 9|3 copied_secret_count 5"];
      }
    };
    EnvironmentBuildRepoCommit = class _EnvironmentBuildRepoCommit extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.workspaceRootPath = "";
        this.commitHashHex = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentBuildRepoCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentBuildRepoCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentBuildRepoCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildRepoCommit, a, b2);
      }
      static $() {
        return ["EnvironmentBuildRepoCommit|1 repo_url 9|2 workspace_root_path 9|3 commit_hash_hex 9"];
      }
    };
    EnvironmentBuildRow = class _EnvironmentBuildRow extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        this.environmentPublicId = "";
        this.status = EnvironmentBuildRowStatus.UNSPECIFIED;
        this.triggerType = EnvironmentBuildRowTriggerType.UNSPECIFIED;
        this.source = EnvironmentBuildRowSource.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.isDraft = false;
        this.hasRefOverrides = false;
        this.requestedRefs = [];
        this.repoCommits = [];
        this.willAdoptEnvironmentSettingsOnActivate = false;
        this.snapshotReapState = EnvironmentBuildSnapshotReapState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentBuildRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentBuildRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentBuildRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildRow, a, b2);
      }
      static $() {
        return ["EnvironmentBuildRow|1 build_id 9|2 environment_public_id 9|3 status #0|4 trigger_type #1|5 source #2|6 failure_type #3?|7 environment_version_id 3?|8 user_facing_snapshot_id 9?|9 created_at_ms 3|10 updated_at_ms 3|11 completed_at_ms 3?|12 is_draft 8|13 has_ref_overrides 8|14 requested_refs #4*|15 repo_commits #5*|16 created_by_display 9?|17 will_adopt_environment_settings_on_activate 8|18 source_bc_id 9?|19 failure_code 9?|20 snapshot_reap_state #6", EnvironmentBuildRowStatus, EnvironmentBuildRowTriggerType, EnvironmentBuildRowSource, EnvironmentBuildRowFailureType, RepoStartingRef, EnvironmentBuildRepoCommit, EnvironmentBuildSnapshotReapState];
      }
    };
    EnvironmentBuildsCursor = class _EnvironmentBuildsCursor extends __protoMessage3146 {
      constructor(data) {
        super();
        this.createdAtMs = protoInt64.zero;
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentBuildsCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentBuildsCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentBuildsCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildsCursor, a, b2);
      }
      static $() {
        return ["EnvironmentBuildsCursor|1 created_at_ms 3|2 build_id 9"];
      }
    };
    ListEnvironmentBuildsRequest = class _ListEnvironmentBuildsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEnvironmentBuildsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEnvironmentBuildsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEnvironmentBuildsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentBuildsRequest, a, b2);
      }
      static $() {
        return ["ListEnvironmentBuildsRequest|1 environment_public_id 9|2 cursor #0?", EnvironmentBuildsCursor];
      }
    };
    ListEnvironmentBuildsResponse = class _ListEnvironmentBuildsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.rows = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEnvironmentBuildsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEnvironmentBuildsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEnvironmentBuildsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentBuildsResponse, a, b2);
      }
      static $() {
        return ["ListEnvironmentBuildsResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?|4 latest_boot_build_id 9?", EnvironmentBuildRow, EnvironmentBuildsCursor];
      }
    };
    GetEnvironmentActiveBuildRequest = class _GetEnvironmentActiveBuildRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentActiveBuildRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentActiveBuildRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentActiveBuildRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentActiveBuildRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentActiveBuildRequest|1 environment_public_id 9"];
      }
    };
    GetEnvironmentActiveBuildResponse = class _GetEnvironmentActiveBuildResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentActiveBuildResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentActiveBuildResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentActiveBuildResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentActiveBuildResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentActiveBuildResponse|1 row #0?", EnvironmentBuildRow];
      }
    };
    GetEnvironmentPersistentRecurringBuildFailuresRequest = class _GetEnvironmentPersistentRecurringBuildFailuresRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentPersistentRecurringBuildFailuresRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentPersistentRecurringBuildFailuresRequest|1 environment_public_id 9"];
      }
    };
    GetEnvironmentPersistentRecurringBuildFailuresResponse = class _GetEnvironmentPersistentRecurringBuildFailuresResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentPersistentRecurringBuildFailuresResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentPersistentRecurringBuildFailuresResponse|1 failure #0?", PersistentRecurringBuildFailure];
      }
    };
    PersistentRecurringBuildFailure = class _PersistentRecurringBuildFailure extends __protoMessage3146 {
      constructor(data) {
        super();
        this.consecutiveFailedCount = 0;
        this.firstFailedAtMs = protoInt64.zero;
        this.lastFailedAtMs = protoInt64.zero;
        this.latestFailedBuildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PersistentRecurringBuildFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PersistentRecurringBuildFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PersistentRecurringBuildFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistentRecurringBuildFailure, a, b2);
      }
      static $() {
        return ["PersistentRecurringBuildFailure|1 consecutive_failed_count 13|2 first_failed_at_ms 3|3 last_failed_at_ms 3|4 latest_failed_build_id 9"];
      }
    };
    GetEnvironmentBuildRequest = class _GetEnvironmentBuildRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildRequest|1 build_id 9"];
      }
    };
    GetEnvironmentBuildResponse = class _GetEnvironmentBuildResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildResponse|1 row #0", EnvironmentBuildRow];
      }
    };
    GetEnvironmentBuildConfigRequest = class _GetEnvironmentBuildConfigRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildConfigRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildConfigRequest|1 build_id 9"];
      }
    };
    GetEnvironmentBuildConfigResponse = class _GetEnvironmentBuildConfigResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildConfigResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildConfigResponse|1 environment_version #0?", EnvironmentVersionSummary];
      }
    };
    UpdateEnvironmentBuildRequest = class _UpdateEnvironmentBuildRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateEnvironmentBuildRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateEnvironmentBuildRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateEnvironmentBuildRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildRequest, a, b2);
      }
      static $() {
        return ["UpdateEnvironmentBuildRequest|1 build_id 9|2 is_draft 8?"];
      }
    };
    UpdateEnvironmentBuildResponse = class _UpdateEnvironmentBuildResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateEnvironmentBuildResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateEnvironmentBuildResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateEnvironmentBuildResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildResponse, a, b2);
      }
      static $() {
        return ["UpdateEnvironmentBuildResponse|1 row #0", EnvironmentBuildRow];
      }
    };
    TriggerEnvironmentBuildRequest = class _TriggerEnvironmentBuildRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        this.refs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TriggerEnvironmentBuildRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TriggerEnvironmentBuildRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TriggerEnvironmentBuildRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TriggerEnvironmentBuildRequest, a, b2);
      }
      static $() {
        return ["TriggerEnvironmentBuildRequest|1 environment_public_id 9|2 is_draft 8?|3 refs #0*", RepoStartingRef];
      }
    };
    TriggerEnvironmentBuildResponse = class _TriggerEnvironmentBuildResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TriggerEnvironmentBuildResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TriggerEnvironmentBuildResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TriggerEnvironmentBuildResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TriggerEnvironmentBuildResponse, a, b2);
      }
      static $() {
        return ["TriggerEnvironmentBuildResponse|1 build_id 9|2 row #0", EnvironmentBuildRow];
      }
    };
    AttachEnvironmentBuildLogRequest = class _AttachEnvironmentBuildLogRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachEnvironmentBuildLogRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachEnvironmentBuildLogRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachEnvironmentBuildLogRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachEnvironmentBuildLogRequest, a, b2);
      }
      static $() {
        return ["AttachEnvironmentBuildLogRequest|1 build_id 9|2 cursor 9?"];
      }
    };
    AttachEnvironmentBuildLogResponse = class _AttachEnvironmentBuildLogResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.text = "";
        this.nextCursor = "";
        this.status = EnvironmentBuildRowStatus.UNSPECIFIED;
        this.logComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachEnvironmentBuildLogResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachEnvironmentBuildLogResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachEnvironmentBuildLogResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachEnvironmentBuildLogResponse, a, b2);
      }
      static $() {
        return ["AttachEnvironmentBuildLogResponse|1 text 9|2 next_cursor 9|3 status #0|4 log_complete 8", EnvironmentBuildRowStatus];
      }
    };