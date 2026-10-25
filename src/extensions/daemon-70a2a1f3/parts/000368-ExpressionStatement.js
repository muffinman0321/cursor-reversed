GetHardLimitRequest = class _GetHardLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetHardLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetHardLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetHardLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetHardLimitRequest, a, b2);
      }
      static $() {
        return ["GetHardLimitRequest|1 team_id 5?|2 personal_scope 8?"];
      }
    };
    GetHardLimitResponse = class _GetHardLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hardLimit = 0;
        this.noUsageBasedAllowed = false;
        this.perUserMonthlyLimitDollars = 0;
        this.isDynamicTeamLimit = false;
        this.hasPendingSetupOnboardingCreditClaim = false;
        this.isSetupPromoActive = false;
        this.onDemandSpendDisabledByOrganization = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetHardLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetHardLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetHardLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetHardLimitResponse, a, b2);
      }
      static $() {
        return ["GetHardLimitResponse|1 hard_limit 5|2 no_usage_based_allowed 8|3 hard_limit_per_user 5?|4 per_user_monthly_limit_dollars 5|5 is_dynamic_team_limit 8|6 has_pending_setup_onboarding_credit_claim 8|7 is_setup_promo_active 8|8 setup_promo_amount_cents 5?|9 setup_promo_credit_validity_days 5?|10 on_demand_spend_disabled_by_organization 8|11 per_user_first_party_models_additional_budget_dollars 5?|12 per_user_first_party_models_additional_budget_unlimited 8?"];
      }
    };
    SetHardLimitRequest = class _SetHardLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hardLimit = 0;
        this.noUsageBasedAllowed = false;
        this.preserveHardLimitPerUser = false;
        this.perUserMonthlyLimitDollars = 0;
        this.clearPerUserMonthlyLimitDollars = false;
        this.isDynamicTeamLimit = false;
        this.clearConflictingPolicy = false;
        this.clearPerUserFirstPartyModelsAdditionalBudgetDollars = false;
        this.clearPerUserFirstPartyModelsAdditionalBudgetUnlimited = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetHardLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetHardLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetHardLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetHardLimitRequest, a, b2);
      }
      static $() {
        return ["SetHardLimitRequest|1 team_id 5?|2 hard_limit 5|3 no_usage_based_allowed 8|4 hard_limit_per_user 5?|5 preserve_hard_limit_per_user 8|6 per_user_monthly_limit_dollars 5|7 clear_per_user_monthly_limit_dollars 8|8 is_dynamic_team_limit 8|9 clear_conflicting_policy 8|10 auto_alerts_enabled 8?|11 per_user_first_party_models_additional_budget_dollars 5?|12 clear_per_user_first_party_models_additional_budget_dollars 8|13 per_user_first_party_models_additional_budget_unlimited 8?|14 clear_per_user_first_party_models_additional_budget_unlimited 8|15 personal_scope 8?"];
      }
    };
    SetHardLimitResponse = class _SetHardLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetHardLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetHardLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetHardLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetHardLimitResponse, a, b2);
      }
      static $() {
        return ["SetHardLimitResponse"];
      }
    };
    LinkedUsageAlertPolicy = class _LinkedUsageAlertPolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.notifyAdminUserIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkedUsageAlertPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkedUsageAlertPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkedUsageAlertPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkedUsageAlertPolicy, a, b2);
      }
      static $() {
        return ["LinkedUsageAlertPolicy|1 alert_id 9?|2 threshold_bps 5?|3 notification_mode 9?|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?"];
      }
    };
    SpendLimitPolicy = class _SpendLimitPolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scope = SpendLimitPolicyScope.UNSPECIFIED;
        this.type = SpendLimitPolicyType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpendLimitPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpendLimitPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpendLimitPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpendLimitPolicy, a, b2);
      }
      static $() {
        return ["SpendLimitPolicy|1 scope #0|2 type #1|3 amount_dollars 5?|4 is_dynamic_team_limit 8?|5 resource_threshold_id 9?|6 linked_alert #2?|7 auto_alerts_enabled 8?", SpendLimitPolicyScope, SpendLimitPolicyType, LinkedUsageAlertPolicy];
      }
    };
    GetSpendLimitPolicyRequest = class _GetSpendLimitPolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scope = SpendLimitPolicyScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSpendLimitPolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSpendLimitPolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSpendLimitPolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSpendLimitPolicyRequest, a, b2);
      }
      static $() {
        return ["GetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 group_id 3?", SpendLimitPolicyScope];
      }
    };
    GetSpendLimitPolicyResponse = class _GetSpendLimitPolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSpendLimitPolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSpendLimitPolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSpendLimitPolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSpendLimitPolicyResponse, a, b2);
      }
      static $() {
        return ["GetSpendLimitPolicyResponse|1 policy #0", SpendLimitPolicy];
      }
    };
    SetSpendLimitPolicyRequest = class _SetSpendLimitPolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scope = SpendLimitPolicyScope.UNSPECIFIED;
        this.type = SpendLimitPolicyType.UNSPECIFIED;
        this.notifyAdminUserIds = [];
        this.clearConflictingPolicy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSpendLimitPolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSpendLimitPolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSpendLimitPolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSpendLimitPolicyRequest, a, b2);
      }
      static $() {
        return ["SetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 type #1|4 amount_dollars 5?|5 is_dynamic_team_limit 8?|6 alert_enabled 8?|7 alert_threshold_bps 5?|8 notification_mode 9?|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 clear_conflicting_policy 8|13 auto_alerts_enabled 8?|14 group_id 3?", SpendLimitPolicyScope, SpendLimitPolicyType];
      }
    };
    SetSpendLimitPolicyResponse = class _SetSpendLimitPolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSpendLimitPolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSpendLimitPolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSpendLimitPolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSpendLimitPolicyResponse, a, b2);
      }
      static $() {
        return ["SetSpendLimitPolicyResponse|1 policy #0", SpendLimitPolicy];
      }
    };
    GetOrgTeamBudgetsRequest = class _GetOrgTeamBudgetsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrgTeamBudgetsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrgTeamBudgetsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrgTeamBudgetsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrgTeamBudgetsRequest, a, b2);
      }
      static $() {
        return ["GetOrgTeamBudgetsRequest|1 organization_id 9"];
      }
    };
    OrgTeamBudget = class _OrgTeamBudget extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        this.currentSpendCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrgTeamBudget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrgTeamBudget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrgTeamBudget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrgTeamBudget, a, b2);
      }
      static $() {
        return ["OrgTeamBudget|1 team_id 5|2 team_name 9|3 limit_dollars 5?|4 current_spend_cents 5"];
      }
    };
    GetOrgTeamBudgetsResponse = class _GetOrgTeamBudgetsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.budgets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrgTeamBudgetsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrgTeamBudgetsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrgTeamBudgetsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrgTeamBudgetsResponse, a, b2);
      }
      static $() {
        return ["GetOrgTeamBudgetsResponse|1 budgets #0*", OrgTeamBudget];
      }
    };
    SetOrgTeamBudgetRequest = class _SetOrgTeamBudgetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrgTeamBudgetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrgTeamBudgetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrgTeamBudgetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrgTeamBudgetRequest, a, b2);
      }
      static $() {
        return ["SetOrgTeamBudgetRequest|1 organization_id 9|2 team_id 5|3 limit_dollars 5?"];
      }
    };
    SetOrgTeamBudgetResponse = class _SetOrgTeamBudgetResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrgTeamBudgetResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrgTeamBudgetResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrgTeamBudgetResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrgTeamBudgetResponse, a, b2);
      }
      static $() {
        return ["SetOrgTeamBudgetResponse"];
      }
    };
    EnableOnDemandSpendRequest = class _EnableOnDemandSpendRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnableOnDemandSpendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnableOnDemandSpendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnableOnDemandSpendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnableOnDemandSpendRequest, a, b2);
      }
      static $() {
        return ["EnableOnDemandSpendRequest|1 team_id 5?"];
      }
    };
    EnableOnDemandSpendResponse = class _EnableOnDemandSpendResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hardLimit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnableOnDemandSpendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnableOnDemandSpendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnableOnDemandSpendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnableOnDemandSpendResponse, a, b2);
      }
      static $() {
        return ["EnableOnDemandSpendResponse|1 hard_limit 5|2 hard_limit_per_user 5?"];
      }
    };
    Team = class _Team extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.id = 0;
        this.role = TeamRole.UNSPECIFIED;
        this.seats = 0;
        this.hasBilling = false;
        this.requestQuotaPerSeat = 0;
        this.privacyModeForced = false;
        this.allowSso = false;
        this.adminOnlyUsagePricing = false;
        this.subscriptionStatus = "";
        this.bedrockIamRole = "";
        this.verified = false;
        this.isEnterprise = false;
        this.privacyModeMigrationOptedOut = false;
        this.bedrockExternalId = "";
        this.membershipType = "";
        this.dataSharingDiscountEligible = false;
        this.dashboardAnalyticsRequiresAdmin = false;
        this.individualSpendLimitsBlocked = false;
        this.allowDomainJoin = false;
        this.domainJoinDomains = [];
        this.ssoEnabled = false;
        this.scimRequireUserDirectory = false;
        this.selfServeTieredPricingEnabled = false;
        this.newMemberUsagePromoEligible = false;
        this.grantedPermissions = [];
        this.isDirectMember = false;
        this.teamSlug = "";
        this.privateInferenceEnablement = PrivateInferenceEnablement.UNSPECIFIED;
        this.privateInferenceModeSwitchAllowed = false;
        this.privateInferenceAvailable = false;
        this.bedrockAssumerRoleArn = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Team().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Team().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Team().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Team, a, b2);
      }
      static $() {
        return ["Team|1 name 9|2 id 5|3 role #0|4 seats 5|5 has_billing 8|6 request_quota_per_seat 5|7 privacy_mode_forced 8|8 allow_sso 8|9 admin_only_usage_pricing 8|10 subscription_status 9|11 bedrock_iam_role 9|12 verified 8|13 is_enterprise 8|14 privacy_mode_migration_opted_out 8|15 bedrock_external_id 9|16 membership_type 9|17 purchased_seats 5?|18 billing_cycle_start 3?|19 billing_cycle_end 3?|20 pricing_strategy 9?|21 total_committed_dollars 5?|22 data_sharing_discount_eligible 8|23 dashboard_analytics_requires_admin 8|24 individual_spend_limits_blocked 8|25 allow_domain_join 8|26 domain_join_domains 9*|27 sso_enabled 8|28 customer_balance_cents 3?|29 scim_require_user_directory 8|30 self_serve_tiered_pricing_enabled 8|31 new_member_usage_promo_eligible 8|34 deleted_at_ms 3?|35 granted_permissions 9*|36 is_direct_member 8|37 team_slug 9|38 private_inference_enablement #1|39 default_member_billing_tier #2?|40 private_inference_mode_switch_allowed 8|41 private_inference_available 8|42 bedrock_assumer_role_arn 9", TeamRole, PrivateInferenceEnablement, TeamMemberBillingTier];
      }
    };
    GetTeamsRequest = class _GetTeamsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamsRequest, a, b2);
      }
      static $() {
        return ["GetTeamsRequest|1 active_only 8?"];
      }
    };
    GetTeamsResponse = class _GetTeamsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamsResponse, a, b2);
      }
      static $() {
        return ["GetTeamsResponse|1 teams #0*", Team];
      }
    };
    ScimRequireUserDirectoryImpactedUser = class _ScimRequireUserDirectoryImpactedUser extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.name = "";
        this.email = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScimRequireUserDirectoryImpactedUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScimRequireUserDirectoryImpactedUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScimRequireUserDirectoryImpactedUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScimRequireUserDirectoryImpactedUser, a, b2);
      }
      static $() {
        return ["ScimRequireUserDirectoryImpactedUser|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?"];
      }
    };
    GetTeamScimRequireUserDirectoryPreviewRequest = class _GetTeamScimRequireUserDirectoryPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamScimRequireUserDirectoryPreviewRequest, a, b2);
      }
      static $() {
        return ["GetTeamScimRequireUserDirectoryPreviewRequest|1 team_id 5"];
      }
    };
    GetTeamScimRequireUserDirectoryPreviewResponse = class _GetTeamScimRequireUserDirectoryPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.impactedUserCount = 0;
        this.impactedUsers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamScimRequireUserDirectoryPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamScimRequireUserDirectoryPreviewResponse, a, b2);
      }
      static $() {
        return ["GetTeamScimRequireUserDirectoryPreviewResponse|1 impacted_user_count 5|2 impacted_users #0*", ScimRequireUserDirectoryImpactedUser];
      }
    };
    GetActivationCheckoutUrlRequest = class _GetActivationCheckoutUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.seats = 0;
        this.yearly = false;
        this.requestQuotaPerSeat = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetActivationCheckoutUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetActivationCheckoutUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetActivationCheckoutUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetActivationCheckoutUrlRequest, a, b2);
      }
      static $() {
        return ["GetActivationCheckoutUrlRequest|1 team_id 5|2 seats 5|3 yearly 8|4 request_quota_per_seat 5|5 code 9?|6 radar_session_id 9?|7 include_bugbot 8?|8 billing_tier #0?", TeamMemberBillingTier];
      }
    };
    GetActivationCheckoutUrlResponse = class _GetActivationCheckoutUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkoutUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetActivationCheckoutUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetActivationCheckoutUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetActivationCheckoutUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetActivationCheckoutUrlResponse, a, b2);
      }
      static $() {
        return ["GetActivationCheckoutUrlResponse|1 checkout_url 9"];
      }
    };
    CheckPromotionEligibilityRequest = class _CheckPromotionEligibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.promoTypeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckPromotionEligibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckPromotionEligibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckPromotionEligibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPromotionEligibilityRequest, a, b2);
      }
      static $() {
        return ["CheckPromotionEligibilityRequest|1 promo_type_id 9"];
      }
    };
    CheckPromotionEligibilityResponse = class _CheckPromotionEligibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canActivate = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckPromotionEligibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckPromotionEligibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckPromotionEligibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPromotionEligibilityResponse, a, b2);
      }
      static $() {
        return ["CheckPromotionEligibilityResponse|1 can_activate 8|2 activation_status #0?", ActivationStatus];
      }
    };
    ActivationStatus = class _ActivationStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isActivated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActivationStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActivationStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActivationStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActivationStatus, a, b2);
      }
      static $() {
        return ["ActivationStatus|1 is_activated 8|2 activated_at 3?"];
      }
    };
    ActivatePromotionRequest = class _ActivatePromotionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.promoTypeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActivatePromotionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActivatePromotionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActivatePromotionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActivatePromotionRequest, a, b2);
      }
      static $() {
        return ["ActivatePromotionRequest|1 promo_type_id 9"];
      }
    };
    ActivatePromotionResponse = class _ActivatePromotionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.type = ActivatePromotionResponse_ActivationType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActivatePromotionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActivatePromotionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActivatePromotionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActivatePromotionResponse, a, b2);
      }
      static $() {
        return ["ActivatePromotionResponse|1 type #0|2 checkout_url 9?|3 success 8?", ActivatePromotionResponse_ActivationType];
      }
    };
    ActivatePromotionResponse_ActivationType = enumType2(proto3, __protoPackage120, "ActivatePromotionResponse.ActivationType", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "SUBSCRIPTION"]], 1);
    GetTeamCustomerPortalUrlRequest = class _GetTeamCustomerPortalUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerPortalUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerPortalUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerPortalUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerPortalUrlRequest, a, b2);
      }
      static $() {
        return ["GetTeamCustomerPortalUrlRequest|1 team_id 5"];
      }
    };
    GetTeamCustomerPortalUrlResponse = class _GetTeamCustomerPortalUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.portalUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerPortalUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerPortalUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerPortalUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerPortalUrlResponse, a, b2);
      }
      static $() {
        return ["GetTeamCustomerPortalUrlResponse|1 portal_url 9"];
      }
    };
    CancelPendingTeamSubscriptionNowRequest = class _CancelPendingTeamSubscriptionNowRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelPendingTeamSubscriptionNowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelPendingTeamSubscriptionNowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelPendingTeamSubscriptionNowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelPendingTeamSubscriptionNowRequest, a, b2);
      }
      static $() {
        return ["CancelPendingTeamSubscriptionNowRequest|1 team_id 5"];
      }
    };
    CancelPendingTeamSubscriptionNowResponse = class _CancelPendingTeamSubscriptionNowResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelPendingTeamSubscriptionNowResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelPendingTeamSubscriptionNowResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelPendingTeamSubscriptionNowResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelPendingTeamSubscriptionNowResponse, a, b2);
      }
      static $() {
        return ["CancelPendingTeamSubscriptionNowResponse"];
      }
    };
    CreatePendingTeamProCheckoutRequest = class _CreatePendingTeamProCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePendingTeamProCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePendingTeamProCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePendingTeamProCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePendingTeamProCheckoutRequest, a, b2);
      }
      static $() {
        return ["CreatePendingTeamProCheckoutRequest|1 team_id 5"];
      }
    };
    CreatePendingTeamProCheckoutResponse = class _CreatePendingTeamProCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkoutUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePendingTeamProCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePendingTeamProCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePendingTeamProCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePendingTeamProCheckoutResponse, a, b2);
      }
      static $() {
        return ["CreatePendingTeamProCheckoutResponse|1 checkout_url 9"];
      }
    };
    PrepaidAutoTopUpRule = class _PrepaidAutoTopUpRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.thresholdCents = protoInt64.zero;
        this.topUpAmountCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepaidAutoTopUpRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepaidAutoTopUpRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepaidAutoTopUpRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepaidAutoTopUpRule, a, b2);
      }
      static $() {
        return ["PrepaidAutoTopUpRule|1 enabled 8|2 threshold_cents 3|3 top_up_amount_cents 3|4 monthly_cap_cents 3?"];
      }
    };