class rp extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rp, e, t);
        }
        static $() {
          return ["GetPluginMcpConfigRequest|1 plugin_id 3"];
        }
      }
      class np extends T {
        constructor(e) {
          super(), this.configJson = "", this.commitSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new np().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new np().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new np().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(np, e, t);
        }
        static $() {
          return ["GetPluginMcpConfigResponse|1 config_json 9|2 commit_sha 9"];
        }
      }
      class sp extends T {
        constructor(e) {
          super(), this.pluginIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sp, e, t);
        }
        static $() {
          return ["BatchGetPluginMcpConfigRequest|1 plugin_ids 3*"];
        }
      }
      class op extends T {
        constructor(e) {
          super(), this.configJson = "", this.commitSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new op().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new op().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new op().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(op, e, t);
        }
        static $() {
          return ["PluginMcpConfigEntry|1 config_json 9|2 commit_sha 9"];
        }
      }
      class ip extends T {
        constructor(e) {
          super(), this.configs = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ip().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ip().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ip().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ip, e, t);
        }
        static $() {
          return ["BatchGetPluginMcpConfigResponse|1 configs 3,#0", op];
        }
      }
      class ap extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.scope = "", this.substitutions = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ap().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ap().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ap().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ap, e, t);
        }
        static $() {
          return ["AddMcpServersFromPluginRequest|1 plugin_id 3|2 scope 9|3 team_id 5?|4 commit_sha 9?|5 server_name 9?|6 substitutions 9,9|7 oauth_redirect_uri 9?"];
        }
      }
      class cp extends T {
        constructor(e) {
          super(), this.addedServerIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cp, e, t);
        }
        static $() {
          return ["AddMcpServersFromPluginResponse|1 added_server_ids 3*"];
        }
      }
      class lp extends T {
        constructor(e) {
          super(), this.url = "", this.headers = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lp, e, t);
        }
        static $() {
          return ["ProbeMcpUrlRequest|1 url 9|2 headers 9,9|3 oauth_redirect_uri 9?|4 auth_client_id 9?|5 auth_client_secret 9?"];
        }
      }
      class up extends T {
        constructor(e) {
          super(), this.isAvailable = !1, this.requiresAuth = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new up().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new up().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new up().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(up, e, t);
        }
        static $() {
          return ["ProbeMcpUrlResponse|1 is_available 8|2 requires_auth 8|3 auth_url 9?|4 error 9?"];
        }
      }
      class dp extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dp, e, t);
        }
        static $() {
          return ["GetTeamHasValidPaymentMethodRequest|1 team_id 5"];
        }
      }
      class pp extends T {
        constructor(e) {
          super(), this.hasValidPaymentMethod = !1, this.trialDaysRemaining = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pp, e, t);
        }
        static $() {
          return ["GetTeamHasValidPaymentMethodResponse|1 has_valid_payment_method 8|2 trial_days_remaining 5"];
        }
      }
      class mp extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mp, e, t);
        }
        static $() {
          return ["CreateTeamWithFreeTrialRequest|1 name 9|2 privacy_mode_forced 8?|3 free_trial_code 9?"];
        }
      }
      class hp extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hp, e, t);
        }
        static $() {
          return ["CreateTeamWithFreeTrialResponse|1 team_id 5"];
        }
      }
      class fp extends T {
        constructor(e) {
          super(), this.name = "", this.inviteCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fp, e, t);
        }
        static $() {
          return ["CreateTeamWithOrgRequest|1 name 9|2 invite_code 9|3 privacy_mode_forced 8?"];
        }
      }
      class gp extends T {
        constructor(e) {
          super(), this.teamId = 0, this.orgId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gp, e, t);
        }
        static $() {
          return ["CreateTeamWithOrgResponse|1 team_id 5|2 org_id 3"];
        }
      }
      class yp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yp, e, t);
        }
        static $() {
          return ["GetPricingHistoryRequest"];
        }
      }
      class wp extends T {
        constructor(e) {
          super(), this.pricingHistory = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wp, e, t);
        }
        static $() {
          return ["GetPricingHistoryResponse|1 pricing_history #0*", vp];
        }
      }
      class vp extends T {
        constructor(e) {
          super(), this.description = "", this.id = "", this.changelog = "", this.createdAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vp, e, t);
        }
        static $() {
          return ["GetPricingHistoryResponse.PricingDescription|1 description 9|2 id 9|3 changelog 9|4 created_at 3"];
        }
      }
      class _p extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_p, e, t);
        }
        static $() {
          return ["ListInvoiceCyclesRequest|1 team_id 5?"];
        }
      }
      class bp extends T {
        constructor(e) {
          super(), this.startMs = n.protoInt64.zero, this.type = Se.UNSPECIFIED, this.endMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bp, e, t);
        }
        static $() {
          return ["InvoiceCycle|1 start_ms 3|2 type #0|3 end_ms 3", Se];
        }
      }
      class Sp extends T {
        constructor(e) {
          super(), this.cycles = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sp, e, t);
        }
        static $() {
          return ["ListInvoiceCyclesResponse|1 cycles #0*", bp];
        }
      }
      class kp extends T {
        constructor(e) {
          super(), this.month = 0, this.year = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kp, e, t);
        }
        static $() {
          return ["GetMonthlyInvoiceRequest|1 team_id 5?|2 month 5|3 year 5|4 include_usage_events 8?|5 cycle_filter_type #0?|6 start_time_ms 3?|7 use_current_cycle 8?", Se];
        }
      }
      class Ip extends T {
        constructor(e) {
          super(), this.items = [], this.usageEvents = [], this.isUsageEventsMaybeCutoff = !1, this.hasUnpaidMidMonthInvoice = !1, this.lastHardLimitCents = 0, this.periodStartMs = n.protoInt64.zero, this.periodEndMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ip().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ip().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ip().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ip, e, t);
        }
        static $() {
          return ["GetMonthlyInvoiceResponse|1 items #0*|2 pricing_description #1|3 usage_events #2*|4 is_usage_events_maybe_cutoff 8|5 has_unpaid_mid_month_invoice 8|6 last_hard_limit_cents 5|7 period_start_ms 3|8 period_end_ms 3|9 not_applicable #3?", xp, Ep, l.aq, Cp];
        }
      }
      class xp extends T {
        constructor(e) {
          super(), this.description = "", this.cents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xp, e, t);
        }
        static $() {
          return ["GetMonthlyInvoiceResponse.InvoiceItem|1 description 9|2 cents 5"];
        }
      }
      class Ep extends T {
        constructor(e) {
          super(), this.description = "", this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ep().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ep().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ep().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ep, e, t);
        }
        static $() {
          return ["GetMonthlyInvoiceResponse.PricingDescription|1 description 9|2 id 9"];
        }
      }
      class Cp extends T {
        constructor(e) {
          super(), this.reason = Tp.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cp, e, t);
        }
        static $() {
          return ["GetMonthlyInvoiceResponse.NotApplicable|1 reason #0", Tp];
        }
      }
      var Tp = (0, d.QT)(n.proto3, C, "GetMonthlyInvoiceResponse.NotApplicable.Reason", [[0, "UNSPECIFIED"], [1, "BILLED_BY_XAI"]], 1);
      class Pp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pp, e, t);
        }
        static $() {
          return ["GetHardLimitRequest|1 team_id 5?|2 personal_scope 8?"];
        }
      }
      class Ap extends T {
        constructor(e) {
          super(), this.hardLimit = 0, this.noUsageBasedAllowed = !1, this.perUserMonthlyLimitDollars = 0, this.isDynamicTeamLimit = !1, this.hasPendingSetupOnboardingCreditClaim = !1, this.isSetupPromoActive = !1, this.onDemandSpendDisabledByOrganization = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ap().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ap().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ap().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ap, e, t);
        }
        static $() {
          return ["GetHardLimitResponse|1 hard_limit 5|2 no_usage_based_allowed 8|3 hard_limit_per_user 5?|4 per_user_monthly_limit_dollars 5|5 is_dynamic_team_limit 8|6 has_pending_setup_onboarding_credit_claim 8|7 is_setup_promo_active 8|8 setup_promo_amount_cents 5?|9 setup_promo_credit_validity_days 5?|10 on_demand_spend_disabled_by_organization 8|11 per_user_first_party_models_additional_budget_dollars 5?|12 per_user_first_party_models_additional_budget_unlimited 8?"];
        }
      }
      class Jp extends T {
        constructor(e) {
          super(), this.hardLimit = 0, this.noUsageBasedAllowed = !1, this.preserveHardLimitPerUser = !1, this.perUserMonthlyLimitDollars = 0, this.clearPerUserMonthlyLimitDollars = !1, this.isDynamicTeamLimit = !1, this.clearConflictingPolicy = !1, this.clearPerUserFirstPartyModelsAdditionalBudgetDollars = !1, this.clearPerUserFirstPartyModelsAdditionalBudgetUnlimited = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jp, e, t);
        }
        static $() {
          return ["SetHardLimitRequest|1 team_id 5?|2 hard_limit 5|3 no_usage_based_allowed 8|4 hard_limit_per_user 5?|5 preserve_hard_limit_per_user 8|6 per_user_monthly_limit_dollars 5|7 clear_per_user_monthly_limit_dollars 8|8 is_dynamic_team_limit 8|9 clear_conflicting_policy 8|10 auto_alerts_enabled 8?|11 per_user_first_party_models_additional_budget_dollars 5?|12 clear_per_user_first_party_models_additional_budget_dollars 8|13 per_user_first_party_models_additional_budget_unlimited 8?|14 clear_per_user_first_party_models_additional_budget_unlimited 8|15 personal_scope 8?"];
        }
      }
      class Rp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rp, e, t);
        }
        static $() {
          return ["SetHardLimitResponse"];
        }
      }
      class Bp extends T {
        constructor(e) {
          super(), this.notifyAdminUserIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bp, e, t);
        }
        static $() {
          return ["LinkedUsageAlertPolicy|1 alert_id 9?|2 threshold_bps 5?|3 notification_mode 9?|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?"];
        }
      }
      class Mp extends T {
        constructor(e) {
          super(), this.scope = ke.UNSPECIFIED, this.type = Ie.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mp, e, t);
        }
        static $() {
          return ["SpendLimitPolicy|1 scope #0|2 type #1|3 amount_dollars 5?|4 is_dynamic_team_limit 8?|5 resource_threshold_id 9?|6 linked_alert #2?|7 auto_alerts_enabled 8?", ke, Ie, Bp];
        }
      }
      class qp extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scope = ke.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qp, e, t);
        }
        static $() {
          return ["GetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 group_id 3?", ke];
        }
      }
      class Op extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Op().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Op().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Op().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Op, e, t);
        }
        static $() {
          return ["GetSpendLimitPolicyResponse|1 policy #0", Mp];
        }
      }
      class Dp extends T {
        constructor(e) {
          super(), this.teamId = 0, this.scope = ke.UNSPECIFIED, this.type = Ie.UNSPECIFIED, this.notifyAdminUserIds = [], this.clearConflictingPolicy = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dp, e, t);
        }
        static $() {
          return ["SetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 type #1|4 amount_dollars 5?|5 is_dynamic_team_limit 8?|6 alert_enabled 8?|7 alert_threshold_bps 5?|8 notification_mode 9?|9 notify_all_admins 8?|10 notify_admin_user_ids 5*|11 notify_member 8?|12 clear_conflicting_policy 8|13 auto_alerts_enabled 8?|14 group_id 3?", ke, Ie];
        }
      }
      class Np extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Np().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Np().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Np().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Np, e, t);
        }
        static $() {
          return ["SetSpendLimitPolicyResponse|1 policy #0", Mp];
        }
      }
      class Up extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Up().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Up().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Up().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Up, e, t);
        }
        static $() {
          return ["GetOrgTeamBudgetsRequest|1 organization_id 9"];
        }
      }
      class Fp extends T {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.currentSpendCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fp, e, t);
        }
        static $() {
          return ["OrgTeamBudget|1 team_id 5|2 team_name 9|3 limit_dollars 5?|4 current_spend_cents 5"];
        }
      }
      class $p extends T {
        constructor(e) {
          super(), this.budgets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($p, e, t);
        }
        static $() {
          return ["GetOrgTeamBudgetsResponse|1 budgets #0*", Fp];
        }
      }
      class Lp extends T {
        constructor(e) {
          super(), this.organizationId = "", this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lp, e, t);
        }
        static $() {
          return ["SetOrgTeamBudgetRequest|1 organization_id 9|2 team_id 5|3 limit_dollars 5?"];
        }
      }
      class jp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jp, e, t);
        }
        static $() {
          return ["SetOrgTeamBudgetResponse"];
        }
      }
      class Gp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gp, e, t);
        }
        static $() {
          return ["EnableOnDemandSpendRequest|1 team_id 5?"];
        }
      }
      class zp extends T {
        constructor(e) {
          super(), this.hardLimit = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zp, e, t);
        }
        static $() {
          return ["EnableOnDemandSpendResponse|1 hard_limit 5|2 hard_limit_per_user 5?"];
        }
      }
      class Hp extends T {
        constructor(e) {
          super(), this.name = "", this.id = 0, this.role = xe.UNSPECIFIED, this.seats = 0, this.hasBilling = !1, this.requestQuotaPerSeat = 0, this.privacyModeForced = !1, this.allowSso = !1, this.adminOnlyUsagePricing = !1, this.subscriptionStatus = "", this.bedrockIamRole = "", this.verified = !1, this.isEnterprise = !1, this.privacyModeMigrationOptedOut = !1, this.bedrockExternalId = "", this.membershipType = "", this.dataSharingDiscountEligible = !1, this.dashboardAnalyticsRequiresAdmin = !1, this.individualSpendLimitsBlocked = !1, this.allowDomainJoin = !1, this.domainJoinDomains = [], this.ssoEnabled = !1, this.scimRequireUserDirectory = !1, this.selfServeTieredPricingEnabled = !1, this.newMemberUsagePromoEligible = !1, this.grantedPermissions = [], this.isDirectMember = !1, this.teamSlug = "", this.privateInferenceEnablement = Te.UNSPECIFIED, this.privateInferenceModeSwitchAllowed = !1, this.privateInferenceAvailable = !1, this.bedrockAssumerRoleArn = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hp, e, t);
        }
        static $() {
          return ["Team|1 name 9|2 id 5|3 role #0|4 seats 5|5 has_billing 8|6 request_quota_per_seat 5|7 privacy_mode_forced 8|8 allow_sso 8|9 admin_only_usage_pricing 8|10 subscription_status 9|11 bedrock_iam_role 9|12 verified 8|13 is_enterprise 8|14 privacy_mode_migration_opted_out 8|15 bedrock_external_id 9|16 membership_type 9|17 purchased_seats 5?|18 billing_cycle_start 3?|19 billing_cycle_end 3?|20 pricing_strategy 9?|21 total_committed_dollars 5?|22 data_sharing_discount_eligible 8|23 dashboard_analytics_requires_admin 8|24 individual_spend_limits_blocked 8|25 allow_domain_join 8|26 domain_join_domains 9*|27 sso_enabled 8|28 customer_balance_cents 3?|29 scim_require_user_directory 8|30 self_serve_tiered_pricing_enabled 8|31 new_member_usage_promo_eligible 8|34 deleted_at_ms 3?|35 granted_permissions 9*|36 is_direct_member 8|37 team_slug 9|38 private_inference_enablement #1|39 default_member_billing_tier #2?|40 private_inference_mode_switch_allowed 8|41 private_inference_available 8|42 bedrock_assumer_role_arn 9", xe, Te, Ee];
        }
      }
      class Wp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wp, e, t);
        }
        static $() {
          return ["GetTeamsRequest|1 active_only 8?"];
        }
      }
      class Kp extends T {
        constructor(e) {
          super(), this.teams = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kp, e, t);
        }
        static $() {
          return ["GetTeamsResponse|1 teams #0*", Hp];
        }
      }
      class Vp extends T {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vp, e, t);
        }
        static $() {
          return ["ScimRequireUserDirectoryImpactedUser|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?"];
        }
      }
      class Yp extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yp, e, t);
        }
        static $() {
          return ["GetTeamScimRequireUserDirectoryPreviewRequest|1 team_id 5"];
        }
      }
      class Zp extends T {
        constructor(e) {
          super(), this.impactedUserCount = 0, this.impactedUsers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zp, e, t);
        }
        static $() {
          return ["GetTeamScimRequireUserDirectoryPreviewResponse|1 impacted_user_count 5|2 impacted_users #0*", Vp];
        }
      }
      class Qp extends T {
        constructor(e) {
          super(), this.teamId = 0, this.seats = 0, this.yearly = !1, this.requestQuotaPerSeat = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qp, e, t);
        }
        static $() {
          return ["GetActivationCheckoutUrlRequest|1 team_id 5|2 seats 5|3 yearly 8|4 request_quota_per_seat 5|5 code 9?|6 radar_session_id 9?|7 include_bugbot 8?|8 billing_tier #0?", Ee];
        }
      }
      class Xp extends T {
        constructor(e) {
          super(), this.checkoutUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xp, e, t);
        }
        static $() {
          return ["GetActivationCheckoutUrlResponse|1 checkout_url 9"];
        }
      }