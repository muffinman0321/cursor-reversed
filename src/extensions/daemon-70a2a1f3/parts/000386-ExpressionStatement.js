GetGithubInstallationsResponse_Repository = class _GetGithubInstallationsResponse_Repository extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        this.owner = "";
        this.name = "";
        this.htmlUrl = "";
        this.archived = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationsResponse_Repository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationsResponse_Repository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationsResponse_Repository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationsResponse_Repository, a, b2);
      }
      static $() {
        return ["GetGithubInstallationsResponse.Repository|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 settings #0|7 archived 8|8 bugbot_enabled_by_team_name 9?", RepoSettings];
      }
    };
    GetGithubInstallationsResponse_Installation = class _GetGithubInstallationsResponse_Installation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repos = [];
        this.canModify = false;
        this.hasMoreRepos = false;
        this.canModifyInstallationSettings = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationsResponse_Installation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationsResponse_Installation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationsResponse_Installation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationsResponse_Installation, a, b2);
      }
      static $() {
        return ["GetGithubInstallationsResponse.Installation|1 installation_id 3|2 repos #0*|3 settings #1|4 can_modify 8|5 has_more_repos 8|6 total_pages 5?|7 access_error 9?|9 needs_team_scope 8?|10 can_modify_installation_settings 8|11 account_login 9?|12 autofix_capabilities #2?|13 team_owned 8?|14 settings_capabilities #3?|15 azure_devops_managed 8?|16 setup_action_required #4?|17 can_share_with_other_teams 8?|18 owner_team_id 3?|19 owner_team_name 9?", GetGithubInstallationsResponse_Repository, InstallationSettings, BugbotAutofixCapabilities, BugbotSettingsCapabilities, BugbotSetupActionRequired];
      }
    };
    GetGithubInstallationTenantGrantsRequest = class _GetGithubInstallationTenantGrantsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationTenantGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationTenantGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationTenantGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationTenantGrantsRequest, a, b2);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsRequest|1 installation_id 3|2 ghe_application 9?"];
      }
    };
    GetGithubInstallationTenantGrantsResponse = class _GetGithubInstallationTenantGrantsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationTenantGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationTenantGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationTenantGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationTenantGrantsResponse, a, b2);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsResponse|1 teams #0*", GetGithubInstallationTenantGrantsResponse_Team];
      }
    };
    GetGithubInstallationTenantGrantsResponse_Team = class _GetGithubInstallationTenantGrantsResponse_Team extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.granted = false;
        this.stale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationTenantGrantsResponse_Team().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationTenantGrantsResponse_Team().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationTenantGrantsResponse_Team().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationTenantGrantsResponse_Team, a, b2);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsResponse.Team|1 team_id 5|2 team_name 9|3 granted 8|4 stale 8"];
      }
    };
    GrantGithubInstallationTenantRequest = class _GrantGithubInstallationTenantRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.targetTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrantGithubInstallationTenantRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrantGithubInstallationTenantRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrantGithubInstallationTenantRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrantGithubInstallationTenantRequest, a, b2);
      }
      static $() {
        return ["GrantGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
      }
    };
    GrantGithubInstallationTenantResponse = class _GrantGithubInstallationTenantResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrantGithubInstallationTenantResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrantGithubInstallationTenantResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrantGithubInstallationTenantResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrantGithubInstallationTenantResponse, a, b2);
      }
      static $() {
        return ["GrantGithubInstallationTenantResponse"];
      }
    };
    RevokeGithubInstallationTenantRequest = class _RevokeGithubInstallationTenantRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.targetTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeGithubInstallationTenantRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeGithubInstallationTenantRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeGithubInstallationTenantRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeGithubInstallationTenantRequest, a, b2);
      }
      static $() {
        return ["RevokeGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
      }
    };
    RevokeGithubInstallationTenantResponse = class _RevokeGithubInstallationTenantResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.revoked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeGithubInstallationTenantResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeGithubInstallationTenantResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeGithubInstallationTenantResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeGithubInstallationTenantResponse, a, b2);
      }
      static $() {
        return ["RevokeGithubInstallationTenantResponse|1 revoked 8"];
      }
    };
    GetBugbotSuggestedReposRequest = class _GetBugbotSuggestedReposRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotSuggestedReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotSuggestedReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotSuggestedReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotSuggestedReposRequest, a, b2);
      }
      static $() {
        return ["GetBugbotSuggestedReposRequest|1 ghe_application 9?|2 limit 5?"];
      }
    };
    GetBugbotSuggestedReposResponse = class _GetBugbotSuggestedReposResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        this.canEnable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotSuggestedReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotSuggestedReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotSuggestedReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotSuggestedReposResponse, a, b2);
      }
      static $() {
        return ["GetBugbotSuggestedReposResponse|1 repos #0*|2 can_enable 8", GetBugbotSuggestedReposResponse_SuggestedRepo];
      }
    };
    GetBugbotSuggestedReposResponse_SuggestedRepo = class _GetBugbotSuggestedReposResponse_SuggestedRepo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        this.owner = "";
        this.name = "";
        this.htmlUrl = "";
        this.prCountLastWeek = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotSuggestedReposResponse_SuggestedRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotSuggestedReposResponse_SuggestedRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotSuggestedReposResponse_SuggestedRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotSuggestedReposResponse_SuggestedRepo, a, b2);
      }
      static $() {
        return ["GetBugbotSuggestedReposResponse.SuggestedRepo|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 pr_count_last_week 5"];
      }
    };
    InstallationSettings = class _InstallationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowlist = [];
        this.allowlistConfig = AllowlistConfig.UNSPECIFIED;
        this.runOnlyOnce = false;
        this.suppressNoBugsComments = false;
        this.disableInlineReviews = false;
        this.autoEnableNewRepos = false;
        this.isPrSummaryEnabled = false;
        this.prSummaryUseComment = false;
        this.isLearningEnabled = false;
        this.bugbotAutofixMode = BugbotAutofixMode.UNSPECIFIED;
        this.enableDraft = false;
        this.failGithubActionOnBugbotFindings = false;
        this.bugbotAutofixSeverityFilter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InstallationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InstallationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InstallationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallationSettings, a, b2);
      }
      static $() {
        return ["InstallationSettings|1 allowlist 9*|2 allowlist_config #0|3 run_only_once 8|4 suppress_no_bugs_comments 8|5 disable_inline_reviews 8|6 auto_enable_new_repos 8|7 is_pr_summary_enabled 8|8 pr_summary_use_comment 8|9 is_learning_enabled 8|10 bugbot_autofix_mode #1|11 enable_draft 8|12 fail_github_action_on_bugbot_findings 8|13 bugbot_autofix_severity_filter 9*|14 is_pr_risk_score_enabled 8?", AllowlistConfig, BugbotAutofixMode];
      }
    };
    RepoSettings = class _RepoSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bugBotEnabled = false;
        this.bugBotManualOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoSettings, a, b2);
      }
      static $() {
        return ["RepoSettings|1 bug_bot_enabled 8|2 bug_bot_manual_only 8|3 bug_bot_learning_enabled 8?|4 bug_bot_learning_inherit_installation_default 8?"];
      }
    };
    RepoIdentifier = class _RepoIdentifier extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoIdentifier().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoIdentifier().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoIdentifier().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoIdentifier, a, b2);
      }
      static $() {
        return ["RepoIdentifier|1 installation_id 3|2 repo_node_id 9"];
      }
    };
    UpdateGithubRepoSettingsRequest = class _UpdateGithubRepoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubRepoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubRepoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubRepoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubRepoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateGithubRepoSettingsRequest|1 repo #0|2 settings #1|3 skip_write_access_check 8?|4 ghe_application 9?|5 team_id 5?", RepoIdentifier, RepoSettings];
      }
    };
    UpdateGithubRepoSettingsResponse = class _UpdateGithubRepoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubRepoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubRepoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubRepoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubRepoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateGithubRepoSettingsResponse"];
      }
    };
    UpdateGithubInstallationSettingsRequest = class _UpdateGithubInstallationSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubInstallationSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubInstallationSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubInstallationSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubInstallationSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateGithubInstallationSettingsRequest|1 installation_id 3|2 settings #0|4 ghe_application 9?|5 team_id 5?", InstallationSettings];
      }
    };
    UpdateGithubInstallationSettingsResponse = class _UpdateGithubInstallationSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubInstallationSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubInstallationSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubInstallationSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubInstallationSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateGithubInstallationSettingsResponse"];
      }
    };
    UpdateGithubInstallationTeamScopeRequest = class _UpdateGithubInstallationTeamScopeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubInstallationTeamScopeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubInstallationTeamScopeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubInstallationTeamScopeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubInstallationTeamScopeRequest, a, b2);
      }
      static $() {
        return ["UpdateGithubInstallationTeamScopeRequest|1 installation_id 3|2 ghe_application 9?|3 team_id 5"];
      }
    };
    UpdateGithubInstallationTeamScopeResponse = class _UpdateGithubInstallationTeamScopeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGithubInstallationTeamScopeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGithubInstallationTeamScopeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGithubInstallationTeamScopeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGithubInstallationTeamScopeResponse, a, b2);
      }
      static $() {
        return ["UpdateGithubInstallationTeamScopeResponse"];
      }
    };
    StartBugbotBackfillLearningRequest = class _StartBugbotBackfillLearningRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.repoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBugbotBackfillLearningRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBugbotBackfillLearningRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBugbotBackfillLearningRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBugbotBackfillLearningRequest, a, b2);
      }
      static $() {
        return ["StartBugbotBackfillLearningRequest|1 installation_id 3|2 repo_node_id 9|3 ghe_application 9?|4 skip_write_access_check 8?"];
      }
    };
    StartBugbotBackfillLearningResponse = class _StartBugbotBackfillLearningResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBugbotBackfillLearningResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBugbotBackfillLearningResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBugbotBackfillLearningResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBugbotBackfillLearningResponse, a, b2);
      }
      static $() {
        return ["StartBugbotBackfillLearningResponse"];
      }
    };
    GetBugbotBackfillStatusRequest = class _GetBugbotBackfillStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.workflowId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotBackfillStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotBackfillStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotBackfillStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotBackfillStatusRequest, a, b2);
      }
      static $() {
        return ["GetBugbotBackfillStatusRequest|1 workflow_id 9"];
      }
    };
    GetBugbotBackfillStatusResponse = class _GetBugbotBackfillStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = BugbotBackfillStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotBackfillStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotBackfillStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotBackfillStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotBackfillStatusResponse, a, b2);
      }
      static $() {
        return ["GetBugbotBackfillStatusResponse|1 status #0|2 error_message 9?|3 rules_generated 5?", BugbotBackfillStatus];
      }
    };
    UpdateAllGithubRepoSettingsRequest = class _UpdateAllGithubRepoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.bugBotEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateAllGithubRepoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateAllGithubRepoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateAllGithubRepoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateAllGithubRepoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsRequest|1 installation_id 3|2 bug_bot_enabled 8|3 total_pages 5?|5 include_all_team_owned_repos 8?|6 ghe_application 9?|7 team_id 5?"];
      }
    };
    UpdateAllGithubRepoSettingsFailure = class _UpdateAllGithubRepoSettingsFailure extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoNodeId = "";
        this.reason = UpdateAllGithubRepoSettingsFailure_Reason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateAllGithubRepoSettingsFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateAllGithubRepoSettingsFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateAllGithubRepoSettingsFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateAllGithubRepoSettingsFailure, a, b2);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsFailure|1 repo_node_id 9|2 reason #0", UpdateAllGithubRepoSettingsFailure_Reason];
      }
    };
    UpdateAllGithubRepoSettingsFailure_Reason = enumType2(proto3, __protoPackage120, "UpdateAllGithubRepoSettingsFailure.Reason", [[0, "UNSPECIFIED"], [1, "INTERNAL"], [2, "BITBUCKET_WORKSPACE_UNLINKED"], [3, "BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM"], [4, "BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE"], [5, "BUGBOT_ENABLED_BY_OTHER_TEAM"]], 1);
    UpdateAllGithubRepoSettingsResponse = class _UpdateAllGithubRepoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.updatedCount = 0;
        this.asyncOperationStarted = false;
        this.asyncOperationAlreadyInProgress = false;
        this.failedRepoNodeIds = [];
        this.failures = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateAllGithubRepoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateAllGithubRepoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateAllGithubRepoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateAllGithubRepoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateAllGithubRepoSettingsResponse|1 updated_count 5|2 async_operation_started 8|3 async_operation_already_in_progress 8|4 failed_repo_node_ids 9*|5 failures #0*", UpdateAllGithubRepoSettingsFailure];
      }
    };
    UpdateSelfGithubAllowlistRequest = class _UpdateSelfGithubAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.operation = UpdateSelfGithubAllowlistRequest_Operation.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSelfGithubAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSelfGithubAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSelfGithubAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSelfGithubAllowlistRequest, a, b2);
      }
      static $() {
        return ["UpdateSelfGithubAllowlistRequest|1 installation_id 3|2 operation #0|4 ghe_application 9?", UpdateSelfGithubAllowlistRequest_Operation];
      }
    };
    UpdateSelfGithubAllowlistRequest_Operation = enumType2(proto3, __protoPackage120, "UpdateSelfGithubAllowlistRequest.Operation", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1);
    UpdateSelfGithubAllowlistResponse = class _UpdateSelfGithubAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSelfGithubAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSelfGithubAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSelfGithubAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSelfGithubAllowlistResponse, a, b2);
      }
      static $() {
        return ["UpdateSelfGithubAllowlistResponse|1 allowlist 9*"];
      }
    };
    GetInstallationReposRequest = class _GetInstallationReposRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.startPage = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetInstallationReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetInstallationReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetInstallationReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetInstallationReposRequest, a, b2);
      }
      static $() {
        return ["GetInstallationReposRequest|1 installation_id 3|2 start_page 5|4 ghe_application 9?|5 page_size 5?|6 search 9?|7 include_all_team_owned_repos 8?"];
      }
    };
    GetInstallationReposResponse = class _GetInstallationReposResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetInstallationReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetInstallationReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetInstallationReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetInstallationReposResponse, a, b2);
      }
      static $() {
        return ["GetInstallationReposResponse|1 repos #0*|2 has_more 8|3 access_error 9?", GetGithubInstallationsResponse_Repository];
      }
    };
    FetchAllInstallationReposRequest = class _FetchAllInstallationReposRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchAllInstallationReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchAllInstallationReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchAllInstallationReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchAllInstallationReposRequest, a, b2);
      }
      static $() {
        return ["FetchAllInstallationReposRequest|1 installation_id 3|2 total_pages 5?|4 include_all_team_owned_repos 8?|5 ghe_application 9?|6 skip_cache 8?"];
      }
    };
    FetchAllInstallationReposResponse = class _FetchAllInstallationReposResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        this.hasMoreRepos = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchAllInstallationReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchAllInstallationReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchAllInstallationReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchAllInstallationReposResponse, a, b2);
      }
      static $() {
        return ["FetchAllInstallationReposResponse|1 repos #0*|2 access_error 9?|3 has_more_repos 8", GetGithubInstallationsResponse_Repository];
      }
    };
    GetInstallationGithubUsersRequest = class _GetInstallationGithubUsersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetInstallationGithubUsersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetInstallationGithubUsersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetInstallationGithubUsersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetInstallationGithubUsersRequest, a, b2);
      }
      static $() {
        return ["GetInstallationGithubUsersRequest|1 installation_id 3|4 ghe_application 9?|5 team_id 5?"];
      }
    };
    GithubUser = class _GithubUser extends __protoMessage3116 {
      constructor(data) {
        super();
        this.login = "";
        this.nodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GithubUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GithubUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GithubUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GithubUser, a, b2);
      }
      static $() {
        return ["GithubUser|1 login 9|2 node_id 9|3 hostname 9?"];
      }
    };