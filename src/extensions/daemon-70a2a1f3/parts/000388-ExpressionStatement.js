GetFullSelfDrivingTeamSettingsRequest = class _GetFullSelfDrivingTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["GetFullSelfDrivingTeamSettingsRequest|1 team_id 5"];
      }
    };
    GetFullSelfDrivingTeamSettingsResponse = class _GetFullSelfDrivingTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["GetFullSelfDrivingTeamSettingsResponse|1 settings #0", FullSelfDrivingTeamSettings];
      }
    };
    UpdateFullSelfDrivingTeamSettingsRequest = class _UpdateFullSelfDrivingTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingTeamSettingsRequest|1 team_id 5|2 default_mode #0?|3 only_cloud_agent_prs 8?|4 globally_disabled 8?|5 auto_create_on_first_pr_push 8?", FullSelfDrivingMode];
      }
    };
    UpdateFullSelfDrivingTeamSettingsResponse = class _UpdateFullSelfDrivingTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingTeamSettingsResponse|1 settings #0", FullSelfDrivingTeamSettings];
      }
    };
    FullSelfDrivingTeamRepoSetting = class _FullSelfDrivingTeamRepoSetting extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scmProvider = ProtectedGitProvider.UNSPECIFIED;
        this.scmRepoNodeId = "";
        this.repoUrl = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingTeamRepoSetting().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingTeamRepoSetting().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingTeamRepoSetting().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingTeamRepoSetting, a, b2);
      }
      static $() {
        return ["FullSelfDrivingTeamRepoSetting|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", ProtectedGitProvider];
      }
    };
    ListFullSelfDrivingTeamRepoSettingsRequest = class _ListFullSelfDrivingTeamRepoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingTeamRepoSettingsRequest, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingTeamRepoSettingsRequest|1 team_id 5"];
      }
    };
    ListFullSelfDrivingTeamRepoSettingsResponse = class _ListFullSelfDrivingTeamRepoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingTeamRepoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingTeamRepoSettingsResponse, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingTeamRepoSettingsResponse|1 repos #0*", FullSelfDrivingTeamRepoSetting];
      }
    };
    SetFullSelfDrivingTeamRepoEnabledRequest = class _SetFullSelfDrivingTeamRepoEnabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scmProvider = ProtectedGitProvider.UNSPECIFIED;
        this.scmRepoNodeId = "";
        this.repoUrl = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingTeamRepoEnabledRequest, a, b2);
      }
      static $() {
        return ["SetFullSelfDrivingTeamRepoEnabledRequest|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", ProtectedGitProvider];
      }
    };
    SetFullSelfDrivingTeamRepoEnabledResponse = class _SetFullSelfDrivingTeamRepoEnabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingTeamRepoEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingTeamRepoEnabledResponse, a, b2);
      }
      static $() {
        return ["SetFullSelfDrivingTeamRepoEnabledResponse|1 repo #0", FullSelfDrivingTeamRepoSetting];
      }
    };
    FullSelfDrivingActiveAgent = class _FullSelfDrivingActiveAgent extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.repoUrl = "";
        this.pullNumber = 0;
        this.bcId = "";
        this.enabled = false;
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.ownerUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingActiveAgent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingActiveAgent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingActiveAgent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingActiveAgent, a, b2);
      }
      static $() {
        return ["FullSelfDrivingActiveAgent|1 pr_url 9|2 repo_url 9|3 pull_number 5|4 bc_id 9|5 enabled 8|6 mode #0|7 owner_user_id 5|8 owner_display_name 9?|9 owner_email 9?|10 mergeable_state 9?|11 is_mergeable 8?|12 visible_findings_count 5?|13 latest_status_update #1?|14 pr_title 9?", FullSelfDrivingMode, FullSelfDrivingStatusUpdate];
      }
    };
    FullSelfDrivingStatusUpdate = class _FullSelfDrivingStatusUpdate extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = "";
        this.status = "";
        this.loadingMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingStatusUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingStatusUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingStatusUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingStatusUpdate, a, b2);
      }
      static $() {
        return ["FullSelfDrivingStatusUpdate|1 state 9|2 status 9|3 loading_messages 9*|4 updated_at #0", Timestamp];
      }
    };
    ListFullSelfDrivingActiveAgentsRequest = class _ListFullSelfDrivingActiveAgentsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingActiveAgentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingActiveAgentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingActiveAgentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingActiveAgentsRequest, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingActiveAgentsRequest|1 search_query 9?|2 page 5?|3 page_size 5?|4 archived 8?|5 status_visual 9?"];
      }
    };
    ListFullSelfDrivingActiveAgentsResponse = class _ListFullSelfDrivingActiveAgentsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agents = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingActiveAgentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingActiveAgentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingActiveAgentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingActiveAgentsResponse, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingActiveAgentsResponse|1 agents #0*|2 total_count 5", FullSelfDrivingActiveAgent];
      }
    };
    ListFullSelfDrivingTeamActiveAgentsRequest = class _ListFullSelfDrivingTeamActiveAgentsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingTeamActiveAgentsRequest, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingTeamActiveAgentsRequest|1 team_id 5|2 search_query 9?|3 page 5?|4 page_size 5?|5 archived 8?"];
      }
    };
    ListFullSelfDrivingTeamActiveAgentsResponse = class _ListFullSelfDrivingTeamActiveAgentsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agents = [];
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingTeamActiveAgentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingTeamActiveAgentsResponse, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingTeamActiveAgentsResponse|1 agents #0*|2 total_count 5", FullSelfDrivingActiveAgent];
      }
    };
    UpdateFullSelfDrivingPrConfigRequest = class _UpdateFullSelfDrivingPrConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingPrConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingPrConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingPrConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingPrConfigRequest, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingPrConfigRequest|1 pr_url 9|2 enabled 8?|3 mode #0?|4 team_id 5?", FullSelfDrivingMode];
      }
    };
    UpdateFullSelfDrivingPrConfigResponse = class _UpdateFullSelfDrivingPrConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingPrConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingPrConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingPrConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingPrConfigResponse, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingPrConfigResponse|1 agent #0", FullSelfDrivingActiveAgent];
      }
    };
    GetBugBotProUserSettingsRequest = class _GetBugBotProUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotProUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotProUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotProUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotProUserSettingsRequest, a, b2);
      }
      static $() {
        return ["GetBugBotProUserSettingsRequest"];
      }
    };
    GetBugBotProUserSettingsResponse = class _GetBugBotProUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.bugbotWasEnabledInThisBillingCycle = false;
        this.bugbotUsageTier = BugbotUsageTier.UNSPECIFIED;
        this.bugbotBillingMode = BugbotBillingMode.UNSPECIFIED;
        this.canMigrateToUsageBased = false;
        this.seatLicenseCount = 0;
        this.bugbotUsageBasedOnEnable = false;
        this.bugbotMigrationCreditAlreadyGranted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotProUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotProUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotProUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotProUserSettingsResponse, a, b2);
      }
      static $() {
        return ["GetBugBotProUserSettingsResponse|1 enabled 8|2 bugbot_was_enabled_in_this_billing_cycle 8|3 bugbot_usage_tier #0|4 bugbot_billing_mode #1|5 can_migrate_to_usage_based 8|6 seat_license_count 5|7 bugbot_usage_based_on_enable 8|8 bugbot_migration_credit_already_granted 8", BugbotUsageTier, BugbotBillingMode];
      }
    };
    UpdateBugBotProUserSettingsRequest = class _UpdateBugBotProUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugBotProUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugBotProUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugBotProUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugBotProUserSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateBugBotProUserSettingsRequest|1 enabled 8"];
      }
    };
    UpdateBugBotProUserSettingsResponse = class _UpdateBugBotProUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugBotProUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugBotProUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugBotProUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugBotProUserSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateBugBotProUserSettingsResponse"];
      }
    };
    MigrateBugBotProUserToUsageBasedBillingRequest = class _MigrateBugBotProUserToUsageBasedBillingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateBugBotProUserToUsageBasedBillingRequest, a, b2);
      }
      static $() {
        return ["MigrateBugBotProUserToUsageBasedBillingRequest|1 keep_high_effort_default 8?"];
      }
    };
    MigrateBugBotProUserToUsageBasedBillingResponse = class _MigrateBugBotProUserToUsageBasedBillingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateBugBotProUserToUsageBasedBillingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateBugBotProUserToUsageBasedBillingResponse, a, b2);
      }
      static $() {
        return ["MigrateBugBotProUserToUsageBasedBillingResponse"];
      }
    };
    GetGlassEarlyPreviewEnrollmentRequest = class _GetGlassEarlyPreviewEnrollmentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlassEarlyPreviewEnrollmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlassEarlyPreviewEnrollmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlassEarlyPreviewEnrollmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlassEarlyPreviewEnrollmentRequest, a, b2);
      }
      static $() {
        return ["GetGlassEarlyPreviewEnrollmentRequest"];
      }
    };
    GetGlassEarlyPreviewEnrollmentResponse = class _GetGlassEarlyPreviewEnrollmentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGlassEarlyPreviewEnrollmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGlassEarlyPreviewEnrollmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGlassEarlyPreviewEnrollmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGlassEarlyPreviewEnrollmentResponse, a, b2);
      }
      static $() {
        return ["GetGlassEarlyPreviewEnrollmentResponse|1 enabled 8|2 enterprise_glass_self_enroll_eligible 8?|3 glass_access_granted 8?"];
      }
    };
    EnrollInGlassEarlyPreviewRequest = class _EnrollInGlassEarlyPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnrollInGlassEarlyPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnrollInGlassEarlyPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnrollInGlassEarlyPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnrollInGlassEarlyPreviewRequest, a, b2);
      }
      static $() {
        return ["EnrollInGlassEarlyPreviewRequest"];
      }
    };
    EnrollInGlassEarlyPreviewResponse = class _EnrollInGlassEarlyPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnrollInGlassEarlyPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnrollInGlassEarlyPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnrollInGlassEarlyPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnrollInGlassEarlyPreviewResponse, a, b2);
      }
      static $() {
        return ["EnrollInGlassEarlyPreviewResponse"];
      }
    };
    UnenrollFromGlassEarlyPreviewRequest = class _UnenrollFromGlassEarlyPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnenrollFromGlassEarlyPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnenrollFromGlassEarlyPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnenrollFromGlassEarlyPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnenrollFromGlassEarlyPreviewRequest, a, b2);
      }
      static $() {
        return ["UnenrollFromGlassEarlyPreviewRequest"];
      }
    };
    UnenrollFromGlassEarlyPreviewResponse = class _UnenrollFromGlassEarlyPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnenrollFromGlassEarlyPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnenrollFromGlassEarlyPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnenrollFromGlassEarlyPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnenrollFromGlassEarlyPreviewResponse, a, b2);
      }
      static $() {
        return ["UnenrollFromGlassEarlyPreviewResponse"];
      }
    };
    RecordBugbotDeeplinkEventRequest = class _RecordBugbotDeeplinkEventRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bugId = "";
        this.event = RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordBugbotDeeplinkEventRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordBugbotDeeplinkEventRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordBugbotDeeplinkEventRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordBugbotDeeplinkEventRequest, a, b2);
      }
      static $() {
        return ["RecordBugbotDeeplinkEventRequest|1 bug_id 9|2 event #0|3 comment_id 9?", RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent];
      }
    };
    RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent = enumType2(proto3, __protoPackage120, "RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [[0, "UNSPECIFIED"], [1, "CLICKED"], [2, "HANDLED_DIALOG_SHOWN"], [3, "HANDLED_CHAT_CREATED"], [4, "ERROR"], [5, "HANDLED_FIX_IN_WEB"]], 1);
    RecordBugbotDeeplinkEventResponse = class _RecordBugbotDeeplinkEventResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordBugbotDeeplinkEventResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordBugbotDeeplinkEventResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordBugbotDeeplinkEventResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordBugbotDeeplinkEventResponse, a, b2);
      }
      static $() {
        return ["RecordBugbotDeeplinkEventResponse"];
      }
    };
    GetFilteredUsageEventsRequest = class _GetFilteredUsageEventsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFilteredUsageEventsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFilteredUsageEventsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFilteredUsageEventsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilteredUsageEventsRequest, a, b2);
      }
      static $() {
        return ["GetFilteredUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?|5 model_id 9?|6 page 5?|7 page_size 5?|8 service_account_id 9?|9 cloud_agent_id 9?|10 automation_id 9?|11 automation_managed_type 9?|12 client_type 9?"];
      }
    };
    GetFilteredUsageEventsResponse = class _GetFilteredUsageEventsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.usageEvents = [];
        this.totalUsageEventsCount = 0;
        this.usageEventsDisplay = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFilteredUsageEventsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFilteredUsageEventsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFilteredUsageEventsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilteredUsageEventsResponse, a, b2);
      }
      static $() {
        return ["GetFilteredUsageEventsResponse|1 usage_events #0*|2 total_usage_events_count 5|3 usage_events_display #1*", UsageEvent, UsageEventDisplay];
      }
    };
    GetAggregatedUsageEventsRequest = class _GetAggregatedUsageEventsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAggregatedUsageEventsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAggregatedUsageEventsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAggregatedUsageEventsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAggregatedUsageEventsRequest, a, b2);
      }
      static $() {
        return ["GetAggregatedUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?"];
      }
    };
    GetAggregatedUsageEventsResponse = class _GetAggregatedUsageEventsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.aggregations = [];
        this.totalInputTokens = protoInt64.zero;
        this.totalOutputTokens = protoInt64.zero;
        this.totalCacheWriteTokens = protoInt64.zero;
        this.totalCacheReadTokens = protoInt64.zero;
        this.totalCostCents = 0;
        this.percentOfBurstUsed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAggregatedUsageEventsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAggregatedUsageEventsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAggregatedUsageEventsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAggregatedUsageEventsResponse, a, b2);
      }
      static $() {
        return ["GetAggregatedUsageEventsResponse|1 aggregations #0*|2 total_input_tokens 3|3 total_output_tokens 3|4 total_cache_write_tokens 3|5 total_cache_read_tokens 3|6 total_cost_cents 1|7 percent_of_burst_used 1|8 total_request_cost 1?", GetAggregatedUsageEventsResponse_ModelUsageAggregation];
      }
    };
    GetAggregatedUsageEventsResponse_ModelUsageAggregation = class _GetAggregatedUsageEventsResponse_ModelUsageAggregation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelIntent = "";
        this.inputTokens = protoInt64.zero;
        this.outputTokens = protoInt64.zero;
        this.cacheWriteTokens = protoInt64.zero;
        this.cacheReadTokens = protoInt64.zero;
        this.totalCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAggregatedUsageEventsResponse_ModelUsageAggregation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAggregatedUsageEventsResponse_ModelUsageAggregation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAggregatedUsageEventsResponse_ModelUsageAggregation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAggregatedUsageEventsResponse_ModelUsageAggregation, a, b2);
      }
      static $() {
        return ["GetAggregatedUsageEventsResponse.ModelUsageAggregation|1 model_intent 9|2 input_tokens 3|3 output_tokens 3|4 cache_write_tokens 3|5 cache_read_tokens 3|6 total_cents 1|7 request_cost 1?|8 tier 5?"];
      }
    };