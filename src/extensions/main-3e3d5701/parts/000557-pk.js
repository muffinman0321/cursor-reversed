class pk extends R {
        constructor(e) {
          super(), this.tier = "", this.name = "", this.includedAmountCents = 0, this.price = "", this.description = "", this.includedUsagePeriod = lk.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pk, e, t);
        }
        static $() {
          return ["GetPlanInfoResponse.NextUpgrade|1 tier 9|2 name 9|3 included_amount_cents 5|4 price 9|5 description 9|6 dashboard_action #0?|7 included_usage_period #1", p.bV, lk];
        }
      }
      class mk extends R {
        constructor(e) {
          super(), this.signedTransactionJws = "", this.productId = "", this.appAccountToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mk, e, t);
        }
        static $() {
          return ["VerifyAppleTransactionRequest|1 signed_transaction_jws 9|2 product_id 9|3 app_account_token 9|4 verification_provenance #0?", xt];
        }
      }
      class hk extends R {
        constructor(e) {
          super(), this.tier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hk, e, t);
        }
        static $() {
          return ["VerifyAppleTransactionResponse|1 tier 9"];
        }
      }
      class fk extends R {
        constructor(e) {
          super(), this.purchaseToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fk, e, t);
        }
        static $() {
          return ["VerifyGooglePlayPurchaseRequest|1 purchase_token 9|2 product_id 9?|3 client_obfuscated_account_id 9?|4 verification_provenance #0?", xt];
        }
      }
      class gk extends R {
        constructor(e) {
          super(), this.tier = "", n.proto3.util.initPartial(e, this);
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
          return ["VerifyGooglePlayPurchaseResponse|1 tier 9|2 pending_tier 9?|3 pending_tier_starts_at_ms 3?"];
        }
      }
      class yk extends R {
        constructor(e) {
          super(), this.purpose = wk.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GetGooglePlayBillingAccountIdRequest|1 product_id 9?|2 purpose #0", wk];
        }
      }
      var wk = (0, i.QT)(n.proto3, A, "GetGooglePlayBillingAccountIdRequest.Purpose", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "COMMERCE"]], 1);
      class vk extends R {
        constructor(e) {
          super(), this.obfuscatedAccountId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetGooglePlayBillingAccountIdResponse|1 obfuscated_account_id 9"];
        }
      }
      class _k extends R {
        constructor(e) {
          super(), this.googlePurchaseTokens = [], n.proto3.util.initPartial(e, this);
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
          return ["RestoreCommerceStorePurchasesRequest|1 google_purchase_tokens 9*"];
        }
      }
      class bk extends R {
        constructor(e) {
          super(), this.googlePurchaseToken = "", this.outcome = Et.UNSPECIFIED, this.errorCode = "", n.proto3.util.initPartial(e, this);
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
          return ["RestoredCommerceStorePurchase|1 google_purchase_token 9|2 outcome #0|3 error_code 9", Et];
        }
      }
      class Sk extends R {
        constructor(e) {
          super(), this.purchases = [], n.proto3.util.initPartial(e, this);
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
          return ["RestoreCommerceStorePurchasesResponse|1 purchases #0*", bk];
        }
      }
      class kk extends R {
        constructor(e) {
          super(), this.purchaseToken = "", this.clientState = It.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GooglePlayPurchaseTokenInventoryItem|1 purchase_token 9|2 product_id 9?|3 client_state #0", It];
        }
      }
      class xk extends R {
        constructor(e) {
          super(), this.packageName = "", this.items = [], this.trigger = Tt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["InventoryGooglePlayPurchaseTokensRequest|1 package_name 9|2 items #0*|3 trigger #1", kk, Tt];
        }
      }
      class Ek extends R {
        constructor(e) {
          super(), this.submittedCount = 0, this.retainedCount = 0, this.rejectedCount = 0, this.unavailableCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["InventoryGooglePlayPurchaseTokensResponse|1 submitted_count 13|2 retained_count 13|3 rejected_count 13|4 unavailable_count 13"];
        }
      }
      class Ik extends R {
        constructor(e) {
          super(), this.packageName = "", this.purchaseToken = "", n.proto3.util.initPartial(e, this);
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
          return ["InspectGooglePlaySubscriptionInternalRequest|1 package_name 9|2 purchase_token 9"];
        }
      }
      class Tk extends R {
        constructor(e) {
          super(), this.subscriptionJson = "", this.ownerMismatch = !1, this.orderLookupStatus = "", n.proto3.util.initPartial(e, this);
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
          return ["InspectGooglePlaySubscriptionInternalResponse|1 subscription_json 9|2 token_owner #0?|3 binding_owner #0?|4 ledger_subscription #1?|5 owner_mismatch 8|6 order_json 9?|7 order_lookup_status 9", Ak, Rk];
        }
      }
      class Ck extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["InspectGooglePlayTransactionsInternalRequest|1 user_id 3?|2 order_id 9?"];
        }
      }
      class Pk extends R {
        constructor(e) {
          super(), this.diagnosticsJson = "", n.proto3.util.initPartial(e, this);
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
          return ["InspectGooglePlayTransactionsInternalResponse|1 diagnostics_json 9"];
        }
      }
      class Ak extends R {
        constructor(e) {
          super(), this.userId = n.protoInt64.zero, this.authId = "", this.email = "", n.proto3.util.initPartial(e, this);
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
          return ["GooglePlayInspectedCursorAccount|1 user_id 3|2 auth_id 9|3 email 9"];
        }
      }
      class Rk extends R {
        constructor(e) {
          super(), this.userId = n.protoInt64.zero, this.status = "", this.tier = "", this.productId = "", this.startedAtMs = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.autoRenewEnabled = !1, this.acknowledgementState = "", this.lastVerifiedAtMs = n.protoInt64.zero, this.purchaseTokenHash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rk, e, t);
        }
        static $() {
          return ["GooglePlayInspectedLedgerSubscription|1 user_id 3|2 status 9|3 tier 9|4 product_id 9|5 base_plan_id 9?|6 pending_product_id 9?|7 pending_tier 9?|8 started_at_ms 3|9 expires_at_ms 3|10 auto_renew_enabled 8|11 acknowledgement_state 9|12 acknowledged_at_ms 3?|13 last_verified_at_ms 3|14 purchase_token_hash 9|15 linked_purchase_token_hash 9?"];
        }
      }
      class Mk extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetCursorReviewEntitlementRequest"];
        }
      }
      class Jk extends R {
        constructor(e) {
          super(), this.subject = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["CursorReviewEntitlementScope|1 team_id 5 subject|2 cursor_user_id 9 subject"];
        }
      }
      class Ok extends R {
        constructor(e) {
          super(), this.eligibleForCursorReview = !1, this.billingContext = Bk.UNSPECIFIED, this.reason = Dk.UNSPECIFIED, this.eligibleForOriginReview = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetCursorReviewEntitlementResponse|1 eligible_for_cursor_review 8|3 billing_context #0|4 reason #1|5 team_id 5?|7 scope #2?|8 eligible_for_origin_review 8", Bk, Dk, Jk];
        }
      }
      var Bk = (0, i.QT)(n.proto3, A, "GetCursorReviewEntitlementResponse.BillingContext", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM"], [3, "ENTERPRISE"]], 1),
        Dk = (0, i.QT)(n.proto3, A, "GetCursorReviewEntitlementResponse.Reason", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REQUIRES_TEAM_OR_ENTERPRISE"], [3, "CURSOR_REVIEW_DISABLED"], [4, "REQUIRES_PAID_PLAN"], [5, "CURSOR_IDENTITY_UNAVAILABLE"]], 1);
      class qk extends R {
        constructor(e) {
          super(), this.query = "", this.includeTeamBots = !1, n.proto3.util.initPartial(e, this);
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
          return ["SearchOriginReviewPeopleRequest|1 query 9|2 team_id 5?|3 limit 5?|4 include_team_bots 8"];
        }
      }
      class Nk extends R {
        constructor(e) {
          super(), this.login = "", n.proto3.util.initPartial(e, this);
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
          return ["OriginReviewGithubIdentity|1 login 9|2 database_id 9?|3 node_id 9?"];
        }
      }
      class Fk extends R {
        constructor(e) {
          super(), this.displayName = "", n.proto3.util.initPartial(e, this);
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
          return ["OriginReviewPersonRef|1 cursor_user_id 9?|2 display_name 9|3 avatar_url 9?|4 github #0?|5 service_account_id 9?", Nk];
        }
      }
      class Uk extends R {
        constructor(e) {
          super(), this.people = [], this.exactMatchOnly = !1, n.proto3.util.initPartial(e, this);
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
          return ["SearchOriginReviewPeopleResponse|1 people #0*|2 exact_match_only 8", Fk];
        }
      }
      class Lk extends R {
        constructor(e) {
          super(), this.schemaVersion = 0, this.prefsJson = "", n.proto3.util.initPartial(e, this);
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
          return ["OriginReviewPreferences|1 schema_version 5|2 prefs_json 9|3 updated_at #0", n.Timestamp];
        }
      }
      class $k extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetOriginReviewPreferencesRequest"];
        }
      }
      class jk extends R {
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
          return ["GetOriginReviewPreferencesResponse|1 preferences #0?", Lk];
        }
      }
      class Gk extends R {
        constructor(e) {
          super(), this.schemaVersion = 0, this.prefsJson = "", n.proto3.util.initPartial(e, this);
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
          return ["SetOriginReviewPreferencesRequest|1 schema_version 5|2 prefs_json 9"];
        }
      }
      class zk extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SetOriginReviewPreferencesResponse|1 preferences #0", Lk];
        }
      }
      class Wk extends R {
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
          return ["GetUsageLimitPolicyStatusRequest"];
        }
      }
      class Hk extends R {
        constructor(e) {
          super(), this.modelId = "", this.parameters = [], n.proto3.util.initPartial(e, this);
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
          return ["AllowedModelSelection|1 model_id 9|2 max_mode 8?|3 parameters #0*", Kk];
        }
      }
      class Kk extends R {
        constructor(e) {
          super(), this.id = "", this.value = "", n.proto3.util.initPartial(e, this);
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
          return ["AllowedModelSelection.ModelParameterValue|1 id 9|2 value 9"];
        }
      }
      class Vk extends R {
        constructor(e) {
          super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.allowedModelSelections = [], this.stage = Ct.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GetUsageLimitPolicyStatusResponse|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|24 allowed_model_selections #0*|11 primary_button #1?|25 credit_request_button_hidden 8?|12 stage #2|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?", Hk, p.Bo, Ct];
        }
      }
      class Yk extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetUsageLimitStatusAndActiveGrantsRequest|1 mid_conversation_model_recommendation_context #0?", Qk];
        }
      }
      class Qk extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["MidConversationModelRecommendationContext|1 current_model #0|2 supports_third_party_usage_nudge 8?|3 model_nudges_enabled 8?", x.G4];
        }
      }
      class Xk extends R {
        constructor(e) {
          super(), this.grantId = "", this.totalCents = n.protoInt64.zero, this.remainingCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.allowedModelIds = [], this.allowedModelTags = [], this.grantType = "", this.showInClient = !1, this.allowedClientTypes = [], this.allowedModelSelections = [], n.proto3.util.initPartial(e, this);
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
          return ["ActiveCreditGrant|1 grant_id 9|2 total_cents 3|3 remaining_cents 3|4 expires_at_ms 3|5 allowed_model_ids 9*|6 allowed_model_tags 9*|7 grant_type 9|8 slowness_ms 5?|9 source 9?|10 campaign_name 9?|11 show_in_client 8|12 allowed_client_types 9*|13 allowed_model_selections #0*", Hk];
        }
      }
      class Zk extends R {
        constructor(e) {
          super(), this.activeGrants = [], n.proto3.util.initPartial(e, this);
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
          return ["GetUsageLimitStatusAndActiveGrantsResponse|1 usage_limit_policy_status #0|2 active_grants #1*|3 third_party_usage_nudge #2?|4 model_recommendation_nudge #3?", ex, Xk, rx, tx];
        }
      }
      class ex extends R {
        constructor(e) {
          super(), this.isInSlowPool = !1, this.features = {}, this.canConfigureSpendLimit = !1, this.hasPendingRequest = !1, this.allowedModelIds = [], this.allowedModelTags = [], this.stage = Ct.UNSPECIFIED, this.allowedModelSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ex().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ex().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ex().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ex, e, t);
        }
        static $() {
          return ["GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|11 primary_button #0?|12 stage #1|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?|24 allowed_model_selections #2*|25 secondary_button #0?|26 credit_request_button_hidden 8?", p.Bo, Ct, Hk];
        }
      }
      class tx extends R {
        constructor(e) {
          super(), this.nudgeId = "", this.experimentName = "", this.group = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tx, e, t);
        }
        static $() {
          return ["ModelRecommendationNudge|1 nudge_id 9|2 experiment_name 9|3 group 9|4 source_model #0|5 target_model #0", x.G4];
        }
      }
      class rx extends R {
        constructor(e) {
          super(), this.experimentName = "", this.group = "", this.threshold = 0, this.cycleId = "", this.targetModel = "", this.label = "", this.ctaLabel = "", this.nudgeId = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rx, e, t);
        }
        static $() {
          return ["ThirdPartyUsageNudge|1 experiment_name 9|2 group 9|3 threshold 5|4 cycle_id 9|5 target_model 9|6 label 9|7 cta_label 9|8 nudge_id 9|9 description 9"];
        }
      }
      class nx extends R {
        constructor(e) {
          super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nx, e, t);
        }
        static $() {
          return ["GetCreditGrantsBalanceRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
        }
      }
      class sx extends R {
        constructor(e) {
          super(), this.hasCreditGrants = !1, this.creditBalanceCents = n.protoInt64.zero, this.totalCents = n.protoInt64.zero, this.usedCents = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sx, e, t);
        }
        static $() {
          return ["GetCreditGrantsBalanceResponse|1 has_credit_grants 8|2 credit_balance_cents 3|3 total_cents 3|4 used_cents 3"];
        }
      }
      class ox extends R {
        constructor(e) {
          super(), this.includeAllProducts = !1, this.includePersonalTeam = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ox().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ox().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ox().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ox, e, t);
        }
        static $() {
          return ["GetClientVisibleCreditGrantsRequest|1 team_id 5?|2 include_all_products 8|3 include_personal_team 8"];
        }
      }
      class ix extends R {
        constructor(e) {
          super(), this.grants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ix().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ix().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ix().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ix, e, t);
        }
        static $() {
          return ["GetClientVisibleCreditGrantsResponse|1 grants #0*", ax];
        }
      }
      class ax extends R {
        constructor(e) {
          super(), this.remainingCents = n.protoInt64.zero, this.totalCents = n.protoInt64.zero, this.expiresAtMs = n.protoInt64.zero, this.displayName = "", this.applicableProducts = [], this.appliesToAllProducts = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ax().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ax().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ax().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ax, e, t);
        }
        static $() {
          return ["ClientVisibleCreditGrant|1 remaining_cents 3|2 total_cents 3|3 expires_at_ms 3|4 display_name 9|5 percent_used 5?|6 applicable_products 9*|7 applies_to_all_products 8"];
        }
      }
      class cx extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cx, e, t);
        }
        static $() {
          return ["GetAdvancedAnalyticsEnabledRequest|1 team_id 5"];
        }
      }
      class lx extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lx, e, t);
        }
        static $() {
          return ["GetAdvancedAnalyticsEnabledResponse|1 enabled 8"];
        }
      }
      class ux extends R {
        constructor(e) {
          super(), this.usageUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ux().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ux().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ux().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ux, e, t);
        }
        static $() {
          return ["GetTokenUsageRequest|1 usage_uuid 9"];
        }
      }