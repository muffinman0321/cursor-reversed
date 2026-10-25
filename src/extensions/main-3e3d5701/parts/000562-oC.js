class oC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oC, e, t);
        }
        static $() {
          return ["ListPayableTeamInvoicesRequest"];
        }
      }
      class iC extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.subscriptionStatus = "", this.invoices = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iC, e, t);
        }
        static $() {
          return ["PayableTeamInvoices|1 team_id 5|2 team_name 9|3 subscription_status 9|4 invoices #0*", XT];
        }
      }
      class aC extends R {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aC, e, t);
        }
        static $() {
          return ["ListPayableTeamInvoicesResponse|1 teams #0*", iC];
        }
      }
      class cC extends R {
        constructor(e) {
          super(), this.inferredPrivacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cC, e, t);
        }
        static $() {
          return ["GetUserPrivacyModeRequest|1 inferred_privacy_mode #0|2 team_id 5?", o.Y];
        }
      }
      class lC extends R {
        constructor(e) {
          super(), this.privacyMode = o.Y.UNSPECIFIED, this.hoursRemainingInGracePeriod = 0, this.isEnforcedByTeam = !1, this.isNotMigratedToServerSourceOfTruth = !1, this.partnerDataShare = !1, this.hasAcknowledgedGracePeriodDisclaimer = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lC, e, t);
        }
        static $() {
          return ["GetUserPrivacyModeResponse|1 privacy_mode #0|2 hours_remaining_in_grace_period 5|3 is_enforced_by_team 8|4 is_not_migrated_to_server_source_of_truth 8|5 partner_data_share 8|6 has_acknowledged_grace_period_disclaimer 8|7 account_privacy_mode #0?", o.Y];
        }
      }
      class uC extends R {
        constructor(e) {
          super(), this.privacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uC, e, t);
        }
        static $() {
          return ["SetUserPrivacyModeRequest|1 privacy_mode #0", o.Y];
        }
      }
      class dC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dC, e, t);
        }
        static $() {
          return ["SetUserPrivacyModeResponse"];
        }
      }
      class pC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pC, e, t);
        }
        static $() {
          return ["WebAcknowledgeGracePeriodDisclaimerRequest"];
        }
      }
      class mC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mC, e, t);
        }
        static $() {
          return ["WebAcknowledgeGracePeriodDisclaimerResponse"];
        }
      }
      class hC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hC, e, t);
        }
        static $() {
          return ["SkipPrivacyModeGracePeriodRequest"];
        }
      }
      class fC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fC, e, t);
        }
        static $() {
          return ["SkipPrivacyModeGracePeriodResponse"];
        }
      }
      class gC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gC, e, t);
        }
        static $() {
          return ["NeedsPrivacyModeMigrationRequest"];
        }
      }
      class yC extends R {
        constructor(e) {
          super(), this.needsMigration = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yC, e, t);
        }
        static $() {
          return ["NeedsPrivacyModeMigrationResponse|1 needs_migration 8"];
        }
      }
      class wC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wC, e, t);
        }
        static $() {
          return ["GetRemainingRefundsRequest"];
        }
      }
      class vC extends R {
        constructor(e) {
          super(), this.remainingRefunds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vC, e, t);
        }
        static $() {
          return ["GetRemainingRefundsResponse|1 remaining_refunds 5"];
        }
      }
      class _C extends R {
        constructor(e) {
          super(), this.serviceType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_C, e, t);
        }
        static $() {
          return ["GetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 service_account_id 9?"];
        }
      }
      class bC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bC, e, t);
        }
        static $() {
          return ["GetServiceAccountSpendLimitResponse|1 spend_limit_cents 5?|2 current_spend_cents 5?|3 is_in_free_trial 8?|4 free_trial_expires_at 3?"];
        }
      }
      class SC extends R {
        constructor(e) {
          super(), this.serviceType = "", this.spendLimitCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SC, e, t);
        }
        static $() {
          return ["SetServiceAccountSpendLimitRequest|1 team_id 5?|2 service_type 9|3 spend_limit_cents 5|4 service_account_id 9?|5 clear_spend_limit 8?"];
        }
      }
      class kC extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kC, e, t);
        }
        static $() {
          return ["SetServiceAccountSpendLimitResponse|1 success 8"];
        }
      }
      class xC extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.hardLimitDollars = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xC, e, t);
        }
        static $() {
          return ["SetUserHardLimitRequest|1 team_id 5|2 user_id 5|3 hard_limit_dollars 5"];
        }
      }
      class EC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EC, e, t);
        }
        static $() {
          return ["SetUserHardLimitResponse"];
        }
      }
      class IC extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.monthlyLimitDollars = 0, this.clearFirstPartyModelsAdditionalBudgetDollars = !1, this.clearFirstPartyModelsAdditionalBudgetUnlimited = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IC, e, t);
        }
        static $() {
          return ["SetUserMonthlyLimitRequest|1 team_id 5|2 user_id 5|3 monthly_limit_dollars 5|4 first_party_models_additional_budget_dollars 5?|5 clear_first_party_models_additional_budget_dollars 8|6 first_party_models_additional_budget_unlimited 8?|7 clear_first_party_models_additional_budget_unlimited 8"];
        }
      }
      class TC extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TC, e, t);
        }
        static $() {
          return ["SetUserMonthlyLimitResponse"];
        }
      }
      class CC extends R {
        constructor(e) {
          super(), this.teamId = 0, this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CC, e, t);
        }
        static $() {
          return ["SetTeamNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class PC extends R {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PC, e, t);
        }
        static $() {
          return ["SetTeamNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class AC extends R {
        constructor(e) {
          super(), this.organizationId = "", this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AC, e, t);
        }
        static $() {
          return ["SetOrganizationNoZdrModelConsentRequest|1 organization_id 9|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class RC extends R {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RC, e, t);
        }
        static $() {
          return ["SetOrganizationNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class MC extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MC, e, t);
        }
        static $() {
          return ["GetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9"];
        }
      }
      class JC extends R {
        constructor(e) {
          super(), this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JC, e, t);
        }
        static $() {
          return ["GetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
        }
      }
      class OC extends R {
        constructor(e) {
          super(), this.organizationId = "", this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OC, e, t);
        }
        static $() {
          return ["SetOrganizationOnDemandSpendDisabledRequest|1 organization_id 9|2 disabled 8"];
        }
      }
      class BC extends R {
        constructor(e) {
          super(), this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BC, e, t);
        }
        static $() {
          return ["SetOrganizationOnDemandSpendDisabledResponse|1 disabled 8"];
        }
      }
      class DC extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DC, e, t);
        }
        static $() {
          return ["GetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9"];
        }
      }
      class qC extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qC, e, t);
        }
        static $() {
          return ["GetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
        }
      }
      class NC extends R {
        constructor(e) {
          super(), this.organizationId = "", this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NC, e, t);
        }
        static $() {
          return ["SetOrganizationCreditRequestButtonHiddenRequest|1 organization_id 9|2 hidden 8"];
        }
      }
      class FC extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FC, e, t);
        }
        static $() {
          return ["SetOrganizationCreditRequestButtonHiddenResponse|1 hidden 8"];
        }
      }
      class UC extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UC, e, t);
        }
        static $() {
          return ["GetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9"];
        }
      }
      class LC extends R {
        constructor(e) {
          super(), this.enabled = !1, this.configured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LC, e, t);
        }
        static $() {
          return ["GetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8|2 configured 8"];
        }
      }
      class $C extends R {
        constructor(e) {
          super(), this.organizationId = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($C, e, t);
        }
        static $() {
          return ["SetOrganizationSsoJitAutoEnrollmentRequest|1 organization_id 9|2 enabled 8"];
        }
      }
      class jC extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jC, e, t);
        }
        static $() {
          return ["SetOrganizationSsoJitAutoEnrollmentResponse|1 enabled 8"];
        }
      }
      class GC extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GC, e, t);
        }
        static $() {
          return ["GetTeamSsoJitAutoEnrollmentRequest|1 team_id 5"];
        }
      }
      class zC extends R {
        constructor(e) {
          super(), this.enabled = !1, this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zC, e, t);
        }
        static $() {
          return ["GetTeamSsoJitAutoEnrollmentResponse|1 enabled 8|2 available 8"];
        }
      }
      class WC extends R {
        constructor(e) {
          super(), this.teamId = 0, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WC, e, t);
        }
        static $() {
          return ["SetTeamSsoJitAutoEnrollmentRequest|1 team_id 5|2 enabled 8"];
        }
      }
      class HC extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HC, e, t);
        }
        static $() {
          return ["SetTeamSsoJitAutoEnrollmentResponse|1 enabled 8"];
        }
      }
      class KC extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KC, e, t);
        }
        static $() {
          return ["GetOrganizationRemoteControlSettingsRequest|1 organization_id 9"];
        }
      }
      class VC extends R {
        constructor(e) {
          super(), this.isEnterprise = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VC, e, t);
        }
        static $() {
          return ["GetOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", S];
        }
      }
      class YC extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YC, e, t);
        }
        static $() {
          return ["UpdateOrganizationRemoteControlSettingsRequest|1 organization_id 9|2 enabled 8?|3 automatic_registration_enabled 8?"];
        }
      }
      class QC extends R {
        constructor(e) {
          super(), this.isEnterprise = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QC, e, t);
        }
        static $() {
          return ["UpdateOrganizationRemoteControlSettingsResponse|1 settings #0|2 is_enterprise 8", S];
        }
      }
      class XC extends R {
        constructor(e) {
          super(), this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XC, e, t);
        }
        static $() {
          return ["SetUserNoZdrModelConsentRequest|1 model_id 9|2 enabled 8|3 acknowledged 8|4 consent_version 9"];
        }
      }
      class ZC extends R {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZC().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZC().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZC().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZC, e, t);
        }
        static $() {
          return ["SetUserNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class eP extends R {
        constructor(e) {
          super(), this.teamId = 0, this.modelId = "", this.enabled = !1, this.acknowledged = !1, this.consentVersion = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eP().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eP().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eP().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eP, e, t);
        }
        static $() {
          return ["SetTeamMemberNoZdrModelConsentRequest|1 team_id 5|2 model_id 9|3 enabled 8|4 acknowledged 8|5 consent_version 9"];
        }
      }
      class tP extends R {
        constructor(e) {
          super(), this.consented = !1, n.proto3.util.initPartial(e, this);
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
          return ["SetTeamMemberNoZdrModelConsentResponse|1 consented 8"];
        }
      }
      class rP extends R {
        constructor(e) {
          super(), this.scope = nP.UNSPECIFIED, this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetNoZdrModelConsentStatusRequest|1 scope #0|2 team_id 5", nP];
        }
      }
      var nP = (0, i.QT)(n.proto3, A, "GetNoZdrModelConsentStatusRequest.Scope", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "TEAM_MEMBER"], [3, "USER"]], 1);
      class sP extends R {
        constructor(e) {
          super(), this.modelId = "", this.consentVersion = "", this.acceptedAt = "", n.proto3.util.initPartial(e, this);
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
          return ["NoZdrModelConsentStatusEntry|1 model_id 9|2 consent_version 9|3 accepted_at 9"];
        }
      }
      class oP extends R {
        constructor(e) {
          super(), this.consents = [], n.proto3.util.initPartial(e, this);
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
          return ["GetNoZdrModelConsentStatusResponse|1 consents #0*", sP];
        }
      }
      class iP extends R {
        constructor(e) {
          super(), this.optOut = !1, n.proto3.util.initPartial(e, this);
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
          return ["ToggleMarketingEmailOptRequest|1 opt_out 8"];
        }
      }
      class aP extends R {
        constructor(e) {
          super(), this.optedOut = !1, n.proto3.util.initPartial(e, this);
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
          return ["ToggleMarketingEmailOptResponse|1 opted_out 8"];
        }
      }
      class cP extends R {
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
          return ["GetMarketingEmailOptRequest"];
        }
      }