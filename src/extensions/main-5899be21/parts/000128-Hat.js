class Hat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scope = U5.UNSPECIFIED, this.type = A5.UNSPECIFIED, this.notifyAdminUserIds = [], this.clearConflictingPolicy = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hat, t, r);
      }
      static $() {
        return ["SetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 type #1|4 amount_dollars 5?|5 is_dynamic_team_limit 8?|6 alert_enabled 8?|7 alert_threshold_bps 5?|8 notification_mode 9?|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 clear_conflicting_policy 8|13 auto_alerts_enabled 8?|14 group_id 3?", U5, A5];
      }
    }
    class Wat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wat, t, r);
      }
      static $() {
        return ["SetSpendLimitPolicyResponse|1 policy #0", Kat];
      }
    }
    class Qat extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qat, t, r);
      }
      static $() {
        return ["GetOrgTeamBudgetsRequest|1 organization_id 9"];
      }
    }
    class Yat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.currentSpendCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yat, t, r);
      }
      static $() {
        return ["OrgTeamBudget|1 team_id 5|2 team_name 9|3 limit_dollars 5?|4 current_spend_cents 5"];
      }
    }
    class Xat extends $2 {
      constructor(t) {
        super(), this.budgets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xat, t, r);
      }
      static $() {
        return ["GetOrgTeamBudgetsResponse|1 budgets #0*", Yat];
      }
    }
    class Zat extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zat, t, r);
      }
      static $() {
        return ["SetOrgTeamBudgetRequest|1 organization_id 9|2 team_id 5|3 limit_dollars 5?"];
      }
    }
    class tut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tut, t, r);
      }
      static $() {
        return ["SetOrgTeamBudgetResponse"];
      }
    }
    class rut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rut, t, r);
      }
      static $() {
        return ["EnableOnDemandSpendRequest|1 team_id 5?"];
      }
    }
    class eut extends $2 {
      constructor(t) {
        super(), this.hardLimit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eut, t, r);
      }
      static $() {
        return ["EnableOnDemandSpendResponse|1 hard_limit 5|2 hard_limit_per_user 5?"];
      }
    }
    class nut extends $2 {
      constructor(t) {
        super(), this.name = "", this.id = 0, this.role = O5.UNSPECIFIED, this.seats = 0, this.hasBilling = !1, this.requestQuotaPerSeat = 0, this.privacyModeForced = !1, this.allowSso = !1, this.adminOnlyUsagePricing = !1, this.subscriptionStatus = "", this.bedrockIamRole = "", this.verified = !1, this.isEnterprise = !1, this.privacyModeMigrationOptedOut = !1, this.bedrockExternalId = "", this.membershipType = "", this.dataSharingDiscountEligible = !1, this.dashboardAnalyticsRequiresAdmin = !1, this.individualSpendLimitsBlocked = !1, this.allowDomainJoin = !1, this.domainJoinDomains = [], this.ssoEnabled = !1, this.scimRequireUserDirectory = !1, this.selfServeTieredPricingEnabled = !1, this.newMemberUsagePromoEligible = !1, this.grantedPermissions = [], this.isDirectMember = !1, this.teamSlug = "", this.privateInferenceEnablement = $5.UNSPECIFIED, this.privateInferenceModeSwitchAllowed = !1, this.privateInferenceAvailable = !1, this.bedrockAssumerRoleArn = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nut, t, r);
      }
      static $() {
        return ["Team|1 name 9|2 id 5|3 role #0|4 seats 5|5 has_billing 8|6 request_quota_per_seat 5|7 privacy_mode_forced 8|8 allow_sso 8|9 admin_only_usage_pricing 8|10 subscription_status 9|11 bedrock_iam_role 9|12 verified 8|13 is_enterprise 8|14 privacy_mode_migration_opted_out 8|15 bedrock_external_id 9|16 membership_type 9|17 purchased_seats 5?|18 billing_cycle_start 3?|19 billing_cycle_end 3?|20 pricing_strategy 9?|21 total_committed_dollars 5?|22 data_sharing_discount_eligible 8|23 dashboard_analytics_requires_admin 8|24 individual_spend_limits_blocked 8|25 allow_domain_join 8|26 domain_join_domains 9*|27 sso_enabled 8|28 customer_balance_cents 3?|29 scim_require_user_directory 8|30 self_serve_tiered_pricing_enabled 8|31 new_member_usage_promo_eligible 8|34 deleted_at_ms 3?|35 granted_permissions 9*|36 is_direct_member 8|37 team_slug 9|38 private_inference_enablement #1|39 default_member_billing_tier #2?|40 private_inference_mode_switch_allowed 8|41 private_inference_available 8|42 bedrock_assumer_role_arn 9", O5, $5, N5];
      }
    }
    class sut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sut, t, r);
      }
      static $() {
        return ["GetTeamsRequest|1 active_only 8?"];
      }
    }
    class iut extends $2 {
      constructor(t) {
        super(), this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iut, t, r);
      }
      static $() {
        return ["GetTeamsResponse|1 teams #0*", nut];
      }
    }
    class out extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.name = "", this.email = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new out().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new out().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new out().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(out, t, r);
      }
      static $() {
        return ["ScimRequireUserDirectoryImpactedUser|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?"];
      }
    }
    class aut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aut, t, r);
      }
      static $() {
        return ["GetTeamScimRequireUserDirectoryPreviewRequest|1 team_id 5"];
      }
    }
    class uut extends $2 {
      constructor(t) {
        super(), this.impactedUserCount = 0, this.impactedUsers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uut, t, r);
      }
      static $() {
        return ["GetTeamScimRequireUserDirectoryPreviewResponse|1 impacted_user_count 5|2 impacted_users #0*", out];
      }
    }
    class cut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.seats = 0, this.yearly = !1, this.requestQuotaPerSeat = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cut, t, r);
      }
      static $() {
        return ["GetActivationCheckoutUrlRequest|1 team_id 5|2 seats 5|3 yearly 8|4 request_quota_per_seat 5|5 code 9?|6 radar_session_id 9?|7 include_bugbot 8?|8 billing_tier #0?", N5];
      }
    }
    class lut extends $2 {
      constructor(t) {
        super(), this.checkoutUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lut, t, r);
      }
      static $() {
        return ["GetActivationCheckoutUrlResponse|1 checkout_url 9"];
      }
    }
    class mut extends $2 {
      constructor(t) {
        super(), this.promoTypeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mut, t, r);
      }
      static $() {
        return ["CheckPromotionEligibilityRequest|1 promo_type_id 9"];
      }
    }
    class dut extends $2 {
      constructor(t) {
        super(), this.canActivate = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dut, t, r);
      }
      static $() {
        return ["CheckPromotionEligibilityResponse|1 can_activate 8|2 activation_status #0?", fut];
      }
    }
    class fut extends $2 {
      constructor(t) {
        super(), this.isActivated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fut, t, r);
      }
      static $() {
        return ["ActivationStatus|1 is_activated 8|2 activated_at 3?"];
      }
    }
    class put extends $2 {
      constructor(t) {
        super(), this.promoTypeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new put().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new put().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new put().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(put, t, r);
      }
      static $() {
        return ["ActivatePromotionRequest|1 promo_type_id 9"];
      }
    }
    class hut extends $2 {
      constructor(t) {
        super(), this.type = gut.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hut, t, r);
      }
      static $() {
        return ["ActivatePromotionResponse|1 type #0|2 checkout_url 9?|3 success 8?", gut];
      }
    }
    var gut = (0, u.QT)(a.proto3, M2, "ActivatePromotionResponse.ActivationType", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "SUBSCRIPTION"]], 1);
    class _ut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _ut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _ut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _ut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_ut, t, r);
      }
      static $() {
        return ["GetTeamCustomerPortalUrlRequest|1 team_id 5"];
      }
    }
    class yut extends $2 {
      constructor(t) {
        super(), this.portalUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yut, t, r);
      }
      static $() {
        return ["GetTeamCustomerPortalUrlResponse|1 portal_url 9"];
      }
    }
    class wut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wut, t, r);
      }
      static $() {
        return ["CancelPendingTeamSubscriptionNowRequest|1 team_id 5"];
      }
    }
    class Jut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jut, t, r);
      }
      static $() {
        return ["CancelPendingTeamSubscriptionNowResponse"];
      }
    }
    class Sut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sut, t, r);
      }
      static $() {
        return ["CreatePendingTeamProCheckoutRequest|1 team_id 5"];
      }
    }
    class But extends $2 {
      constructor(t) {
        super(), this.checkoutUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new But().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new But().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new But().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(But, t, r);
      }
      static $() {
        return ["CreatePendingTeamProCheckoutResponse|1 checkout_url 9"];
      }
    }
    class qut extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.thresholdCents = a.protoInt64.zero, this.topUpAmountCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qut, t, r);
      }
      static $() {
        return ["PrepaidAutoTopUpRule|1 enabled 8|2 threshold_cents 3|3 top_up_amount_cents 3|4 monthly_cap_cents 3?"];
      }
    }
    class but extends $2 {
      constructor(t) {
        super(), this.ticket = a.protoInt64.zero, this.origin = "", this.amountCents = a.protoInt64.zero, this.status = "", this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new but().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new but().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new but().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(but, t, r);
      }
      static $() {
        return ["PrepaidTopUpEntry|1 ticket 3|2 origin 9|3 amount_cents 3|4 status 9|5 failure_code 9?|6 created_at_ms 3|7 succeeded_at_ms 3?|8 invoice_url 9?|9 invoice_pdf_url 9?"];
      }
    }
    class vut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vut, t, r);
      }
      static $() {
        return ["GetTeamPrepaidBillingRequest|1 team_id 5|2 limit 5?|3 skip_balance_cache 8?"];
      }
    }
    class kut extends $2 {
      constructor(t) {
        super(), this.billingMode = D5.UNSPECIFIED, this.eligible = !1, this.availableCents = a.protoInt64.zero, this.fundedCents = a.protoInt64.zero, this.spentCents = a.protoInt64.zero, this.topUps = [], this.hasPaymentMethod = !1, this.pendingTopUps = 0, this.autoTopUpChargedThisMonthCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kut, t, r);
      }
      static $() {
        return ["GetTeamPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", D5, qut, but];
      }
    }
    class Put extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Put().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Put().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Put().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Put, t, r);
      }
      static $() {
        return ["SetTeamPrepaidAutoTopUpRequest|1 team_id 5|2 rule #0?", qut];
      }
    }
    class Iut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iut, t, r);
      }
      static $() {
        return ["SetTeamPrepaidAutoTopUpResponse|1 rule #0?", qut];
      }
    }
    class Tut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.amountCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tut, t, r);
      }
      static $() {
        return ["CreatePrepaidTopUpRequest|1 team_id 5|2 amount_cents 3|3 payment_method_id 9?"];
      }
    }
    class xut extends $2 {
      constructor(t) {
        super(), this.ticket = a.protoInt64.zero, this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xut, t, r);
      }
      static $() {
        return ["CreatePrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
      }
    }
    class Eut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eut, t, r);
      }
      static $() {
        return ["GetUserPrepaidBillingRequest|1 limit 5?|2 xai_team_id 9?|3 skip_balance_cache 8?"];
      }
    }
    class Rut extends $2 {
      constructor(t) {
        super(), this.billingMode = D5.UNSPECIFIED, this.eligible = !1, this.availableCents = a.protoInt64.zero, this.fundedCents = a.protoInt64.zero, this.spentCents = a.protoInt64.zero, this.topUps = [], this.hasPaymentMethod = !1, this.pendingTopUps = 0, this.autoTopUpChargedThisMonthCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rut, t, r);
      }
      static $() {
        return ["GetUserPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", D5, qut, but];
      }
    }
    class Cut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cut, t, r);
      }
      static $() {
        return ["SetUserPrepaidAutoTopUpRequest|1 rule #0?|2 xai_team_id 9?", qut];
      }
    }
    class Uut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uut, t, r);
      }
      static $() {
        return ["SetUserPrepaidAutoTopUpResponse|1 rule #0?", qut];
      }
    }
    class Aut extends $2 {
      constructor(t) {
        super(), this.amountCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aut, t, r);
      }
      static $() {
        return ["CreateUserPrepaidTopUpRequest|1 amount_cents 3|2 payment_method_id 9?"];
      }
    }
    class Out extends $2 {
      constructor(t) {
        super(), this.ticket = a.protoInt64.zero, this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Out().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Out().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Out().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Out, t, r);
      }
      static $() {
        return ["CreateUserPrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
      }
    }
    class Nut extends $2 {
      constructor(t) {
        super(), this.purpose = F5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nut, t, r);
      }
      static $() {
        return ["GetXaiCommerceBearerTokenRequest|1 purpose #0", F5];
      }
    }
    class Mut extends $2 {
      constructor(t) {
        super(), this.token = "", this.edgeBaseUrl = "", this.tokenSource = L5.UNSPECIFIED, this.expiresInSeconds = 0, this.assetServerBaseUrl = "", this.country = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mut, t, r);
      }
      static $() {
        return ["XaiCommerceBearerCredential|1 token 9|2 edge_base_url 9|3 token_source #0|4 expires_in_seconds 13|5 asset_server_base_url 9|6 country 9", L5];
      }
    }
    class $ut extends $2 {
      constructor(t) {
        super(), this.reason = G5.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $ut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $ut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $ut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($ut, t, r);
      }
      static $() {
        return ["XaiCommerceBearerRefusal|1 reason #0|2 message 9", G5];
      }
    }
    class Dut extends $2 {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dut, t, r);
      }
      static $() {
        return ["GetXaiCommerceBearerTokenResponse|1 credential #0 result|2 refusal #1 result", Mut, $ut];
      }
    }
    class Fut extends $2 {
      constructor(t) {
        super(), this.slackTeamId = "", this.slackUserId = "", this.nonce = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fut, t, r);
      }
      static $() {
        return ["SetSlackAuthRequest|1 slack_team_id 9|2 slack_user_id 9|3 nonce 9|4 setup_complete 8?|5 cursor_team_id 5?"];
      }
    }
    class Lut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lut, t, r);
      }
      static $() {
        return ["SetSlackAuthResponse"];
      }
    }
    class Gut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gut, t, r);
      }
      static $() {
        return ["GetSlackTeamSettingsRequest|1 team_id 5"];
      }
    }
    class zut extends $2 {
      constructor(t) {
        super(), this.slackChannel = "", this.repo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zut, t, r);
      }
      static $() {
        return ["SlackChannelRepoMapping|1 slack_channel 9|2 repo 9"];
      }
    }
    class Kut extends $2 {
      constructor(t) {
        super(), this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.shareSummary = !1, this.shareSummaryInExternalChannel = !1, this.channelRepoMappings = [], this.branchPrefix = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kut, t, r);
      }
      static $() {
        return ["GetSlackTeamSettingsResponse|1 default_repo 9|2 default_branch 9|3 default_model 9|4 share_summary 8|5 share_summary_in_external_channel 8|6 channel_repo_mappings #0*|7 auto_draft_enabled 8?|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", zut, lu];
      }
    }
    class jut extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.shareSummary = !1, this.shareSummaryInExternalChannel = !1, this.channelRepoMappings = [], this.branchPrefix = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jut, t, r);
      }
      static $() {
        return ["UpdateSlackTeamSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 share_summary 8|6 share_summary_in_external_channel 8|7 channel_repo_mappings #0*|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", zut, lu];
      }
    }
    class Vut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vut, t, r);
      }
      static $() {
        return ["UpdateSlackTeamSettingsResponse"];
      }
    }
    class Hut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hut, t, r);
      }
      static $() {
        return ["GetSlackSettingsRequest"];
      }
    }