class f$ extends R {
        constructor(e) {
          super(), this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f$, e, t);
        }
        static $() {
          return ["StartUnifiedCheckoutRequest|1 tier 9|2 yearly 8"];
        }
      }
      class g$ extends R {
        constructor(e) {
          super(), this.outcome = y$.UNSPECIFIED, this.checkoutUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g$, e, t);
        }
        static $() {
          return ["StartUnifiedCheckoutResponse|1 outcome #0|2 checkout_url 9", y$];
        }
      }
      var y$ = (0, i.QT)(n.proto3, A, "StartUnifiedCheckoutResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "UNIFY_REQUIRED"], [3, "ALREADY_SUBSCRIBED"], [4, "NOT_AVAILABLE"], [5, "UNAVAILABLE"]], 1);
      class w$ extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w$, e, t);
        }
        static $() {
          return ["ParkUnifyGrokOAuthForAppSheetRequest|1 code 9|2 state 9"];
        }
      }
      class v$ extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v$, e, t);
        }
        static $() {
          return ["ParkUnifyGrokOAuthForAppSheetResponse|1 handle 9"];
        }
      }
      class _$ extends R {
        constructor(e) {
          super(), this.handle = "", this.verifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_$, e, t);
        }
        static $() {
          return ["CompleteUnifyGrokOAuthFromAppSheetRequest|1 handle 9|2 verifier 9"];
        }
      }
      class b$ extends R {
        constructor(e) {
          super(), this.name = "", this.privacyModeForced = !1, this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b$, e, t);
        }
        static $() {
          return ["UnifiedTeamStartDraft|1 name 9|2 privacy_mode_forced 8|3 tier 9|4 yearly 8"];
        }
      }
      class S$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S$, e, t);
        }
        static $() {
          return ["ResolveUnifiedTeamStartRequest"];
        }
      }
      class k$ extends R {
        constructor(e) {
          super(), this.state = x$.UNSPECIFIED, this.message = "", this.tiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k$, e, t);
        }
        static $() {
          return ["ResolveUnifiedTeamStartResponse|1 state #0|2 team_id 5?|3 draft #1|4 message 9|5 tiers 9*", x$, b$];
        }
      }
      var x$ = (0, i.QT)(n.proto3, A, "ResolveUnifiedTeamStartResponse.State", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "TEAM_READY"], [3, "ALREADY_ON_TEAM"], [4, "NAME_TEAM"], [5, "CHECKOUT"], [6, "AWAITING_PAYMENT"], [7, "CREATING_TEAM"], [8, "UNIFY_REQUIRED"], [9, "ALREADY_ON_PLAN"], [10, "NOT_AVAILABLE"], [11, "UNAVAILABLE"], [12, "CREATE_FAILED"]], 1);
      class E$ extends R {
        constructor(e) {
          super(), this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E$, e, t);
        }
        static $() {
          return ["StartUnifiedTeamCheckoutRequest|1 tier 9|2 yearly 8|3 team #0", zg];
        }
      }
      class I$ extends R {
        constructor(e) {
          super(), this.state = x$.UNSPECIFIED, this.checkoutUrl = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I$, e, t);
        }
        static $() {
          return ["StartUnifiedTeamCheckoutResponse|1 state #0|2 team_id 5?|3 checkout_url 9|4 message 9", x$];
        }
      }
      class T$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T$, e, t);
        }
        static $() {
          return ["CreateGrokSignInLinkRequest|1 return_to 9?|2 cursor_return_path 9?"];
        }
      }
      class C$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C$, e, t);
        }
        static $() {
          return ["CreateGrokSignInLinkResponse|1 sign_in_url 9?"];
        }
      }
      class P$ extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P$, e, t);
        }
        static $() {
          return ["ParkUnifyXLoginForAppSheetRequest|1 code 9|2 state 9"];
        }
      }
      class A$ extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A$, e, t);
        }
        static $() {
          return ["ParkUnifyXLoginForAppSheetResponse|1 handle 9"];
        }
      }
      class R$ extends R {
        constructor(e) {
          super(), this.handle = "", this.verifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R$, e, t);
        }
        static $() {
          return ["CompleteUnifyXLoginFromAppSheetRequest|1 handle 9|2 verifier 9"];
        }
      }
      class M$ extends R {
        constructor(e) {
          super(), this.uuid = "", this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M$, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest|1 uuid 9|2 set_oauth_app #0 action|3 clear_oauth_app #1 action", J$, O$];
        }
      }
      class J$ extends R {
        constructor(e) {
          super(), this.clientId = "", this.clientSecret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J$, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp|1 client_id 9|2 client_secret 9"];
        }
      }
      class O$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O$, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp"];
        }
      }
      class B$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B$, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppResponse"];
        }
      }
      class D$ extends R {
        constructor(e) {
          super(), this.machineId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D$, e, t);
        }
        static $() {
          return ["RemoveSandMachineRequest|1 machine_id 9"];
        }
      }
      class q$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q$, e, t);
        }
        static $() {
          return ["RemoveSandMachineResponse"];
        }
      }
      class N$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N$, e, t);
        }
        static $() {
          return ["ListUnpaidUsageInvoicesRequest|1 team_id 5?"];
        }
      }
      class F$ extends R {
        constructor(e) {
          super(), this.invoices = [], this.needsTeamAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F$, e, t);
        }
        static $() {
          return ["ListUnpaidUsageInvoicesResponse|1 invoices #0*|2 needs_team_admin 8", XT];
        }
      }
      class U$ extends R {
        constructor(e) {
          super(), this.clientSecret = "", this.publishableKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U$, e, t);
        }
        static $() {
          return ["XaiPaymentChallenge|1 client_secret 9|2 publishable_key 9"];
        }
      }
      class L$ extends R {
        constructor(e) {
          super(), this.checkId = "", this.joinerName = "", this.cardholderUnknown = !1, this.expiresAt = "", this.approved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L$, e, t);
        }
        static $() {
          return ["XaiSeatPaymentCheck|1 check_id 9|2 joiner_name 9|3 payment_challenge #0|4 cardholder_unknown 8|5 expires_at 9|6 approved 8", U$];
        }
      }
      class $$ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($$, e, t);
        }
        static $() {
          return ["ListGrokApiKeyAclOptionsRequest|1 team_id 5"];
        }
      }
      class j$ extends R {
        constructor(e) {
          super(), this.modelsStatus = G$.UNSPECIFIED, this.chatModels = [], this.imageModels = [], this.videoModels = [], this.embeddingModels = [], this.endpointsStatus = G$.UNSPECIFIED, this.endpoints = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j$, e, t);
        }
        static $() {
          return ["ListGrokApiKeyAclOptionsResponse|1 models_status #0|2 chat_models 9*|3 image_models 9*|4 video_models 9*|5 embedding_models 9*|6 endpoints_status #0|7 endpoints 9*", G$];
        }
      }
      var G$ = (0, i.QT)(n.proto3, A, "ListGrokApiKeyAclOptionsResponse.CatalogStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "NOT_OFFERED"], [3, "FAILED"]], 1);
      class z$ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z$, e, t);
        }
        static $() {
          return ["GetGrokApiKeyAccessRequest|1 team_id 5"];
        }
      }
      class W$ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W$, e, t);
        }
        static $() {
          return ["GetGrokApiKeyPropagationRequest|1 team_id 5|2 api_key_id 9"];
        }
      }
      class H$ extends R {
        constructor(e) {
          super(), this.status = K$.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H$, e, t);
        }
        static $() {
          return ["GetGrokApiKeyPropagationResponse|1 status #0", K$];
        }
      }
      var K$ = (0, i.QT)(n.proto3, A, "GetGrokApiKeyPropagationResponse.Status", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "PROPAGATED"], [3, "UNKNOWN"]], 1);
      class V$ extends R {
        constructor(e) {
          super(), this.known = !1, this.canViewApiKeys = !1, this.canCreateApiKeys = !1, this.canViewManagementKeys = !1, this.canCreateManagementKeys = !1, this.canManageFiles = !1, this.allowAllModels = !1, this.allowAllEndpoints = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V$, e, t);
        }
        static $() {
          return ["GetGrokApiKeyAccessResponse|1 known 8|2 can_view_api_keys 8|3 can_create_api_keys 8|4 can_view_management_keys 8|5 can_create_management_keys 8|6 can_manage_files 8|7 allow_all_models 8|8 allow_all_endpoints 8"];
        }
      }
      class Y$ extends R {
        constructor(e) {
          super(), this.reason = "", this.stage = Q$.UNSPECIFIED, this.alreadyLinkedToSelectedGrok = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y$, e, t);
        }
        static $() {
          return ["UnificationIntentXAccountRefusal|1 reason 9|2 x_username 9?|3 stage #0|4 already_linked_to_selected_grok 8", Q$];
        }
      }
      var Q$ = (0, i.QT)(n.proto3, A, "UnificationIntentXAccountRefusal.Stage", [[0, "UNSPECIFIED"], [1, "SIGN_IN"], [2, "FINALIZE"]], 1);
      class X$ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X$, e, t);
        }
        static $() {
          return ["GetUnifyWaitlistStatusRequest"];
        }
      }
      class Z$ extends R {
        constructor(e) {
          super(), this.status = P.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z$, e, t);
        }
        static $() {
          return ["GetUnifyWaitlistStatusResponse|1 status #0|2 joined_at #1?|3 granted_at #1?", P, n.Timestamp];
        }
      }
      class ej extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ej().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ej().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ej().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ej, e, t);
        }
        static $() {
          return ["JoinUnifyWaitlistRequest"];
        }
      }
      class tj extends R {
        constructor(e) {
          super(), this.status = P.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tj, e, t);
        }
        static $() {
          return ["JoinUnifyWaitlistResponse|1 status #0|2 joined_at #1?", P, n.Timestamp];
        }
      }
      class rj extends R {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.owningTeamId = 0, this.joinedAt = n.protoInt64.zero, this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rj, e, t);
        }
        static $() {
          return ["TeamGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
        }
      }
      class nj extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nj, e, t);
        }
        static $() {
          return ["GetTeamGroupServiceAccountMembersRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class sj extends R {
        constructor(e) {
          super(), this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sj, e, t);
        }
        static $() {
          return ["GetTeamGroupServiceAccountMembersResponse|1 service_accounts #0*", rj];
        }
      }
      class oj extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oj, e, t);
        }
        static $() {
          return ["AddTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class ij extends R {
        constructor(e) {
          super(), this.addedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ij().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ij().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ij().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ij, e, t);
        }
        static $() {
          return ["AddTeamGroupServiceAccountsResponse|1 added_count 5"];
        }
      }
      class aj extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aj, e, t);
        }
        static $() {
          return ["RemoveTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class cj extends R {
        constructor(e) {
          super(), this.removedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cj, e, t);
        }
        static $() {
          return ["RemoveTeamGroupServiceAccountsResponse|1 removed_count 5"];
        }
      }
      class lj extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lj, e, t);
        }
        static $() {
          return ["GetPostPurchaseMergeOfferRequest"];
        }
      }
      class uj extends R {
        constructor(e) {
          super(), this.offered = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uj, e, t);
        }
        static $() {
          return ["GetPostPurchaseMergeOfferResponse|1 offered 8"];
        }
      }
      class dj extends R {
        constructor(e) {
          super(), this.allTeams = !1, this.teamIds = [], this.groupIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dj, e, t);
        }
        static $() {
          return ["PrivateInferenceAssignment|1 all_teams 8|2 team_ids 5*|3 group_ids 3*"];
        }
      }
      class pj extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pj, e, t);
        }
        static $() {
          return ["PrivateInferencePolicy|1 enrolled #0|2 can_switch #0", dj];
        }
      }
      class mj extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mj, e, t);
        }
        static $() {
          return ["GetOrganizationPrivateInferencePolicyRequest|1 organization_id 9"];
        }
      }
      class hj extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hj, e, t);
        }
        static $() {
          return ["GetOrganizationPrivateInferencePolicyResponse|4 enabled 8|3 policy #0", pj];
        }
      }
      class fj extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fj, e, t);
        }
        static $() {
          return ["UpdateOrganizationPrivateInferencePolicyRequest|1 organization_id 9|2 policy #0", pj];
        }
      }
      class gj extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gj, e, t);
        }
        static $() {
          return ["UpdateOrganizationPrivateInferencePolicyResponse|1 policy #0", pj];
        }
      }
      class yj extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yj, e, t);
        }
        static $() {
          return ["GetTeamPrivateInferencePolicyRequest|1 team_id 5"];
        }
      }
      class wj extends R {
        constructor(e) {
          super(), this.enabled = !1, this.managedByOrganization = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wj, e, t);
        }
        static $() {
          return ["GetTeamPrivateInferencePolicyResponse|5 enabled 8|3 managed_by_organization 8|4 policy #0?", pj];
        }
      }
      class vj extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vj, e, t);
        }
        static $() {
          return ["UpdateTeamPrivateInferencePolicyRequest|1 team_id 5|2 policy #0", pj];
        }
      }
      class _j extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_j, e, t);
        }
        static $() {
          return ["UpdateTeamPrivateInferencePolicyResponse|1 policy #0", pj];
        }
      }