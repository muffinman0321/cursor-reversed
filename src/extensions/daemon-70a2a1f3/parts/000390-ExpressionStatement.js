GetUserPrivacyModeResponse = class _GetUserPrivacyModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        this.hoursRemainingInGracePeriod = 0;
        this.isEnforcedByTeam = false;
        this.isNotMigratedToServerSourceOfTruth = false;
        this.partnerDataShare = false;
        this.hasAcknowledgedGracePeriodDisclaimer = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPrivacyModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPrivacyModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPrivacyModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPrivacyModeResponse, a, b2);
      }
      static $() {
        return ["GetUserPrivacyModeResponse|1 privacy_mode #0|2 hours_remaining_in_grace_period 5|3 is_enforced_by_team 8|4 is_not_migrated_to_server_source_of_truth 8|5 partner_data_share 8|6 has_acknowledged_grace_period_disclaimer 8|7 account_privacy_mode #0?", PrivacyMode];
      }
    };
    SetUserPrivacyModeRequest = class _SetUserPrivacyModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserPrivacyModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserPrivacyModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserPrivacyModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserPrivacyModeRequest, a, b2);
      }
      static $() {
        return ["SetUserPrivacyModeRequest|1 privacy_mode #0", PrivacyMode];
      }
    };
    SetUserPrivacyModeResponse = class _SetUserPrivacyModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserPrivacyModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserPrivacyModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserPrivacyModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserPrivacyModeResponse, a, b2);
      }
      static $() {
        return ["SetUserPrivacyModeResponse"];
      }
    };
    WebAcknowledgeGracePeriodDisclaimerRequest = class _WebAcknowledgeGracePeriodDisclaimerRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebAcknowledgeGracePeriodDisclaimerRequest, a, b2);
      }
      static $() {
        return ["WebAcknowledgeGracePeriodDisclaimerRequest"];
      }
    };
    WebAcknowledgeGracePeriodDisclaimerResponse = class _WebAcknowledgeGracePeriodDisclaimerResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebAcknowledgeGracePeriodDisclaimerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebAcknowledgeGracePeriodDisclaimerResponse, a, b2);
      }
      static $() {
        return ["WebAcknowledgeGracePeriodDisclaimerResponse"];
      }
    };
    SkipPrivacyModeGracePeriodRequest = class _SkipPrivacyModeGracePeriodRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SkipPrivacyModeGracePeriodRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SkipPrivacyModeGracePeriodRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SkipPrivacyModeGracePeriodRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SkipPrivacyModeGracePeriodRequest, a, b2);
      }
      static $() {
        return ["SkipPrivacyModeGracePeriodRequest"];
      }
    };
    SkipPrivacyModeGracePeriodResponse = class _SkipPrivacyModeGracePeriodResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SkipPrivacyModeGracePeriodResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SkipPrivacyModeGracePeriodResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SkipPrivacyModeGracePeriodResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SkipPrivacyModeGracePeriodResponse, a, b2);
      }
      static $() {
        return ["SkipPrivacyModeGracePeriodResponse"];
      }
    };
    NeedsPrivacyModeMigrationRequest = class _NeedsPrivacyModeMigrationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NeedsPrivacyModeMigrationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NeedsPrivacyModeMigrationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NeedsPrivacyModeMigrationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NeedsPrivacyModeMigrationRequest, a, b2);
      }
      static $() {
        return ["NeedsPrivacyModeMigrationRequest"];
      }
    };
    NeedsPrivacyModeMigrationResponse = class _NeedsPrivacyModeMigrationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.needsMigration = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NeedsPrivacyModeMigrationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NeedsPrivacyModeMigrationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NeedsPrivacyModeMigrationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NeedsPrivacyModeMigrationResponse, a, b2);
      }
      static $() {
        return ["NeedsPrivacyModeMigrationResponse|1 needs_migration 8"];
      }
    };
    GetRemainingRefundsRequest = class _GetRemainingRefundsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRemainingRefundsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRemainingRefundsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRemainingRefundsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRemainingRefundsRequest, a, b2);
      }
      static $() {
        return ["GetRemainingRefundsRequest"];
      }
    };
    GetRemainingRefundsResponse = class _GetRemainingRefundsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.remainingRefunds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRemainingRefundsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRemainingRefundsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRemainingRefundsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRemainingRefundsResponse, a, b2);
      }
      static $() {
        return ["GetRemainingRefundsResponse|1 remaining_refunds 5"];
      }
    };
    GetServiceAccountSpendLimitRequest = class _GetServiceAccountSpendLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetServiceAccountSpendLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetServiceAccountSpendLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetServiceAccountSpendLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetServiceAccountSpendLimitRequest, a, b2);
      }
      static $() {
        return ["GetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 service_account_id 9?"];
      }
    };
    GetServiceAccountSpendLimitResponse = class _GetServiceAccountSpendLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetServiceAccountSpendLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetServiceAccountSpendLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetServiceAccountSpendLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetServiceAccountSpendLimitResponse, a, b2);
      }
      static $() {
        return ["GetServiceAccountSpendLimitResponse|1 spend_limit_cents 5?|2 current_spend_cents 5?|3 is_in_free_trial 8?|4 free_trial_expires_at 3?"];
      }
    };
    SetServiceAccountSpendLimitRequest = class _SetServiceAccountSpendLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceType = "";
        this.spendLimitCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetServiceAccountSpendLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetServiceAccountSpendLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetServiceAccountSpendLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetServiceAccountSpendLimitRequest, a, b2);
      }
      static $() {
        return ["SetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 spend_limit_cents 5|4 service_account_id 9?|5 clear_spend_limit 8?"];
      }
    };
    SetServiceAccountSpendLimitResponse = class _SetServiceAccountSpendLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetServiceAccountSpendLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetServiceAccountSpendLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetServiceAccountSpendLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetServiceAccountSpendLimitResponse, a, b2);
      }
      static $() {
        return ["SetServiceAccountSpendLimitResponse|1 success 8"];
      }
    };
    SetUserHardLimitRequest = class _SetUserHardLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        this.hardLimitDollars = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserHardLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserHardLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserHardLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserHardLimitRequest, a, b2);
      }
      static $() {
        return ["SetUserHardLimitRequest|1 team_id 5|2 user_id 5|3 hard_limit_dollars 5"];
      }
    };
    SetUserHardLimitResponse = class _SetUserHardLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserHardLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserHardLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserHardLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserHardLimitResponse, a, b2);
      }
      static $() {
        return ["SetUserHardLimitResponse"];
      }
    };
    SetUserMonthlyLimitRequest = class _SetUserMonthlyLimitRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userId = 0;
        this.monthlyLimitDollars = 0;
        this.clearFirstPartyModelsAdditionalBudgetDollars = false;
        this.clearFirstPartyModelsAdditionalBudgetUnlimited = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserMonthlyLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserMonthlyLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserMonthlyLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserMonthlyLimitRequest, a, b2);
      }
      static $() {
        return ["SetUserMonthlyLimitRequest|1 team_id 5|2 user_id 5|3 monthly_limit_dollars 5|4 first_party_models_additional_budget_dollars 5?|5 clear_first_party_models_additional_budget_dollars 8|6 first_party_models_additional_budget_unlimited 8?|7 clear_first_party_models_additional_budget_unlimited 8"];
      }
    };
    SetUserMonthlyLimitResponse = class _SetUserMonthlyLimitResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserMonthlyLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserMonthlyLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserMonthlyLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserMonthlyLimitResponse, a, b2);
      }
      static $() {
        return ["SetUserMonthlyLimitResponse"];
      }
    };
    SetTeamNoZdrModelConsentRequest = class _SetTeamNoZdrModelConsentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.modelId = "";
        this.enabled = false;
        this.acknowledged = false;
        this.consentVersion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamNoZdrModelConsentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamNoZdrModelConsentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamNoZdrModelConsentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamNoZdrModelConsentRequest, a, b2);
      }
      static $() {
        return ["SetTeamNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
      }
    };
    SetTeamNoZdrModelConsentResponse = class _SetTeamNoZdrModelConsentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.consented = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamNoZdrModelConsentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamNoZdrModelConsentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamNoZdrModelConsentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamNoZdrModelConsentResponse, a, b2);
      }
      static $() {
        return ["SetTeamNoZdrModelConsentResponse|1 consented 8"];
      }
    };
    SetOrganizationNoZdrModelConsentRequest = class _SetOrganizationNoZdrModelConsentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.modelId = "";
        this.enabled = false;
        this.acknowledged = false;
        this.consentVersion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationNoZdrModelConsentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationNoZdrModelConsentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationNoZdrModelConsentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationNoZdrModelConsentRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationNoZdrModelConsentRequest|1 organization_id 9|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
      }
    };
    SetOrganizationNoZdrModelConsentResponse = class _SetOrganizationNoZdrModelConsentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.consented = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationNoZdrModelConsentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationNoZdrModelConsentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationNoZdrModelConsentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationNoZdrModelConsentResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationNoZdrModelConsentResponse|1 consented 8"];
      }
    };
    GetOrganizationOnDemandSpendDisabledRequest = class _GetOrganizationOnDemandSpendDisabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationOnDemandSpendDisabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationOnDemandSpendDisabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationOnDemandSpendDisabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationOnDemandSpendDisabledRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9"];
      }
    };
    GetOrganizationOnDemandSpendDisabledResponse = class _GetOrganizationOnDemandSpendDisabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.disabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationOnDemandSpendDisabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationOnDemandSpendDisabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationOnDemandSpendDisabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationOnDemandSpendDisabledResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
      }
    };
    SetOrganizationOnDemandSpendDisabledRequest = class _SetOrganizationOnDemandSpendDisabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.disabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationOnDemandSpendDisabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationOnDemandSpendDisabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationOnDemandSpendDisabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationOnDemandSpendDisabledRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9|2 disabled 8"];
      }
    };
    SetOrganizationOnDemandSpendDisabledResponse = class _SetOrganizationOnDemandSpendDisabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.disabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationOnDemandSpendDisabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationOnDemandSpendDisabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationOnDemandSpendDisabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationOnDemandSpendDisabledResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
      }
    };
    GetOrganizationCreditRequestButtonHiddenRequest = class _GetOrganizationCreditRequestButtonHiddenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationCreditRequestButtonHiddenRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9"];
      }
    };
    GetOrganizationCreditRequestButtonHiddenResponse = class _GetOrganizationCreditRequestButtonHiddenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationCreditRequestButtonHiddenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationCreditRequestButtonHiddenResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
      }
    };
    SetOrganizationCreditRequestButtonHiddenRequest = class _SetOrganizationCreditRequestButtonHiddenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationCreditRequestButtonHiddenRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9|2 hidden 8"];
      }
    };
    SetOrganizationCreditRequestButtonHiddenResponse = class _SetOrganizationCreditRequestButtonHiddenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationCreditRequestButtonHiddenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationCreditRequestButtonHiddenResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
      }
    };
    GetOrganizationSsoJitAutoEnrollmentRequest = class _GetOrganizationSsoJitAutoEnrollmentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationSsoJitAutoEnrollmentRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9"];
      }
    };
    GetOrganizationSsoJitAutoEnrollmentResponse = class _GetOrganizationSsoJitAutoEnrollmentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.configured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationSsoJitAutoEnrollmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationSsoJitAutoEnrollmentResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8|2 configured 8"];
      }
    };
    SetOrganizationSsoJitAutoEnrollmentRequest = class _SetOrganizationSsoJitAutoEnrollmentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationSsoJitAutoEnrollmentRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9|2 enabled 8"];
      }
    };
    SetOrganizationSsoJitAutoEnrollmentResponse = class _SetOrganizationSsoJitAutoEnrollmentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationSsoJitAutoEnrollmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationSsoJitAutoEnrollmentResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8"];
      }
    };
    GetTeamSsoJitAutoEnrollmentRequest = class _GetTeamSsoJitAutoEnrollmentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSsoJitAutoEnrollmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSsoJitAutoEnrollmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSsoJitAutoEnrollmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSsoJitAutoEnrollmentRequest, a, b2);
      }
      static $() {
        return ["GetTeamSsoJitAutoEnrollmentRequest|1 team_id 5"];
      }
    };
    GetTeamSsoJitAutoEnrollmentResponse = class _GetTeamSsoJitAutoEnrollmentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSsoJitAutoEnrollmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSsoJitAutoEnrollmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSsoJitAutoEnrollmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSsoJitAutoEnrollmentResponse, a, b2);
      }
      static $() {
        return ["GetTeamSsoJitAutoEnrollmentResponse|1 enabled 8|2 available 8"];
      }
    };
    SetTeamSsoJitAutoEnrollmentRequest = class _SetTeamSsoJitAutoEnrollmentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamSsoJitAutoEnrollmentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamSsoJitAutoEnrollmentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamSsoJitAutoEnrollmentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamSsoJitAutoEnrollmentRequest, a, b2);
      }
      static $() {
        return ["SetTeamSsoJitAutoEnrollmentRequest|1 team_id 5|2 enabled 8"];
      }
    };
    SetTeamSsoJitAutoEnrollmentResponse = class _SetTeamSsoJitAutoEnrollmentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamSsoJitAutoEnrollmentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamSsoJitAutoEnrollmentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamSsoJitAutoEnrollmentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamSsoJitAutoEnrollmentResponse, a, b2);
      }
      static $() {
        return ["SetTeamSsoJitAutoEnrollmentResponse|1 enabled 8"];
      }
    };