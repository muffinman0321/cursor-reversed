GetCreditGrantsBalanceRequest = class _GetCreditGrantsBalanceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.includeAllProducts = false;
        this.includePersonalTeam = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCreditGrantsBalanceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCreditGrantsBalanceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCreditGrantsBalanceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCreditGrantsBalanceRequest, a, b2);
      }
      static $() {
        return ["GetCreditGrantsBalanceRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
      }
    };
    GetCreditGrantsBalanceResponse = class _GetCreditGrantsBalanceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasCreditGrants = false;
        this.creditBalanceCents = protoInt64.zero;
        this.totalCents = protoInt64.zero;
        this.usedCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCreditGrantsBalanceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCreditGrantsBalanceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCreditGrantsBalanceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCreditGrantsBalanceResponse, a, b2);
      }
      static $() {
        return ["GetCreditGrantsBalanceResponse|1 has_credit_grants 8|2 credit_balance_cents 3|3 total_cents 3|4 used_cents 3"];
      }
    };
    GetClientVisibleCreditGrantsRequest = class _GetClientVisibleCreditGrantsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.includeAllProducts = false;
        this.includePersonalTeam = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetClientVisibleCreditGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetClientVisibleCreditGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetClientVisibleCreditGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetClientVisibleCreditGrantsRequest, a, b2);
      }
      static $() {
        return ["GetClientVisibleCreditGrantsRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
      }
    };
    GetClientVisibleCreditGrantsResponse = class _GetClientVisibleCreditGrantsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.grants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetClientVisibleCreditGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetClientVisibleCreditGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetClientVisibleCreditGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetClientVisibleCreditGrantsResponse, a, b2);
      }
      static $() {
        return ["GetClientVisibleCreditGrantsResponse|1 grants #0*", ClientVisibleCreditGrant];
      }
    };
    ClientVisibleCreditGrant = class _ClientVisibleCreditGrant extends __protoMessage3116 {
      constructor(data) {
        super();
        this.remainingCents = protoInt64.zero;
        this.totalCents = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.displayName = "";
        this.applicableProducts = [];
        this.appliesToAllProducts = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientVisibleCreditGrant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientVisibleCreditGrant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientVisibleCreditGrant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientVisibleCreditGrant, a, b2);
      }
      static $() {
        return ["ClientVisibleCreditGrant|1 remaining_cents 3|2 total_cents 3|3 expires_at_ms 3|4 display_name 9|5 percent_used 5?|6 applicable_products 9*|7 applies_to_all_products 8"];
      }
    };
    GetAdvancedAnalyticsEnabledRequest = class _GetAdvancedAnalyticsEnabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAdvancedAnalyticsEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAdvancedAnalyticsEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAdvancedAnalyticsEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAdvancedAnalyticsEnabledRequest, a, b2);
      }
      static $() {
        return ["GetAdvancedAnalyticsEnabledRequest|1 team_id 5"];
      }
    };
    GetAdvancedAnalyticsEnabledResponse = class _GetAdvancedAnalyticsEnabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAdvancedAnalyticsEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAdvancedAnalyticsEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAdvancedAnalyticsEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAdvancedAnalyticsEnabledResponse, a, b2);
      }
      static $() {
        return ["GetAdvancedAnalyticsEnabledResponse|1 enabled 8"];
      }
    };
    GetTokenUsageRequest = class _GetTokenUsageRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.usageUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTokenUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTokenUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTokenUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTokenUsageRequest, a, b2);
      }
      static $() {
        return ["GetTokenUsageRequest|1 usage_uuid 9"];
      }
    };
    GetTokenUsageResponse = class _GetTokenUsageResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.inputTokens = 0;
        this.outputTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTokenUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTokenUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTokenUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTokenUsageResponse, a, b2);
      }
      static $() {
        return ["GetTokenUsageResponse|1 input_tokens 5|2 output_tokens 5"];
      }
    };
    ValidateBedrockIamRoleRequest = class _ValidateBedrockIamRoleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.bedrockIamRole = "";
        this.region = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateBedrockIamRoleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateBedrockIamRoleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateBedrockIamRoleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateBedrockIamRoleRequest, a, b2);
      }
      static $() {
        return ["ValidateBedrockIamRoleRequest|1 team_id 5|2 bedrock_iam_role 9|3 region 9|4 model_id 9"];
      }
    };
    ValidateBedrockIamRoleResponse = class _ValidateBedrockIamRoleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateBedrockIamRoleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateBedrockIamRoleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateBedrockIamRoleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateBedrockIamRoleResponse, a, b2);
      }
      static $() {
        return ["ValidateBedrockIamRoleResponse|1 success 8|2 error_message 9"];
      }
    };
    DeleteBedrockIamRoleRequest = class _DeleteBedrockIamRoleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBedrockIamRoleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBedrockIamRoleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBedrockIamRoleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBedrockIamRoleRequest, a, b2);
      }
      static $() {
        return ["DeleteBedrockIamRoleRequest|1 team_id 5"];
      }
    };
    DeleteBedrockIamRoleResponse = class _DeleteBedrockIamRoleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteBedrockIamRoleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteBedrockIamRoleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteBedrockIamRoleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBedrockIamRoleResponse, a, b2);
      }
      static $() {
        return ["DeleteBedrockIamRoleResponse|1 success 8|2 error_message 9"];
      }
    };
    GetTeamSpendRequest = class _GetTeamSpendRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSpendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSpendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSpendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSpendRequest, a, b2);
      }
      static $() {
        return ["GetTeamSpendRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 sort_by 9?|5 sort_direction 9?|6 search_term 9?|7 directory_group_id 5?|8 start_date 3?|9 end_date 3?|10 user_id 5?"];
      }
    };
    TeamRoleCount = class _TeamRoleCount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.role = TeamRole.UNSPECIFIED;
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamRoleCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamRoleCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamRoleCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamRoleCount, a, b2);
      }
      static $() {
        return ["TeamRoleCount|1 role #0|2 count 5", TeamRole];
      }
    };
    GetTeamSpendResponse = class _GetTeamSpendResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamMemberSpend = [];
        this.subscriptionCycleStart = protoInt64.zero;
        this.totalMembers = 0;
        this.totalPages = 0;
        this.totalByRole = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSpendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSpendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSpendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSpendResponse, a, b2);
      }
      static $() {
        return ["GetTeamSpendResponse|1 team_member_spend #0*|2 subscription_cycle_start 3|3 total_members 5|4 total_pages 5|5 total_by_role #1*|6 next_cycle_start 3?|7 pooled_limit_dollars 5?|8 limited_user_count 5?|9 max_user_spend_cents 5?|10 subscription_limited_users 5?|11 has_any_spend_limit_overrides 8?|12 has_any_free_usage 8?|13 self_serve_tiered_pricing_enabled 8?|14 merged_seat_rail 8?|15 unified_included_usage 8?|16 included_usage_resets_at 3?|17 on_demand_usage_unavailable 8?", GetTeamSpendResponse_TeamMemberSpend, TeamRoleCount];
      }
    };
    GetTeamSpendResponse_TeamMemberSpend = class _GetTeamSpendResponse_TeamMemberSpend extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.spendCents = 0;
        this.fastPremiumRequests = 0;
        this.name = "";
        this.email = "";
        this.role = TeamRole.UNSPECIFIED;
        this.hardLimitOverrideDollars = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSpendResponse_TeamMemberSpend().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSpendResponse_TeamMemberSpend().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSpendResponse_TeamMemberSpend().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSpendResponse_TeamMemberSpend, a, b2);
      }
      static $() {
        return ["GetTeamSpendResponse.TeamMemberSpend|1 user_id 5|2 spend_cents 5|3 fast_premium_requests 5|4 name 9|5 email 9|6 role #0|7 hard_limit_override_dollars 5|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 monthly_limit_dollars 5?|11 removed_at 3?|12 effective_per_user_limit_dollars 5?|13 profile_picture_url 9?|14 billing_tier #1?|15 auto_percent_used 1?|16 api_percent_used 1?|17 total_percent_used 1?|18 usage_promo_expires_at 3?|19 first_party_models_additional_budget_dollars 5?|20 first_party_models_additional_budget_unlimited 8?|21 merged_seat_tier #2?|22 included_percent_used 1?", TeamRole, TeamMemberBillingTier, MergedTeamSeatTier];
      }
    };
    GetTeamSeatUpgradeRecommendationsRequest = class _GetTeamSeatUpgradeRecommendationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSeatUpgradeRecommendationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSeatUpgradeRecommendationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSeatUpgradeRecommendationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSeatUpgradeRecommendationsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSeatUpgradeRecommendationsRequest|1 team_id 5"];
      }
    };
    SeatUpgradeRecommendation = class _SeatUpgradeRecommendation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.name = "";
        this.email = "";
        this.role = TeamRole.UNSPECIFIED;
        this.billingTier = TeamMemberBillingTier.UNSPECIFIED;
        this.previousCycleSavings = false;
        this.currentCyclePacing = false;
        this.poolDriver = SeatUpgradePoolDriver.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SeatUpgradeRecommendation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SeatUpgradeRecommendation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SeatUpgradeRecommendation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SeatUpgradeRecommendation, a, b2);
      }
      static $() {
        return ["SeatUpgradeRecommendation|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 previous_cycle_savings 8|8 current_cycle_pacing 8|9 pool_driver #2|10 previous_cycle_savings_cents 5?|11 projected_current_cycle_savings_cents 5?", TeamRole, TeamMemberBillingTier, SeatUpgradePoolDriver];
      }
    };
    GetTeamSeatUpgradeRecommendationsResponse = class _GetTeamSeatUpgradeRecommendationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.recommendations = [];
        this.enabled = false;
        this.totalMonthlySavingsCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSeatUpgradeRecommendationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSeatUpgradeRecommendationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSeatUpgradeRecommendationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSeatUpgradeRecommendationsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSeatUpgradeRecommendationsResponse|1 recommendations #0*|2 enabled 8|3 total_monthly_savings_cents 5", SeatUpgradeRecommendation];
      }
    };
    GetPendingSeatTierUpgradeRequestsRequest = class _GetPendingSeatTierUpgradeRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPendingSeatTierUpgradeRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPendingSeatTierUpgradeRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPendingSeatTierUpgradeRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPendingSeatTierUpgradeRequestsRequest, a, b2);
      }
      static $() {
        return ["GetPendingSeatTierUpgradeRequestsRequest|1 team_id 5"];
      }
    };
    PendingSeatTierUpgradeRequest = class _PendingSeatTierUpgradeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.name = "";
        this.email = "";
        this.role = TeamRole.UNSPECIFIED;
        this.billingTier = TeamMemberBillingTier.UNSPECIFIED;
        this.requestedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PendingSeatTierUpgradeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PendingSeatTierUpgradeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PendingSeatTierUpgradeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingSeatTierUpgradeRequest, a, b2);
      }
      static $() {
        return ["PendingSeatTierUpgradeRequest|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 requested_at 9", TeamRole, TeamMemberBillingTier];
      }
    };
    GetPendingSeatTierUpgradeRequestsResponse = class _GetPendingSeatTierUpgradeRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requests = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPendingSeatTierUpgradeRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPendingSeatTierUpgradeRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPendingSeatTierUpgradeRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPendingSeatTierUpgradeRequestsResponse, a, b2);
      }
      static $() {
        return ["GetPendingSeatTierUpgradeRequestsResponse|1 requests #0*", PendingSeatTierUpgradeRequest];
      }
    };
    GetTeamSeatCapacityRequest = class _GetTeamSeatCapacityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSeatCapacityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSeatCapacityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSeatCapacityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSeatCapacityRequest, a, b2);
      }
      static $() {
        return ["GetTeamSeatCapacityRequest|1 team_id 5"];
      }
    };
    GetTeamSeatCapacityResponse = class _GetTeamSeatCapacityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purchasedSeats = 0;
        this.inUseSeats = 0;
        this.availableSeats = 0;
        this.pendingReleaseSeats = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSeatCapacityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSeatCapacityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSeatCapacityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSeatCapacityResponse, a, b2);
      }
      static $() {
        return ["GetTeamSeatCapacityResponse|1 purchased_seats 5|2 in_use_seats 5|3 available_seats 5|4 pending_release_seats 5"];
      }
    };
    StartMergedTeamSeatChangeRequest = class _StartMergedTeamSeatChangeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        this.targetTier = MergedTeamSeatTier.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartMergedTeamSeatChangeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartMergedTeamSeatChangeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartMergedTeamSeatChangeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartMergedTeamSeatChangeRequest, a, b2);
      }
      static $() {
        return ["StartMergedTeamSeatChangeRequest|1 team_id 5|2 user_id 5|3 target_tier #0", MergedTeamSeatTier];
      }
    };
    MergedTeamSeatChangeRefusal = class _MergedTeamSeatChangeRefusal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.reason = MergedTeamSeatChangeRefusalReason.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergedTeamSeatChangeRefusal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergedTeamSeatChangeRefusal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergedTeamSeatChangeRefusal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergedTeamSeatChangeRefusal, a, b2);
      }
      static $() {
        return ["MergedTeamSeatChangeRefusal|1 reason #0|2 message 9", MergedTeamSeatChangeRefusalReason];
      }
    };
    StartMergedTeamSeatChangeResponse = class _StartMergedTeamSeatChangeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartMergedTeamSeatChangeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartMergedTeamSeatChangeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartMergedTeamSeatChangeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartMergedTeamSeatChangeResponse, a, b2);
      }
      static $() {
        return ["StartMergedTeamSeatChangeResponse|1 checkout_url 9 result|2 refusal #0 result", MergedTeamSeatChangeRefusal];
      }
    };
    ChangeMergedTeamSeatRequest = class _ChangeMergedTeamSeatRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        this.targetTier = MergedTeamSeatTier.UNSPECIFIED;
        this.idempotencyKey = "";
        this.direct = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeMergedTeamSeatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeMergedTeamSeatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeMergedTeamSeatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeMergedTeamSeatRequest, a, b2);
      }
      static $() {
        return ["ChangeMergedTeamSeatRequest|1 team_id 5|2 user_id 5|3 target_tier #0|4 idempotency_key 9|5 direct 8", MergedTeamSeatTier];
      }
    };
    MergedTeamSeatChangeAnswer = class _MergedTeamSeatChangeAnswer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = MergedTeamSeatChangeOutcome.UNSPECIFIED;
        this.message = "";
        this.effectiveAt = "";
        this.manageOnGrokUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergedTeamSeatChangeAnswer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergedTeamSeatChangeAnswer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergedTeamSeatChangeAnswer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergedTeamSeatChangeAnswer, a, b2);
      }
      static $() {
        return ["MergedTeamSeatChangeAnswer|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", MergedTeamSeatChangeOutcome, XaiPaymentChallenge];
      }
    };
    ChangeMergedTeamSeatResponse = class _ChangeMergedTeamSeatResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeMergedTeamSeatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeMergedTeamSeatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeMergedTeamSeatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeMergedTeamSeatResponse, a, b2);
      }
      static $() {
        return ["ChangeMergedTeamSeatResponse|1 checkout_url 9 result|2 refusal #0 result|3 answer #1 result", MergedTeamSeatChangeRefusal, MergedTeamSeatChangeAnswer];
      }
    };
    GetMergedTeamSeatChangesRequest = class _GetMergedTeamSeatChangesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMergedTeamSeatChangesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMergedTeamSeatChangesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMergedTeamSeatChangesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMergedTeamSeatChangesRequest, a, b2);
      }
      static $() {
        return ["GetMergedTeamSeatChangesRequest|1 team_id 5"];
      }
    };
    MergedTeamPendingSeatChange = class _MergedTeamPendingSeatChange extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = 0;
        this.pendingTier = MergedTeamSeatTier.UNSPECIFIED;
        this.effectiveAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MergedTeamPendingSeatChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MergedTeamPendingSeatChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MergedTeamPendingSeatChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergedTeamPendingSeatChange, a, b2);
      }
      static $() {
        return ["MergedTeamPendingSeatChange|1 user_id 5|2 pending_tier #0|3 effective_at 9", MergedTeamSeatTier];
      }
    };
    GetMergedTeamSeatChangesResponse = class _GetMergedTeamSeatChangesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directChangeEnabled = false;
        this.pendingChangesAvailable = false;
        this.pendingChanges = [];
        this.seatAvailabilityAvailable = false;
        this.availablePaidSeatTiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMergedTeamSeatChangesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMergedTeamSeatChangesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMergedTeamSeatChangesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMergedTeamSeatChangesResponse, a, b2);
      }
      static $() {
        return ["GetMergedTeamSeatChangesResponse|1 direct_change_enabled 8|2 pending_changes_available 8|3 pending_changes #0*|4 seat_availability_available 8|5 available_paid_seat_tiers #1*", MergedTeamPendingSeatChange, MergedTeamSeatTier];
      }
    };
    GetXaiTeamPlanManagementRequest = class _GetXaiTeamPlanManagementRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiTeamPlanManagementRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiTeamPlanManagementRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiTeamPlanManagementRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiTeamPlanManagementRequest, a, b2);
      }
      static $() {
        return ["GetXaiTeamPlanManagementRequest|1 team_id 5"];
      }
    };
    XaiTeamPlanSeatLine = class _XaiTeamPlanSeatLine extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skuId = "";
        this.quantity = 0;
        this.scheduledQuantity = 0;
        this.reducibleQuantity = 0;
        this.tier = MergedTeamSeatTier.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiTeamPlanSeatLine().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiTeamPlanSeatLine().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiTeamPlanSeatLine().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiTeamPlanSeatLine, a, b2);
      }
      static $() {
        return ["XaiTeamPlanSeatLine|1 sku_id 9|2 quantity 5|3 scheduled_quantity 5|4 reducible_quantity 5|5 tier #0", MergedTeamSeatTier];
      }
    };