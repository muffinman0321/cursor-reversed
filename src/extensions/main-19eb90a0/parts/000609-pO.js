class pO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pO, e, t);
        }
        static $() {
          return ["ListSharedCanvasesRequest|1 limit 13?|2 created_before 9?|3 creator_id 9?|4 team_id 9?"];
        }
      }
      class mO extends T {
        constructor(e) {
          super(), this.canvases = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mO, e, t);
        }
        static $() {
          return ["ListSharedCanvasesResponse|1 canvases #0*|2 has_more 8", sO];
        }
      }
      class hO extends T {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hO, e, t);
        }
        static $() {
          return ["DeleteSharedCanvasRequest|1 share_id 9"];
        }
      }
      class fO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fO, e, t);
        }
        static $() {
          return ["DeleteSharedCanvasResponse"];
        }
      }
      class gO extends T {
        constructor(e) {
          super(), this.canvasKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gO, e, t);
        }
        static $() {
          return ["LookupSharedCanvasByKeyRequest|1 canvas_key 9"];
        }
      }
      class yO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yO, e, t);
        }
        static $() {
          return ["LookupSharedCanvasByKeyResponse|1 share_id 9?|2 visibility #0?|3 share_url 9?|4 updated_at 9?", Sr];
        }
      }
      class wO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wO, e, t);
        }
        static $() {
          return ["CloudCanvasMetadata|1 store_id 9|2 canvas_id 9|3 title 9?|4 created_at 9|5 updated_at 9|6 visibility #0?|7 can_share_to_team 8?|8 page_url 9?|9 page_slug 9?|10 can_share_public 8?|11 brand #1?", Ir, kr];
        }
      }
      class vO extends T {
        constructor(e) {
          super(), this.pageSize = 0, this.pageToken = "", this.sharedOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vO, e, t);
        }
        static $() {
          return ["ListUserCanvasesRequest|1 page_size 5|2 page_token 9|3 shared_only 8"];
        }
      }
      class _O extends T {
        constructor(e) {
          super(), this.canvases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_O, e, t);
        }
        static $() {
          return ["ListUserCanvasesResponse|1 store_id 9?|2 canvases #0*|3 next_page_token 9?", wO];
        }
      }
      class bO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bO, e, t);
        }
        static $() {
          return ["GetCanvasMetadataRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class SO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SO, e, t);
        }
        static $() {
          return ["GetCanvasMetadataResponse|1 metadata #0", wO];
        }
      }
      class kO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kO, e, t);
        }
        static $() {
          return ["GetCanvasPayloadRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class IO extends T {
        constructor(e) {
          super(), this.renderBundleGzip = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IO, e, t);
        }
        static $() {
          return ["GetCanvasPayloadResponse|1 metadata #0|2 render_bundle_gzip 12|3 data_json 12?", wO];
        }
      }
      class xO extends T {
        constructor(e) {
          super(), this.storeId = "", this.documentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xO, e, t);
        }
        static $() {
          return ["GetDocumentPayloadRequest|1 store_id 9|2 document_id 9"];
        }
      }
      class EO extends T {
        constructor(e) {
          super(), this.name = "", this.url = "", this.expiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EO, e, t);
        }
        static $() {
          return ["DocumentPayloadAssetUrl|1 name 9|2 url 9|3 expires_at_ms 3"];
        }
      }
      class CO extends T {
        constructor(e) {
          super(), this.content = "", this.assets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CO, e, t);
        }
        static $() {
          return ["GetDocumentPayloadResponse|1 content 9|2 assets #0*", EO];
        }
      }
      class TO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.visibility = Ir.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TO, e, t);
        }
        static $() {
          return ["SetCanvasVisibilityRequest|1 store_id 9|2 canvas_id 9|3 visibility #0", Ir];
        }
      }
      class PO extends T {
        constructor(e) {
          super(), this.visibility = Ir.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PO, e, t);
        }
        static $() {
          return ["SetCanvasVisibilityResponse|1 visibility #0|2 page_url 9?|3 page_slug 9?", Ir];
        }
      }
      class AO extends T {
        constructor(e) {
          super(), this.principal = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AO, e, t);
        }
        static $() {
          return ["CanvasAccessPrincipal|1 user_id 5 principal|2 group_id 3 principal"];
        }
      }
      class JO extends T {
        constructor(e) {
          super(), this.principals = [], this.openToTeam = !1, this.expectedStateToken = "", this.owningTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JO, e, t);
        }
        static $() {
          return ["CanvasShareAccessState|1 principals #0*|2 open_to_team 8|3 expected_state_token 9|4 owning_team_id 5", AO];
        }
      }
      class RO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RO, e, t);
        }
        static $() {
          return ["GetCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class BO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BO, e, t);
        }
        static $() {
          return ["GetCanvasShareAccessResponse|1 state #0", JO];
        }
      }
      class MO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.principals = [], this.expectedStateToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MO, e, t);
        }
        static $() {
          return ["UpdateCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9|3 principals #0*|4 expected_state_token 9", AO];
        }
      }
      class qO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qO, e, t);
        }
        static $() {
          return ["UpdateCanvasShareAccessResponse|1 state #0", JO];
        }
      }
      class OO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OO, e, t);
        }
        static $() {
          return ["DeleteCanvasRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class DO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DO, e, t);
        }
        static $() {
          return ["DeleteCanvasResponse"];
        }
      }
      class NO extends T {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NO, e, t);
        }
        static $() {
          return ["RenameCanvasRequest|1 store_id 9|2 canvas_id 9|3 title 9"];
        }
      }
      class UO extends T {
        constructor(e) {
          super(), this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UO, e, t);
        }
        static $() {
          return ["RenameCanvasResponse|1 title 9"];
        }
      }
      class FO extends T {
        constructor(e) {
          super(), this.conversationId = "", this.title = "", this.visibility = br.UNSPECIFIED, this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FO, e, t);
        }
        static $() {
          return ["ShareConversationRequest|1 conversation_id 9|2 title 9|3 visibility #0|4 messages #1*|5 latest_plan #2?", br, I.hS, rO];
        }
      }
      class $O extends T {
        constructor(e) {
          super(), this.shareId = "", this.shareUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($O, e, t);
        }
        static $() {
          return ["ShareConversationResponse|1 share_id 9|2 share_url 9|3 redactions 5?"];
        }
      }
      class LO extends T {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LO, e, t);
        }
        static $() {
          return ["GetSharedConversationRequest|1 share_id 9"];
        }
      }
      class jO extends T {
        constructor(e) {
          super(), this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jO, e, t);
        }
        static $() {
          return ["GetSharedConversationResponse|1 metadata #0|2 messages #1*|3 latest_plan #2?", tO, I.hS, rO];
        }
      }
      class GO extends T {
        constructor(e) {
          super(), this.visibilities = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GO, e, t);
        }
        static $() {
          return ["ListSharedConversationsRequest|1 visibility #0?|2 creator_id 5?|3 created_before 9?|4 visibilities #0*|5 team_id 5?|6 conversation_id 9?", br];
        }
      }
      class zO extends T {
        constructor(e) {
          super(), this.shares = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zO, e, t);
        }
        static $() {
          return ["ListSharedConversationsResponse|1 shares #0*|2 has_more 8", tO];
        }
      }
      class HO extends T {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HO, e, t);
        }
        static $() {
          return ["DeleteSharedConversationRequest|1 share_id 9"];
        }
      }
      class WO extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WO, e, t);
        }
        static $() {
          return ["DeleteSharedConversationResponse|1 success 8"];
        }
      }
      class KO extends T {
        constructor(e) {
          super(), this.shareId = "", this.visibility = br.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KO, e, t);
        }
        static $() {
          return ["UpdateSharedConversationVisibilityRequest|1 share_id 9|2 visibility #0", br];
        }
      }
      class VO extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VO, e, t);
        }
        static $() {
          return ["UpdateSharedConversationVisibilityResponse|1 success 8"];
        }
      }
      class YO extends T {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YO, e, t);
        }
        static $() {
          return ["GetPublicSharedConversationRequest|1 share_id 9"];
        }
      }
      class ZO extends T {
        constructor(e) {
          super(), this.messages = [], this.allowIndexing = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZO, e, t);
        }
        static $() {
          return ["GetPublicSharedConversationResponse|1 metadata #0|2 messages #1*|3 allow_indexing 8|4 latest_plan #2?", tO, I.hS, rO];
        }
      }
      class QO extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QO, e, t);
        }
        static $() {
          return ["GetTeamSharedConversationSettingsRequest|1 team_id 5"];
        }
      }
      class XO extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XO().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XO().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XO().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XO, e, t);
        }
        static $() {
          return ["GetTeamSharedConversationSettingsResponse|1 settings #0", av];
        }
      }
      class eD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eD, e, t);
        }
        static $() {
          return ["UpdateTeamSharedConversationSettingsRequest|1 team_id 5|2 settings #0", av];
        }
      }
      class tD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tD, e, t);
        }
        static $() {
          return ["UpdateTeamSharedConversationSettingsResponse"];
        }
      }
      class rD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rD, e, t);
        }
        static $() {
          return ["SmartAutoSettings|1 enabled 8?|2 optimize_for #0?|3 show_routed_model 8?|4 router_model_grants #1?|5 router_model_pool #2?", oD, nD, sD];
        }
      }
      class nD extends T {
        constructor(e) {
          super(), this.mcids = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nD, e, t);
        }
        static $() {
          return ["RouterModelGrants|1 mcids 9*"];
        }
      }
      class sD extends T {
        constructor(e) {
          super(), this.type = "", this.list = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sD, e, t);
        }
        static $() {
          return ["RouterModelPool|1 type 9|2 list 9*"];
        }
      }
      class oD extends T {
        constructor(e) {
          super(), this.allowedValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oD, e, t);
        }
        static $() {
          return ["SmartAutoOptimizeForSettings|1 allowed_values 9*"];
        }
      }
      class iD extends T {
        constructor(e) {
          super(), this.model = xr.UNSPECIFIED, this.mode = Er.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iD, e, t);
        }
        static $() {
          return ["ImposedModelPolicy|1 model #0|2 mode #1", xr, Er];
        }
      }
      class aD extends T {
        constructor(e) {
          super(), this.modelId = "", this.displayName = "", this.severity = Cr.UNSPECIFIED, this.blocked = !1, this.mcid = "", this.routerGranted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aD, e, t);
        }
        static $() {
          return ["SmartAutoRequiredModel|1 model_id 9|2 display_name 9|3 severity #0|4 blocked 8|5 mcid 9|6 router_granted 8", Cr];
        }
      }
      class cD extends T {
        constructor(e) {
          super(), this.teamNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cD, e, t);
        }
        static $() {
          return ["SmartAutoMemberTeamConflict|1 model #0|2 team_names 9*", aD];
        }
      }
      class lD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lD, e, t);
        }
        static $() {
          return ["GetTeamSmartAutoSettingsRequest|1 team_id 5"];
        }
      }
      class uD extends T {
        constructor(e) {
          super(), this.canEnable = !1, this.requiredModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uD, e, t);
        }
        static $() {
          return ["GetTeamSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 required_models #1*|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?|7 imposed_model_policy #2", rD, aD, iD];
        }
      }
      class dD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dD, e, t);
        }
        static $() {
          return ["UpdateTeamSmartAutoSettingsRequest|1 team_id 5|2 settings #0|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?|6 imposed_model_policy #1", rD, iD];
        }
      }
      class pD extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pD, e, t);
        }
        static $() {
          return ["UpdateTeamSmartAutoSettingsResponse"];
        }
      }
      class mD extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mD, e, t);
        }
        static $() {
          return ["GetTeamPromptCachingSettingsRequest|1 team_id 5"];
        }
      }
      class hD extends T {
        constructor(e) {
          super(), this.claudeCacheTtl = Tr.UNSPECIFIED, this.canConfigure = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hD, e, t);
        }
        static $() {
          return ["GetTeamPromptCachingSettingsResponse|1 claude_cache_ttl #0|2 can_configure 8", Tr];
        }
      }