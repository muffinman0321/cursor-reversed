RestoredCommerceStorePurchase = class _RestoredCommerceStorePurchase extends __protoMessage3116 {
      constructor(data) {
        super();
        this.googlePurchaseToken = "";
        this.outcome = RestoreCommerceStorePurchaseOutcome.UNSPECIFIED;
        this.errorCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RestoredCommerceStorePurchase().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RestoredCommerceStorePurchase().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RestoredCommerceStorePurchase().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoredCommerceStorePurchase, a, b2);
      }
      static $() {
        return ["RestoredCommerceStorePurchase|1 google_purchase_token 9|2 outcome #0|3 error_code 9", RestoreCommerceStorePurchaseOutcome];
      }
    };
    RestoreCommerceStorePurchasesResponse = class _RestoreCommerceStorePurchasesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purchases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RestoreCommerceStorePurchasesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RestoreCommerceStorePurchasesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RestoreCommerceStorePurchasesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreCommerceStorePurchasesResponse, a, b2);
      }
      static $() {
        return ["RestoreCommerceStorePurchasesResponse|1 purchases #0*", RestoredCommerceStorePurchase];
      }
    };
    GooglePlayPurchaseTokenInventoryItem = class _GooglePlayPurchaseTokenInventoryItem extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purchaseToken = "";
        this.clientState = GooglePlayInventoryClientState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GooglePlayPurchaseTokenInventoryItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GooglePlayPurchaseTokenInventoryItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GooglePlayPurchaseTokenInventoryItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GooglePlayPurchaseTokenInventoryItem, a, b2);
      }
      static $() {
        return ["GooglePlayPurchaseTokenInventoryItem|1 purchase_token 9|2 product_id 9?|3 client_state #0", GooglePlayInventoryClientState];
      }
    };
    InventoryGooglePlayPurchaseTokensRequest = class _InventoryGooglePlayPurchaseTokensRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.packageName = "";
        this.items = [];
        this.trigger = GooglePlayInventoryTrigger.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InventoryGooglePlayPurchaseTokensRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InventoryGooglePlayPurchaseTokensRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InventoryGooglePlayPurchaseTokensRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InventoryGooglePlayPurchaseTokensRequest, a, b2);
      }
      static $() {
        return ["InventoryGooglePlayPurchaseTokensRequest|1 package_name 9|2 items #0*|3 trigger #1", GooglePlayPurchaseTokenInventoryItem, GooglePlayInventoryTrigger];
      }
    };
    InventoryGooglePlayPurchaseTokensResponse = class _InventoryGooglePlayPurchaseTokensResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.submittedCount = 0;
        this.retainedCount = 0;
        this.rejectedCount = 0;
        this.unavailableCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InventoryGooglePlayPurchaseTokensResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InventoryGooglePlayPurchaseTokensResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InventoryGooglePlayPurchaseTokensResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InventoryGooglePlayPurchaseTokensResponse, a, b2);
      }
      static $() {
        return ["InventoryGooglePlayPurchaseTokensResponse|1 submitted_count 13|2 retained_count 13|3 rejected_count 13|4 unavailable_count 13"];
      }
    };
    InspectGooglePlaySubscriptionInternalRequest = class _InspectGooglePlaySubscriptionInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.packageName = "";
        this.purchaseToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InspectGooglePlaySubscriptionInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InspectGooglePlaySubscriptionInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InspectGooglePlaySubscriptionInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InspectGooglePlaySubscriptionInternalRequest, a, b2);
      }
      static $() {
        return ["InspectGooglePlaySubscriptionInternalRequest|1 package_name 9|2 purchase_token 9"];
      }
    };
    InspectGooglePlaySubscriptionInternalResponse = class _InspectGooglePlaySubscriptionInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.subscriptionJson = "";
        this.ownerMismatch = false;
        this.orderLookupStatus = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InspectGooglePlaySubscriptionInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InspectGooglePlaySubscriptionInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InspectGooglePlaySubscriptionInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InspectGooglePlaySubscriptionInternalResponse, a, b2);
      }
      static $() {
        return ["InspectGooglePlaySubscriptionInternalResponse|1 subscription_json 9|2 token_owner #0?|3 binding_owner #0?|4 ledger_subscription #1?|5 owner_mismatch 8|6 order_json 9?|7 order_lookup_status 9", GooglePlayInspectedCursorAccount, GooglePlayInspectedLedgerSubscription];
      }
    };
    InspectGooglePlayTransactionsInternalRequest = class _InspectGooglePlayTransactionsInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InspectGooglePlayTransactionsInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InspectGooglePlayTransactionsInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InspectGooglePlayTransactionsInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InspectGooglePlayTransactionsInternalRequest, a, b2);
      }
      static $() {
        return ["InspectGooglePlayTransactionsInternalRequest|1 user_id 3?|2 order_id 9?"];
      }
    };
    InspectGooglePlayTransactionsInternalResponse = class _InspectGooglePlayTransactionsInternalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.diagnosticsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InspectGooglePlayTransactionsInternalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InspectGooglePlayTransactionsInternalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InspectGooglePlayTransactionsInternalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InspectGooglePlayTransactionsInternalResponse, a, b2);
      }
      static $() {
        return ["InspectGooglePlayTransactionsInternalResponse|1 diagnostics_json 9"];
      }
    };
    GooglePlayInspectedCursorAccount = class _GooglePlayInspectedCursorAccount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = protoInt64.zero;
        this.authId = "";
        this.email = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GooglePlayInspectedCursorAccount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GooglePlayInspectedCursorAccount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GooglePlayInspectedCursorAccount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GooglePlayInspectedCursorAccount, a, b2);
      }
      static $() {
        return ["GooglePlayInspectedCursorAccount|1 user_id 3|2 auth_id 9|3 email 9"];
      }
    };
    GooglePlayInspectedLedgerSubscription = class _GooglePlayInspectedLedgerSubscription extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = protoInt64.zero;
        this.status = "";
        this.tier = "";
        this.productId = "";
        this.startedAtMs = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.autoRenewEnabled = false;
        this.acknowledgementState = "";
        this.lastVerifiedAtMs = protoInt64.zero;
        this.purchaseTokenHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GooglePlayInspectedLedgerSubscription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GooglePlayInspectedLedgerSubscription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GooglePlayInspectedLedgerSubscription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GooglePlayInspectedLedgerSubscription, a, b2);
      }
      static $() {
        return ["GooglePlayInspectedLedgerSubscription|1 user_id 3|2 status 9|3 tier 9|4 product_id 9|5 base_plan_id 9?|6 pending_product_id 9?|7 pending_tier 9?|8 started_at_ms 3|9 expires_at_ms 3|10 auto_renew_enabled 8|11 acknowledgement_state 9|12 acknowledged_at_ms 3?|13 last_verified_at_ms 3|14 purchase_token_hash 9|15 linked_purchase_token_hash 9?"];
      }
    };
    GetCursorReviewEntitlementRequest = class _GetCursorReviewEntitlementRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorReviewEntitlementRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorReviewEntitlementRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorReviewEntitlementRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorReviewEntitlementRequest, a, b2);
      }
      static $() {
        return ["GetCursorReviewEntitlementRequest"];
      }
    };
    CursorReviewEntitlementScope = class _CursorReviewEntitlementScope extends __protoMessage3116 {
      constructor(data) {
        super();
        this.subject = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorReviewEntitlementScope().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorReviewEntitlementScope().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorReviewEntitlementScope().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorReviewEntitlementScope, a, b2);
      }
      static $() {
        return ["CursorReviewEntitlementScope|1 team_id 5 subject|2 cursor_user_id 9 subject"];
      }
    };
    GetCursorReviewEntitlementResponse = class _GetCursorReviewEntitlementResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.eligibleForCursorReview = false;
        this.billingContext = GetCursorReviewEntitlementResponse_BillingContext.UNSPECIFIED;
        this.reason = GetCursorReviewEntitlementResponse_Reason.UNSPECIFIED;
        this.eligibleForOriginReview = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCursorReviewEntitlementResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCursorReviewEntitlementResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCursorReviewEntitlementResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorReviewEntitlementResponse, a, b2);
      }
      static $() {
        return ["GetCursorReviewEntitlementResponse|1 eligible_for_cursor_review 8|3 billing_context #0|4 reason #1|5 team_id 5?|7 scope #2?|8 eligible_for_origin_review 8", GetCursorReviewEntitlementResponse_BillingContext, GetCursorReviewEntitlementResponse_Reason, CursorReviewEntitlementScope];
      }
    };
    GetCursorReviewEntitlementResponse_BillingContext = enumType2(proto3, __protoPackage120, "GetCursorReviewEntitlementResponse.BillingContext", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM"], [3, "ENTERPRISE"]], 1);
    GetCursorReviewEntitlementResponse_Reason = enumType2(proto3, __protoPackage120, "GetCursorReviewEntitlementResponse.Reason", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REQUIRES_TEAM_OR_ENTERPRISE"], [3, "CURSOR_REVIEW_DISABLED"], [4, "REQUIRES_PAID_PLAN"], [5, "CURSOR_IDENTITY_UNAVAILABLE"]], 1);
    SearchOriginReviewPeopleRequest = class _SearchOriginReviewPeopleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.query = "";
        this.includeTeamBots = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchOriginReviewPeopleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchOriginReviewPeopleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchOriginReviewPeopleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchOriginReviewPeopleRequest, a, b2);
      }
      static $() {
        return ["SearchOriginReviewPeopleRequest|1 query 9|2 team_id 5?|3 limit 5?|4 include_team_bots 8"];
      }
    };
    OriginReviewGithubIdentity = class _OriginReviewGithubIdentity extends __protoMessage3116 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OriginReviewGithubIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OriginReviewGithubIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OriginReviewGithubIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OriginReviewGithubIdentity, a, b2);
      }
      static $() {
        return ["OriginReviewGithubIdentity|1 login 9|2 database_id 9?|3 node_id 9?"];
      }
    };
    OriginReviewPersonRef = class _OriginReviewPersonRef extends __protoMessage3116 {
      constructor(data) {
        super();
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OriginReviewPersonRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OriginReviewPersonRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OriginReviewPersonRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OriginReviewPersonRef, a, b2);
      }
      static $() {
        return ["OriginReviewPersonRef|1 cursor_user_id 9?|2 display_name 9|3 avatar_url 9?|4 github #0?|5 service_account_id 9?", OriginReviewGithubIdentity];
      }
    };
    SearchOriginReviewPeopleResponse = class _SearchOriginReviewPeopleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.people = [];
        this.exactMatchOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchOriginReviewPeopleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchOriginReviewPeopleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchOriginReviewPeopleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchOriginReviewPeopleResponse, a, b2);
      }
      static $() {
        return ["SearchOriginReviewPeopleResponse|1 people #0*|2 exact_match_only 8", OriginReviewPersonRef];
      }
    };
    OriginReviewPreferences = class _OriginReviewPreferences extends __protoMessage3116 {
      constructor(data) {
        super();
        this.schemaVersion = 0;
        this.prefsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OriginReviewPreferences().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OriginReviewPreferences().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OriginReviewPreferences().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OriginReviewPreferences, a, b2);
      }
      static $() {
        return ["OriginReviewPreferences|1 schema_version 5|2 prefs_json 9|3 updated_at #0", Timestamp];
      }
    };
    GetOriginReviewPreferencesRequest = class _GetOriginReviewPreferencesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOriginReviewPreferencesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOriginReviewPreferencesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOriginReviewPreferencesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOriginReviewPreferencesRequest, a, b2);
      }
      static $() {
        return ["GetOriginReviewPreferencesRequest"];
      }
    };
    GetOriginReviewPreferencesResponse = class _GetOriginReviewPreferencesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOriginReviewPreferencesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOriginReviewPreferencesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOriginReviewPreferencesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOriginReviewPreferencesResponse, a, b2);
      }
      static $() {
        return ["GetOriginReviewPreferencesResponse|1 preferences #0?", OriginReviewPreferences];
      }
    };
    SetOriginReviewPreferencesRequest = class _SetOriginReviewPreferencesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.schemaVersion = 0;
        this.prefsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOriginReviewPreferencesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOriginReviewPreferencesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOriginReviewPreferencesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOriginReviewPreferencesRequest, a, b2);
      }
      static $() {
        return ["SetOriginReviewPreferencesRequest|1 schema_version 5|2 prefs_json 9"];
      }
    };
    SetOriginReviewPreferencesResponse = class _SetOriginReviewPreferencesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOriginReviewPreferencesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOriginReviewPreferencesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOriginReviewPreferencesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOriginReviewPreferencesResponse, a, b2);
      }
      static $() {
        return ["SetOriginReviewPreferencesResponse|1 preferences #0", OriginReviewPreferences];
      }
    };
    GetUsageLimitPolicyStatusRequest = class _GetUsageLimitPolicyStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageLimitPolicyStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageLimitPolicyStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageLimitPolicyStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageLimitPolicyStatusRequest, a, b2);
      }
      static $() {
        return ["GetUsageLimitPolicyStatusRequest"];
      }
    };
    AllowedModelSelection = class _AllowedModelSelection extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelId = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AllowedModelSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AllowedModelSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AllowedModelSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedModelSelection, a, b2);
      }
      static $() {
        return ["AllowedModelSelection|1 model_id 9|2 max_mode 8?|3 parameters #0*", AllowedModelSelection_ModelParameterValue];
      }
    };
    AllowedModelSelection_ModelParameterValue = class _AllowedModelSelection_ModelParameterValue extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AllowedModelSelection_ModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AllowedModelSelection_ModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AllowedModelSelection_ModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedModelSelection_ModelParameterValue, a, b2);
      }
      static $() {
        return ["AllowedModelSelection.ModelParameterValue|1 id 9|2 value 9"];
      }
    };
    GetUsageLimitPolicyStatusResponse = class _GetUsageLimitPolicyStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isInSlowPool = false;
        this.features = {};
        this.canConfigureSpendLimit = false;
        this.hasPendingRequest = false;
        this.allowedModelIds = [];
        this.allowedModelTags = [];
        this.allowedModelSelections = [];
        this.stage = LimitHitStage.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageLimitPolicyStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageLimitPolicyStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageLimitPolicyStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageLimitPolicyStatusResponse, a, b2);
      }
      static $() {
        return ["GetUsageLimitPolicyStatusResponse|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|24 allowed_model_selections #0*|11 primary_button #1?|25 credit_request_button_hidden 8?|12 stage #2|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?", AllowedModelSelection, ErrorButton, LimitHitStage];
      }
    };
    GetUsageLimitStatusAndActiveGrantsRequest = class _GetUsageLimitStatusAndActiveGrantsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageLimitStatusAndActiveGrantsRequest, a, b2);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsRequest|1 mid_conversation_model_recommendation_context #0?", MidConversationModelRecommendationContext];
      }
    };
    MidConversationModelRecommendationContext = class _MidConversationModelRecommendationContext extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MidConversationModelRecommendationContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MidConversationModelRecommendationContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MidConversationModelRecommendationContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MidConversationModelRecommendationContext, a, b2);
      }
      static $() {
        return ["MidConversationModelRecommendationContext|1 current_model #0|2 supports_third_party_usage_nudge 8?|3 model_nudges_enabled 8?", RequestedModel];
      }
    };
    ActiveCreditGrant = class _ActiveCreditGrant extends __protoMessage3116 {
      constructor(data) {
        super();
        this.grantId = "";
        this.totalCents = protoInt64.zero;
        this.remainingCents = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.allowedModelIds = [];
        this.allowedModelTags = [];
        this.grantType = "";
        this.showInClient = false;
        this.allowedClientTypes = [];
        this.allowedModelSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActiveCreditGrant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActiveCreditGrant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActiveCreditGrant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActiveCreditGrant, a, b2);
      }
      static $() {
        return ["ActiveCreditGrant|1 grant_id 9|2 total_cents 3|3 remaining_cents 3|4 expires_at_ms 3|5 allowed_model_ids 9*|6 allowed_model_tags 9*|7 grant_type 9|8 slowness_ms 5?|9 source 9?|10 campaign_name 9?|11 show_in_client 8|12 allowed_client_types 9*|13 allowed_model_selections #0*", AllowedModelSelection];
      }
    };
    GetUsageLimitStatusAndActiveGrantsResponse = class _GetUsageLimitStatusAndActiveGrantsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.activeGrants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageLimitStatusAndActiveGrantsResponse, a, b2);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsResponse|1 usage_limit_policy_status #0|2 active_grants #1*|3 third_party_usage_nudge #2?|4 model_recommendation_nudge #3?", GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus, ActiveCreditGrant, ThirdPartyUsageNudge, ModelRecommendationNudge];
      }
    };
    GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus = class _GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isInSlowPool = false;
        this.features = {};
        this.canConfigureSpendLimit = false;
        this.hasPendingRequest = false;
        this.allowedModelIds = [];
        this.allowedModelTags = [];
        this.stage = LimitHitStage.UNSPECIFIED;
        this.allowedModelSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus, a, b2);
      }
      static $() {
        return ["GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus|1 is_in_slow_pool 8|2 error_title 9?|3 error_detail 9?|4 slowness_ms 5?|5 features 9,9|6 can_configure_spend_limit 8|7 limit_type 9?|8 has_pending_request 8|9 allowed_model_ids 9*|10 allowed_model_tags 9*|11 primary_button #0?|12 stage #1|13 tray_label 9?|14 tray_description 9?|15 cta_label 9?|16 dismissible 8?|17 reset_at_ms 3?|18 reset_days_remaining 5?|19 can_adjust_on_demand 8?|20 recommended_on_demand_limit_cents 3?|21 on_demand_min_cents 3?|22 on_demand_max_cents 3?|23 current_on_demand_limit_cents 3?|24 allowed_model_selections #2*|25 secondary_button #0?|26 credit_request_button_hidden 8?", ErrorButton, LimitHitStage, AllowedModelSelection];
      }
    };
    ModelRecommendationNudge = class _ModelRecommendationNudge extends __protoMessage3116 {
      constructor(data) {
        super();
        this.nudgeId = "";
        this.experimentName = "";
        this.group = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelRecommendationNudge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelRecommendationNudge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelRecommendationNudge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelRecommendationNudge, a, b2);
      }
      static $() {
        return ["ModelRecommendationNudge|1 nudge_id 9|2 experiment_name 9|3 group 9|4 source_model #0|5 target_model #0", RequestedModel];
      }
    };
    ThirdPartyUsageNudge = class _ThirdPartyUsageNudge extends __protoMessage3116 {
      constructor(data) {
        super();
        this.experimentName = "";
        this.group = "";
        this.threshold = 0;
        this.cycleId = "";
        this.targetModel = "";
        this.label = "";
        this.ctaLabel = "";
        this.nudgeId = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThirdPartyUsageNudge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThirdPartyUsageNudge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThirdPartyUsageNudge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThirdPartyUsageNudge, a, b2);
      }
      static $() {
        return ["ThirdPartyUsageNudge|1 experiment_name 9|2 group 9|3 threshold 5|4 cycle_id 9|5 target_model 9|6 label 9|7 cta_label 9|8 nudge_id 9|9 description 9"];
      }
    };