class Ayt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ayt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ayt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ayt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ayt, t, r);
      }
      static $() {
        return ["InspectGooglePlayTransactionsInternalRequest|1 user_id 3?|2 order_id 9?"];
      }
    }
    class Oyt extends $2 {
      constructor(t) {
        super(), this.diagnosticsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oyt, t, r);
      }
      static $() {
        return ["InspectGooglePlayTransactionsInternalResponse|1 diagnostics_json 9"];
      }
    }
    class Nyt extends $2 {
      constructor(t) {
        super(), this.userId = a.protoInt64.zero, this.authId = "", this.email = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nyt, t, r);
      }
      static $() {
        return ["GooglePlayInspectedCursorAccount|1 user_id 3|2 auth_id 9|3 email 9"];
      }
    }
    class Myt extends $2 {
      constructor(t) {
        super(), this.userId = a.protoInt64.zero, this.status = "", this.tier = "", this.productId = "", this.startedAtMs = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.autoRenewEnabled = !1, this.acknowledgementState = "", this.lastVerifiedAtMs = a.protoInt64.zero, this.purchaseTokenHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Myt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Myt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Myt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Myt, t, r);
      }
      static $() {
        return ["GooglePlayInspectedLedgerSubscription|1 user_id 3|2 status 9|3 tier 9|4 product_id 9|5 base_plan_id 9?|6 pending_product_id 9?|7 pending_tier 9?|8 started_at_ms 3|9 expires_at_ms 3|10 auto_renew_enabled 8|11 acknowledgement_state 9|12 acknowledged_at_ms 3?|13 last_verified_at_ms 3|14 purchase_token_hash 9|15 linked_purchase_token_hash 9?"];
      }
    }
    class $yt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $yt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $yt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $yt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($yt, t, r);
      }
      static $() {
        return ["GetCursorReviewEntitlementRequest"];
      }
    }
    class Dyt extends $2 {
      constructor(t) {
        super(), this.subject = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dyt, t, r);
      }
      static $() {
        return ["CursorReviewEntitlementScope|1 team_id 5 subject|2 cursor_user_id 9 subject"];
      }
    }
    class Fyt extends $2 {
      constructor(t) {
        super(), this.eligibleForCursorReview = !1, this.billingContext = Lyt.UNSPECIFIED, this.reason = Gyt.UNSPECIFIED, this.eligibleForOriginReview = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fyt, t, r);
      }
      static $() {
        return ["GetCursorReviewEntitlementResponse|1 eligible_for_cursor_review 8|3 billing_context #0|4 reason #1|5 team_id 5?|7 scope #2?|8 eligible_for_origin_review 8", Lyt, Gyt, Dyt];
      }
    }
    var Lyt = (0, u.QT)(a.proto3, M2, "GetCursorReviewEntitlementResponse.BillingContext", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM"], [3, "ENTERPRISE"]], 1),
      Gyt = (0, u.QT)(a.proto3, M2, "GetCursorReviewEntitlementResponse.Reason", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REQUIRES_TEAM_OR_ENTERPRISE"], [3, "CURSOR_REVIEW_DISABLED"], [4, "REQUIRES_PAID_PLAN"], [5, "CURSOR_IDENTITY_UNAVAILABLE"]], 1);
    class zyt extends $2 {
      constructor(t) {
        super(), this.query = "", this.includeTeamBots = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zyt, t, r);
      }
      static $() {
        return ["SearchOriginReviewPeopleRequest|1 query 9|2 team_id 5?|3 limit 5?|4 include_team_bots 8"];
      }
    }
    class Kyt extends $2 {
      constructor(t) {
        super(), this.login = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kyt, t, r);
      }
      static $() {
        return ["OriginReviewGithubIdentity|1 login 9|2 database_id 9?|3 node_id 9?"];
      }
    }
    class jyt extends $2 {
      constructor(t) {
        super(), this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jyt, t, r);
      }
      static $() {
        return ["OriginReviewPersonRef|1 cursor_user_id 9?|2 display_name 9|3 avatar_url 9?|4 github #0?|5 service_account_id 9?", Kyt];
      }
    }
    class Vyt extends $2 {
      constructor(t) {
        super(), this.people = [], this.exactMatchOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vyt, t, r);
      }
      static $() {
        return ["SearchOriginReviewPeopleResponse|1 people #0*|2 exact_match_only 8", jyt];
      }
    }
    class Hyt extends $2 {
      constructor(t) {
        super(), this.schemaVersion = 0, this.prefsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hyt, t, r);
      }
      static $() {
        return ["OriginReviewPreferences|1 schema_version 5|2 prefs_json 9|3 updated_at #0", a.Timestamp];
      }
    }
    class Wyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wyt, t, r);
      }
      static $() {
        return ["GetOriginReviewPreferencesRequest"];
      }
    }
    class Qyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qyt, t, r);
      }
      static $() {
        return ["GetOriginReviewPreferencesResponse|1 preferences #0?", Hyt];
      }
    }
    class Yyt extends $2 {
      constructor(t) {
        super(), this.schemaVersion = 0, this.prefsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yyt, t, r);
      }
      static $() {
        return ["SetOriginReviewPreferencesRequest|1 schema_version 5|2 prefs_json 9"];
      }
    }
    class Xyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xyt, t, r);
      }
      static $() {
        return ["SetOriginReviewPreferencesResponse|1 preferences #0", Hyt];
      }
    }
    class Zyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zyt, t, r);
      }
      static $() {
        return ["GetUsageLimitPolicyStatusRequest"];
      }
    }
    class twt extends $2 {
      constructor(t) {
        super(), this.modelId = "", this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new twt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new twt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new twt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(twt, t, r);
      }
      static $() {
        return ["AllowedModelSelection|1 model_id 9|2 max_mode 8?|3 parameters #0*", rwt];
      }
    }
    class rwt extends $2 {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rwt, t, r);
      }
      static $() {
        return ["AllowedModelSelection.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    class ewt extends $2 {
      constructor(t) {
        super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.allowedModelSelections = [], this.stage = O4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ewt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ewt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ewt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ewt, t, r);
      }
      static $() {
        return ["GetUsageLimitPolicyStatusResponse|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|24 allowed_model_selections #0*|11 primary_button #1?|25 credit_request_button_hidden 8?|12 stage #2|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?", twt, Ru, O4];
      }
    }
    class nwt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nwt, t, r);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsRequest|1 mid_conversation_model_recommendation_context #0?", swt];
      }
    }
    class swt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new swt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new swt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new swt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(swt, t, r);
      }
      static $() {
        return ["MidConversationModelRecommendationContext|1 current_model #0|2 supports_third_party_usage_nudge 8?|3 model_nudges_enabled 8?", NB];
      }
    }
    class iwt extends $2 {
      constructor(t) {
        super(), this.grantId = "", this.totalCents = a.protoInt64.zero, this.remainingCents = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.allowedModelIds = [], this.allowedModelTags = [], this.grantType = "", this.showInClient = !1, this.allowedClientTypes = [], this.allowedModelSelections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iwt, t, r);
      }
      static $() {
        return ["ActiveCreditGrant|1 grant_id 9|2 total_cents 3|3 remaining_cents 3|4 expires_at_ms 3|5 allowed_model_ids 9*|6 allowed_model_tags 9*|7 grant_type 9|8 slowness_ms 5?|9 source 9?|10 campaign_name 9?|11 show_in_client 8|12 allowed_client_types 9*|13 allowed_model_selections #0*", twt];
      }
    }
    class owt extends $2 {
      constructor(t) {
        super(), this.activeGrants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new owt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new owt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new owt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(owt, t, r);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsResponse|1 usage_limit_policy_status #0|2 active_grants #1*|3 third_party_usage_nudge #2?|4 model_recommendation_nudge #3?", awt, iwt, cwt, uwt];
      }
    }
    class awt extends $2 {
      constructor(t) {
        super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.stage = O4.UNSPECIFIED, this.allowedModelSelections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new awt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new awt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new awt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(awt, t, r);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|11 primary_button #0?|12 stage #1|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?|24 allowed_model_selections #2*|25 secondary_button #0?|26 credit_request_button_hidden 8?", Ru, O4, twt];
      }
    }
    class uwt extends $2 {
      constructor(t) {
        super(), this.nudgeId = "", this.experimentName = "", this.group = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uwt, t, r);
      }
      static $() {
        return ["ModelRecommendationNudge|1 nudge_id 9|2 experiment_name 9|3 group 9|4 source_model #0|5 target_model #0", NB];
      }
    }
    class cwt extends $2 {
      constructor(t) {
        super(), this.experimentName = "", this.group = "", this.threshold = 0, this.cycleId = "", this.targetModel = "", this.label = "", this.ctaLabel = "", this.nudgeId = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cwt, t, r);
      }
      static $() {
        return ["ThirdPartyUsageNudge|1 experiment_name 9|2 group 9|3 threshold 5|4 cycle_id 9|5 target_model 9|6 label 9|7 cta_label 9|8 nudge_id 9|9 description 9"];
      }
    }
    class lwt extends $2 {
      constructor(t) {
        super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lwt, t, r);
      }
      static $() {
        return ["GetCreditGrantsBalanceRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
      }
    }
    class mwt extends $2 {
      constructor(t) {
        super(), this.hasCreditGrants = !1, this.creditBalanceCents = a.protoInt64.zero, this.totalCents = a.protoInt64.zero, this.usedCents = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mwt, t, r);
      }
      static $() {
        return ["GetCreditGrantsBalanceResponse|1 has_credit_grants 8|2 credit_balance_cents 3|3 total_cents 3|4 used_cents 3"];
      }
    }
    class dwt extends $2 {
      constructor(t) {
        super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dwt, t, r);
      }
      static $() {
        return ["GetClientVisibleCreditGrantsRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
      }
    }
    class fwt extends $2 {
      constructor(t) {
        super(), this.grants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fwt, t, r);
      }
      static $() {
        return ["GetClientVisibleCreditGrantsResponse|1 grants #0*", pwt];
      }
    }
    class pwt extends $2 {
      constructor(t) {
        super(), this.remainingCents = a.protoInt64.zero, this.totalCents = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.displayName = "", this.applicableProducts = [], this.appliesToAllProducts = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pwt, t, r);
      }
      static $() {
        return ["ClientVisibleCreditGrant|1 remaining_cents 3|2 total_cents 3|3 expires_at_ms 3|4 display_name 9|5 percent_used 5?|6 applicable_products 9*|7 applies_to_all_products 8"];
      }
    }
    class hwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hwt, t, r);
      }
      static $() {
        return ["GetAdvancedAnalyticsEnabledRequest|1 team_id 5"];
      }
    }
    class gwt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gwt, t, r);
      }
      static $() {
        return ["GetAdvancedAnalyticsEnabledResponse|1 enabled 8"];
      }
    }
    class _wt extends $2 {
      constructor(t) {
        super(), this.usageUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _wt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _wt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _wt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_wt, t, r);
      }
      static $() {
        return ["GetTokenUsageRequest|1 usage_uuid 9"];
      }
    }
    class ywt extends $2 {
      constructor(t) {
        super(), this.inputTokens = 0, this.outputTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ywt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ywt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ywt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ywt, t, r);
      }
      static $() {
        return ["GetTokenUsageResponse|1 input_tokens 5|2 output_tokens 5"];
      }
    }
    class wwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.bedrockIamRole = "", this.region = "", this.modelId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wwt, t, r);
      }
      static $() {
        return ["ValidateBedrockIamRoleRequest|1 team_id 5|2 bedrock_iam_role 9|3 region 9|4 model_id 9"];
      }
    }
    class Jwt extends $2 {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jwt, t, r);
      }
      static $() {
        return ["ValidateBedrockIamRoleResponse|1 success 8|2 error_message 9"];
      }
    }
    class Swt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Swt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Swt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Swt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Swt, t, r);
      }
      static $() {
        return ["DeleteBedrockIamRoleRequest|1 team_id 5"];
      }
    }
    class Bwt extends $2 {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bwt, t, r);
      }
      static $() {
        return ["DeleteBedrockIamRoleResponse|1 success 8|2 error_message 9"];
      }
    }
    class qwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qwt, t, r);
      }
      static $() {
        return ["GetTeamSpendRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 sort_by 9?|5 sort_direction 9?|6 search_term 9?|7 directory_group_id 5?|8 start_date 3?|9 end_date 3?|10 user_id 5?"];
      }
    }
    class bwt extends $2 {
      constructor(t) {
        super(), this.role = O5.UNSPECIFIED, this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bwt, t, r);
      }
      static $() {
        return ["TeamRoleCount|1 role #0|2 count 5", O5];
      }
    }
    class vwt extends $2 {
      constructor(t) {
        super(), this.teamMemberSpend = [], this.subscriptionCycleStart = a.protoInt64.zero, this.totalMembers = 0, this.totalPages = 0, this.totalByRole = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vwt, t, r);
      }
      static $() {
        return ["GetTeamSpendResponse|1 team_member_spend #0*|2 subscription_cycle_start 3|3 total_members 5|4 total_pages 5|5 total_by_role #1*|6 next_cycle_start 3?|7 pooled_limit_dollars 5?|8 limited_user_count 5?|9 max_user_spend_cents 5?|10 subscription_limited_users 5?|11 has_any_spend_limit_overrides 8?|12 has_any_free_usage 8?|13 self_serve_tiered_pricing_enabled 8?|14 merged_seat_rail 8?|15 unified_included_usage 8?|16 included_usage_resets_at 3?|17 on_demand_usage_unavailable 8?", kwt, bwt];
      }
    }
    class kwt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.spendCents = 0, this.fastPremiumRequests = 0, this.name = "", this.email = "", this.role = O5.UNSPECIFIED, this.hardLimitOverrideDollars = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kwt, t, r);
      }
      static $() {
        return ["GetTeamSpendResponse.TeamMemberSpend|1 user_id 5|2 spend_cents 5|3 fast_premium_requests 5|4 name 9|5 email 9|6 role #0|7 hard_limit_override_dollars 5|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 monthly_limit_dollars 5?|11 removed_at 3?|12 effective_per_user_limit_dollars 5?|13 profile_picture_url 9?|14 billing_tier #1?|15 auto_percent_used 1?|16 api_percent_used 1?|17 total_percent_used 1?|18 usage_promo_expires_at 3?|19 first_party_models_additional_budget_dollars 5?|20 first_party_models_additional_budget_unlimited 8?|21 merged_seat_tier #2?|22 included_percent_used 1?", O5, N5, M5];
      }
    }
    class Pwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pwt, t, r);
      }
      static $() {
        return ["GetTeamSeatUpgradeRecommendationsRequest|1 team_id 5"];
      }
    }
    class Iwt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.name = "", this.email = "", this.role = O5.UNSPECIFIED, this.billingTier = N5.UNSPECIFIED, this.previousCycleSavings = !1, this.currentCyclePacing = !1, this.poolDriver = N4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iwt, t, r);
      }
      static $() {
        return ["SeatUpgradeRecommendation|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 previous_cycle_savings 8|8 current_cycle_pacing 8|9 pool_driver #2|10 previous_cycle_savings_cents 5?|11 projected_current_cycle_savings_cents 5?", O5, N5, N4];
      }
    }
    class Twt extends $2 {
      constructor(t) {
        super(), this.recommendations = [], this.enabled = !1, this.totalMonthlySavingsCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Twt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Twt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Twt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Twt, t, r);
      }
      static $() {
        return ["GetTeamSeatUpgradeRecommendationsResponse|1 recommendations #0*|2 enabled 8|3 total_monthly_savings_cents 5", Iwt];
      }
    }
    class xwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xwt, t, r);
      }
      static $() {
        return ["GetPendingSeatTierUpgradeRequestsRequest|1 team_id 5"];
      }
    }
    class Ewt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.name = "", this.email = "", this.role = O5.UNSPECIFIED, this.billingTier = N5.UNSPECIFIED, this.requestedAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ewt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ewt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ewt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ewt, t, r);
      }
      static $() {
        return ["PendingSeatTierUpgradeRequest|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 requested_at 9", O5, N5];
      }
    }
    class Rwt extends $2 {
      constructor(t) {
        super(), this.requests = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rwt, t, r);
      }
      static $() {
        return ["GetPendingSeatTierUpgradeRequestsResponse|1 requests #0*", Ewt];
      }
    }
    class Cwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cwt, t, r);
      }
      static $() {
        return ["GetTeamSeatCapacityRequest|1 team_id 5"];
      }
    }