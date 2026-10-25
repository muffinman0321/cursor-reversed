class mEt extends $2 {
      constructor(t) {
        super(), this.id = "", this.title = "", this.visibility = R8.UNSPECIFIED, this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mEt, t, r);
      }
      static $() {
        return ["SharedConversationMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|6 conversation_id 9?", R8, lEt];
      }
    }
    class dEt extends $2 {
      constructor(t) {
        super(), this.planId = "", this.title = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dEt, t, r);
      }
      static $() {
        return ["SharedConversationLatestPlan|1 plan_id 9|2 title 9|3 content 9"];
      }
    }
    class fEt extends $2 {
      constructor(t) {
        super(), this.userId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fEt, t, r);
      }
      static $() {
        return ["SharedCanvasCreator|1 user_id 9|2 first_name 9?"];
      }
    }
    class pEt extends $2 {
      constructor(t) {
        super(), this.id = "", this.title = "", this.visibility = C8.UNSPECIFIED, this.createdAt = "", this.updatedAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pEt, t, r);
      }
      static $() {
        return ["SharedCanvasMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|7 updated_at 9", C8, fEt];
      }
    }
    class hEt extends $2 {
      constructor(t) {
        super(), this.title = "", this.visibility = C8.UNSPECIFIED, this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hEt, t, r);
      }
      static $() {
        return ["ShareCanvasRequest|1 title 9|2 visibility #0|3 app_js 12|4 data_json 12|6 canvas_key 9?", C8];
      }
    }
    class gEt extends $2 {
      constructor(t) {
        super(), this.shareId = "", this.shareUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gEt, t, r);
      }
      static $() {
        return ["ShareCanvasResponse|1 share_id 9|2 share_url 9"];
      }
    }
    class _Et extends $2 {
      constructor(t) {
        super(), this.shareId = "", this.metadataOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Et().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Et().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Et().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Et, t, r);
      }
      static $() {
        return ["GetSharedCanvasRequest|1 share_id 9|2 metadata_only 8"];
      }
    }
    class yEt extends $2 {
      constructor(t) {
        super(), this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yEt, t, r);
      }
      static $() {
        return ["GetSharedCanvasResponse|1 metadata #0|2 app_js 12|3 data_json 12", pEt];
      }
    }
    class wEt extends $2 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wEt, t, r);
      }
      static $() {
        return ["GetPublicSharedCanvasRequest|1 share_id 9"];
      }
    }
    class JEt extends $2 {
      constructor(t) {
        super(), this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JEt, t, r);
      }
      static $() {
        return ["PublicSharedCanvasPreview|1 title 9"];
      }
    }
    class SEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SEt, t, r);
      }
      static $() {
        return ["GetPublicSharedCanvasResponse|1 preview #0", JEt];
      }
    }
    class BEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BEt, t, r);
      }
      static $() {
        return ["ListSharedCanvasesRequest|1 limit 13?|2 created_before 9?|3 creator_id 9?|4 team_id 9?"];
      }
    }
    class qEt extends $2 {
      constructor(t) {
        super(), this.canvases = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qEt, t, r);
      }
      static $() {
        return ["ListSharedCanvasesResponse|1 canvases #0*|2 has_more 8", pEt];
      }
    }
    class bEt extends $2 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bEt, t, r);
      }
      static $() {
        return ["DeleteSharedCanvasRequest|1 share_id 9"];
      }
    }
    class vEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vEt, t, r);
      }
      static $() {
        return ["DeleteSharedCanvasResponse"];
      }
    }
    class kEt extends $2 {
      constructor(t) {
        super(), this.canvasKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kEt, t, r);
      }
      static $() {
        return ["LookupSharedCanvasByKeyRequest|1 canvas_key 9"];
      }
    }
    class PEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PEt, t, r);
      }
      static $() {
        return ["LookupSharedCanvasByKeyResponse|1 share_id 9?|2 visibility #0?|3 share_url 9?|4 updated_at 9?", C8];
      }
    }
    class IEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", this.createdAt = "", this.updatedAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IEt, t, r);
      }
      static $() {
        return ["CloudCanvasMetadata|1 store_id 9|2 canvas_id 9|3 title 9?|4 created_at 9|5 updated_at 9|6 visibility #0?|7 can_share_to_team 8?|8 page_url 9?|9 page_slug 9?|10 can_share_public 8?|11 brand #1?", A8, U8];
      }
    }
    class TEt extends $2 {
      constructor(t) {
        super(), this.pageSize = 0, this.pageToken = "", this.sharedOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TEt, t, r);
      }
      static $() {
        return ["ListUserCanvasesRequest|1 page_size 5|2 page_token 9|3 shared_only 8"];
      }
    }
    class xEt extends $2 {
      constructor(t) {
        super(), this.canvases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xEt, t, r);
      }
      static $() {
        return ["ListUserCanvasesResponse|1 store_id 9?|2 canvases #0*|3 next_page_token 9?", IEt];
      }
    }
    class EEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EEt, t, r);
      }
      static $() {
        return ["GetCanvasMetadataRequest|1 store_id 9|2 canvas_id 9"];
      }
    }
    class REt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new REt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new REt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new REt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(REt, t, r);
      }
      static $() {
        return ["GetCanvasMetadataResponse|1 metadata #0", IEt];
      }
    }
    class CEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CEt, t, r);
      }
      static $() {
        return ["GetCanvasPayloadRequest|1 store_id 9|2 canvas_id 9"];
      }
    }
    class UEt extends $2 {
      constructor(t) {
        super(), this.renderBundleGzip = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UEt, t, r);
      }
      static $() {
        return ["GetCanvasPayloadResponse|1 metadata #0|2 render_bundle_gzip 12|3 data_json 12?", IEt];
      }
    }
    class AEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.documentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AEt, t, r);
      }
      static $() {
        return ["GetDocumentPayloadRequest|1 store_id 9|2 document_id 9"];
      }
    }
    class OEt extends $2 {
      constructor(t) {
        super(), this.name = "", this.url = "", this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OEt, t, r);
      }
      static $() {
        return ["DocumentPayloadAssetUrl|1 name 9|2 url 9|3 expires_at_ms 3"];
      }
    }
    class NEt extends $2 {
      constructor(t) {
        super(), this.content = "", this.assets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NEt, t, r);
      }
      static $() {
        return ["GetDocumentPayloadResponse|1 content 9|2 assets #0*", OEt];
      }
    }
    class MEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", this.visibility = A8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MEt, t, r);
      }
      static $() {
        return ["SetCanvasVisibilityRequest|1 store_id 9|2 canvas_id 9|3 visibility #0", A8];
      }
    }
    class $Et extends $2 {
      constructor(t) {
        super(), this.visibility = A8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Et().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Et().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Et().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Et, t, r);
      }
      static $() {
        return ["SetCanvasVisibilityResponse|1 visibility #0|2 page_url 9?|3 page_slug 9?", A8];
      }
    }
    class DEt extends $2 {
      constructor(t) {
        super(), this.principal = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DEt, t, r);
      }
      static $() {
        return ["CanvasAccessPrincipal|1 user_id 5 principal|2 group_id 3 principal"];
      }
    }
    class FEt extends $2 {
      constructor(t) {
        super(), this.principals = [], this.openToTeam = !1, this.expectedStateToken = "", this.owningTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FEt, t, r);
      }
      static $() {
        return ["CanvasShareAccessState|1 principals #0*|2 open_to_team 8|3 expected_state_token 9|4 owning_team_id 5", DEt];
      }
    }
    class LEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LEt, t, r);
      }
      static $() {
        return ["GetCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9"];
      }
    }
    class GEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GEt, t, r);
      }
      static $() {
        return ["GetCanvasShareAccessResponse|1 state #0", FEt];
      }
    }
    class zEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", this.principals = [], this.expectedStateToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zEt, t, r);
      }
      static $() {
        return ["UpdateCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9|3 principals #0*|4 expected_state_token 9", DEt];
      }
    }
    class KEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KEt, t, r);
      }
      static $() {
        return ["UpdateCanvasShareAccessResponse|1 state #0", FEt];
      }
    }
    class jEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jEt, t, r);
      }
      static $() {
        return ["DeleteCanvasRequest|1 store_id 9|2 canvas_id 9"];
      }
    }
    class VEt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VEt, t, r);
      }
      static $() {
        return ["DeleteCanvasResponse"];
      }
    }
    class HEt extends $2 {
      constructor(t) {
        super(), this.storeId = "", this.canvasId = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HEt, t, r);
      }
      static $() {
        return ["RenameCanvasRequest|1 store_id 9|2 canvas_id 9|3 title 9"];
      }
    }
    class WEt extends $2 {
      constructor(t) {
        super(), this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WEt, t, r);
      }
      static $() {
        return ["RenameCanvasResponse|1 title 9"];
      }
    }
    class QEt extends $2 {
      constructor(t) {
        super(), this.conversationId = "", this.title = "", this.visibility = R8.UNSPECIFIED, this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QEt, t, r);
      }
      static $() {
        return ["ShareConversationRequest|1 conversation_id 9|2 title 9|3 visibility #0|4 messages #1*|5 latest_plan #2?", R8, iN, dEt];
      }
    }
    class YEt extends $2 {
      constructor(t) {
        super(), this.shareId = "", this.shareUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YEt, t, r);
      }
      static $() {
        return ["ShareConversationResponse|1 share_id 9|2 share_url 9|3 redactions 5?"];
      }
    }
    class XEt extends $2 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XEt, t, r);
      }
      static $() {
        return ["GetSharedConversationRequest|1 share_id 9"];
      }
    }
    class ZEt extends $2 {
      constructor(t) {
        super(), this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZEt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZEt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZEt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZEt, t, r);
      }
      static $() {
        return ["GetSharedConversationResponse|1 metadata #0|2 messages #1*|3 latest_plan #2?", mEt, iN, dEt];
      }
    }
    class tRt extends $2 {
      constructor(t) {
        super(), this.visibilities = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tRt, t, r);
      }
      static $() {
        return ["ListSharedConversationsRequest|1 visibility #0?|2 creator_id 5?|3 created_before 9?|4 visibilities #0*|5 team_id 5?|6 conversation_id 9?", R8];
      }
    }
    class rRt extends $2 {
      constructor(t) {
        super(), this.shares = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rRt, t, r);
      }
      static $() {
        return ["ListSharedConversationsResponse|1 shares #0*|2 has_more 8", mEt];
      }
    }
    class eRt extends $2 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eRt, t, r);
      }
      static $() {
        return ["DeleteSharedConversationRequest|1 share_id 9"];
      }
    }
    class nRt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nRt, t, r);
      }
      static $() {
        return ["DeleteSharedConversationResponse|1 success 8"];
      }
    }
    class sRt extends $2 {
      constructor(t) {
        super(), this.shareId = "", this.visibility = R8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sRt, t, r);
      }
      static $() {
        return ["UpdateSharedConversationVisibilityRequest|1 share_id 9|2 visibility #0", R8];
      }
    }
    class iRt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iRt, t, r);
      }
      static $() {
        return ["UpdateSharedConversationVisibilityResponse|1 success 8"];
      }
    }
    class oRt extends $2 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oRt, t, r);
      }
      static $() {
        return ["GetPublicSharedConversationRequest|1 share_id 9"];
      }
    }
    class aRt extends $2 {
      constructor(t) {
        super(), this.messages = [], this.allowIndexing = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aRt, t, r);
      }
      static $() {
        return ["GetPublicSharedConversationResponse|1 metadata #0|2 messages #1*|3 allow_indexing 8|4 latest_plan #2?", mEt, iN, dEt];
      }
    }
    class uRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uRt, t, r);
      }
      static $() {
        return ["GetTeamSharedConversationSettingsRequest|1 team_id 5"];
      }
    }
    class cRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cRt, t, r);
      }
      static $() {
        return ["GetTeamSharedConversationSettingsResponse|1 settings #0", _pt];
      }
    }
    class lRt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lRt, t, r);
      }
      static $() {
        return ["UpdateTeamSharedConversationSettingsRequest|1 team_id 5|2 settings #0", _pt];
      }
    }
    class mRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mRt, t, r);
      }
      static $() {
        return ["UpdateTeamSharedConversationSettingsResponse"];
      }
    }
    class dRt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dRt, t, r);
      }
      static $() {
        return ["SmartAutoSettings|1 enabled 8?|2 optimize_for #0?|3 show_routed_model 8?|4 router_model_grants #1?|5 router_model_pool #2?", hRt, fRt, pRt];
      }
    }
    class fRt extends $2 {
      constructor(t) {
        super(), this.mcids = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fRt, t, r);
      }
      static $() {
        return ["RouterModelGrants|1 mcids 9*"];
      }
    }
    class pRt extends $2 {
      constructor(t) {
        super(), this.type = "", this.list = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pRt, t, r);
      }
      static $() {
        return ["RouterModelPool|1 type 9|2 list 9*"];
      }
    }
    class hRt extends $2 {
      constructor(t) {
        super(), this.allowedValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hRt, t, r);
      }
      static $() {
        return ["SmartAutoOptimizeForSettings|1 allowed_values 9*"];
      }
    }
    class gRt extends $2 {
      constructor(t) {
        super(), this.model = O8.UNSPECIFIED, this.mode = N8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gRt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gRt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gRt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gRt, t, r);
      }
      static $() {
        return ["ImposedModelPolicy|1 model #0|2 mode #1", O8, N8];
      }
    }