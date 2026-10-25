class em extends T {
        constructor(e) {
          super(), this.promoTypeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new em().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new em().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new em().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(em, e, t);
        }
        static $() {
          return ["CheckPromotionEligibilityRequest|1 promo_type_id 9"];
        }
      }
      class tm extends T {
        constructor(e) {
          super(), this.canActivate = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tm, e, t);
        }
        static $() {
          return ["CheckPromotionEligibilityResponse|1 can_activate 8|2 activation_status #0?", rm];
        }
      }
      class rm extends T {
        constructor(e) {
          super(), this.isActivated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rm, e, t);
        }
        static $() {
          return ["ActivationStatus|1 is_activated 8|2 activated_at 3?"];
        }
      }
      class nm extends T {
        constructor(e) {
          super(), this.promoTypeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nm, e, t);
        }
        static $() {
          return ["ActivatePromotionRequest|1 promo_type_id 9"];
        }
      }
      class sm extends T {
        constructor(e) {
          super(), this.type = om.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sm, e, t);
        }
        static $() {
          return ["ActivatePromotionResponse|1 type #0|2 checkout_url 9?|3 success 8?", om];
        }
      }
      var om = (0, d.QT)(n.proto3, C, "ActivatePromotionResponse.ActivationType", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "SUBSCRIPTION"]], 1);
      class im extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new im().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new im().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new im().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(im, e, t);
        }
        static $() {
          return ["GetTeamCustomerPortalUrlRequest|1 team_id 5"];
        }
      }
      class am extends T {
        constructor(e) {
          super(), this.portalUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new am().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new am().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new am().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(am, e, t);
        }
        static $() {
          return ["GetTeamCustomerPortalUrlResponse|1 portal_url 9"];
        }
      }
      class cm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cm, e, t);
        }
        static $() {
          return ["CancelPendingTeamSubscriptionNowRequest|1 team_id 5"];
        }
      }
      class lm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lm, e, t);
        }
        static $() {
          return ["CancelPendingTeamSubscriptionNowResponse"];
        }
      }
      class um extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new um().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new um().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new um().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(um, e, t);
        }
        static $() {
          return ["CreatePendingTeamProCheckoutRequest|1 team_id 5"];
        }
      }
      class dm extends T {
        constructor(e) {
          super(), this.checkoutUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dm, e, t);
        }
        static $() {
          return ["CreatePendingTeamProCheckoutResponse|1 checkout_url 9"];
        }
      }
      class pm extends T {
        constructor(e) {
          super(), this.enabled = !1, this.thresholdCents = n.protoInt64.zero, this.topUpAmountCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pm, e, t);
        }
        static $() {
          return ["PrepaidAutoTopUpRule|1 enabled 8|2 threshold_cents 3|3 top_up_amount_cents 3|4 monthly_cap_cents 3?"];
        }
      }
      class mm extends T {
        constructor(e) {
          super(), this.ticket = n.protoInt64.zero, this.origin = "", this.amountCents = n.protoInt64.zero, this.status = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mm, e, t);
        }
        static $() {
          return ["PrepaidTopUpEntry|1 ticket 3|2 origin 9|3 amount_cents 3|4 status 9|5 failure_code 9?|6 created_at_ms 3|7 succeeded_at_ms 3?|8 invoice_url 9?|9 invoice_pdf_url 9?"];
        }
      }
      class hm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hm, e, t);
        }
        static $() {
          return ["GetTeamPrepaidBillingRequest|1 team_id 5|2 limit 5?|3 skip_balance_cache 8?"];
        }
      }
      class fm extends T {
        constructor(e) {
          super(), this.billingMode = Pe.UNSPECIFIED, this.eligible = !1, this.availableCents = n.protoInt64.zero, this.fundedCents = n.protoInt64.zero, this.spentCents = n.protoInt64.zero, this.topUps = [], this.hasPaymentMethod = !1, this.pendingTopUps = 0, this.autoTopUpChargedThisMonthCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fm, e, t);
        }
        static $() {
          return ["GetTeamPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", Pe, pm, mm];
        }
      }
      class gm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gm, e, t);
        }
        static $() {
          return ["SetTeamPrepaidAutoTopUpRequest|1 team_id 5|2 rule #0?", pm];
        }
      }
      class ym extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ym().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ym().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ym().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ym, e, t);
        }
        static $() {
          return ["SetTeamPrepaidAutoTopUpResponse|1 rule #0?", pm];
        }
      }
      class wm extends T {
        constructor(e) {
          super(), this.teamId = 0, this.amountCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wm, e, t);
        }
        static $() {
          return ["CreatePrepaidTopUpRequest|1 team_id 5|2 amount_cents 3|3 payment_method_id 9?"];
        }
      }
      class vm extends T {
        constructor(e) {
          super(), this.ticket = n.protoInt64.zero, this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vm, e, t);
        }
        static $() {
          return ["CreatePrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
        }
      }
      class _m extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_m, e, t);
        }
        static $() {
          return ["GetUserPrepaidBillingRequest|1 limit 5?|2 xai_team_id 9?|3 skip_balance_cache 8?"];
        }
      }
      class bm extends T {
        constructor(e) {
          super(), this.billingMode = Pe.UNSPECIFIED, this.eligible = !1, this.availableCents = n.protoInt64.zero, this.fundedCents = n.protoInt64.zero, this.spentCents = n.protoInt64.zero, this.topUps = [], this.hasPaymentMethod = !1, this.pendingTopUps = 0, this.autoTopUpChargedThisMonthCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bm, e, t);
        }
        static $() {
          return ["GetUserPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", Pe, pm, mm];
        }
      }
      class Sm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sm, e, t);
        }
        static $() {
          return ["SetUserPrepaidAutoTopUpRequest|1 rule #0?|2 xai_team_id 9?", pm];
        }
      }
      class km extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new km().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new km().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new km().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(km, e, t);
        }
        static $() {
          return ["SetUserPrepaidAutoTopUpResponse|1 rule #0?", pm];
        }
      }
      class Im extends T {
        constructor(e) {
          super(), this.amountCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Im().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Im().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Im().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Im, e, t);
        }
        static $() {
          return ["CreateUserPrepaidTopUpRequest|1 amount_cents 3|2 payment_method_id 9?"];
        }
      }
      class xm extends T {
        constructor(e) {
          super(), this.ticket = n.protoInt64.zero, this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xm, e, t);
        }
        static $() {
          return ["CreateUserPrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
        }
      }
      class Em extends T {
        constructor(e) {
          super(), this.purpose = Ae.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Em().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Em().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Em().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Em, e, t);
        }
        static $() {
          return ["GetXaiCommerceBearerTokenRequest|1 purpose #0", Ae];
        }
      }
      class Cm extends T {
        constructor(e) {
          super(), this.token = "", this.edgeBaseUrl = "", this.tokenSource = Je.UNSPECIFIED, this.expiresInSeconds = 0, this.assetServerBaseUrl = "", this.country = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cm, e, t);
        }
        static $() {
          return ["XaiCommerceBearerCredential|1 token 9|2 edge_base_url 9|3 token_source #0|4 expires_in_seconds 13|5 asset_server_base_url 9|6 country 9", Je];
        }
      }
      class Tm extends T {
        constructor(e) {
          super(), this.reason = Re.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tm, e, t);
        }
        static $() {
          return ["XaiCommerceBearerRefusal|1 reason #0|2 message 9", Re];
        }
      }
      class Pm extends T {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pm, e, t);
        }
        static $() {
          return ["GetXaiCommerceBearerTokenResponse|1 credential #0 result|2 refusal #1 result", Cm, Tm];
        }
      }
      class Am extends T {
        constructor(e) {
          super(), this.slackTeamId = "", this.slackUserId = "", this.nonce = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Am().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Am().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Am().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Am, e, t);
        }
        static $() {
          return ["SetSlackAuthRequest|1 slack_team_id 9|2 slack_user_id 9|3 nonce 9|4 setup_complete 8?|5 cursor_team_id 5?"];
        }
      }
      class Jm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jm, e, t);
        }
        static $() {
          return ["SetSlackAuthResponse"];
        }
      }
      class Rm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rm, e, t);
        }
        static $() {
          return ["GetSlackTeamSettingsRequest|1 team_id 5"];
        }
      }
      class Bm extends T {
        constructor(e) {
          super(), this.slackChannel = "", this.repo = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bm, e, t);
        }
        static $() {
          return ["SlackChannelRepoMapping|1 slack_channel 9|2 repo 9"];
        }
      }
      class Mm extends T {
        constructor(e) {
          super(), this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.shareSummary = !1, this.shareSummaryInExternalChannel = !1, this.channelRepoMappings = [], this.branchPrefix = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mm, e, t);
        }
        static $() {
          return ["GetSlackTeamSettingsResponse|1 default_repo 9|2 default_branch 9|3 default_model 9|4 share_summary 8|5 share_summary_in_external_channel 8|6 channel_repo_mappings #0*|7 auto_draft_enabled 8?|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", Bm, u.M6];
        }
      }
      class qm extends T {
        constructor(e) {
          super(), this.teamId = 0, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.shareSummary = !1, this.shareSummaryInExternalChannel = !1, this.channelRepoMappings = [], this.branchPrefix = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qm, e, t);
        }
        static $() {
          return ["UpdateSlackTeamSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 share_summary 8|6 share_summary_in_external_channel 8|7 channel_repo_mappings #0*|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", Bm, u.M6];
        }
      }
      class Om extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Om().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Om().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Om().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Om, e, t);
        }
        static $() {
          return ["UpdateSlackTeamSettingsResponse"];
        }
      }
      class Dm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dm, e, t);
        }
        static $() {
          return ["GetSlackSettingsRequest"];
        }
      }
      class Nm extends T {
        constructor(e) {
          super(), this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nm, e, t);
        }
        static $() {
          return ["GetSlackSettingsResponse|1 available 8"];
        }
      }
      class Um extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Um().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Um().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Um().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Um, e, t);
        }
        static $() {
          return ["GetSlackInstallUrlRequest|1 team_id 5|2 repo_url 9?|3 source #0?|4 attempt_id 9?|5 grok_bot_callback_url 9?|6 site #1?", Be, Me];
        }
      }
      class Fm extends T {
        constructor(e) {
          super(), this.url = "", this.source = Be.UNSPECIFIED, this.attemptId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fm, e, t);
        }
        static $() {
          return ["GetSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", Be];
        }
      }
      class $m extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($m, e, t);
        }
        static $() {
          return ["GetPublicSlackInstallUrlRequest|1 source #0?|2 attempt_id 9?", Be];
        }
      }
      class Lm extends T {
        constructor(e) {
          super(), this.url = "", this.source = Be.UNSPECIFIED, this.attemptId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lm, e, t);
        }
        static $() {
          return ["GetPublicSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", Be];
        }
      }
      class jm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jm, e, t);
        }
        static $() {
          return ["GetPublicSlackInstallUrlWithUserScopesRequest|1 source #0?|2 attempt_id 9?", Be];
        }
      }
      class Gm extends T {
        constructor(e) {
          super(), this.url = "", this.source = Be.UNSPECIFIED, this.attemptId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gm, e, t);
        }
        static $() {
          return ["GetPublicSlackInstallUrlWithUserScopesResponse|1 url 9|2 source #0|3 attempt_id 9", Be];
        }
      }
      class zm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zm, e, t);
        }
        static $() {
          return ["GetSlackModelOptionsRequest"];
        }
      }
      class Hm extends T {
        constructor(e) {
          super(), this.modelOptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hm, e, t);
        }
        static $() {
          return ["GetSlackModelOptionsResponse|1 model_options 9*"];
        }
      }
      class Wm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wm, e, t);
        }
        static $() {
          return ["GetTeamMembersRequest|1 team_id 5|2 include_org_admins 8?"];
        }
      }
      class Km extends T {
        constructor(e) {
          super(), this.name = "", this.email = "", this.id = 0, this.role = xe.UNSPECIFIED, this.isRemoved = !1, this.billingTier = Ee.UNSPECIFIED, this.pendingBillingTier = Ee.UNSPECIFIED, this.roleIsManaged = !1, this.isOrgAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Km().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Km().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Km().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Km, e, t);
        }
        static $() {
          return ["TeamMember|1 name 9|4 email 9|2 id 5|3 role #0|5 is_removed 8|6 billing_tier #1|7 pending_billing_tier #1|8 role_is_managed 8|10 is_org_admin 8|11 merged_seat_tier #2?|12 profile_picture_url 9?", xe, Ee, Ce];
        }
      }
      class Vm extends T {
        constructor(e) {
          super(), this.name = "", this.id = 0, this.email = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vm, e, t);
        }
        static $() {
          return ["TeamOrgAdmin|1 name 9|2 id 5|3 email 9"];
        }
      }
      class Ym extends T {
        constructor(e) {
          super(), this.teamMembers = [], this.userId = 0, this.isScimSynced = !1, this.orgAdmins = [], this.mergedSeatRail = !1, this.teamLinkedToOrganization = !1, this.inviteSeatTierEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ym().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ym().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ym().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ym, e, t);
        }
        static $() {
          return ["GetTeamMembersResponse|1 team_members #0*|2 user_id 5|3 is_scim_synced 8|4 org_admins #1*|5 merged_seat_rail 8|6 team_linked_to_organization 8|7 invite_seat_tier_enabled 8|8 former_personal_owner_user_id 5?", Km, Vm];
        }
      }
      class Zm extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zm, e, t);
        }
        static $() {
          return ["GetTeamInviteLinkRequest|1 team_id 5|3 create_if_missing 8?|4 billing_tier #0?|5 role #1?|6 merged_seat_tier #2?", Ee, xe, Ce];
        }
      }
      class Qm extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qm, e, t);
        }
        static $() {
          return ["GetTeamInviteLinkResponse|1 invite_link 9?"];
        }
      }
      class Xm extends T {
        constructor(e) {
          super(), this.teamId = 0, this.email = "", this.role = xe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xm, e, t);
        }
        static $() {
          return ["SendTeamInviteRequest|1 team_id 5|2 email 9|3 role #0|4 message 9?|5 billing_tier #1?|7 onboarding 9?|8 merged_seat_tier #2?", xe, Ee, Ce];
        }
      }
      class eh extends T {
        constructor(e) {
          super(), this.validUntil = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eh().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eh().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eh().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eh, e, t);
        }
        static $() {
          return ["SendTeamInviteResponse|1 valid_until 3"];
        }
      }