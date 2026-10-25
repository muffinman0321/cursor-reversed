ResolveUnifiedTeamStartResponse = class _ResolveUnifiedTeamStartResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = ResolveUnifiedTeamStartResponse_State.UNSPECIFIED;
        this.message = "";
        this.tiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveUnifiedTeamStartResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveUnifiedTeamStartResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveUnifiedTeamStartResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveUnifiedTeamStartResponse, a, b2);
      }
      static $() {
        return ["ResolveUnifiedTeamStartResponse|1 state #0|2 team_id 5?|3 draft #1|4 message 9|5 tiers 9*", ResolveUnifiedTeamStartResponse_State, UnifiedTeamStartDraft];
      }
    };
    ResolveUnifiedTeamStartResponse_State = enumType2(proto3, __protoPackage120, "ResolveUnifiedTeamStartResponse.State", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "TEAM_READY"], [3, "ALREADY_ON_TEAM"], [4, "NAME_TEAM"], [5, "CHECKOUT"], [6, "AWAITING_PAYMENT"], [7, "CREATING_TEAM"], [8, "UNIFY_REQUIRED"], [9, "ALREADY_ON_PLAN"], [10, "NOT_AVAILABLE"], [11, "UNAVAILABLE"], [12, "CREATE_FAILED"]], 1);
    StartUnifiedTeamCheckoutRequest = class _StartUnifiedTeamCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tier = "";
        this.yearly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifiedTeamCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifiedTeamCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifiedTeamCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifiedTeamCheckoutRequest, a, b2);
      }
      static $() {
        return ["StartUnifiedTeamCheckoutRequest|1 tier 9|2 yearly 8|3 team #0", CreateTeamRequest];
      }
    };
    StartUnifiedTeamCheckoutResponse = class _StartUnifiedTeamCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = ResolveUnifiedTeamStartResponse_State.UNSPECIFIED;
        this.checkoutUrl = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifiedTeamCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifiedTeamCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifiedTeamCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifiedTeamCheckoutResponse, a, b2);
      }
      static $() {
        return ["StartUnifiedTeamCheckoutResponse|1 state #0|2 team_id 5?|3 checkout_url 9|4 message 9", ResolveUnifiedTeamStartResponse_State];
      }
    };
    CreateGrokSignInLinkRequest = class _CreateGrokSignInLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokSignInLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokSignInLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokSignInLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokSignInLinkRequest, a, b2);
      }
      static $() {
        return ["CreateGrokSignInLinkRequest|1 return_to 9?|2 cursor_return_path 9?"];
      }
    };
    CreateGrokSignInLinkResponse = class _CreateGrokSignInLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokSignInLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokSignInLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokSignInLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokSignInLinkResponse, a, b2);
      }
      static $() {
        return ["CreateGrokSignInLinkResponse|1 sign_in_url 9?"];
      }
    };
    ParkUnifyXLoginForAppSheetRequest = class _ParkUnifyXLoginForAppSheetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParkUnifyXLoginForAppSheetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParkUnifyXLoginForAppSheetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParkUnifyXLoginForAppSheetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParkUnifyXLoginForAppSheetRequest, a, b2);
      }
      static $() {
        return ["ParkUnifyXLoginForAppSheetRequest|1 code 9|2 state 9"];
      }
    };
    ParkUnifyXLoginForAppSheetResponse = class _ParkUnifyXLoginForAppSheetResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParkUnifyXLoginForAppSheetResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParkUnifyXLoginForAppSheetResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParkUnifyXLoginForAppSheetResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParkUnifyXLoginForAppSheetResponse, a, b2);
      }
      static $() {
        return ["ParkUnifyXLoginForAppSheetResponse|1 handle 9"];
      }
    };
    CompleteUnifyXLoginFromAppSheetRequest = class _CompleteUnifyXLoginFromAppSheetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        this.verifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyXLoginFromAppSheetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyXLoginFromAppSheetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyXLoginFromAppSheetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyXLoginFromAppSheetRequest, a, b2);
      }
      static $() {
        return ["CompleteUnifyXLoginFromAppSheetRequest|1 handle 9|2 verifier 9"];
      }
    };
    UpdateBitbucketServerInstanceOauthAppRequest = class _UpdateBitbucketServerInstanceOauthAppRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uuid = "";
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceOauthAppRequest, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceOauthAppRequest|1 uuid 9|2 set_oauth_app #0 action|3 clear_oauth_app #1 action", UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp, UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp];
      }
    };
    UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp = class _UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp extends __protoMessage3116 {
      constructor(data) {
        super();
        this.clientId = "";
        this.clientSecret = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp|1 client_id 9|2 client_secret 9"];
      }
    };
    UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp = class _UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp"];
      }
    };
    UpdateBitbucketServerInstanceOauthAppResponse = class _UpdateBitbucketServerInstanceOauthAppResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBitbucketServerInstanceOauthAppResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBitbucketServerInstanceOauthAppResponse, a, b2);
      }
      static $() {
        return ["UpdateBitbucketServerInstanceOauthAppResponse"];
      }
    };
    RemoveSandMachineRequest = class _RemoveSandMachineRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.machineId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveSandMachineRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveSandMachineRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveSandMachineRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveSandMachineRequest, a, b2);
      }
      static $() {
        return ["RemoveSandMachineRequest|1 machine_id 9"];
      }
    };
    RemoveSandMachineResponse = class _RemoveSandMachineResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveSandMachineResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveSandMachineResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveSandMachineResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveSandMachineResponse, a, b2);
      }
      static $() {
        return ["RemoveSandMachineResponse"];
      }
    };
    ListUnpaidUsageInvoicesRequest = class _ListUnpaidUsageInvoicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUnpaidUsageInvoicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUnpaidUsageInvoicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUnpaidUsageInvoicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUnpaidUsageInvoicesRequest, a, b2);
      }
      static $() {
        return ["ListUnpaidUsageInvoicesRequest|1 team_id 5?"];
      }
    };
    ListUnpaidUsageInvoicesResponse = class _ListUnpaidUsageInvoicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.invoices = [];
        this.needsTeamAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUnpaidUsageInvoicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUnpaidUsageInvoicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUnpaidUsageInvoicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUnpaidUsageInvoicesResponse, a, b2);
      }
      static $() {
        return ["ListUnpaidUsageInvoicesResponse|1 invoices #0*|2 needs_team_admin 8", InvoiceInfo];
      }
    };
    XaiPaymentChallenge = class _XaiPaymentChallenge extends __protoMessage3116 {
      constructor(data) {
        super();
        this.clientSecret = "";
        this.publishableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiPaymentChallenge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiPaymentChallenge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiPaymentChallenge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiPaymentChallenge, a, b2);
      }
      static $() {
        return ["XaiPaymentChallenge|1 client_secret 9|2 publishable_key 9"];
      }
    };
    XaiSeatPaymentCheck = class _XaiSeatPaymentCheck extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkId = "";
        this.joinerName = "";
        this.cardholderUnknown = false;
        this.expiresAt = "";
        this.approved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiSeatPaymentCheck().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiSeatPaymentCheck().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiSeatPaymentCheck().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiSeatPaymentCheck, a, b2);
      }
      static $() {
        return ["XaiSeatPaymentCheck|1 check_id 9|2 joiner_name 9|3 payment_challenge #0|4 cardholder_unknown 8|5 expires_at 9|6 approved 8", XaiPaymentChallenge];
      }
    };
    ListGrokApiKeyAclOptionsRequest = class _ListGrokApiKeyAclOptionsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokApiKeyAclOptionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokApiKeyAclOptionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokApiKeyAclOptionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokApiKeyAclOptionsRequest, a, b2);
      }
      static $() {
        return ["ListGrokApiKeyAclOptionsRequest|1 team_id 5"];
      }
    };
    ListGrokApiKeyAclOptionsResponse = class _ListGrokApiKeyAclOptionsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelsStatus = ListGrokApiKeyAclOptionsResponse_CatalogStatus.UNSPECIFIED;
        this.chatModels = [];
        this.imageModels = [];
        this.videoModels = [];
        this.embeddingModels = [];
        this.endpointsStatus = ListGrokApiKeyAclOptionsResponse_CatalogStatus.UNSPECIFIED;
        this.endpoints = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokApiKeyAclOptionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokApiKeyAclOptionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokApiKeyAclOptionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokApiKeyAclOptionsResponse, a, b2);
      }
      static $() {
        return ["ListGrokApiKeyAclOptionsResponse|1 models_status #0|2 chat_models 9*|3 image_models 9*|4 video_models 9*|5 embedding_models 9*|6 endpoints_status #0|7 endpoints 9*", ListGrokApiKeyAclOptionsResponse_CatalogStatus];
      }
    };
    ListGrokApiKeyAclOptionsResponse_CatalogStatus = enumType2(proto3, __protoPackage120, "ListGrokApiKeyAclOptionsResponse.CatalogStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "NOT_OFFERED"], [3, "FAILED"]], 1);
    GetGrokApiKeyAccessRequest = class _GetGrokApiKeyAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokApiKeyAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokApiKeyAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokApiKeyAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokApiKeyAccessRequest, a, b2);
      }
      static $() {
        return ["GetGrokApiKeyAccessRequest|1 team_id 5"];
      }
    };
    GetGrokApiKeyPropagationRequest = class _GetGrokApiKeyPropagationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokApiKeyPropagationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokApiKeyPropagationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokApiKeyPropagationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokApiKeyPropagationRequest, a, b2);
      }
      static $() {
        return ["GetGrokApiKeyPropagationRequest|1 team_id 5|2 api_key_id 9"];
      }
    };
    GetGrokApiKeyPropagationResponse = class _GetGrokApiKeyPropagationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = GetGrokApiKeyPropagationResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokApiKeyPropagationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokApiKeyPropagationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokApiKeyPropagationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokApiKeyPropagationResponse, a, b2);
      }
      static $() {
        return ["GetGrokApiKeyPropagationResponse|1 status #0", GetGrokApiKeyPropagationResponse_Status];
      }
    };
    GetGrokApiKeyPropagationResponse_Status = enumType2(proto3, __protoPackage120, "GetGrokApiKeyPropagationResponse.Status", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "PROPAGATED"], [3, "UNKNOWN"]], 1);
    GetGrokApiKeyAccessResponse = class _GetGrokApiKeyAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.known = false;
        this.canViewApiKeys = false;
        this.canCreateApiKeys = false;
        this.canViewManagementKeys = false;
        this.canCreateManagementKeys = false;
        this.canManageFiles = false;
        this.allowAllModels = false;
        this.allowAllEndpoints = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokApiKeyAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokApiKeyAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokApiKeyAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokApiKeyAccessResponse, a, b2);
      }
      static $() {
        return ["GetGrokApiKeyAccessResponse|1 known 8|2 can_view_api_keys 8|3 can_create_api_keys 8|4 can_view_management_keys 8|5 can_create_management_keys 8|6 can_manage_files 8|7 allow_all_models 8|8 allow_all_endpoints 8"];
      }
    };
    UnificationIntentXAccountRefusal = class _UnificationIntentXAccountRefusal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.reason = "";
        this.stage = UnificationIntentXAccountRefusal_Stage.UNSPECIFIED;
        this.alreadyLinkedToSelectedGrok = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnificationIntentXAccountRefusal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnificationIntentXAccountRefusal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnificationIntentXAccountRefusal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnificationIntentXAccountRefusal, a, b2);
      }
      static $() {
        return ["UnificationIntentXAccountRefusal|1 reason 9|2 x_username 9?|3 stage #0|4 already_linked_to_selected_grok 8", UnificationIntentXAccountRefusal_Stage];
      }
    };
    UnificationIntentXAccountRefusal_Stage = enumType2(proto3, __protoPackage120, "UnificationIntentXAccountRefusal.Stage", [[0, "UNSPECIFIED"], [1, "SIGN_IN"], [2, "FINALIZE"]], 1);
    GetUnifyWaitlistStatusRequest = class _GetUnifyWaitlistStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyWaitlistStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyWaitlistStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyWaitlistStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyWaitlistStatusRequest, a, b2);
      }
      static $() {
        return ["GetUnifyWaitlistStatusRequest"];
      }
    };
    GetUnifyWaitlistStatusResponse = class _GetUnifyWaitlistStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = UnifyWaitlistStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyWaitlistStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyWaitlistStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyWaitlistStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyWaitlistStatusResponse, a, b2);
      }
      static $() {
        return ["GetUnifyWaitlistStatusResponse|1 status #0|2 joined_at #1?|3 granted_at #1?", UnifyWaitlistStatus, Timestamp];
      }
    };
    JoinUnifyWaitlistRequest = class _JoinUnifyWaitlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinUnifyWaitlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinUnifyWaitlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinUnifyWaitlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinUnifyWaitlistRequest, a, b2);
      }
      static $() {
        return ["JoinUnifyWaitlistRequest"];
      }
    };
    JoinUnifyWaitlistResponse = class _JoinUnifyWaitlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = UnifyWaitlistStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinUnifyWaitlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinUnifyWaitlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinUnifyWaitlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinUnifyWaitlistResponse, a, b2);
      }
      static $() {
        return ["JoinUnifyWaitlistResponse|1 status #0|2 joined_at #1?", UnifyWaitlistStatus, Timestamp];
      }
    };
    TeamGroupServiceAccountMember = class _TeamGroupServiceAccountMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccountId = "";
        this.name = "";
        this.serviceType = "";
        this.owningTeamId = 0;
        this.joinedAt = protoInt64.zero;
        this.archived = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGroupServiceAccountMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGroupServiceAccountMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGroupServiceAccountMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGroupServiceAccountMember, a, b2);
      }
      static $() {
        return ["TeamGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
      }
    };
    GetTeamGroupServiceAccountMembersRequest = class _GetTeamGroupServiceAccountMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupServiceAccountMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupServiceAccountMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupServiceAccountMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupServiceAccountMembersRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupServiceAccountMembersRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupServiceAccountMembersResponse = class _GetTeamGroupServiceAccountMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serviceAccounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupServiceAccountMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupServiceAccountMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupServiceAccountMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupServiceAccountMembersResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupServiceAccountMembersResponse|1 service_accounts #0*", TeamGroupServiceAccountMember];
      }
    };
    AddTeamGroupServiceAccountsRequest = class _AddTeamGroupServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.serviceAccountIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTeamGroupServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTeamGroupServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTeamGroupServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTeamGroupServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["AddTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
      }
    };
    AddTeamGroupServiceAccountsResponse = class _AddTeamGroupServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTeamGroupServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTeamGroupServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTeamGroupServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTeamGroupServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["AddTeamGroupServiceAccountsResponse|1 added_count 5"];
      }
    };
    RemoveTeamGroupServiceAccountsRequest = class _RemoveTeamGroupServiceAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.serviceAccountIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveTeamGroupServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveTeamGroupServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveTeamGroupServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveTeamGroupServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["RemoveTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
      }
    };
    RemoveTeamGroupServiceAccountsResponse = class _RemoveTeamGroupServiceAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveTeamGroupServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveTeamGroupServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveTeamGroupServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveTeamGroupServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["RemoveTeamGroupServiceAccountsResponse|1 removed_count 5"];
      }
    };
    GetPostPurchaseMergeOfferRequest = class _GetPostPurchaseMergeOfferRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPostPurchaseMergeOfferRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPostPurchaseMergeOfferRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPostPurchaseMergeOfferRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPostPurchaseMergeOfferRequest, a, b2);
      }
      static $() {
        return ["GetPostPurchaseMergeOfferRequest"];
      }
    };