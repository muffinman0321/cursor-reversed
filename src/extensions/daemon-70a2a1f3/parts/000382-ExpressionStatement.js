PendingUserAccessRequest = class _PendingUserAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.kind = UserAccessRequestKind.UNSPECIFIED;
        this.requesterUserId = 0;
        this.requesterName = "";
        this.requesterEmail = "";
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PendingUserAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PendingUserAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PendingUserAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingUserAccessRequest, a, b2);
      }
      static $() {
        return ["PendingUserAccessRequest|1 id 3|2 kind #0|3 requester_user_id 5|4 requester_name 9|5 requester_email 9|6 requested_at #1|7 summary 9", UserAccessRequestKind, Timestamp];
      }
    };
    ListPendingUserAccessRequestsResponse = class _ListPendingUserAccessRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requests = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingUserAccessRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingUserAccessRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingUserAccessRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingUserAccessRequestsResponse, a, b2);
      }
      static $() {
        return ["ListPendingUserAccessRequestsResponse|1 requests #0*", PendingUserAccessRequest];
      }
    };
    GetSandMarketingIdentityRequest = class _GetSandMarketingIdentityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandMarketingIdentityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandMarketingIdentityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandMarketingIdentityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandMarketingIdentityRequest, a, b2);
      }
      static $() {
        return ["GetSandMarketingIdentityRequest"];
      }
    };
    GetSandMarketingIdentityResponse = class _GetSandMarketingIdentityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.xaiUserId = "";
        this.workspace = GetSandMarketingIdentityResponse_SandMarketingWorkspace.UNSPECIFIED;
        this.externalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandMarketingIdentityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandMarketingIdentityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandMarketingIdentityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandMarketingIdentityResponse, a, b2);
      }
      static $() {
        return ["GetSandMarketingIdentityResponse|1 xai_user_id 9|2 workspace #0|3 external_id 9", GetSandMarketingIdentityResponse_SandMarketingWorkspace];
      }
    };
    GetSandMarketingIdentityResponse_SandMarketingWorkspace = enumType2(proto3, __protoPackage120, "GetSandMarketingIdentityResponse.SandMarketingWorkspace", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "LEGACY"], [3, "UNIFIED"]], 1);
    GetSandUsageStatusRequest = class _GetSandUsageStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandUsageStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandUsageStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandUsageStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandUsageStatusRequest, a, b2);
      }
      static $() {
        return ["GetSandUsageStatusRequest"];
      }
    };
    SandUpgradeRecommendation = class _SandUpgradeRecommendation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.disabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandUpgradeRecommendation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandUpgradeRecommendation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandUpgradeRecommendation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandUpgradeRecommendation, a, b2);
      }
      static $() {
        return ["SandUpgradeRecommendation|1 cta #0|2 disabled 8|3 supporting_text 9?|4 kind 9?", ErrorButton];
      }
    };
    GetSandUsageStatusResponse = class _GetSandUsageStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.includedLimitZero = false;
        this.availableBankedResetCount = protoInt64.zero;
        this.usesPooledEnterpriseAllowance = false;
        this.hasAvailableUsage = false;
        this.hasNonZeroIncludedLimit = false;
        this.sandTrialCancelable = false;
        this.upgradeRecommendations = [];
        this.isTeamSeat = false;
        this.cursorPlanName = "";
        this.isUnified = false;
        this.billingBrand = SandBillingBrand.UNSPECIFIED;
        this.unifiedUpsellButtons = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandUsageStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandUsageStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandUsageStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandUsageStatusResponse, a, b2);
      }
      static $() {
        return ["GetSandUsageStatusResponse|1 current_period_start #0|2 next_reset_timestamp_utc #0|3 usage_percent 1?|4 included_limit_zero 8|5 available_banked_reset_count 3|6 uses_pooled_enterprise_allowance 8|7 has_available_usage 8|8 has_non_zero_included_limit 8|9 upgrade_recommendation #1?|10 sand_trial_expires_at #0?|11 sand_trial_cancelable 8|12 upgrade_recommendations #1*|13 on_demand_settings #2?|14 included_usage_super_grok_plan 9?|15 grok_plan_label 9?|16 is_team_seat 8|17 cursor_plan_name 9|18 is_unified 8|19 billing_brand #3|20 unified_plan_migration #4?|21 unified_billing_url 9?|22 unified_upsell_buttons #5*", Timestamp, SandUpgradeRecommendation, SandOnDemandSettings, SandBillingBrand, SandUnifiedPlanMigrationOffer, ErrorButton];
      }
    };
    SandUnifiedPlanMigrationOffer = class _SandUnifiedPlanMigrationOffer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.href = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandUnifiedPlanMigrationOffer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandUnifiedPlanMigrationOffer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandUnifiedPlanMigrationOffer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandUnifiedPlanMigrationOffer, a, b2);
      }
      static $() {
        return ["SandUnifiedPlanMigrationOffer|1 href 9"];
      }
    };
    SandOnDemandSettings = class _SandOnDemandSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.visible = false;
        this.eligible = false;
        this.enabled = false;
        this.dashboardUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandOnDemandSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandOnDemandSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandOnDemandSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandOnDemandSettings, a, b2);
      }
      static $() {
        return ["SandOnDemandSettings|1 visible 8|2 eligible 8|3 enabled 8|4 dashboard_url 9"];
      }
    };
    StartSandTrialRequest = class _StartSandTrialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSandTrialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSandTrialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSandTrialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSandTrialRequest, a, b2);
      }
      static $() {
        return ["StartSandTrialRequest"];
      }
    };
    ClaimSandTrialWithDeviceAttestationRequest = class _ClaimSandTrialWithDeviceAttestationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.challenge = "";
        this.attestation = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimSandTrialWithDeviceAttestationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimSandTrialWithDeviceAttestationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimSandTrialWithDeviceAttestationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimSandTrialWithDeviceAttestationRequest, a, b2);
      }
      static $() {
        return ["ClaimSandTrialWithDeviceAttestationRequest|1 challenge 9|2 ios_device_check #0 attestation", ClaimSandTrialIosDeviceCheck];
      }
    };
    ClaimSandTrialIosDeviceCheck = class _ClaimSandTrialIosDeviceCheck extends __protoMessage3116 {
      constructor(data) {
        super();
        this.deviceToken = "";
        this.bundleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimSandTrialIosDeviceCheck().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimSandTrialIosDeviceCheck().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimSandTrialIosDeviceCheck().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimSandTrialIosDeviceCheck, a, b2);
      }
      static $() {
        return ["ClaimSandTrialIosDeviceCheck|1 device_token 9|2 bundle_id 9"];
      }
    };
    ClaimSandTrialWithDeviceAttestationResponse = class _ClaimSandTrialWithDeviceAttestationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = ClaimSandTrialWithDeviceAttestationResponse_ClaimSandTrialOutcome.UNSPECIFIED;
        this.amountCents = 0;
        this.grantExpiresAtMs = protoInt64.zero;
        this.retryAfterSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClaimSandTrialWithDeviceAttestationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClaimSandTrialWithDeviceAttestationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClaimSandTrialWithDeviceAttestationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimSandTrialWithDeviceAttestationResponse, a, b2);
      }
      static $() {
        return ["ClaimSandTrialWithDeviceAttestationResponse|1 outcome #0|2 amount_cents 5|3 grant_expires_at_ms 3|4 retry_after_seconds 5", ClaimSandTrialWithDeviceAttestationResponse_ClaimSandTrialOutcome];
      }
    };
    ClaimSandTrialWithDeviceAttestationResponse_ClaimSandTrialOutcome = enumType2(proto3, __protoPackage120, "ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "ALREADY_GRANTED"], [3, "REJECTED_DUPLICATE_DEVICE"], [4, "REJECTED_ATTESTATION"], [5, "INELIGIBLE"], [6, "RETRY_LATER"]], 1);
    ResetSandTrialDeviceAttestationRequest = class _ResetSandTrialDeviceAttestationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.attestation = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetSandTrialDeviceAttestationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetSandTrialDeviceAttestationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetSandTrialDeviceAttestationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetSandTrialDeviceAttestationRequest, a, b2);
      }
      static $() {
        return ["ResetSandTrialDeviceAttestationRequest|1 ios_device_check #0 attestation", ClaimSandTrialIosDeviceCheck];
      }
    };
    ResetSandTrialDeviceAttestationResponse = class _ResetSandTrialDeviceAttestationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.result = ResetSandTrialDeviceAttestationResponse_ResetSandTrialDeviceResult.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetSandTrialDeviceAttestationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetSandTrialDeviceAttestationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetSandTrialDeviceAttestationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetSandTrialDeviceAttestationResponse, a, b2);
      }
      static $() {
        return ["ResetSandTrialDeviceAttestationResponse|1 result #0", ResetSandTrialDeviceAttestationResponse_ResetSandTrialDeviceResult];
      }
    };
    ResetSandTrialDeviceAttestationResponse_ResetSandTrialDeviceResult = enumType2(proto3, __protoPackage120, "ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REFUSED_BUNDLE"], [3, "REFUSED_GATE"], [4, "ERROR"]], 1);
    StartSandTrialResponse = class _StartSandTrialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSandTrialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSandTrialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSandTrialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSandTrialResponse, a, b2);
      }
      static $() {
        return ["StartSandTrialResponse|1 activated #0 outcome|2 card_verification_required #1 outcome", StartSandTrialResponse_Activated, StartSandTrialResponse_CardVerificationRequired];
      }
    };
    StartSandTrialResponse_Activated = class _StartSandTrialResponse_Activated extends __protoMessage3116 {
      constructor(data) {
        super();
        this.amountCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSandTrialResponse_Activated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSandTrialResponse_Activated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSandTrialResponse_Activated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSandTrialResponse_Activated, a, b2);
      }
      static $() {
        return ["StartSandTrialResponse.Activated|1 amount_cents 5|2 expires_at #0", Timestamp];
      }
    };
    StartSandTrialResponse_CardVerificationRequired = class _StartSandTrialResponse_CardVerificationRequired extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkoutUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSandTrialResponse_CardVerificationRequired().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSandTrialResponse_CardVerificationRequired().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSandTrialResponse_CardVerificationRequired().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSandTrialResponse_CardVerificationRequired, a, b2);
      }
      static $() {
        return ["StartSandTrialResponse.CardVerificationRequired|1 checkout_url 9"];
      }
    };
    IsEligibleForSandTrialRequest = class _IsEligibleForSandTrialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsEligibleForSandTrialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsEligibleForSandTrialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsEligibleForSandTrialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsEligibleForSandTrialRequest, a, b2);
      }
      static $() {
        return ["IsEligibleForSandTrialRequest"];
      }
    };
    IsEligibleForSandTrialResponse = class _IsEligibleForSandTrialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isEligible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsEligibleForSandTrialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsEligibleForSandTrialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsEligibleForSandTrialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsEligibleForSandTrialResponse, a, b2);
      }
      static $() {
        return ["IsEligibleForSandTrialResponse|1 is_eligible 8"];
      }
    };
    CancelSandTrialRequest = class _CancelSandTrialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelSandTrialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelSandTrialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelSandTrialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelSandTrialRequest, a, b2);
      }
      static $() {
        return ["CancelSandTrialRequest"];
      }
    };
    CancelSandTrialResponse = class _CancelSandTrialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelSandTrialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelSandTrialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelSandTrialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelSandTrialResponse, a, b2);
      }
      static $() {
        return ["CancelSandTrialResponse"];
      }
    };
    GetSandTrialClaimStatusRequest = class _GetSandTrialClaimStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandTrialClaimStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandTrialClaimStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandTrialClaimStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandTrialClaimStatusRequest, a, b2);
      }
      static $() {
        return ["GetSandTrialClaimStatusRequest"];
      }
    };
    GetSandTrialClaimStatusResponse = class _GetSandTrialClaimStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = GetSandTrialClaimStatusResponse_SandTrialClaimStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSandTrialClaimStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSandTrialClaimStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSandTrialClaimStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSandTrialClaimStatusResponse, a, b2);
      }
      static $() {
        return ["GetSandTrialClaimStatusResponse|1 status #0", GetSandTrialClaimStatusResponse_SandTrialClaimStatus];
      }
    };
    GetSandTrialClaimStatusResponse_SandTrialClaimStatus = enumType2(proto3, __protoPackage120, "GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "PENDING_CARD"], [3, "GRANTED"], [4, "REJECTED_DUPLICATE_CARD"], [5, "BLOCKED"]], 1);
    GetPlanInfoRequest = class _GetPlanInfoRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPlanInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPlanInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPlanInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPlanInfoRequest, a, b2);
      }
      static $() {
        return ["GetPlanInfoRequest"];
      }
    };
    GetPlanInfoResponse = class _GetPlanInfoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isMerged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPlanInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPlanInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPlanInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPlanInfoResponse, a, b2);
      }
      static $() {
        return ["GetPlanInfoResponse|1 plan_info #0?|2 next_upgrade #1?|3 is_merged 8", GetPlanInfoResponse_PlanInfo, GetPlanInfoResponse_NextUpgrade];
      }
    };
    GetPlanInfoResponse_IncludedUsagePeriod = enumType2(proto3, __protoPackage120, "GetPlanInfoResponse.IncludedUsagePeriod", [[0, "UNSPECIFIED"], [1, "MONTHLY"], [2, "WEEKLY"]], 1);
    GetPlanInfoResponse_PlanInfo = class _GetPlanInfoResponse_PlanInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.planName = "";
        this.includedAmountCents = 0;
        this.planOwner = GetPlanInfoResponse_PlanInfo_PlanOwner.UNSPECIFIED;
        this.includedUsagePeriod = GetPlanInfoResponse_IncludedUsagePeriod.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPlanInfoResponse_PlanInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPlanInfoResponse_PlanInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPlanInfoResponse_PlanInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPlanInfoResponse_PlanInfo, a, b2);
      }
      static $() {
        return ["GetPlanInfoResponse.PlanInfo|1 plan_name 9|2 included_amount_cents 5|3 price 9?|4 billing_cycle_end 3?|5 plan_owner #0|6 included_usage_period #1|7 included_usage_resets_at 3?|8 cancels_at 3?|9 trial_ends_at 3?|10 grok_bot_trial_ends_at 3?", GetPlanInfoResponse_PlanInfo_PlanOwner, GetPlanInfoResponse_IncludedUsagePeriod];
      }
    };
    GetPlanInfoResponse_PlanInfo_PlanOwner = enumType2(proto3, __protoPackage120, "GetPlanInfoResponse.PlanInfo.PlanOwner", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "APPLE"]], 1);
    GetPlanInfoResponse_NextUpgrade = class _GetPlanInfoResponse_NextUpgrade extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tier = "";
        this.name = "";
        this.includedAmountCents = 0;
        this.price = "";
        this.description = "";
        this.includedUsagePeriod = GetPlanInfoResponse_IncludedUsagePeriod.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPlanInfoResponse_NextUpgrade().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPlanInfoResponse_NextUpgrade().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPlanInfoResponse_NextUpgrade().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPlanInfoResponse_NextUpgrade, a, b2);
      }
      static $() {
        return ["GetPlanInfoResponse.NextUpgrade|1 tier 9|2 name 9|3 included_amount_cents 5|4 price 9|5 description 9|6 dashboard_action #0?|7 included_usage_period #1", DashboardAction, GetPlanInfoResponse_IncludedUsagePeriod];
      }
    };
    VerifyAppleTransactionRequest = class _VerifyAppleTransactionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.signedTransactionJws = "";
        this.productId = "";
        this.appAccountToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyAppleTransactionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyAppleTransactionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyAppleTransactionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyAppleTransactionRequest, a, b2);
      }
      static $() {
        return ["VerifyAppleTransactionRequest|1 signed_transaction_jws 9|2 product_id 9|3 app_account_token 9|4 verification_provenance #0?", IapVerificationProvenance];
      }
    };
    VerifyAppleTransactionResponse = class _VerifyAppleTransactionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyAppleTransactionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyAppleTransactionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyAppleTransactionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyAppleTransactionResponse, a, b2);
      }
      static $() {
        return ["VerifyAppleTransactionResponse|1 tier 9"];
      }
    };
    VerifyGooglePlayPurchaseRequest = class _VerifyGooglePlayPurchaseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purchaseToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyGooglePlayPurchaseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyGooglePlayPurchaseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyGooglePlayPurchaseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyGooglePlayPurchaseRequest, a, b2);
      }
      static $() {
        return ["VerifyGooglePlayPurchaseRequest|1 purchase_token 9|2 product_id 9?|3 client_obfuscated_account_id 9?|4 verification_provenance #0?", IapVerificationProvenance];
      }
    };
    VerifyGooglePlayPurchaseResponse = class _VerifyGooglePlayPurchaseResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyGooglePlayPurchaseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyGooglePlayPurchaseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyGooglePlayPurchaseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyGooglePlayPurchaseResponse, a, b2);
      }
      static $() {
        return ["VerifyGooglePlayPurchaseResponse|1 tier 9|2 pending_tier 9?|3 pending_tier_starts_at_ms 3?"];
      }
    };
    GetGooglePlayBillingAccountIdRequest = class _GetGooglePlayBillingAccountIdRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purpose = GetGooglePlayBillingAccountIdRequest_Purpose.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGooglePlayBillingAccountIdRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGooglePlayBillingAccountIdRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGooglePlayBillingAccountIdRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGooglePlayBillingAccountIdRequest, a, b2);
      }
      static $() {
        return ["GetGooglePlayBillingAccountIdRequest|1 product_id 9?|2 purpose #0", GetGooglePlayBillingAccountIdRequest_Purpose];
      }
    };
    GetGooglePlayBillingAccountIdRequest_Purpose = enumType2(proto3, __protoPackage120, "GetGooglePlayBillingAccountIdRequest.Purpose", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "COMMERCE"]], 1);
    GetGooglePlayBillingAccountIdResponse = class _GetGooglePlayBillingAccountIdResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.obfuscatedAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGooglePlayBillingAccountIdResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGooglePlayBillingAccountIdResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGooglePlayBillingAccountIdResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGooglePlayBillingAccountIdResponse, a, b2);
      }
      static $() {
        return ["GetGooglePlayBillingAccountIdResponse|1 obfuscated_account_id 9"];
      }
    };
    RestoreCommerceStorePurchasesRequest = class _RestoreCommerceStorePurchasesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.googlePurchaseTokens = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RestoreCommerceStorePurchasesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RestoreCommerceStorePurchasesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RestoreCommerceStorePurchasesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreCommerceStorePurchasesRequest, a, b2);
      }
      static $() {
        return ["RestoreCommerceStorePurchasesRequest|1 google_purchase_tokens 9*"];
      }
    };