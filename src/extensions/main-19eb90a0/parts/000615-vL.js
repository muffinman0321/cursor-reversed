class vL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vL, e, t);
        }
        static $() {
          return ["ResolveUnifiedTeamStartRequest"];
        }
      }
      class _L extends T {
        constructor(e) {
          super(), this.state = bL.UNSPECIFIED, this.message = "", this.tiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_L, e, t);
        }
        static $() {
          return ["ResolveUnifiedTeamStartResponse|1 state #0|2 team_id 5?|3 draft #1|4 message 9|5 tiers 9*", bL, wL];
        }
      }
      var bL = (0, d.QT)(n.proto3, C, "ResolveUnifiedTeamStartResponse.State", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "TEAM_READY"], [3, "ALREADY_ON_TEAM"], [4, "NAME_TEAM"], [5, "CHECKOUT"], [6, "AWAITING_PAYMENT"], [7, "CREATING_TEAM"], [8, "UNIFY_REQUIRED"], [9, "ALREADY_ON_PLAN"], [10, "NOT_AVAILABLE"], [11, "UNAVAILABLE"], [12, "CREATE_FAILED"]], 1);
      class SL extends T {
        constructor(e) {
          super(), this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SL, e, t);
        }
        static $() {
          return ["StartUnifiedTeamCheckoutRequest|1 tier 9|2 yearly 8|3 team #0", Lg];
        }
      }
      class kL extends T {
        constructor(e) {
          super(), this.state = bL.UNSPECIFIED, this.checkoutUrl = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kL, e, t);
        }
        static $() {
          return ["StartUnifiedTeamCheckoutResponse|1 state #0|2 team_id 5?|3 checkout_url 9|4 message 9", bL];
        }
      }
      class IL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IL, e, t);
        }
        static $() {
          return ["CreateGrokSignInLinkRequest|1 return_to 9?|2 cursor_return_path 9?"];
        }
      }
      class xL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xL, e, t);
        }
        static $() {
          return ["CreateGrokSignInLinkResponse|1 sign_in_url 9?"];
        }
      }
      class EL extends T {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EL, e, t);
        }
        static $() {
          return ["ParkUnifyXLoginForAppSheetRequest|1 code 9|2 state 9"];
        }
      }
      class CL extends T {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CL, e, t);
        }
        static $() {
          return ["ParkUnifyXLoginForAppSheetResponse|1 handle 9"];
        }
      }
      class TL extends T {
        constructor(e) {
          super(), this.handle = "", this.verifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TL, e, t);
        }
        static $() {
          return ["CompleteUnifyXLoginFromAppSheetRequest|1 handle 9|2 verifier 9"];
        }
      }
      class PL extends T {
        constructor(e) {
          super(), this.uuid = "", this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PL, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest|1 uuid 9|2 set_oauth_app #0 action|3 clear_oauth_app #1 action", AL, JL];
        }
      }
      class AL extends T {
        constructor(e) {
          super(), this.clientId = "", this.clientSecret = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AL, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp|1 client_id 9|2 client_secret 9"];
        }
      }
      class JL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JL, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp"];
        }
      }
      class RL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RL, e, t);
        }
        static $() {
          return ["UpdateBitbucketServerInstanceOauthAppResponse"];
        }
      }
      class BL extends T {
        constructor(e) {
          super(), this.machineId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BL, e, t);
        }
        static $() {
          return ["RemoveSandMachineRequest|1 machine_id 9"];
        }
      }
      class ML extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ML().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ML().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ML().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ML, e, t);
        }
        static $() {
          return ["RemoveSandMachineResponse"];
        }
      }
      class qL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qL, e, t);
        }
        static $() {
          return ["ListUnpaidUsageInvoicesRequest|1 team_id 5?"];
        }
      }
      class OL extends T {
        constructor(e) {
          super(), this.invoices = [], this.needsTeamAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OL, e, t);
        }
        static $() {
          return ["ListUnpaidUsageInvoicesResponse|1 invoices #0*|2 needs_team_admin 8", VC];
        }
      }
      class DL extends T {
        constructor(e) {
          super(), this.clientSecret = "", this.publishableKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DL, e, t);
        }
        static $() {
          return ["XaiPaymentChallenge|1 client_secret 9|2 publishable_key 9"];
        }
      }
      class NL extends T {
        constructor(e) {
          super(), this.checkId = "", this.joinerName = "", this.cardholderUnknown = !1, this.expiresAt = "", this.approved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NL, e, t);
        }
        static $() {
          return ["XaiSeatPaymentCheck|1 check_id 9|2 joiner_name 9|3 payment_challenge #0|4 cardholder_unknown 8|5 expires_at 9|6 approved 8", DL];
        }
      }
      class UL extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UL, e, t);
        }
        static $() {
          return ["ListGrokApiKeyAclOptionsRequest|1 team_id 5"];
        }
      }
      class FL extends T {
        constructor(e) {
          super(), this.modelsStatus = $L.UNSPECIFIED, this.chatModels = [], this.imageModels = [], this.videoModels = [], this.embeddingModels = [], this.endpointsStatus = $L.UNSPECIFIED, this.endpoints = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FL, e, t);
        }
        static $() {
          return ["ListGrokApiKeyAclOptionsResponse|1 models_status #0|2 chat_models 9*|3 image_models 9*|4 video_models 9*|5 embedding_models 9*|6 endpoints_status #0|7 endpoints 9*", $L];
        }
      }
      var $L = (0, d.QT)(n.proto3, C, "ListGrokApiKeyAclOptionsResponse.CatalogStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "NOT_OFFERED"], [3, "FAILED"]], 1);
      class LL extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LL, e, t);
        }
        static $() {
          return ["GetGrokApiKeyAccessRequest|1 team_id 5"];
        }
      }
      class jL extends T {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jL, e, t);
        }
        static $() {
          return ["GetGrokApiKeyPropagationRequest|1 team_id 5|2 api_key_id 9"];
        }
      }
      class GL extends T {
        constructor(e) {
          super(), this.status = zL.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GL, e, t);
        }
        static $() {
          return ["GetGrokApiKeyPropagationResponse|1 status #0", zL];
        }
      }
      var zL = (0, d.QT)(n.proto3, C, "GetGrokApiKeyPropagationResponse.Status", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "PROPAGATED"], [3, "UNKNOWN"]], 1);
      class HL extends T {
        constructor(e) {
          super(), this.known = !1, this.canViewApiKeys = !1, this.canCreateApiKeys = !1, this.canViewManagementKeys = !1, this.canCreateManagementKeys = !1, this.canManageFiles = !1, this.allowAllModels = !1, this.allowAllEndpoints = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HL, e, t);
        }
        static $() {
          return ["GetGrokApiKeyAccessResponse|1 known 8|2 can_view_api_keys 8|3 can_create_api_keys 8|4 can_view_management_keys 8|5 can_create_management_keys 8|6 can_manage_files 8|7 allow_all_models 8|8 allow_all_endpoints 8"];
        }
      }
      class WL extends T {
        constructor(e) {
          super(), this.reason = "", this.stage = KL.UNSPECIFIED, this.alreadyLinkedToSelectedGrok = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WL, e, t);
        }
        static $() {
          return ["UnificationIntentXAccountRefusal|1 reason 9|2 x_username 9?|3 stage #0|4 already_linked_to_selected_grok 8", KL];
        }
      }
      var KL = (0, d.QT)(n.proto3, C, "UnificationIntentXAccountRefusal.Stage", [[0, "UNSPECIFIED"], [1, "SIGN_IN"], [2, "FINALIZE"]], 1);
      class VL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VL, e, t);
        }
        static $() {
          return ["GetUnifyWaitlistStatusRequest"];
        }
      }
      class YL extends T {
        constructor(e) {
          super(), this.status = E.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YL, e, t);
        }
        static $() {
          return ["GetUnifyWaitlistStatusResponse|1 status #0|2 joined_at #1?|3 granted_at #1?", E, n.Timestamp];
        }
      }
      class ZL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZL, e, t);
        }
        static $() {
          return ["JoinUnifyWaitlistRequest"];
        }
      }
      class QL extends T {
        constructor(e) {
          super(), this.status = E.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QL, e, t);
        }
        static $() {
          return ["JoinUnifyWaitlistResponse|1 status #0|2 joined_at #1?", E, n.Timestamp];
        }
      }
      class XL extends T {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.owningTeamId = 0, this.joinedAt = n.protoInt64.zero, this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XL, e, t);
        }
        static $() {
          return ["TeamGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
        }
      }
      class ej extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetTeamGroupServiceAccountMembersRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class tj extends T {
        constructor(e) {
          super(), this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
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
          return ["GetTeamGroupServiceAccountMembersResponse|1 service_accounts #0*", XL];
        }
      }
      class rj extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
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
          return ["AddTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class nj extends T {
        constructor(e) {
          super(), this.addedCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["AddTeamGroupServiceAccountsResponse|1 added_count 5"];
        }
      }
      class sj extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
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
          return ["RemoveTeamGroupServiceAccountsRequest|1 team_id 5|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class oj extends T {
        constructor(e) {
          super(), this.removedCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["RemoveTeamGroupServiceAccountsResponse|1 removed_count 5"];
        }
      }
      class ij extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetPostPurchaseMergeOfferRequest"];
        }
      }
      class aj extends T {
        constructor(e) {
          super(), this.offered = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPostPurchaseMergeOfferResponse|1 offered 8"];
        }
      }
      class cj extends T {
        constructor(e) {
          super(), this.allTeams = !1, this.teamIds = [], this.groupIds = [], n.proto3.util.initPartial(e, this);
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
          return ["PrivateInferenceAssignment|1 all_teams 8|2 team_ids 5*|3 group_ids 3*"];
        }
      }
      class lj extends T {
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
          return ["PrivateInferencePolicy|1 enrolled #0|2 can_switch #0", cj];
        }
      }
      class uj extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetOrganizationPrivateInferencePolicyRequest|1 organization_id 9"];
        }
      }
      class dj extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetOrganizationPrivateInferencePolicyResponse|4 enabled 8|3 policy #0", lj];
        }
      }
      class pj extends T {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdateOrganizationPrivateInferencePolicyRequest|1 organization_id 9|2 policy #0", lj];
        }
      }
      class mj extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateOrganizationPrivateInferencePolicyResponse|1 policy #0", lj];
        }
      }
      class hj extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamPrivateInferencePolicyRequest|1 team_id 5"];
        }
      }
      class fj extends T {
        constructor(e) {
          super(), this.enabled = !1, this.managedByOrganization = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetTeamPrivateInferencePolicyResponse|5 enabled 8|3 managed_by_organization 8|4 policy #0?", lj];
        }
      }
      class gj extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamPrivateInferencePolicyRequest|1 team_id 5|2 policy #0", lj];
        }
      }
      class yj extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateTeamPrivateInferencePolicyResponse|1 policy #0", lj];
        }
      }
      class wj extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.slug = "", n.proto3.util.initPartial(e, this);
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
          return ["SetPageAddressRequest|1 store_id 9|2 canvas_id 9|3 slug 9"];
        }
      }
      class vj extends T {
        constructor(e) {
          super(), this.slug = "", this.pageUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["SetPageAddressResponse|1 slug 9|2 page_url 9"];
        }
      }
      class _j extends T {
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
          return ["SetSlackCursorTeamRequest|1 cursor_team_id 5?"];
        }
      }
      class bj extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bj, e, t);
        }
        static $() {
          return ["SetSlackCursorTeamResponse"];
        }
      }