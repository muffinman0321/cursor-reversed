class lT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lT, e, t);
        }
        static $() {
          return ["WebAcknowledgeGracePeriodDisclaimerRequest"];
        }
      }
      class uT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uT, e, t);
        }
        static $() {
          return ["WebAcknowledgeGracePeriodDisclaimerResponse"];
        }
      }
      class dT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dT, e, t);
        }
        static $() {
          return ["SkipPrivacyModeGracePeriodRequest"];
        }
      }
      class pT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pT, e, t);
        }
        static $() {
          return ["SkipPrivacyModeGracePeriodResponse"];
        }
      }
      class mT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mT, e, t);
        }
        static $() {
          return ["NeedsPrivacyModeMigrationRequest"];
        }
      }
      class hT extends T {
        constructor(e) {
          super(), this.needsMigration = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hT, e, t);
        }
        static $() {
          return ["NeedsPrivacyModeMigrationResponse|1 needs_migration 8"];
        }
      }
      class fT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fT, e, t);
        }
        static $() {
          return ["GetRemainingRefundsRequest"];
        }
      }
      class gT extends T {
        constructor(e) {
          super(), this.remainingRefunds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gT, e, t);
        }
        static $() {
          return ["GetRemainingRefundsResponse|1 remaining_refunds 5"];
        }
      }
      class yT extends T {
        constructor(e) {
          super(), this.serviceType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yT, e, t);
        }
        static $() {
          return ["GetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 service_account_id 9?"];
        }
      }
      class wT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wT, e, t);
        }
        static $() {
          return ["GetServiceAccountSpendLimitResponse|1 spend_limit_cents 5?|2 current_spend_cents 5?|3 is_in_free_trial 8?|4 free_trial_expires_at 3?"];
        }
      }
      class vT extends T {
        constructor(e) {
          super(), this.serviceType = "", this.spendLimitCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vT, e, t);
        }
        static $() {
          return ["SetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 spend_limit_cents 5|4 service_account_id 9?|5 clear_spend_limit 8?"];
        }
      }
      class _T extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_T, e, t);
        }
        static $() {
          return ["SetServiceAccountSpendLimitResponse|1 success 8"];
        }
      }
      class bT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.hardLimitDollars = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bT, e, t);
        }
        static $() {
          return ["SetUserHardLimitRequest|1 team_id 5|2 user_id 5|3 hard_limit_dollars 5"];
        }
      }
      class ST extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ST().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ST().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ST().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ST, e, t);
        }
        static $() {
          return ["SetUserHardLimitResponse"];
        }
      }
      class kT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.monthlyLimitDollars = 0, this.clearFirstPartyModelsAdditionalBudgetDollars = !1, this.clearFirstPartyModelsAdditionalBudgetUnlimited = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kT, e, t);
        }
        static $() {
          return ["SetUserMonthlyLimitRequest|1 team_id 5|2 user_id 5|3 monthly_limit_dollars 5|4 first_party_models_additional_budget_dollars 5?|5 clear_first_party_models_additional_budget_dollars 8|6 first_party_models_additional_budget_unlimited 8?|7 clear_first_party_models_additional_budget_unlimited 8"];
        }
      }
      class IT extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IT, e, t);
        }
        static $() {
          return ["SetUserMonthlyLimitResponse"];
        }
      }
      class xT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xT, e, t);
        }
        static $() {
          return ["SetTeamNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class ET extends T {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ET().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ET().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ET().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ET, e, t);
        }
        static $() {
          return ["SetTeamNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class CT extends T {
        constructor(e) {
          super(), this.organizationId = "", this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CT, e, t);
        }
        static $() {
          return ["SetOrganizationNoZdrModelConsentRequest|1 organization_id 9|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class TT extends T {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TT, e, t);
        }
        static $() {
          return ["SetOrganizationNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class PT extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PT, e, t);
        }
        static $() {
          return ["GetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9"];
        }
      }
      class AT extends T {
        constructor(e) {
          super(), this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AT, e, t);
        }
        static $() {
          return ["GetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
        }
      }
      class JT extends T {
        constructor(e) {
          super(), this.organizationId = "", this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JT, e, t);
        }
        static $() {
          return ["SetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9|2 disabled 8"];
        }
      }
      class RT extends T {
        constructor(e) {
          super(), this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RT, e, t);
        }
        static $() {
          return ["SetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
        }
      }
      class BT extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BT, e, t);
        }
        static $() {
          return ["GetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9"];
        }
      }
      class MT extends T {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MT, e, t);
        }
        static $() {
          return ["GetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
        }
      }
      class qT extends T {
        constructor(e) {
          super(), this.organizationId = "", this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qT, e, t);
        }
        static $() {
          return ["SetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9|2 hidden 8"];
        }
      }
      class OT extends T {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OT, e, t);
        }
        static $() {
          return ["SetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
        }
      }
      class DT extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DT, e, t);
        }
        static $() {
          return ["GetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9"];
        }
      }
      class NT extends T {
        constructor(e) {
          super(), this.enabled = !1, this.configured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NT, e, t);
        }
        static $() {
          return ["GetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8|2 configured 8"];
        }
      }
      class UT extends T {
        constructor(e) {
          super(), this.organizationId = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UT, e, t);
        }
        static $() {
          return ["SetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9|2 enabled 8"];
        }
      }
      class FT extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FT, e, t);
        }
        static $() {
          return ["SetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8"];
        }
      }
      class $T extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($T, e, t);
        }
        static $() {
          return ["GetTeamSsoJitAutoEnrollmentRequest|1 team_id 5"];
        }
      }
      class LT extends T {
        constructor(e) {
          super(), this.enabled = !1, this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LT, e, t);
        }
        static $() {
          return ["GetTeamSsoJitAutoEnrollmentResponse|1 enabled 8|2 available 8"];
        }
      }
      class jT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jT, e, t);
        }
        static $() {
          return ["SetTeamSsoJitAutoEnrollmentRequest|1 team_id 5|2 enabled 8"];
        }
      }
      class GT extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GT, e, t);
        }
        static $() {
          return ["SetTeamSsoJitAutoEnrollmentResponse|1 enabled 8"];
        }
      }
      class zT extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zT, e, t);
        }
        static $() {
          return ["GetOrganizationRemoteControlSettingsRequest|1 organization_id 9"];
        }
      }
      class HT extends T {
        constructor(e) {
          super(), this.isEnterprise = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HT, e, t);
        }
        static $() {
          return ["GetOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", _.WN];
        }
      }
      class WT extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WT, e, t);
        }
        static $() {
          return ["UpdateOrganizationRemoteControlSettingsRequest|1 organization_id 9|2 enabled 8?|3 automatic_registration_enabled 8?"];
        }
      }
      class KT extends T {
        constructor(e) {
          super(), this.isEnterprise = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KT, e, t);
        }
        static $() {
          return ["UpdateOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", _.WN];
        }
      }
      class VT extends T {
        constructor(e) {
          super(), this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VT, e, t);
        }
        static $() {
          return ["SetUserNoZdrModelConsentRequest|1 model_id 9|2 enabled 8|3 acknowledged 8|4 consent_version 9"];
        }
      }
      class YT extends T {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YT, e, t);
        }
        static $() {
          return ["SetUserNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class ZT extends T {
        constructor(e) {
          super(), this.teamId = 0, this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZT, e, t);
        }
        static $() {
          return ["SetTeamMemberNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class QT extends T {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QT, e, t);
        }
        static $() {
          return ["SetTeamMemberNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class XT extends T {
        constructor(e) {
          super(), this.scope = eP.UNSPECIFIED, this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XT().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XT().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XT().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XT, e, t);
        }
        static $() {
          return ["GetNoZdrModelConsentStatusRequest|1 scope #0|2 team_id 5", eP];
        }
      }
      var eP = (0, d.QT)(n.proto3, C, "GetNoZdrModelConsentStatusRequest.Scope", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "TEAM_MEMBER"], [3, "USER"]], 1);
      class tP extends T {
        constructor(e) {
          super(), this.modelId = "", this.consentVersion = "", this.acceptedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tP, e, t);
        }
        static $() {
          return ["NoZdrModelConsentStatusEntry|1 model_id 9|2 consent_version 9|3 accepted_at 9"];
        }
      }
      class rP extends T {
        constructor(e) {
          super(), this.consents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rP, e, t);
        }
        static $() {
          return ["GetNoZdrModelConsentStatusResponse|1 consents #0*", tP];
        }
      }
      class nP extends T {
        constructor(e) {
          super(), this.optOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nP, e, t);
        }
        static $() {
          return ["ToggleMarketingEmailOptRequest|1 opt_out 8"];
        }
      }
      class sP extends T {
        constructor(e) {
          super(), this.optedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sP, e, t);
        }
        static $() {
          return ["ToggleMarketingEmailOptResponse|1 opted_out 8"];
        }
      }
      class oP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oP, e, t);
        }
        static $() {
          return ["GetMarketingEmailOptRequest"];
        }
      }
      class iP extends T {
        constructor(e) {
          super(), this.optedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iP, e, t);
        }
        static $() {
          return ["GetMarketingEmailOptResponse|1 opted_out 8"];
        }
      }
      class aP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aP, e, t);
        }
        static $() {
          return ["GetGlobalLeaderboardOptInRequest"];
        }
      }
      class cP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cP, e, t);
        }
        static $() {
          return ["GetGlobalLeaderboardOptInResponse|1 opted_in 8?"];
        }
      }
      class lP extends T {
        constructor(e) {
          super(), this.optedIn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lP, e, t);
        }
        static $() {
          return ["SetGlobalLeaderboardOptInRequest|1 opted_in 8"];
        }
      }
      class uP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uP, e, t);
        }
        static $() {
          return ["SetGlobalLeaderboardOptInResponse"];
        }
      }
      class dP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.newName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dP, e, t);
        }
        static $() {
          return ["UpdateTeamNameRequest|1 team_id 5|2 new_name 9"];
        }
      }
      class pP extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pP, e, t);
        }
        static $() {
          return ["UpdateTeamNameResponse"];
        }
      }
      class mP extends T {
        constructor(e) {
          super(), this.teamId = 0, this.dashboardAnalyticsRequiresAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mP, e, t);
        }
        static $() {
          return ["UpdateTeamDashboardAnalyticsSettingRequest|1 team_id 5|2 dashboard_analytics_requires_admin 8"];
        }
      }