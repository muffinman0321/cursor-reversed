SetTrialSpendLimitOverrideInternalResponse = class _SetTrialSpendLimitOverrideInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.effectiveLimitDollars = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTrialSpendLimitOverrideInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTrialSpendLimitOverrideInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTrialSpendLimitOverrideInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTrialSpendLimitOverrideInternalResponse, a, b2);
      }
      static $() {
        return ["SetTrialSpendLimitOverrideInternalResponse|1 team_id 5|2 override_dollars 5?|3 effective_limit_dollars 5"];
      }
    };
    GetTrialSpendLimitInternalRequest = class _GetTrialSpendLimitInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTrialSpendLimitInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTrialSpendLimitInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTrialSpendLimitInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTrialSpendLimitInternalRequest, a, b2);
      }
      static $() {
        return ["GetTrialSpendLimitInternalRequest|1 team_id 5"];
      }
    };
    GetTrialSpendLimitInternalResponse = class _GetTrialSpendLimitInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.isTokenBasedContractTrial = false;
        this.defaultLimitDollars = 0;
        this.effectiveLimitDollars = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTrialSpendLimitInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTrialSpendLimitInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTrialSpendLimitInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTrialSpendLimitInternalResponse, a, b2);
      }
      static $() {
        return ["GetTrialSpendLimitInternalResponse|1 team_id 5|2 is_token_based_contract_trial 8|3 override_dollars 5?|4 default_limit_dollars 5|5 effective_limit_dollars 5|6 membership_start_ms 3?|7 membership_expiration_ms 3?"];
      }
    };
    GetOrganizationEnterpriseTrialExtendContextInternalRequest = class _GetOrganizationEnterpriseTrialExtendContextInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationEnterpriseTrialExtendContextInternalRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationEnterpriseTrialExtendContextInternalRequest|1 team_id 5"];
      }
    };
    OrganizationEnterpriseTrialTeam = class _OrganizationEnterpriseTrialTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.membershipType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationEnterpriseTrialTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationEnterpriseTrialTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationEnterpriseTrialTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationEnterpriseTrialTeam, a, b2);
      }
      static $() {
        return ["OrganizationEnterpriseTrialTeam|1 team_id 5|2 membership_type 9|3 membership_expiration_ms 3?|4 subscription_status 9?|5 customer_id 9?"];
      }
    };
    GetOrganizationEnterpriseTrialExtendContextInternalResponse = class _GetOrganizationEnterpriseTrialExtendContextInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teams = [];
        this.convertSelfServeEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationEnterpriseTrialExtendContextInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationEnterpriseTrialExtendContextInternalResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationEnterpriseTrialExtendContextInternalResponse|1 team_id 5|2 organization_id 3?|3 organization_name 9?|4 enterprise_trial_end_ms 3?|5 teams #0*|6 convert_self_serve_enabled 8", OrganizationEnterpriseTrialTeam];
      }
    };
    ApplyOrganizationEnterpriseTrialEndInternalRequest = class _ApplyOrganizationEnterpriseTrialEndInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.enterpriseTrialEndMs = protoInt64.zero;
        this.denormTeamIds = [];
        this.convertTeamIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyOrganizationEnterpriseTrialEndInternalRequest, a, b2);
      }
      static $() {
        return ["ApplyOrganizationEnterpriseTrialEndInternalRequest|1 team_id 5|2 enterprise_trial_end_ms 3|3 changed_by 9?|4 denorm_team_ids 5*|5 convert_team_ids 5*|6 convert_membership_type 9?"];
      }
    };
    OrganizationEnterpriseTrialTeamApplyResult = class _OrganizationEnterpriseTrialTeamApplyResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.membershipType = "";
        this.outcome = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationEnterpriseTrialTeamApplyResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationEnterpriseTrialTeamApplyResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationEnterpriseTrialTeamApplyResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationEnterpriseTrialTeamApplyResult, a, b2);
      }
      static $() {
        return ["OrganizationEnterpriseTrialTeamApplyResult|1 team_id 5|2 membership_type 9|3 outcome 9|4 previous_expiration_ms 3?|5 membership_expiration_ms 3?"];
      }
    };
    ApplyOrganizationEnterpriseTrialEndInternalResponse = class _ApplyOrganizationEnterpriseTrialEndInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = protoInt64.zero;
        this.enterpriseTrialEndMs = protoInt64.zero;
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyOrganizationEnterpriseTrialEndInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyOrganizationEnterpriseTrialEndInternalResponse, a, b2);
      }
      static $() {
        return ["ApplyOrganizationEnterpriseTrialEndInternalResponse|1 organization_id 3|2 enterprise_trial_end_ms 3|3 teams #0*", OrganizationEnterpriseTrialTeamApplyResult];
      }
    };
    GetXaiUserUsageSnapshotRequest = class _GetXaiUserUsageSnapshotRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiUserUsageSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiUserUsageSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiUserUsageSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiUserUsageSnapshotRequest, a, b2);
      }
      static $() {
        return ["GetXaiUserUsageSnapshotRequest|1 xai_team_id 9?"];
      }
    };
    XaiUsageProductShare = class _XaiUsageProductShare extends __protoMessage3116 {
      constructor(data) {
        super();
        this.product = "";
        this.usagePercent = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiUsageProductShare().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiUsageProductShare().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiUsageProductShare().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiUsageProductShare, a, b2);
      }
      static $() {
        return ["XaiUsageProductShare|1 product 9|2 usage_percent 1"];
      }
    };
    GetXaiUserUsageSnapshotResponse = class _GetXaiUserUsageSnapshotResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.productUsage = [];
        this.prepaidBalanceWithheld = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiUserUsageSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiUserUsageSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiUserUsageSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiUserUsageSnapshotResponse, a, b2);
      }
      static $() {
        return ["GetXaiUserUsageSnapshotResponse|1 current_period_start_ms 3?|2 current_period_end_ms 3?|3 usage_percent 1?|4 product_usage #0*|5 prepaid_balance_cents 3?|6 prepaid_balance_withheld 8", XaiUsageProductShare];
      }
    };
    TeamOffboardingConfigInternal = class _TeamOffboardingConfigInternal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.addDelayDays = 0;
        this.hideAllNudges = false;
        this.hideNonAdminNudges = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamOffboardingConfigInternal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamOffboardingConfigInternal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamOffboardingConfigInternal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamOffboardingConfigInternal, a, b2);
      }
      static $() {
        return ["TeamOffboardingConfigInternal|1 team_id 5|2 add_delay_days 5|3 hide_all_nudges 8|4 hide_non_admin_nudges 8"];
      }
    };
    GetTeamOffboardingConfigInternalRequest = class _GetTeamOffboardingConfigInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamOffboardingConfigInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamOffboardingConfigInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamOffboardingConfigInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamOffboardingConfigInternalRequest, a, b2);
      }
      static $() {
        return ["GetTeamOffboardingConfigInternalRequest|1 team_id 5"];
      }
    };
    GetTeamOffboardingConfigInternalResponse = class _GetTeamOffboardingConfigInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamOffboardingConfigInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamOffboardingConfigInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamOffboardingConfigInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamOffboardingConfigInternalResponse, a, b2);
      }
      static $() {
        return ["GetTeamOffboardingConfigInternalResponse|1 config #0", TeamOffboardingConfigInternal];
      }
    };
    UpdateTeamOffboardingConfigInternalRequest = class _UpdateTeamOffboardingConfigInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamOffboardingConfigInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamOffboardingConfigInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamOffboardingConfigInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamOffboardingConfigInternalRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamOffboardingConfigInternalRequest|1 team_id 5|2 add_delay_days 5?|3 hide_all_nudges 8?|4 hide_non_admin_nudges 8?|5 changed_by 9?"];
      }
    };
    UpdateTeamOffboardingConfigInternalResponse = class _UpdateTeamOffboardingConfigInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamOffboardingConfigInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamOffboardingConfigInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamOffboardingConfigInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamOffboardingConfigInternalResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamOffboardingConfigInternalResponse|1 config #0", TeamOffboardingConfigInternal];
      }
    };
    CreateTeamCreditGrantInternalRequest = class _CreateTeamCreditGrantInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.amountCents = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.allowedModelIds = [];
        this.subscriptionProductId = "";
        this.applicableProducts = [];
        this.entitlements = [];
        this.ownership = CreditGrantOwnership.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCreditGrantInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCreditGrantInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCreditGrantInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCreditGrantInternalRequest, a, b2);
      }
      static $() {
        return ["CreateTeamCreditGrantInternalRequest|1 team_id 5|2 amount_cents 3|3 expires_at_ms 3|4 starts_at_ms 3?|5 allowed_model_ids 9*|6 subscription_product_id 9|7 applicable_products 9*|8 show_in_client 8?|9 created_by 9?|10 entitlements 9*|11 ownership #0", CreditGrantOwnership];
      }
    };
    TeamCreditGrantInternal = class _TeamCreditGrantInternal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.grantId = "";
        this.teamId = 0;
        this.totalCents = protoInt64.zero;
        this.usedCents = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.allowedModelIds = [];
        this.subscriptionProductId = "";
        this.applicableProducts = [];
        this.showInClient = false;
        this.priority = 0;
        this.createdAtMs = protoInt64.zero;
        this.entitlements = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCreditGrantInternal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCreditGrantInternal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCreditGrantInternal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCreditGrantInternal, a, b2);
      }
      static $() {
        return ["TeamCreditGrantInternal|1 grant_id 9|2 team_id 5|3 total_cents 3|4 used_cents 3|5 starts_at_ms 3?|6 expires_at_ms 3|7 allowed_model_ids 9*|8 subscription_product_id 9|9 applicable_products 9*|10 show_in_client 8|11 priority 5|12 created_at_ms 3|13 source_type 9?|14 organization_id 9?|15 entitlements 9*"];
      }
    };
    CreateTeamCreditGrantInternalResponse = class _CreateTeamCreditGrantInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCreditGrantInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCreditGrantInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCreditGrantInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCreditGrantInternalResponse, a, b2);
      }
      static $() {
        return ["CreateTeamCreditGrantInternalResponse|1 grant #0", TeamCreditGrantInternal];
      }
    };
    ListTeamCreditGrantsInternalRequest = class _ListTeamCreditGrantsInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.includeExpired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamCreditGrantsInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamCreditGrantsInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamCreditGrantsInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamCreditGrantsInternalRequest, a, b2);
      }
      static $() {
        return ["ListTeamCreditGrantsInternalRequest|1 team_id 5|2 include_expired 8"];
      }
    };
    ListTeamCreditGrantsInternalResponse = class _ListTeamCreditGrantsInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.grants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamCreditGrantsInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamCreditGrantsInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamCreditGrantsInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamCreditGrantsInternalResponse, a, b2);
      }
      static $() {
        return ["ListTeamCreditGrantsInternalResponse|1 grants #0*", TeamCreditGrantInternal];
      }
    };
    CreateTeamsTrialV2ReferralCodeRequest = class _CreateTeamsTrialV2ReferralCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamsTrialV2ReferralCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamsTrialV2ReferralCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamsTrialV2ReferralCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamsTrialV2ReferralCodeRequest, a, b2);
      }
      static $() {
        return ["CreateTeamsTrialV2ReferralCodeRequest"];
      }
    };
    CreateTeamsTrialV2ReferralCodeResponse = class _CreateTeamsTrialV2ReferralCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamsTrialV2ReferralCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamsTrialV2ReferralCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamsTrialV2ReferralCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamsTrialV2ReferralCodeResponse, a, b2);
      }
      static $() {
        return ["CreateTeamsTrialV2ReferralCodeResponse|1 code 9"];
      }
    };
    GetTeamAnalyticsRequest = class _GetTeamAnalyticsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAnalyticsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAnalyticsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAnalyticsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAnalyticsRequest, a, b2);
      }
      static $() {
        return ["GetTeamAnalyticsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
      }
    };
    GetTeamAnalyticsResponse = class _GetTeamAnalyticsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.dailyMetrics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAnalyticsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAnalyticsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAnalyticsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAnalyticsResponse, a, b2);
      }
      static $() {
        return ["GetTeamAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 active_users #2", DailyMetrics, AnalyticsPeriod, ActiveUsers];
      }
    };
    GetUserAnalyticsRequest = class _GetUserAnalyticsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserAnalyticsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserAnalyticsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserAnalyticsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserAnalyticsRequest, a, b2);
      }
      static $() {
        return ["GetUserAnalyticsRequest|1 team_id 5|2 user_id 5|3 start_date 3?|4 end_date 3?|5 version 9?"];
      }
    };
    GetUserAnalyticsResponse = class _GetUserAnalyticsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.dailyMetrics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserAnalyticsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserAnalyticsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserAnalyticsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserAnalyticsResponse, a, b2);
      }
      static $() {
        return ["GetUserAnalyticsResponse|1 daily_metrics #0*|2 period #1|3 apply_lines_rank 5?|4 tabs_accepted_rank 5?|5 total_team_members 5?|6 total_apply_lines 5?|7 team_average_apply_lines 5?|8 total_tabs_accepted 5?|9 team_average_tabs_accepted 5?|10 total_members_in_team 5?", DailyMetrics, AnalyticsPeriod];
      }
    };
    GetTeamRawDataRequest = class _GetTeamRawDataRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRawDataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRawDataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRawDataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRawDataRequest, a, b2);
      }
      static $() {
        return ["GetTeamRawDataRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 version 9?"];
      }
    };
    GetTeamRawDataResponse = class _GetTeamRawDataResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.data = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRawDataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRawDataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRawDataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRawDataResponse, a, b2);
      }
      static $() {
        return ["GetTeamRawDataResponse|1 data #0*|2 period #1", RawUserData, AnalyticsPeriod];
      }
    };
    RawUserData = class _RawUserData extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = protoInt64.zero;
        this.userId = 0;
        this.isActive = false;
        this.totalLinesAdded = 0;
        this.totalLinesDeleted = 0;
        this.acceptedLinesAdded = 0;
        this.acceptedLinesDeleted = 0;
        this.totalApplies = 0;
        this.totalAccepts = 0;
        this.totalRejects = 0;
        this.totalTabsShown = 0;
        this.totalTabsAccepted = 0;
        this.composerRequests = 0;
        this.chatRequests = 0;
        this.agentRequests = 0;
        this.cmdkUsages = 0;
        this.subscriptionIncludedReqs = 0;
        this.apiKeyReqs = 0;
        this.usageBasedReqs = 0;
        this.bugbotUsages = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RawUserData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RawUserData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RawUserData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RawUserData, a, b2);
      }
      static $() {
        return ["RawUserData|1 date 3|2 user_id 5|3 is_active 8|4 total_lines_added 5|5 total_lines_deleted 5|6 accepted_lines_added 5|7 accepted_lines_deleted 5|8 total_applies 5|9 total_accepts 5|10 total_rejects 5|11 total_tabs_shown 5|12 total_tabs_accepted 5|13 composer_requests 5|14 chat_requests 5|15 agent_requests 5|16 cmdk_usages 5|17 subscription_included_reqs 5|18 api_key_reqs 5|19 usage_based_reqs 5|20 bugbot_usages 5|21 most_used_model 9?|22 apply_most_used_extension 9?|23 tab_most_used_extension 9?|24 client_version 9?|25 email 9?"];
      }
    };
    ActiveUsers = class _ActiveUsers extends __protoMessage3116 {
      constructor(data) {
        super();
        this.current = 0;
        this.previous = 0;
        this.percentChange = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActiveUsers().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActiveUsers().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActiveUsers().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActiveUsers, a, b2);
      }
      static $() {
        return ["ActiveUsers|1 current 5|2 previous 5|3 percent_change 5"];
      }
    };
    AnalyticsPeriod = class _AnalyticsPeriod extends __protoMessage3116 {
      constructor(data) {
        super();
        this.startDate = protoInt64.zero;
        this.endDate = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AnalyticsPeriod().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AnalyticsPeriod().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AnalyticsPeriod().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnalyticsPeriod, a, b2);
      }
      static $() {
        return ["AnalyticsPeriod|1 start_date 3|2 end_date 3"];
      }
    };
    DailyMetrics = class _DailyMetrics extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = protoInt64.zero;
        this.activeUsers = 0;
        this.linesAdded = 0;
        this.linesDeleted = 0;
        this.acceptedLinesAdded = 0;
        this.acceptedLinesDeleted = 0;
        this.totalApplies = 0;
        this.totalAccepts = 0;
        this.totalRejects = 0;
        this.totalTabsShown = 0;
        this.totalTabsAccepted = 0;
        this.composerRequests = 0;
        this.chatRequests = 0;
        this.agentRequests = 0;
        this.cmdkUsages = 0;
        this.subscriptionIncludedReqs = 0;
        this.apiKeyReqs = 0;
        this.usageBasedReqs = 0;
        this.bugbotUsages = 0;
        this.modelUsage = [];
        this.extensionUsage = [];
        this.tabExtensionUsage = [];
        this.clientVersionUsage = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DailyMetrics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DailyMetrics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DailyMetrics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DailyMetrics, a, b2);
      }
      static $() {
        return ["DailyMetrics|1 date 3|2 active_users 5|3 lines_added 5|4 lines_deleted 5|5 accepted_lines_added 5|6 accepted_lines_deleted 5|7 total_applies 5|8 total_accepts 5|9 total_rejects 5|10 total_tabs_shown 5|11 total_tabs_accepted 5|12 composer_requests 5|13 chat_requests 5|14 agent_requests 5|15 cmdk_usages 5|16 subscription_included_reqs 5|17 api_key_reqs 5|18 usage_based_reqs 5|19 bugbot_usages 5|20 model_usage #0*|21 extension_usage #0*|22 tab_extension_usage #0*|23 client_version_usage #0*", StringCount];
      }
    };
    StringCount = class _StringCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StringCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringCount, a, b2);
      }
      static $() {
        return ["StringCount|1 name 9|2 count 5"];
      }
    };