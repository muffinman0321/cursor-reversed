UpdateTeamPrivacyModeMigrationOptOutRequest = class _UpdateTeamPrivacyModeMigrationOptOutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.optOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPrivacyModeMigrationOptOutRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPrivacyModeMigrationOptOutRequest|1 team_id 5|2 opt_out 8"];
      }
    };
    UpdateTeamPrivacyModeMigrationOptOutResponse = class _UpdateTeamPrivacyModeMigrationOptOutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPrivacyModeMigrationOptOutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPrivacyModeMigrationOptOutResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPrivacyModeMigrationOptOutResponse"];
      }
    };
    SubmitFeedbackRequest = class _SubmitFeedbackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.message = "";
        this.version = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitFeedbackRequest, a, b2);
      }
      static $() {
        return ["SubmitFeedbackRequest|1 message 9|2 version 9|3 last_agent_req_id 9?|4 os 9?|5 terminal 9?|6 shell 9?|7 model 9?|8 update_channel 9?|9 agent_mode 9?"];
      }
    };
    SubmitFeedbackResponse = class _SubmitFeedbackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitFeedbackResponse, a, b2);
      }
      static $() {
        return ["SubmitFeedbackResponse"];
      }
    };
    SubmitRepositoryProtectionClaimRequest = class _SubmitRepositoryProtectionClaimRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.token = "";
        this.remotesText = "";
        this.commitsText = "";
        this.claimantCompanyName = "";
        this.claimantContactEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitRepositoryProtectionClaimRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitRepositoryProtectionClaimRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitRepositoryProtectionClaimRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitRepositoryProtectionClaimRequest, a, b2);
      }
      static $() {
        return ["SubmitRepositoryProtectionClaimRequest|1 token 9|2 remotes_text 9|3 commits_text 9|4 claimant_company_name 9|5 claimant_contact_email 9"];
      }
    };
    SubmitRepositoryProtectionClaimResponse = class _SubmitRepositoryProtectionClaimResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitRepositoryProtectionClaimResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitRepositoryProtectionClaimResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitRepositoryProtectionClaimResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitRepositoryProtectionClaimResponse, a, b2);
      }
      static $() {
        return ["SubmitRepositoryProtectionClaimResponse"];
      }
    };
    ActivateRepositoryProtectionInviteRequest = class _ActivateRepositoryProtectionInviteRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActivateRepositoryProtectionInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActivateRepositoryProtectionInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActivateRepositoryProtectionInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActivateRepositoryProtectionInviteRequest, a, b2);
      }
      static $() {
        return ["ActivateRepositoryProtectionInviteRequest|1 id 9"];
      }
    };
    ActivateRepositoryProtectionInviteResponse = class _ActivateRepositoryProtectionInviteResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.activated = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActivateRepositoryProtectionInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActivateRepositoryProtectionInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActivateRepositoryProtectionInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActivateRepositoryProtectionInviteResponse, a, b2);
      }
      static $() {
        return ["ActivateRepositoryProtectionInviteResponse|1 activated 5"];
      }
    };
    GetTeamBugbotSettingsRequest = class _GetTeamBugbotSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamBugbotSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamBugbotSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamBugbotSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamBugbotSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamBugbotSettingsRequest|1 team_id 5"];
      }
    };
    BugbotLicenseUsage = class _BugbotLicenseUsage extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubUsername = "";
        this.firstReviewTimestamp = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotLicenseUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotLicenseUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotLicenseUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotLicenseUsage, a, b2);
      }
      static $() {
        return ["BugbotLicenseUsage|1 github_username 9|2 first_review_timestamp 3|3 github_user_node_id 9?"];
      }
    };
    GetTeamBugbotSettingsResponse = class _GetTeamBugbotSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bugbotLicensesHardLimit = 0;
        this.bugbotPlanEnabled = false;
        this.allowlist = [];
        this.currentCycleUniqueUsers = 0;
        this.bugbotLicenseCount = 0;
        this.allowlistConfig = AllowlistConfig.UNSPECIFIED;
        this.bugbotWasEnabledInThisBillingCycle = false;
        this.licenseUsage = [];
        this.bugbotUsageTier = BugbotUsageTier.UNSPECIFIED;
        this.bugbotGloballyDisabled = false;
        this.mcpServerNames = [];
        this.bugbotBillingMode = BugbotBillingMode.UNSPECIFIED;
        this.bugbotUsageBasedOnEnable = false;
        this.canMigrateToUsageBased = false;
        this.seatLicenseCount = 0;
        this.bugbotMigrationCreditAlreadyGranted = false;
        this.isIncrementalReviewEnabled = false;
        this.mergedPrScanOptedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamBugbotSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamBugbotSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamBugbotSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamBugbotSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamBugbotSettingsResponse|1 bugbot_licenses_hard_limit 5|2 bugbot_plan_enabled 8|3 allowlist 9*|4 current_cycle_unique_users 5|5 bugbot_license_count 5|6 allowlist_config #0|7 bugbot_was_enabled_in_this_billing_cycle 8|8 license_usage #1*|9 bugbot_usage_tier #2|10 bugbot_globally_disabled 8|11 mcp_server_names 9*|12 bugbot_billing_mode #3|13 bugbot_usage_based_on_enable 8|14 can_migrate_to_usage_based 8|15 seat_license_count 5|16 bugbot_migration_credit_already_granted 8|17 is_incremental_review_enabled 8|18 merged_pr_scan_opted_out 8", AllowlistConfig, BugbotLicenseUsage, BugbotUsageTier, BugbotBillingMode];
      }
    };
    UpdateTeamBugbotSettingsRequest = class _UpdateTeamBugbotSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.allowlist = [];
        this.mcpServerNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamBugbotSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamBugbotSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamBugbotSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamBugbotSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamBugbotSettingsRequest|1 team_id 5|2 bugbot_licenses_hard_limit 5?|3 bugbot_plan_enabled 8?|4 allowlist 9*|5 allowlist_config #0?|6 bugbot_globally_disabled 8?|7 mcp_server_names 9*|8 is_incremental_review_enabled 8?|9 merged_pr_scan_opt_out 8?|10 apply_onboarding_high_effort_learning_defaults 8?", AllowlistConfig];
      }
    };
    UpdateTeamBugbotSettingsResponse = class _UpdateTeamBugbotSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamBugbotSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamBugbotSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamBugbotSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamBugbotSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamBugbotSettingsResponse"];
      }
    };
    MigrateTeamBugbotToUsageBasedBillingRequest = class _MigrateTeamBugbotToUsageBasedBillingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateTeamBugbotToUsageBasedBillingRequest, a, b2);
      }
      static $() {
        return ["MigrateTeamBugbotToUsageBasedBillingRequest|1 team_id 5|2 keep_high_effort_default 8?"];
      }
    };
    MigrateTeamBugbotToUsageBasedBillingResponse = class _MigrateTeamBugbotToUsageBasedBillingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MigrateTeamBugbotToUsageBasedBillingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MigrateTeamBugbotToUsageBasedBillingResponse, a, b2);
      }
      static $() {
        return ["MigrateTeamBugbotToUsageBasedBillingResponse"];
      }
    };
    TeamCustomerTelemetryDestinationHeaders = class _TeamCustomerTelemetryDestinationHeaders extends __protoMessage3116 {
      constructor(data) {
        super();
        this.values = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestinationHeaders().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestinationHeaders().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestinationHeaders().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestinationHeaders, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationHeaders|1 values 9,9"];
      }
    };
    TeamCustomerTelemetryDestinationFamilyList = class _TeamCustomerTelemetryDestinationFamilyList extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ids = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestinationFamilyList().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestinationFamilyList().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestinationFamilyList().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestinationFamilyList, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationFamilyList|1 ids 9*"];
      }
    };
    TeamCustomerTelemetryDestinationFamily = class _TeamCustomerTelemetryDestinationFamily extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.displayName = "";
        this.description = "";
        this.metrics = false;
        this.logs = false;
        this.requiresExplicitEnable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestinationFamily().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestinationFamily().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestinationFamily().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestinationFamily, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationFamily|1 id 9|2 display_name 9|3 description 9|4 metrics 8|5 logs 8|6 requires_explicit_enable 8"];
      }
    };
    TeamCustomerTelemetryDestination = class _TeamCustomerTelemetryDestination extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.kind = TeamCustomerTelemetryDestinationKind.UNSPECIFIED;
        this.endpointUrl = "";
        this.enabled = false;
        this.metricsEnabled = false;
        this.logsEnabled = false;
        this.hasCredentials = false;
        this.activatedAtEpochMillis = protoInt64.zero;
        this.createdAtEpochMillis = protoInt64.zero;
        this.updatedAtEpochMillis = protoInt64.zero;
        this.credentialHeaderNames = [];
        this.disabledFamilies = [];
        this.enabledFamilies = [];
        this.autoEnableNewFamilies = false;
        this.contentPromptsEnabled = false;
        this.contentResponsesEnabled = false;
        this.contentToolIoEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestination().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestination().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestination().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestination, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestination|1 id 9|2 kind #0|3 endpoint_url 9|4 enabled 8|5 metrics_enabled 8|6 logs_enabled 8|7 has_credentials 8|8 activated_at_epoch_millis 3|9 created_at_epoch_millis 3|10 updated_at_epoch_millis 3|11 credential_header_names 9*|12 disabled_families 9*|13 enabled_families 9*|14 auto_enable_new_families 8|15 content_prompts_enabled 8|16 content_responses_enabled 8|17 content_tool_io_enabled 8", TeamCustomerTelemetryDestinationKind];
      }
    };
    GetTeamCustomerTelemetryDestinationsRequest = class _GetTeamCustomerTelemetryDestinationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryDestinationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryDestinationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryDestinationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryDestinationsRequest, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationsRequest|1 team_id 5"];
      }
    };
    GetTeamCustomerTelemetryDestinationsResponse = class _GetTeamCustomerTelemetryDestinationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.destinations = [];
        this.availableFamilies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryDestinationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryDestinationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryDestinationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryDestinationsResponse, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationsResponse|1 destinations #0*|2 available_families #1*", TeamCustomerTelemetryDestination, TeamCustomerTelemetryDestinationFamily];
      }
    };
    CreateTeamCustomerTelemetryDestinationRequest = class _CreateTeamCustomerTelemetryDestinationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.endpointUrl = "";
        this.metricsEnabled = false;
        this.logsEnabled = false;
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCustomerTelemetryDestinationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCustomerTelemetryDestinationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCustomerTelemetryDestinationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCustomerTelemetryDestinationRequest, a, b2);
      }
      static $() {
        return ["CreateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 metrics_enabled 8|5 logs_enabled 8|6 enabled 8|7 disabled_families #1?|8 enabled_families #1?|9 auto_enable_new_families 8?|10 content_prompts_enabled 8?|11 content_responses_enabled 8?|12 content_tool_io_enabled 8?", TeamCustomerTelemetryDestinationHeaders, TeamCustomerTelemetryDestinationFamilyList];
      }
    };
    CreateTeamCustomerTelemetryDestinationResponse = class _CreateTeamCustomerTelemetryDestinationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCustomerTelemetryDestinationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCustomerTelemetryDestinationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCustomerTelemetryDestinationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCustomerTelemetryDestinationResponse, a, b2);
      }
      static $() {
        return ["CreateTeamCustomerTelemetryDestinationResponse|1 destination #0", TeamCustomerTelemetryDestination];
      }
    };
    UpdateTeamCustomerTelemetryDestinationRequest = class _UpdateTeamCustomerTelemetryDestinationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.destinationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCustomerTelemetryDestinationRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9|3 endpoint_url 9?|4 headers #0?|5 metrics_enabled 8?|6 logs_enabled 8?|7 enabled 8?|8 disabled_families #1?|9 enabled_families #1?|10 auto_enable_new_families 8?|11 content_prompts_enabled 8?|12 content_responses_enabled 8?|13 content_tool_io_enabled 8?", TeamCustomerTelemetryDestinationHeaders, TeamCustomerTelemetryDestinationFamilyList];
      }
    };
    UpdateTeamCustomerTelemetryDestinationResponse = class _UpdateTeamCustomerTelemetryDestinationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCustomerTelemetryDestinationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCustomerTelemetryDestinationResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryDestinationResponse|1 destination #0", TeamCustomerTelemetryDestination];
      }
    };
    DeleteTeamCustomerTelemetryDestinationRequest = class _DeleteTeamCustomerTelemetryDestinationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.destinationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamCustomerTelemetryDestinationRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamCustomerTelemetryDestinationRequest|1 team_id 5|2 destination_id 9"];
      }
    };
    DeleteTeamCustomerTelemetryDestinationResponse = class _DeleteTeamCustomerTelemetryDestinationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamCustomerTelemetryDestinationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamCustomerTelemetryDestinationResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamCustomerTelemetryDestinationResponse"];
      }
    };
    TestTeamCustomerTelemetryDestinationConnectionRequest = class _TestTeamCustomerTelemetryDestinationConnectionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.endpointUrl = "";
        this.signal = TeamCustomerTelemetryDestinationTestSignal.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestTeamCustomerTelemetryDestinationConnectionRequest, a, b2);
      }
      static $() {
        return ["TestTeamCustomerTelemetryDestinationConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0?|4 signal #1", TeamCustomerTelemetryDestinationHeaders, TeamCustomerTelemetryDestinationTestSignal];
      }
    };
    TestTeamCustomerTelemetryDestinationConnectionResponse = class _TestTeamCustomerTelemetryDestinationConnectionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ok = false;
        this.outcome = TeamCustomerTelemetryDestinationTestOutcome.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestTeamCustomerTelemetryDestinationConnectionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestTeamCustomerTelemetryDestinationConnectionResponse, a, b2);
      }
      static $() {
        return ["TestTeamCustomerTelemetryDestinationConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9", TeamCustomerTelemetryDestinationTestOutcome];
      }
    };
    TeamCustomerTelemetryDestinationHealthBucket = class _TeamCustomerTelemetryDestinationHealthBucket extends __protoMessage3116 {
      constructor(data) {
        super();
        this.bucketStartEpochMillis = protoInt64.zero;
        this.exported = protoInt64.zero;
        this.failed = protoInt64.zero;
        this.dropped = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestinationHealthBucket().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestinationHealthBucket().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestinationHealthBucket().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestinationHealthBucket, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationHealthBucket|1 bucket_start_epoch_millis 3|2 exported 3|3 failed 3|4 dropped 3"];
      }
    };
    TeamCustomerTelemetryDestinationRecentError = class _TeamCustomerTelemetryDestinationRecentError extends __protoMessage3116 {
      constructor(data) {
        super();
        this.atEpochMillis = protoInt64.zero;
        this.errorClass = "";
        this.signal = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCustomerTelemetryDestinationRecentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCustomerTelemetryDestinationRecentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCustomerTelemetryDestinationRecentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCustomerTelemetryDestinationRecentError, a, b2);
      }
      static $() {
        return ["TeamCustomerTelemetryDestinationRecentError|1 at_epoch_millis 3|2 error_class 9|3 status_code 5?|4 signal 9"];
      }
    };
    GetTeamCustomerTelemetryDestinationHealthRequest = class _GetTeamCustomerTelemetryDestinationHealthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.destinationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryDestinationHealthRequest, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationHealthRequest|1 team_id 5|2 destination_id 9"];
      }
    };
    GetTeamCustomerTelemetryDestinationHealthResponse = class _GetTeamCustomerTelemetryDestinationHealthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = TeamCustomerTelemetryDestinationHealthStatus.UNSPECIFIED;
        this.buckets = [];
        this.lastErrorClass = "";
        this.queueDepth = protoInt64.zero;
        this.breakerState = "";
        this.oldestBatchAgeMs = protoInt64.zero;
        this.recentErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryDestinationHealthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryDestinationHealthResponse, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryDestinationHealthResponse|1 status #0|2 buckets #1*|3 last_success_at_epoch_millis 3?|4 last_error_at_epoch_millis 3?|5 last_error_class 9|6 last_error_status 5?|7 queue_depth 3|8 breaker_state 9|9 oldest_batch_age_ms 3|10 recent_errors #2*", TeamCustomerTelemetryDestinationHealthStatus, TeamCustomerTelemetryDestinationHealthBucket, TeamCustomerTelemetryDestinationRecentError];
      }
    };