SetTeamRepoTypeRequest = class _SetTeamRepoTypeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamRepoType = "";
        this.repoId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamRepoTypeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamRepoTypeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamRepoTypeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamRepoTypeRequest, a, b2);
      }
      static $() {
        return ["SetTeamRepoTypeRequest|1 team_id 5|2 team_repo_type 9|3 repo_id 5"];
      }
    };
    SetTeamRepoTypeResponse = class _SetTeamRepoTypeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamRepoTypeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamRepoTypeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamRepoTypeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamRepoTypeResponse, a, b2);
      }
      static $() {
        return ["SetTeamRepoTypeResponse"];
      }
    };
    GetClientUsageDataRequest = class _GetClientUsageDataRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.timestampBeforeRequest = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetClientUsageDataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetClientUsageDataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetClientUsageDataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetClientUsageDataRequest, a, b2);
      }
      static $() {
        return ["GetClientUsageDataRequest|1 conversation_id 9|2 timestamp_before_request 5"];
      }
    };
    GetClientUsageDataResponse = class _GetClientUsageDataResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.itemsWithCost = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetClientUsageDataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetClientUsageDataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetClientUsageDataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetClientUsageDataResponse, a, b2);
      }
      static $() {
        return ["GetClientUsageDataResponse|1 items_with_cost #0*", GetClientUsageDataResponse_NameToCost];
      }
    };
    GetClientUsageDataResponse_NameToCost = class _GetClientUsageDataResponse_NameToCost extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.costInCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetClientUsageDataResponse_NameToCost().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetClientUsageDataResponse_NameToCost().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetClientUsageDataResponse_NameToCost().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetClientUsageDataResponse_NameToCost, a, b2);
      }
      static $() {
        return ["GetClientUsageDataResponse.NameToCost|1 name 9|2 cost_in_cents 5"];
      }
    };
    GetCurrentPeriodUsageRequest = class _GetCurrentPeriodUsageRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentPeriodUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentPeriodUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentPeriodUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentPeriodUsageRequest, a, b2);
      }
      static $() {
        return ["GetCurrentPeriodUsageRequest|1 team_id 5?|2 include_pooled_usage 8?"];
      }
    };
    GetCurrentPeriodUsageResponse = class _GetCurrentPeriodUsageResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.billingCycleStart = protoInt64.zero;
        this.billingCycleEnd = protoInt64.zero;
        this.enabled = false;
        this.displayMessage = "";
        this.autoBucketModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentPeriodUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentPeriodUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentPeriodUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentPeriodUsageResponse, a, b2);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse|1 billing_cycle_start 3|2 billing_cycle_end 3|3 plan_usage #0|4 spend_limit_usage #1|5 display_threshold 5?|6 enabled 8|7 display_message 9|8 free_best_of_n_promotion #2?|11 auto_model_selected_display_message 9?|12 named_model_selected_display_message 9?|13 auto_bucket_models 9*", GetCurrentPeriodUsageResponse_PlanUsage, GetCurrentPeriodUsageResponse_SpendLimitUsage, GetCurrentPeriodUsageResponse_FreeBestOfNPromotion];
      }
    };
    GetCurrentPeriodUsageResponse_PlanUsage = class _GetCurrentPeriodUsageResponse_PlanUsage extends __protoMessage3116 {
      constructor(data) {
        super();
        this.totalSpend = 0;
        this.includedSpend = 0;
        this.bonusSpend = 0;
        this.remaining = 0;
        this.limit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentPeriodUsageResponse_PlanUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentPeriodUsageResponse_PlanUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentPeriodUsageResponse_PlanUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentPeriodUsageResponse_PlanUsage, a, b2);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.PlanUsage|1 total_spend 5|2 included_spend 5|3 bonus_spend 5|4 remaining 5|5 limit 5|6 remaining_bonus 8?|7 bonus_tooltip 9?|8 auto_spend 5?|9 api_spend 5?|10 auto_limit 5?|11 api_limit 5?|12 auto_percent_used 1?|13 api_percent_used 1?|14 total_percent_used 1?"];
      }
    };
    GetCurrentPeriodUsageResponse_SpendLimitUsage = class _GetCurrentPeriodUsageResponse_SpendLimitUsage extends __protoMessage3116 {
      constructor(data) {
        super();
        this.totalSpend = 0;
        this.individualUsed = 0;
        this.individualRemaining = 0;
        this.limitType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentPeriodUsageResponse_SpendLimitUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentPeriodUsageResponse_SpendLimitUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentPeriodUsageResponse_SpendLimitUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentPeriodUsageResponse_SpendLimitUsage, a, b2);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.SpendLimitUsage|1 total_spend 5|2 pooled_limit 3?|3 pooled_used 5?|4 pooled_remaining 3?|5 individual_limit 5?|6 individual_used 5|7 individual_remaining 5|8 limit_type 9|9 overall_limit 5?|10 overall_used 5?|11 overall_remaining 5?"];
      }
    };
    GetCurrentPeriodUsageResponse_FreeBestOfNPromotion = class _GetCurrentPeriodUsageResponse_FreeBestOfNPromotion extends __protoMessage3116 {
      constructor(data) {
        super();
        this.trialsUsed = 0;
        this.trialsRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentPeriodUsageResponse_FreeBestOfNPromotion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentPeriodUsageResponse_FreeBestOfNPromotion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentPeriodUsageResponse_FreeBestOfNPromotion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentPeriodUsageResponse_FreeBestOfNPromotion, a, b2);
      }
      static $() {
        return ["GetCurrentPeriodUsageResponse.FreeBestOfNPromotion|1 trials_used 5|2 trials_remaining 5"];
      }
    };
    UseSandBankedResetRequest = class _UseSandBankedResetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.expectedCurrentPeriodStartMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UseSandBankedResetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UseSandBankedResetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UseSandBankedResetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UseSandBankedResetRequest, a, b2);
      }
      static $() {
        return ["UseSandBankedResetRequest|1 expected_current_period_start_ms 3"];
      }
    };
    UseSandBankedResetResponse = class _UseSandBankedResetResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UseSandBankedResetResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UseSandBankedResetResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UseSandBankedResetResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UseSandBankedResetResponse, a, b2);
      }
      static $() {
        return ["UseSandBankedResetResponse|1 new_current_period_start #0", Timestamp];
      }
    };
    ListSandBankedResetsRequest = class _ListSandBankedResetsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandBankedResetsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandBankedResetsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandBankedResetsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandBankedResetsRequest, a, b2);
      }
      static $() {
        return ["ListSandBankedResetsRequest"];
      }
    };
    SandBankedReset = class _SandBankedReset extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandBankedReset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandBankedReset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandBankedReset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandBankedReset, a, b2);
      }
      static $() {
        return ["SandBankedReset|1 id 3|2 created_at #0|3 expires_at #0?", Timestamp];
      }
    };
    ListSandBankedResetsResponse = class _ListSandBankedResetsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.resets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandBankedResetsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandBankedResetsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandBankedResetsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandBankedResetsResponse, a, b2);
      }
      static $() {
        return ["ListSandBankedResetsResponse|1 resets #0*", SandBankedReset];
      }
    };
    GetSandAccessStatusRequest = class _GetSandAccessStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandAccessStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandAccessStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandAccessStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandAccessStatusRequest, a, b2);
      }
      static $() {
        return ["GetSandAccessStatusRequest"];
      }
    };
    AttestedTrialOffer = class _AttestedTrialOffer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.amountCents = 0;
        this.grantTtlDays = 0;
        this.challenge = "";
        this.platform = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttestedTrialOffer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttestedTrialOffer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttestedTrialOffer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttestedTrialOffer, a, b2);
      }
      static $() {
        return ["AttestedTrialOffer|1 amount_cents 5|2 grant_ttl_days 5|3 challenge 9|4 platform 9"];
      }
    };
    GetSandAccessStatusResponse = class _GetSandAccessStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = GetSandAccessStatusResponse_SandAccessState.UNSPECIFIED;
        this.purchaseChannel = GetSandAccessStatusResponse_SandPurchaseChannel.UNSPECIFIED;
        this.blockReason = GetSandAccessStatusResponse_SandAccessBlockReason.UNSPECIFIED;
        this.purchasableTiers = [];
        this.unpaidAdminNeedsPaidSeat = false;
        this.privacyDisclaimerRequired = false;
        this.canSkipOnboarding = false;
        this.proAndSuperGrokPlansGrantAccess = false;
        this.isUnified = false;
        this.billingBrand = SandBillingBrand.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandAccessStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandAccessStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandAccessStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandAccessStatusResponse, a, b2);
      }
      static $() {
        return ["GetSandAccessStatusResponse|1 state #0|2 purchase_channel #1|3 block_reason #2|4 purchasable_tiers 9*|6 is_paid_trial_plan 8?|7 unpaid_admin_needs_paid_seat 8|9 privacy_disclaimer_required 8|10 can_skip_onboarding 8|11 pro_and_super_grok_plans_grant_access 8|12 is_unified 8|13 billing_brand #3|14 attested_trial_offer #4|15 unified_access_paywall #5|16 unified_trial_plans_offer #6", GetSandAccessStatusResponse_SandAccessState, GetSandAccessStatusResponse_SandPurchaseChannel, GetSandAccessStatusResponse_SandAccessBlockReason, SandBillingBrand, AttestedTrialOffer, SandUnifiedAccessPaywall, SandUnifiedTrialPlansOffer];
      }
    };
    GetSandAccessStatusResponse_SandAccessState = enumType2(proto3, __protoPackage120, "GetSandAccessStatusResponse.SandAccessState", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "UNAVAILABLE"], [3, "PAYMENT_REQUIRED"]], 1);
    GetSandAccessStatusResponse_SandPurchaseChannel = enumType2(proto3, __protoPackage120, "GetSandAccessStatusResponse.SandPurchaseChannel", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "MANAGE_IN_CURSOR"], [3, "MANAGE_ON_WEB"]], 1);
    GetSandAccessStatusResponse_SandAccessBlockReason = enumType2(proto3, __protoPackage120, "GetSandAccessStatusResponse.SandAccessBlockReason", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "TEAM_PRIVACY_MODE"], [3, "TEAM_SETUP_REQUIRED"], [4, "TEAM_ACCESS_REQUIRED"], [5, "NOT_OFFERED"], [6, "FREE_TRIAL_AVAILABLE"], [7, "PAYWALL_INDIVIDUAL"], [8, "PAYWALL_TEAM_MEMBER"], [9, "PAYWALL_TEAM_ADMIN"]], 1);
    SandUnifiedAccessPaywall = class _SandUnifiedAccessPaywall extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.actionLabel = "";
        this.href = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandUnifiedAccessPaywall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandUnifiedAccessPaywall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandUnifiedAccessPaywall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandUnifiedAccessPaywall, a, b2);
      }
      static $() {
        return ["SandUnifiedAccessPaywall|1 title 9|2 body 9|3 action_label 9|4 href 9"];
      }
    };
    SandUnifiedTrialPlansOffer = class _SandUnifiedTrialPlansOffer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        this.price = "";
        this.features = [];
        this.actionLabel = "";
        this.href = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandUnifiedTrialPlansOffer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandUnifiedTrialPlansOffer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandUnifiedTrialPlansOffer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandUnifiedTrialPlansOffer, a, b2);
      }
      static $() {
        return ["SandUnifiedTrialPlansOffer|1 title 9|2 price 9|3 features 9*|4 action_label 9|5 href 9"];
      }
    };
    SandMachineLocalTool = class _SandMachineLocalTool extends __protoMessage3116 {
      constructor(data) {
        super();
        this.toolId = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandMachineLocalTool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandMachineLocalTool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandMachineLocalTool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandMachineLocalTool, a, b2);
      }
      static $() {
        return ["SandMachineLocalTool|1 tool_id 9|2 state 9"];
      }
    };
    RegisterSandMachineRequest = class _RegisterSandMachineRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.label = "";
        this.kind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterSandMachineRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterSandMachineRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterSandMachineRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterSandMachineRequest, a, b2);
      }
      static $() {
        return ["RegisterSandMachineRequest|1 label 9|2 local_tool_permission 9?|3 messages_enabled 8?|4 kind 9"];
      }
    };
    RegisterSandMachineResponse = class _RegisterSandMachineResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.credential = "";
        this.expiresAtMs = protoInt64.zero;
        this.credentialHeld = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RegisterSandMachineResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RegisterSandMachineResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RegisterSandMachineResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterSandMachineResponse, a, b2);
      }
      static $() {
        return ["RegisterSandMachineResponse|1 credential 9|2 expires_at_ms 3|3 credential_held 8"];
      }
    };
    ListSandMachinesRequest = class _ListSandMachinesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandMachinesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandMachinesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandMachinesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandMachinesRequest, a, b2);
      }
      static $() {
        return ["ListSandMachinesRequest"];
      }
    };
    SandMachine = class _SandMachine extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        this.label = "";
        this.messagesEnabled = false;
        this.kind = "";
        this.connected = false;
        this.lastRegisteredAtMs = protoInt64.zero;
        this.mobileLocalTools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandMachine().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandMachine().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandMachine().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandMachine, a, b2);
      }
      static $() {
        return ["SandMachine|1 machine_id 9|2 label 9|3 local_tool_permission 9?|4 messages_enabled 8|5 kind 9|6 connected 8|7 last_heartbeat_at_ms 3?|8 last_registered_at_ms 3|9 mobile_local_tools #0*", SandMachineLocalTool];
      }
    };
    ListSandMachinesResponse = class _ListSandMachinesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machines = [];
        this.currentMachineRemoved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandMachinesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandMachinesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandMachinesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandMachinesResponse, a, b2);
      }
      static $() {
        return ["ListSandMachinesResponse|1 machines #0*|2 current_machine_removed 8", SandMachine];
      }
    };
    UpdateSandMachineLabelRequest = class _UpdateSandMachineLabelRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineLabelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineLabelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineLabelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineLabelRequest, a, b2);
      }
      static $() {
        return ["UpdateSandMachineLabelRequest|1 machine_id 9|2 label 9"];
      }
    };
    UpdateSandMachineLabelResponse = class _UpdateSandMachineLabelResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineLabelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineLabelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineLabelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineLabelResponse, a, b2);
      }
      static $() {
        return ["UpdateSandMachineLabelResponse|1 machine #0", SandMachine];
      }
    };
    UpdateSandMachineLocalToolPermissionRequest = class _UpdateSandMachineLocalToolPermissionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        this.localToolPermission = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineLocalToolPermissionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineLocalToolPermissionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineLocalToolPermissionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineLocalToolPermissionRequest, a, b2);
      }
      static $() {
        return ["UpdateSandMachineLocalToolPermissionRequest|1 machine_id 9|2 local_tool_permission 9"];
      }
    };
    UpdateSandMachineLocalToolPermissionResponse = class _UpdateSandMachineLocalToolPermissionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineLocalToolPermissionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineLocalToolPermissionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineLocalToolPermissionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineLocalToolPermissionResponse, a, b2);
      }
      static $() {
        return ["UpdateSandMachineLocalToolPermissionResponse|1 machine #0", SandMachine];
      }
    };
    GetSandMachineMessagesEnabledRequest = class _GetSandMachineMessagesEnabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandMachineMessagesEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandMachineMessagesEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandMachineMessagesEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandMachineMessagesEnabledRequest, a, b2);
      }
      static $() {
        return ["GetSandMachineMessagesEnabledRequest|1 machine_id 9"];
      }
    };
    GetSandMachineMessagesEnabledResponse = class _GetSandMachineMessagesEnabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.messagesEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandMachineMessagesEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandMachineMessagesEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandMachineMessagesEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandMachineMessagesEnabledResponse, a, b2);
      }
      static $() {
        return ["GetSandMachineMessagesEnabledResponse|1 messages_enabled 8"];
      }
    };
    UpdateSandMachineMessagesEnabledRequest = class _UpdateSandMachineMessagesEnabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        this.messagesEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineMessagesEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineMessagesEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineMessagesEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineMessagesEnabledRequest, a, b2);
      }
      static $() {
        return ["UpdateSandMachineMessagesEnabledRequest|1 machine_id 9|2 messages_enabled 8"];
      }
    };
    UpdateSandMachineMessagesEnabledResponse = class _UpdateSandMachineMessagesEnabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSandMachineMessagesEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSandMachineMessagesEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSandMachineMessagesEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSandMachineMessagesEnabledResponse, a, b2);
      }
      static $() {
        return ["UpdateSandMachineMessagesEnabledResponse|1 machine #0", SandMachine];
      }
    };
    RequestSandTeamAccessRequest = class _RequestSandTeamAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestSandTeamAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestSandTeamAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestSandTeamAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestSandTeamAccessRequest, a, b2);
      }
      static $() {
        return ["RequestSandTeamAccessRequest|1 team_id 5"];
      }
    };
    RequestSandTeamAccessResponse = class _RequestSandTeamAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestSandTeamAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestSandTeamAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestSandTeamAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestSandTeamAccessResponse, a, b2);
      }
      static $() {
        return ["RequestSandTeamAccessResponse"];
      }
    };
    ListPendingUserAccessRequestsRequest = class _ListPendingUserAccessRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingUserAccessRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingUserAccessRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingUserAccessRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingUserAccessRequestsRequest, a, b2);
      }
      static $() {
        return ["ListPendingUserAccessRequestsRequest|1 team_id 5"];
      }
    };