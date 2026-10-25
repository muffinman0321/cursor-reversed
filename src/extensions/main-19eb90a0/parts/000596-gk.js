class gk extends T {
        constructor(e) {
          super(), this.obfuscatedAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gk, e, t);
        }
        static $() {
          return ["GetGooglePlayBillingAccountIdResponse|1 obfuscated_account_id 9"];
        }
      }
      class yk extends T {
        constructor(e) {
          super(), this.googlePurchaseTokens = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yk, e, t);
        }
        static $() {
          return ["RestoreCommerceStorePurchasesRequest|1 google_purchase_tokens 9*"];
        }
      }
      class wk extends T {
        constructor(e) {
          super(), this.googlePurchaseToken = "", this.outcome = St.UNSPECIFIED, this.errorCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wk, e, t);
        }
        static $() {
          return ["RestoredCommerceStorePurchase|1 google_purchase_token 9|2 outcome #0|3 error_code 9", St];
        }
      }
      class vk extends T {
        constructor(e) {
          super(), this.purchases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vk, e, t);
        }
        static $() {
          return ["RestoreCommerceStorePurchasesResponse|1 purchases #0*", wk];
        }
      }
      class _k extends T {
        constructor(e) {
          super(), this.purchaseToken = "", this.clientState = kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_k, e, t);
        }
        static $() {
          return ["GooglePlayPurchaseTokenInventoryItem|1 purchase_token 9|2 product_id 9?|3 client_state #0", kt];
        }
      }
      class bk extends T {
        constructor(e) {
          super(), this.packageName = "", this.items = [], this.trigger = It.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bk, e, t);
        }
        static $() {
          return ["InventoryGooglePlayPurchaseTokensRequest|1 package_name 9|2 items #0*|3 trigger #1", _k, It];
        }
      }
      class Sk extends T {
        constructor(e) {
          super(), this.submittedCount = 0, this.retainedCount = 0, this.rejectedCount = 0, this.unavailableCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sk, e, t);
        }
        static $() {
          return ["InventoryGooglePlayPurchaseTokensResponse|1 submitted_count 13|2 retained_count 13|3 rejected_count 13|4 unavailable_count 13"];
        }
      }
      class kk extends T {
        constructor(e) {
          super(), this.packageName = "", this.purchaseToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kk, e, t);
        }
        static $() {
          return ["InspectGooglePlaySubscriptionInternalRequest|1 package_name 9|2 purchase_token 9"];
        }
      }
      class Ik extends T {
        constructor(e) {
          super(), this.subscriptionJson = "", this.ownerMismatch = !1, this.orderLookupStatus = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ik().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ik().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ik().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ik, e, t);
        }
        static $() {
          return ["InspectGooglePlaySubscriptionInternalResponse|1 subscription_json 9|2 token_owner #0?|3 binding_owner #0?|4 ledger_subscription #1?|5 owner_mismatch 8|6 order_json 9?|7 order_lookup_status 9", Ck, Tk];
        }
      }
      class xk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xk, e, t);
        }
        static $() {
          return ["InspectGooglePlayTransactionsInternalRequest|1 user_id 3?|2 order_id 9?"];
        }
      }
      class Ek extends T {
        constructor(e) {
          super(), this.diagnosticsJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ek().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ek().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ek().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ek, e, t);
        }
        static $() {
          return ["InspectGooglePlayTransactionsInternalResponse|1 diagnostics_json 9"];
        }
      }
      class Ck extends T {
        constructor(e) {
          super(), this.userId = n.protoInt64.zero, this.authId = "", this.email = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ck().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ck().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ck().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ck, e, t);
        }
        static $() {
          return ["GooglePlayInspectedCursorAccount|1 user_id 3|2 auth_id 9|3 email 9"];
        }
      }
      class Tk extends T {
        constructor(e) {
          super(), this.userId = n.protoInt64.zero, this.status = "", this.tier = "", this.productId = "", this.startedAtMs = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.autoRenewEnabled = !1, this.acknowledgementState = "", this.lastVerifiedAtMs = n.protoInt64.zero, this.purchaseTokenHash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tk, e, t);
        }
        static $() {
          return ["GooglePlayInspectedLedgerSubscription|1 user_id 3|2 status 9|3 tier 9|4 product_id 9|5 base_plan_id 9?|6 pending_product_id 9?|7 pending_tier 9?|8 started_at_ms 3|9 expires_at_ms 3|10 auto_renew_enabled 8|11 acknowledgement_state 9|12 acknowledged_at_ms 3?|13 last_verified_at_ms 3|14 purchase_token_hash 9|15 linked_purchase_token_hash 9?"];
        }
      }
      class Pk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pk, e, t);
        }
        static $() {
          return ["GetCursorReviewEntitlementRequest"];
        }
      }
      class Ak extends T {
        constructor(e) {
          super(), this.subject = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ak().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ak().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ak().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ak, e, t);
        }
        static $() {
          return ["CursorReviewEntitlementScope|1 team_id 5 subject|2 cursor_user_id 9 subject"];
        }
      }
      class Jk extends T {
        constructor(e) {
          super(), this.eligibleForCursorReview = !1, this.billingContext = Rk.UNSPECIFIED, this.reason = Bk.UNSPECIFIED, this.eligibleForOriginReview = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jk, e, t);
        }
        static $() {
          return ["GetCursorReviewEntitlementResponse|1 eligible_for_cursor_review 8|3 billing_context #0|4 reason #1|5 team_id 5?|7 scope #2?|8 eligible_for_origin_review 8", Rk, Bk, Ak];
        }
      }
      var Rk = (0, d.QT)(n.proto3, C, "GetCursorReviewEntitlementResponse.BillingContext", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM"], [3, "ENTERPRISE"]], 1),
        Bk = (0, d.QT)(n.proto3, C, "GetCursorReviewEntitlementResponse.Reason", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REQUIRES_TEAM_OR_ENTERPRISE"], [3, "CURSOR_REVIEW_DISABLED"], [4, "REQUIRES_PAID_PLAN"], [5, "CURSOR_IDENTITY_UNAVAILABLE"]], 1);
      class Mk extends T {
        constructor(e) {
          super(), this.query = "", this.includeTeamBots = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mk, e, t);
        }
        static $() {
          return ["SearchOriginReviewPeopleRequest|1 query 9|2 team_id 5?|3 limit 5?|4 include_team_bots 8"];
        }
      }
      class qk extends T {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qk, e, t);
        }
        static $() {
          return ["OriginReviewGithubIdentity|1 login 9|2 database_id 9?|3 node_id 9?"];
        }
      }
      class Ok extends T {
        constructor(e) {
          super(), this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ok().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ok().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ok().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ok, e, t);
        }
        static $() {
          return ["OriginReviewPersonRef|1 cursor_user_id 9?|2 display_name 9|3 avatar_url 9?|4 github #0?|5 service_account_id 9?", qk];
        }
      }
      class Dk extends T {
        constructor(e) {
          super(), this.people = [], this.exactMatchOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dk, e, t);
        }
        static $() {
          return ["SearchOriginReviewPeopleResponse|1 people #0*|2 exact_match_only 8", Ok];
        }
      }
      class Nk extends T {
        constructor(e) {
          super(), this.schemaVersion = 0, this.prefsJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nk, e, t);
        }
        static $() {
          return ["OriginReviewPreferences|1 schema_version 5|2 prefs_json 9|3 updated_at #0", n.Timestamp];
        }
      }
      class Uk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uk, e, t);
        }
        static $() {
          return ["GetOriginReviewPreferencesRequest"];
        }
      }
      class Fk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fk, e, t);
        }
        static $() {
          return ["GetOriginReviewPreferencesResponse|1 preferences #0?", Nk];
        }
      }
      class $k extends T {
        constructor(e) {
          super(), this.schemaVersion = 0, this.prefsJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($k, e, t);
        }
        static $() {
          return ["SetOriginReviewPreferencesRequest|1 schema_version 5|2 prefs_json 9"];
        }
      }
      class Lk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lk, e, t);
        }
        static $() {
          return ["SetOriginReviewPreferencesResponse|1 preferences #0", Nk];
        }
      }
      class jk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jk, e, t);
        }
        static $() {
          return ["GetUsageLimitPolicyStatusRequest"];
        }
      }
      class Gk extends T {
        constructor(e) {
          super(), this.modelId = "", this.parameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gk, e, t);
        }
        static $() {
          return ["AllowedModelSelection|1 model_id 9|2 max_mode 8?|3 parameters #0*", zk];
        }
      }
      class zk extends T {
        constructor(e) {
          super(), this.id = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zk, e, t);
        }
        static $() {
          return ["AllowedModelSelection.ModelParameterValue|1 id 9|2 value 9"];
        }
      }
      class Hk extends T {
        constructor(e) {
          super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.allowedModelSelections = [], this.stage = xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hk, e, t);
        }
        static $() {
          return ["GetUsageLimitPolicyStatusResponse|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|24 allowed_model_selections #0*|11 primary_button #1?|25 credit_request_button_hidden 8?|12 stage #2|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?", Gk, u.Bo, xt];
        }
      }
      class Wk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wk, e, t);
        }
        static $() {
          return ["GetUsageLimitStatusAndActiveGrantsRequest|1 mid_conversation_model_recommendation_context #0?", Kk];
        }
      }
      class Kk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kk, e, t);
        }
        static $() {
          return ["MidConversationModelRecommendationContext|1 current_model #0|2 supports_third_party_usage_nudge 8?|3 model_nudges_enabled 8?", b.G4];
        }
      }
      class Vk extends T {
        constructor(e) {
          super(), this.grantId = "", this.totalCents = n.protoInt64.zero, this.remainingCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.allowedModelIds = [], this.allowedModelTags = [], this.grantType = "", this.showInClient = !1, this.allowedClientTypes = [], this.allowedModelSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vk, e, t);
        }
        static $() {
          return ["ActiveCreditGrant|1 grant_id 9|2 total_cents 3|3 remaining_cents 3|4 expires_at_ms 3|5 allowed_model_ids 9*|6 allowed_model_tags 9*|7 grant_type 9|8 slowness_ms 5?|9 source 9?|10 campaign_name 9?|11 show_in_client 8|12 allowed_client_types 9*|13 allowed_model_selections #0*", Gk];
        }
      }
      class Yk extends T {
        constructor(e) {
          super(), this.activeGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yk, e, t);
        }
        static $() {
          return ["GetUsageLimitStatusAndActiveGrantsResponse|1 usage_limit_policy_status #0|2 active_grants #1*|3 third_party_usage_nudge #2?|4 model_recommendation_nudge #3?", Zk, Vk, Xk, Qk];
        }
      }
      class Zk extends T {
        constructor(e) {
          super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.stage = xt.UNSPECIFIED, this.allowedModelSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zk, e, t);
        }
        static $() {
          return ["GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|11 primary_button #0?|12 stage #1|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?|24 allowed_model_selections #2*|25 secondary_button #0?|26 credit_request_button_hidden 8?", u.Bo, xt, Gk];
        }
      }
      class Qk extends T {
        constructor(e) {
          super(), this.nudgeId = "", this.experimentName = "", this.group = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qk, e, t);
        }
        static $() {
          return ["ModelRecommendationNudge|1 nudge_id 9|2 experiment_name 9|3 group 9|4 source_model #0|5 target_model #0", b.G4];
        }
      }
      class Xk extends T {
        constructor(e) {
          super(), this.experimentName = "", this.group = "", this.threshold = 0, this.cycleId = "", this.targetModel = "", this.label = "", this.ctaLabel = "", this.nudgeId = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xk, e, t);
        }
        static $() {
          return ["ThirdPartyUsageNudge|1 experiment_name 9|2 group 9|3 threshold 5|4 cycle_id 9|5 target_model 9|6 label 9|7 cta_label 9|8 nudge_id 9|9 description 9"];
        }
      }
      class eI extends T {
        constructor(e) {
          super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eI, e, t);
        }
        static $() {
          return ["GetCreditGrantsBalanceRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
        }
      }
      class tI extends T {
        constructor(e) {
          super(), this.hasCreditGrants = !1, this.creditBalanceCents = n.protoInt64.zero, this.totalCents = n.protoInt64.zero, this.usedCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tI, e, t);
        }
        static $() {
          return ["GetCreditGrantsBalanceResponse|1 has_credit_grants 8|2 credit_balance_cents 3|3 total_cents 3|4 used_cents 3"];
        }
      }
      class rI extends T {
        constructor(e) {
          super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rI, e, t);
        }
        static $() {
          return ["GetClientVisibleCreditGrantsRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
        }
      }
      class nI extends T {
        constructor(e) {
          super(), this.grants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nI, e, t);
        }
        static $() {
          return ["GetClientVisibleCreditGrantsResponse|1 grants #0*", sI];
        }
      }
      class sI extends T {
        constructor(e) {
          super(), this.remainingCents = n.protoInt64.zero, this.totalCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.displayName = "", this.applicableProducts = [], this.appliesToAllProducts = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sI, e, t);
        }
        static $() {
          return ["ClientVisibleCreditGrant|1 remaining_cents 3|2 total_cents 3|3 expires_at_ms 3|4 display_name 9|5 percent_used 5?|6 applicable_products 9*|7 applies_to_all_products 8"];
        }
      }
      class oI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oI, e, t);
        }
        static $() {
          return ["GetAdvancedAnalyticsEnabledRequest|1 team_id 5"];
        }
      }
      class iI extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iI, e, t);
        }
        static $() {
          return ["GetAdvancedAnalyticsEnabledResponse|1 enabled 8"];
        }
      }
      class aI extends T {
        constructor(e) {
          super(), this.usageUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aI, e, t);
        }
        static $() {
          return ["GetTokenUsageRequest|1 usage_uuid 9"];
        }
      }
      class cI extends T {
        constructor(e) {
          super(), this.inputTokens = 0, this.outputTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cI, e, t);
        }
        static $() {
          return ["GetTokenUsageResponse|1 input_tokens 5|2 output_tokens 5"];
        }
      }
      class lI extends T {
        constructor(e) {
          super(), this.teamId = 0, this.bedrockIamRole = "", this.region = "", this.modelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lI, e, t);
        }
        static $() {
          return ["ValidateBedrockIamRoleRequest|1 team_id 5|2 bedrock_iam_role 9|3 region 9|4 model_id 9"];
        }
      }
      class uI extends T {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uI, e, t);
        }
        static $() {
          return ["ValidateBedrockIamRoleResponse|1 success 8|2 error_message 9"];
        }
      }
      class dI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dI, e, t);
        }
        static $() {
          return ["DeleteBedrockIamRoleRequest|1 team_id 5"];
        }
      }
      class pI extends T {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pI, e, t);
        }
        static $() {
          return ["DeleteBedrockIamRoleResponse|1 success 8|2 error_message 9"];
        }
      }
      class mI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mI, e, t);
        }
        static $() {
          return ["GetTeamSpendRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 sort_by 9?|5 sort_direction 9?|6 search_term 9?|7 directory_group_id 5?|8 start_date 3?|9 end_date 3?|10 user_id 5?"];
        }
      }