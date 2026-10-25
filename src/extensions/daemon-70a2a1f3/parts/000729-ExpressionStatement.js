CancelEnvironmentBuildRequest = class _CancelEnvironmentBuildRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelEnvironmentBuildRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelEnvironmentBuildRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelEnvironmentBuildRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelEnvironmentBuildRequest, a, b2);
      }
      static $() {
        return ["CancelEnvironmentBuildRequest|1 build_id 9"];
      }
    };
    CancelEnvironmentBuildResponse = class _CancelEnvironmentBuildResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelEnvironmentBuildResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelEnvironmentBuildResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelEnvironmentBuildResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelEnvironmentBuildResponse, a, b2);
      }
      static $() {
        return ["CancelEnvironmentBuildResponse|1 row #0", EnvironmentBuildRow];
      }
    };
    EnvironmentBuildSettings = class _EnvironmentBuildSettings extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentBuildSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentBuildSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentBuildSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildSettings, a, b2);
      }
      static $() {
        return ["EnvironmentBuildSettings|1 fast_forward_default_branch 8?|3 auto_fast_forward_staleness_hours 5?|2 builds_enabled 8?"];
      }
    };
    GetEnvironmentBuildSettingsRequest = class _GetEnvironmentBuildSettingsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildSettingsRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildSettingsRequest|1 environment_public_id 9"];
      }
    };
    GetEnvironmentBuildSettingsResponse = class _GetEnvironmentBuildSettingsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentBuildSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentBuildSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentBuildSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildSettingsResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentBuildSettingsResponse|1 settings #0", EnvironmentBuildSettings];
      }
    };
    UpdateEnvironmentBuildSettingsRequest = class _UpdateEnvironmentBuildSettingsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        this.clearFastForwardDefaultBranch = false;
        this.clearBuildsEnabled = false;
        this.clearAutoFastForwardStalenessHours = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateEnvironmentBuildSettingsRequest|1 environment_public_id 9|2 fast_forward_default_branch 8?|3 clear_fast_forward_default_branch 8|4 builds_enabled 8?|5 clear_builds_enabled 8|6 auto_fast_forward_staleness_hours 5?|7 clear_auto_fast_forward_staleness_hours 8"];
      }
    };
    UpdateEnvironmentBuildSettingsResponse = class _UpdateEnvironmentBuildSettingsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateEnvironmentBuildSettingsResponse|1 settings #0", EnvironmentBuildSettings];
      }
    };
    ResolveOrCreateMultiRepoEnvironmentRequest = class _ResolveOrCreateMultiRepoEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.ownerId = {
          case: void 0
        };
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        this.reusePolicy = MultiRepoEnvironmentReusePolicy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateMultiRepoEnvironmentRequest, a, b2);
      }
      static $() {
        return ["ResolveOrCreateMultiRepoEnvironmentRequest|1 user_id 5 owner_id|2 team_id 5 owner_id|3 service_account_id 9 owner_id|4 repo_config #0|5 write_source #1|6 reuse_policy #2", EnvironmentRepoConfig, EnvironmentWriteSource, MultiRepoEnvironmentReusePolicy];
      }
    };
    ResolveOrCreateMultiRepoEnvironmentResponse = class _ResolveOrCreateMultiRepoEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateMultiRepoEnvironmentResponse, a, b2);
      }
      static $() {
        return ["ResolveOrCreateMultiRepoEnvironmentResponse|1 environment #0|2 created 8", LogicalEnvironment];
      }
    };
    ResolveOrCreateDraftEnvironmentRequest = class _ResolveOrCreateDraftEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.targetScope = LogicalEnvironmentScope.UNSPECIFIED;
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateDraftEnvironmentRequest, a, b2);
      }
      static $() {
        return ["ResolveOrCreateDraftEnvironmentRequest|1 bc_id 9|2 target_scope #0|3 repo_url 9|4 repo_config #1?", LogicalEnvironmentScope, EnvironmentRepoConfig];
      }
    };
    ResolveOrCreateDraftEnvironmentResponse = class _ResolveOrCreateDraftEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateDraftEnvironmentResponse, a, b2);
      }
      static $() {
        return ["ResolveOrCreateDraftEnvironmentResponse|1 environment #0|2 created 8", LogicalEnvironment];
      }
    };
    RepoConfigSummary = class _RepoConfigSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoConfigSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoConfigSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoConfigSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoConfigSummary, a, b2);
      }
      static $() {
        return ["RepoConfigSummary|1 repo_urls 9*|2 environment_json_path 9?"];
      }
    };
    EnvironmentVersionRestoreMetadata = class _EnvironmentVersionRestoreMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        this.restoredFromEnvironmentVersionPublicId = "";
        this.restoredFromSourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentVersionRestoreMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentVersionRestoreMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentVersionRestoreMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentVersionRestoreMetadata, a, b2);
      }
      static $() {
        return ["EnvironmentVersionRestoreMetadata|1 restored_from_environment_version_public_id 9|2 restored_from_source_kind #0|3 restored_from_environment_public_id 9?|4 restored_from_environment_name 9?|5 restored_from_snapshot_id 9?", EnvironmentVersionSourceKind];
      }
    };
    EnvironmentVersionSummary = class _EnvironmentVersionSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        this.sourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.environmentJsonEffectivelyEmpty = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentVersionSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentVersionSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentVersionSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentVersionSummary, a, b2);
      }
      static $() {
        return ["EnvironmentVersionSummary|1 public_id 9|2 source_kind #0|3 commit_hash 9?|4 environment_public_id 9?|5 repo_config #1?|6 created_at_ms 3|7 environment_json 9?|8 environment_name 9?|9 snapshot_id 9?|10 recorded_via 9?|11 update_script 9?|12 environment_json_effectively_empty 8|13 environment_json_restricted 8?", EnvironmentVersionSourceKind, RepoConfigSummary];
      }
    };
    GetBackgroundComposerEnvironmentVersionRequest = class _GetBackgroundComposerEnvironmentVersionRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerEnvironmentVersionRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerEnvironmentVersionRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerEnvironmentVersionResponse = class _GetBackgroundComposerEnvironmentVersionResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentVersionHistory = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerEnvironmentVersionResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerEnvironmentVersionResponse|1 environment_version_history #0*", EnvironmentVersionSummary];
      }
    };
    EnvironmentSetupRunLink = class _EnvironmentSetupRunLink extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentSetupRunLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentSetupRunLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentSetupRunLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentSetupRunLink, a, b2);
      }
      static $() {
        return ["EnvironmentSetupRunLink|1 bc_id 9|2 status 9?|3 created_at_ms 3|4 snapshot_id 9?"];
      }
    };
    EnvironmentHistoryVersion = class _EnvironmentHistoryVersion extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentHistoryVersion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentHistoryVersion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentHistoryVersion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryVersion, a, b2);
      }
      static $() {
        return ["EnvironmentHistoryVersion|1 version #0|2 setup_run #1?", EnvironmentVersionSummary, EnvironmentSetupRunLink];
      }
    };
    EnvironmentHistoryLifecycleEvent = class _EnvironmentHistoryLifecycleEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        this.eventKind = EnvironmentUpdateEventKind.UNSPECIFIED;
        this.sourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        this.recordedVia = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentHistoryLifecycleEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentHistoryLifecycleEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentHistoryLifecycleEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryLifecycleEvent, a, b2);
      }
      static $() {
        return ["EnvironmentHistoryLifecycleEvent|1 public_id 9|2 event_kind #0|3 source_kind #1|4 recorded_via 9|5 created_at_ms 3|6 version #2?|7 setup_run #3?|8 restore_metadata #4?", EnvironmentUpdateEventKind, EnvironmentVersionSourceKind, EnvironmentVersionSummary, EnvironmentSetupRunLink, EnvironmentVersionRestoreMetadata];
      }
    };
    EnvironmentHistoryObject = class _EnvironmentHistoryObject extends __protoMessage3146 {
      constructor(data) {
        super();
        this.versions = [];
        this.lifecycleEvents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentHistoryObject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentHistoryObject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentHistoryObject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryObject, a, b2);
      }
      static $() {
        return ["EnvironmentHistoryObject|1 environment #0|2 versions #1*|3 lifecycle_events #2*", LogicalEnvironment, EnvironmentHistoryVersion, EnvironmentHistoryLifecycleEvent];
      }
    };
    EnvironmentEffectiveHistoryEvent = class _EnvironmentEffectiveHistoryEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.createdAtMs = protoInt64.zero;
        this.scope = LogicalEnvironmentScope.UNSPECIFIED;
        this.eventKind = EnvironmentUpdateEventKind.UNSPECIFIED;
        this.title = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentEffectiveHistoryEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentEffectiveHistoryEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentEffectiveHistoryEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentEffectiveHistoryEvent, a, b2);
      }
      static $() {
        return ["EnvironmentEffectiveHistoryEvent|1 id 9|2 created_at_ms 3|3 scope #0|4 event_kind #1|5 title 9|6 description 9|7 version #2?|8 fallback_version #2?|9 setup_run #3?|10 environment_public_id 9?|11 environment_name 9?|12 restore_metadata #4?|13 recorded_via 9?", LogicalEnvironmentScope, EnvironmentUpdateEventKind, EnvironmentVersionSummary, EnvironmentSetupRunLink, EnvironmentVersionRestoreMetadata];
      }
    };
    GetEnvironmentHistoryRequest = class _GetEnvironmentHistoryRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentPublicIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentHistoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentHistoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentHistoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentHistoryRequest, a, b2);
      }
      static $() {
        return ["GetEnvironmentHistoryRequest|1 repo_config #0?|2 environment_public_ids 9*|3 limit 5?|4 dashboard_scope_id 9?", EnvironmentRepoConfig];
      }
    };
    GetEnvironmentHistoryResponse = class _GetEnvironmentHistoryResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.effectiveEvents = [];
        this.environmentHistories = [];
        this.truncated = false;
        this.dashboardScopeUnavailable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEnvironmentHistoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEnvironmentHistoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEnvironmentHistoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentHistoryResponse, a, b2);
      }
      static $() {
        return ["GetEnvironmentHistoryResponse|1 effective_events #0*|2 environment_histories #1*|3 truncated 8|4 dashboard_scope_unavailable 8", EnvironmentEffectiveHistoryEvent, EnvironmentHistoryObject];
      }
    };
    DeleteTeamEnvironmentRequest = class _DeleteTeamEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamEnvironmentRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamEnvironmentRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", EnvironmentWriteSource];
      }
    };
    DeleteTeamEnvironmentResponse = class _DeleteTeamEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamEnvironmentResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamEnvironmentResponse"];
      }
    };
    RestoreEnvironmentVersionRequest = class _RestoreEnvironmentVersionRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentVersionPublicId = "";
        this.targetScope = LogicalEnvironmentScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RestoreEnvironmentVersionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RestoreEnvironmentVersionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RestoreEnvironmentVersionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreEnvironmentVersionRequest, a, b2);
      }
      static $() {
        return ["RestoreEnvironmentVersionRequest|1 environment_version_public_id 9|2 target_scope #0|3 target_environment_public_id 9?|4 delete_personal_environment_public_id 9?", LogicalEnvironmentScope];
      }
    };
    RestoreEnvironmentVersionResponse = class _RestoreEnvironmentVersionResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RestoreEnvironmentVersionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RestoreEnvironmentVersionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RestoreEnvironmentVersionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreEnvironmentVersionResponse, a, b2);
      }
      static $() {
        return ["RestoreEnvironmentVersionResponse|1 environment #0?", LogicalEnvironment];
      }
    };
    SetTeamEnvironmentJsonRequest = class _SetTeamEnvironmentJsonRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        this.scmRepoNodeId = "";
        this.deletePersonalEnvironment = false;
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        this.createOnly = false;
        this.applyRename = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamEnvironmentJsonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamEnvironmentJsonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamEnvironmentJsonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamEnvironmentJsonRequest, a, b2);
      }
      static $() {
        return ["SetTeamEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 scm_repo_node_id 9|4 git_enterprise_uuid 9?|5 delete_personal_environment 8|6 write_source #0|7 source_bc_id 9?|8 environment_name 9?|9 repo_config #1?|10 environment_id 3?|11 environment_public_id 9?|12 delete_personal_environment_public_id 9?|13 create_only 8|14 apply_rename 8", EnvironmentWriteSource, EnvironmentRepoConfig];
      }
    };
    SetTeamEnvironmentJsonResponse = class _SetTeamEnvironmentJsonResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamEnvironmentJsonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamEnvironmentJsonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamEnvironmentJsonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamEnvironmentJsonResponse, a, b2);
      }
      static $() {
        return ["SetTeamEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", LogicalEnvironment, LiveEgressReapplyResult];
      }
    };
    SnapshotAndSaveEnvironmentRequest = class _SnapshotAndSaveEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.target = SnapshotAndSaveEnvironmentRequest_Target.UNSPECIFIED;
        this.bcId = "";
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SnapshotAndSaveEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SnapshotAndSaveEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SnapshotAndSaveEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentRequest, a, b2);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentRequest|1 target #0|2 bc_id 9|3 repo_url 9|4 install_command 9?|5 existing_snapshot_id 9?|6 scm_repo_node_id 9?|7 git_enterprise_uuid 9?|8 environment_name 9?|9 repo_config #1?|10 environment_public_id 9?|11 egress_config #2?|12 start_command 9?|13 environment_build_id 9?", SnapshotAndSaveEnvironmentRequest_Target, EnvironmentRepoConfig, SnapshotAndSaveEnvironmentRequest_EgressConfig];
      }
    };
    SnapshotAndSaveEnvironmentRequest_Target = enumType2(proto3, __protoPackage155, "SnapshotAndSaveEnvironmentRequest.Target", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
    SnapshotAndSaveEnvironmentRequest_EgressConfig = class _SnapshotAndSaveEnvironmentRequest_EgressConfig extends __protoMessage3146 {
      constructor(data) {
        super();
        this.mode = CloudAgentEgressProtectionMode.UNSPECIFIED;
        this.allowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentRequest_EgressConfig, a, b2);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentRequest.EgressConfig|1 mode #0|2 allowlist 9*", CloudAgentEgressProtectionMode];
      }
    };
    SnapshotAndSaveEnvironmentResponse = class _SnapshotAndSaveEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SnapshotAndSaveEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SnapshotAndSaveEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SnapshotAndSaveEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentResponse, a, b2);
      }
      static $() {
        return ["SnapshotAndSaveEnvironmentResponse|1 snapshot_id 9"];
      }
    };
    ListReposWithLocalEnvironmentRequest = class _ListReposWithLocalEnvironmentRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListReposWithLocalEnvironmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListReposWithLocalEnvironmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListReposWithLocalEnvironmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListReposWithLocalEnvironmentRequest, a, b2);
      }
      static $() {
        return ["ListReposWithLocalEnvironmentRequest"];
      }
    };
    RepoWithLocalEnvironment = class _RepoWithLocalEnvironment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.fileExists = false;
        this.lastSeenAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoWithLocalEnvironment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoWithLocalEnvironment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoWithLocalEnvironment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoWithLocalEnvironment, a, b2);
      }
      static $() {
        return ["RepoWithLocalEnvironment|1 repo_url 9|2 file_exists 8|3 last_seen_at_ms 3"];
      }
    };
    ListReposWithLocalEnvironmentResponse = class _ListReposWithLocalEnvironmentResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListReposWithLocalEnvironmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListReposWithLocalEnvironmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListReposWithLocalEnvironmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListReposWithLocalEnvironmentResponse, a, b2);
      }
      static $() {
        return ["ListReposWithLocalEnvironmentResponse|1 repos #0*", RepoWithLocalEnvironment];
      }
    };