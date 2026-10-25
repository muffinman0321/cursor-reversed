class cD extends R {
        constructor(e) {
          super(), this.title = "", this.visibility = Er.UNSPECIFIED, this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["ShareCanvasRequest|1 title 9|2 visibility #0|3 app_js 12|4 data_json 12|6 canvas_key 9?", Er];
        }
      }
      class lD extends R {
        constructor(e) {
          super(), this.shareId = "", this.shareUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["ShareCanvasResponse|1 share_id 9|2 share_url 9"];
        }
      }
      class uD extends R {
        constructor(e) {
          super(), this.shareId = "", this.metadataOnly = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetSharedCanvasRequest|1 share_id 9|2 metadata_only 8"];
        }
      }
      class dD extends R {
        constructor(e) {
          super(), this.appJs = new Uint8Array(0), this.dataJson = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["GetSharedCanvasResponse|1 metadata #0|2 app_js 12|3 data_json 12", aD];
        }
      }
      class pD extends R {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPublicSharedCanvasRequest|1 share_id 9"];
        }
      }
      class mD extends R {
        constructor(e) {
          super(), this.title = "", n.proto3.util.initPartial(e, this);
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
          return ["PublicSharedCanvasPreview|1 title 9"];
        }
      }
      class hD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetPublicSharedCanvasResponse|1 preview #0", mD];
        }
      }
      class fD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fD, e, t);
        }
        static $() {
          return ["ListSharedCanvasesRequest|1 limit 13?|2 created_before 9?|3 creator_id 9?|4 team_id 9?"];
        }
      }
      class gD extends R {
        constructor(e) {
          super(), this.canvases = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gD, e, t);
        }
        static $() {
          return ["ListSharedCanvasesResponse|1 canvases #0*|2 has_more 8", aD];
        }
      }
      class yD extends R {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yD, e, t);
        }
        static $() {
          return ["DeleteSharedCanvasRequest|1 share_id 9"];
        }
      }
      class wD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wD, e, t);
        }
        static $() {
          return ["DeleteSharedCanvasResponse"];
        }
      }
      class vD extends R {
        constructor(e) {
          super(), this.canvasKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vD, e, t);
        }
        static $() {
          return ["LookupSharedCanvasByKeyRequest|1 canvas_key 9"];
        }
      }
      class _D extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_D, e, t);
        }
        static $() {
          return ["LookupSharedCanvasByKeyResponse|1 share_id 9?|2 visibility #0?|3 share_url 9?|4 updated_at 9?", Er];
        }
      }
      class bD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bD, e, t);
        }
        static $() {
          return ["CloudCanvasMetadata|1 store_id 9|2 canvas_id 9|3 title 9?|4 created_at 9|5 updated_at 9|6 visibility #0?|7 can_share_to_team 8?|8 page_url 9?|9 page_slug 9?|10 can_share_public 8?|11 brand #1?", Tr, Ir];
        }
      }
      class SD extends R {
        constructor(e) {
          super(), this.pageSize = 0, this.pageToken = "", this.sharedOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SD, e, t);
        }
        static $() {
          return ["ListUserCanvasesRequest|1 page_size 5|2 page_token 9|3 shared_only 8"];
        }
      }
      class kD extends R {
        constructor(e) {
          super(), this.canvases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kD, e, t);
        }
        static $() {
          return ["ListUserCanvasesResponse|1 store_id 9?|2 canvases #0*|3 next_page_token 9?", bD];
        }
      }
      class xD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xD, e, t);
        }
        static $() {
          return ["GetCanvasMetadataRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class ED extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ED().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ED().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ED().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ED, e, t);
        }
        static $() {
          return ["GetCanvasMetadataResponse|1 metadata #0", bD];
        }
      }
      class ID extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ID().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ID().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ID().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ID, e, t);
        }
        static $() {
          return ["GetCanvasPayloadRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class TD extends R {
        constructor(e) {
          super(), this.renderBundleGzip = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TD, e, t);
        }
        static $() {
          return ["GetCanvasPayloadResponse|1 metadata #0|2 render_bundle_gzip 12|3 data_json 12?", bD];
        }
      }
      class CD extends R {
        constructor(e) {
          super(), this.storeId = "", this.documentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CD, e, t);
        }
        static $() {
          return ["GetDocumentPayloadRequest|1 store_id 9|2 document_id 9"];
        }
      }
      class PD extends R {
        constructor(e) {
          super(), this.name = "", this.url = "", this.expiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PD, e, t);
        }
        static $() {
          return ["DocumentPayloadAssetUrl|1 name 9|2 url 9|3 expires_at_ms 3"];
        }
      }
      class AD extends R {
        constructor(e) {
          super(), this.content = "", this.assets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AD, e, t);
        }
        static $() {
          return ["GetDocumentPayloadResponse|1 content 9|2 assets #0*", PD];
        }
      }
      class RD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.visibility = Tr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RD, e, t);
        }
        static $() {
          return ["SetCanvasVisibilityRequest|1 store_id 9|2 canvas_id 9|3 visibility #0", Tr];
        }
      }
      class MD extends R {
        constructor(e) {
          super(), this.visibility = Tr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MD, e, t);
        }
        static $() {
          return ["SetCanvasVisibilityResponse|1 visibility #0|2 page_url 9?|3 page_slug 9?", Tr];
        }
      }
      class JD extends R {
        constructor(e) {
          super(), this.principal = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JD, e, t);
        }
        static $() {
          return ["CanvasAccessPrincipal|1 user_id 5 principal|2 group_id 3 principal"];
        }
      }
      class OD extends R {
        constructor(e) {
          super(), this.principals = [], this.openToTeam = !1, this.expectedStateToken = "", this.owningTeamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OD, e, t);
        }
        static $() {
          return ["CanvasShareAccessState|1 principals #0*|2 open_to_team 8|3 expected_state_token 9|4 owning_team_id 5", JD];
        }
      }
      class BD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BD, e, t);
        }
        static $() {
          return ["GetCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class DD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DD, e, t);
        }
        static $() {
          return ["GetCanvasShareAccessResponse|1 state #0", OD];
        }
      }
      class qD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.principals = [], this.expectedStateToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qD, e, t);
        }
        static $() {
          return ["UpdateCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9|3 principals #0*|4 expected_state_token 9", JD];
        }
      }
      class ND extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ND().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ND().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ND().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ND, e, t);
        }
        static $() {
          return ["UpdateCanvasShareAccessResponse|1 state #0", OD];
        }
      }
      class FD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FD, e, t);
        }
        static $() {
          return ["DeleteCanvasRequest|1 store_id 9|2 canvas_id 9"];
        }
      }
      class UD extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UD, e, t);
        }
        static $() {
          return ["DeleteCanvasResponse"];
        }
      }
      class LD extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LD, e, t);
        }
        static $() {
          return ["RenameCanvasRequest|1 store_id 9|2 canvas_id 9|3 title 9"];
        }
      }
      class $D extends R {
        constructor(e) {
          super(), this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($D, e, t);
        }
        static $() {
          return ["RenameCanvasResponse|1 title 9"];
        }
      }
      class jD extends R {
        constructor(e) {
          super(), this.conversationId = "", this.title = "", this.visibility = xr.UNSPECIFIED, this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jD, e, t);
        }
        static $() {
          return ["ShareConversationRequest|1 conversation_id 9|2 title 9|3 visibility #0|4 messages #1*|5 latest_plan #2?", xr, T.hS, oD];
        }
      }
      class GD extends R {
        constructor(e) {
          super(), this.shareId = "", this.shareUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GD, e, t);
        }
        static $() {
          return ["ShareConversationResponse|1 share_id 9|2 share_url 9|3 redactions 5?"];
        }
      }
      class zD extends R {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zD, e, t);
        }
        static $() {
          return ["GetSharedConversationRequest|1 share_id 9"];
        }
      }
      class WD extends R {
        constructor(e) {
          super(), this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WD, e, t);
        }
        static $() {
          return ["GetSharedConversationResponse|1 metadata #0|2 messages #1*|3 latest_plan #2?", sD, T.hS, oD];
        }
      }
      class HD extends R {
        constructor(e) {
          super(), this.visibilities = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HD, e, t);
        }
        static $() {
          return ["ListSharedConversationsRequest|1 visibility #0?|2 creator_id 5?|3 created_before 9?|4 visibilities #0*|5 team_id 5?|6 conversation_id 9?", xr];
        }
      }
      class KD extends R {
        constructor(e) {
          super(), this.shares = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KD, e, t);
        }
        static $() {
          return ["ListSharedConversationsResponse|1 shares #0*|2 has_more 8", sD];
        }
      }
      class VD extends R {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VD, e, t);
        }
        static $() {
          return ["DeleteSharedConversationRequest|1 share_id 9"];
        }
      }
      class YD extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YD, e, t);
        }
        static $() {
          return ["DeleteSharedConversationResponse|1 success 8"];
        }
      }
      class QD extends R {
        constructor(e) {
          super(), this.shareId = "", this.visibility = xr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QD, e, t);
        }
        static $() {
          return ["UpdateSharedConversationVisibilityRequest|1 share_id 9|2 visibility #0", xr];
        }
      }
      class XD extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XD, e, t);
        }
        static $() {
          return ["UpdateSharedConversationVisibilityResponse|1 success 8"];
        }
      }
      class ZD extends R {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZD().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZD().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZD().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZD, e, t);
        }
        static $() {
          return ["GetPublicSharedConversationRequest|1 share_id 9"];
        }
      }
      class eq extends R {
        constructor(e) {
          super(), this.messages = [], this.allowIndexing = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eq, e, t);
        }
        static $() {
          return ["GetPublicSharedConversationResponse|1 metadata #0|2 messages #1*|3 allow_indexing 8|4 latest_plan #2?", sD, T.hS, oD];
        }
      }
      class tq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tq, e, t);
        }
        static $() {
          return ["GetTeamSharedConversationSettingsRequest|1 team_id 5"];
        }
      }
      class rq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rq, e, t);
        }
        static $() {
          return ["GetTeamSharedConversationSettingsResponse|1 settings #0", uv];
        }
      }
      class nq extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nq, e, t);
        }
        static $() {
          return ["UpdateTeamSharedConversationSettingsRequest|1 team_id 5|2 settings #0", uv];
        }
      }
      class sq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sq, e, t);
        }
        static $() {
          return ["UpdateTeamSharedConversationSettingsResponse"];
        }
      }
      class oq extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oq, e, t);
        }
        static $() {
          return ["SmartAutoSettings|1 enabled 8?|2 optimize_for #0?|3 show_routed_model 8?|4 router_model_grants #1?|5 router_model_pool #2?", cq, iq, aq];
        }
      }
      class iq extends R {
        constructor(e) {
          super(), this.mcids = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iq, e, t);
        }
        static $() {
          return ["RouterModelGrants|1 mcids 9*"];
        }
      }
      class aq extends R {
        constructor(e) {
          super(), this.type = "", this.list = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aq, e, t);
        }
        static $() {
          return ["RouterModelPool|1 type 9|2 list 9*"];
        }
      }
      class cq extends R {
        constructor(e) {
          super(), this.allowedValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cq, e, t);
        }
        static $() {
          return ["SmartAutoOptimizeForSettings|1 allowed_values 9*"];
        }
      }
      class lq extends R {
        constructor(e) {
          super(), this.model = Cr.UNSPECIFIED, this.mode = Pr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lq, e, t);
        }
        static $() {
          return ["ImposedModelPolicy|1 model #0|2 mode #1", Cr, Pr];
        }
      }
      class uq extends R {
        constructor(e) {
          super(), this.modelId = "", this.displayName = "", this.severity = Ar.UNSPECIFIED, this.blocked = !1, this.mcid = "", this.routerGranted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uq().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uq().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uq().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uq, e, t);
        }
        static $() {
          return ["SmartAutoRequiredModel|1 model_id 9|2 display_name 9|3 severity #0|4 blocked 8|5 mcid 9|6 router_granted 8", Ar];
        }
      }