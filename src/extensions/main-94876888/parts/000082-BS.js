class BS extends kS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new BS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new BS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new BS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(BS, e, t);
      }
      static $() {
        return ["CursorPositionAction"];
      }
    }
    class zS extends kS {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new zS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new zS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new zS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(zS, e, t);
      }
      static $() {
        return ["ComputerUseResult|1 success #0 result|2 error #1 result", LS, VS];
      }
    }
    class LS extends kS {
      constructor(e) {
        super(), this.actionCount = 0, this.durationMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new LS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new LS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new LS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(LS, e, t);
      }
      static $() {
        return ["ComputerUseSuccess|1 action_count 5|2 duration_ms 5|3 screenshot 9?|4 log 9?|5 screenshot_path 9?|6 cursor_position #0?|7 settle_ms 5?|9 driver #1?", PS, IS];
      }
    }
    class VS extends kS {
      constructor(e) {
        super(), this.error = "", this.actionCount = 0, this.durationMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new VS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new VS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new VS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(VS, e, t);
      }
      static $() {
        return ["ComputerUseError|1 error 9|2 action_count 5|3 duration_ms 5|4 log 9?|5 screenshot 9?|6 screenshot_path 9?|7 driver #0?", IS];
      }
    }
    class KS extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class WS extends KS {
      constructor(e) {
        super(), this.apiKey = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new WS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new WS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new WS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(WS, e, t);
      }
      static $() {
        return ["ApiKeyCredentials|1 api_key 9|2 base_url 9?"];
      }
    }
    class HS extends KS {
      constructor(e) {
        super(), this.apiKey = "", this.baseUrl = "", this.deployment = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new HS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new HS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new HS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(HS, e, t);
      }
      static $() {
        return ["AzureCredentials|1 api_key 9|2 base_url 9|3 deployment 9"];
      }
    }
    class YS extends KS {
      constructor(e) {
        super(), this.accessKey = "", this.secretKey = "", this.region = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new YS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new YS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new YS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(YS, e, t);
      }
      static $() {
        return ["BedrockCredentials|1 access_key 9|2 secret_key 9|3 region 9|4 session_token 9?"];
      }
    }
    class ZS extends KS {
      constructor(e) {
        super(), this.id = "", this.value = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ZS().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ZS().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ZS().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ZS, e, t);
      }
      static $() {
        return ["RequestedModel.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    const GS = "agent.v1.";
    class XS extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return GS;
      }
    }
    var QS = zr(Fr.proto3, GS, "SelectedPluginCapabilityType", [[0, "UNSPECIFIED"], [1, "COMMAND"], [2, "SKILL"], [3, "SUBAGENT"]], 1);
    class ek extends XS {
      constructor(e) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.path = "", this.mimeType = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ek().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ek().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ek().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ek, e, t);
      }
      static $() {
        return ["SelectedImage|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 path 9|4 dimension #2|7 mime_type 9", tk, nk, rk];
      }
    }
    class tk extends XS {
      constructor(e) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tk, e, t);
      }
      static $() {
        return ["SelectedImage.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class rk extends XS {
      constructor(e) {
        super(), this.width = 0, this.height = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rk, e, t);
      }
      static $() {
        return ["SelectedImage.Dimension|1 width 5|2 height 5"];
      }
    }
    class nk extends XS {
      constructor(e) {
        super(), this.uploadId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nk, e, t);
      }
      static $() {
        return ["PromptUploadRef|1 upload_id 9"];
      }
    }
    class sk extends XS {
      constructor(e) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.filename = "", this.mimeType = "", this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sk, e, t);
      }
      static $() {
        return ["SelectedDocument|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 filename 9|4 mime_type 9|7 path 9", ok, nk];
      }
    }
    class ok extends XS {
      constructor(e) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ok().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ok().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ok().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ok, e, t);
      }
      static $() {
        return ["SelectedDocument.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class ik extends XS {
      constructor(e) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.path = "", this.mimeType = "", this.filename = "", this.materializeToFilesystem = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ik().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ik().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ik().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ik, e, t);
      }
      static $() {
        return ["SelectedVideo|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|11 signed_url #1 data_or_blob_id|2 uuid 9|3 path 9|4 fps 2?|7 mime_type 9|10 filename 9|12 materialize_to_filesystem 8", ak, ck];
      }
    }
    class ak extends XS {
      constructor(e) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ak().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ak().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ak().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ak, e, t);
      }
      static $() {
        return ["SelectedVideo.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class ck extends XS {
      constructor(e) {
        super(), this.url = "", this.key = "", this.expiresAtUnixMs = Fr.protoInt64.zero, this.refreshAfterUnixMs = Fr.protoInt64.zero, this.conversationId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ck().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ck().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ck().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ck, e, t);
      }
      static $() {
        return ["SelectedVideo.SignedUrl|1 url 9|2 key 9|3 expires_at_unix_ms 3|4 refresh_after_unix_ms 3|5 conversation_id 9"];
      }
    }
    class uk extends XS {
      constructor(e) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uk, e, t);
      }
      static $() {
        return ["ExtraContextEntry|1 data 9 data_or_blob_id|2 blob_id 12 data_or_blob_id"];
      }
    }
    class lk extends XS {
      constructor(e) {
        super(), this.content = "", this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lk, e, t);
      }
      static $() {
        return ["SelectedFile|1 content 9|2 path 9|3 relative_path 9?"];
      }
    }
    class dk extends XS {
      constructor(e) {
        super(), this.content = "", this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dk, e, t);
      }
      static $() {
        return ["SelectedCodeSelection|1 content 9|2 path 9|3 relative_path 9?|4 range #0", I_];
      }
    }
    class pk extends XS {
      constructor(e) {
        super(), this.content = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(pk, e, t);
      }
      static $() {
        return ["SelectedTerminal|1 content 9|2 title 9?|3 path 9?"];
      }
    }
    class fk extends XS {
      constructor(e) {
        super(), this.content = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(fk, e, t);
      }
      static $() {
        return ["SelectedTerminalSelection|1 content 9|2 title 9?|3 path 9?|4 range #0", I_];
      }
    }
    class hk extends XS {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(hk, e, t);
      }
      static $() {
        return ["SelectedFolder|1 path 9|2 relative_path 9?|3 directory_tree #0", sw];
      }
    }
    class mk extends XS {
      constructor(e) {
        super(), this.url = "", this.uuid = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(mk, e, t);
      }
      static $() {
        return ["SelectedExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?|6 blob_id 12?"];
      }
    }
    class gk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(gk, e, t);
      }
      static $() {
        return ["SelectedCursorRule|1 rule #0", Rw];
      }
    }
    class yk extends XS {
      constructor(e) {
        super(), this.content = "", this.fullContentLengthCharCount = 0, Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(yk, e, t);
      }
      static $() {
        return ["SelectedGitDiff|1 content 9|2 full_content_length_char_count 5"];
      }
    }
    class _k extends XS {
      constructor(e) {
        super(), this.content = "", this.fullContentLengthCharCount = 0, Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(_k, e, t);
      }
      static $() {
        return ["SelectedGitDiffFromBranchToMain|1 content 9|2 full_content_length_char_count 5"];
      }
    }
    class vk extends XS {
      constructor(e) {
        super(), this.sha = "", this.message = "", this.diff = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(vk, e, t);
      }
      static $() {
        return ["SelectedGitCommit|1 sha 9|2 message 9|3 description 9?|4 diff 9"];
      }
    }
    class wk extends XS {
      constructor(e) {
        super(), this.number = 0, this.url = "", this.folderPath = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(wk, e, t);
      }
      static $() {
        return ["SelectedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9|5 summary_json 9?|6 description 9?|7 blob_id 12?"];
      }
    }
    class bk extends XS {
      constructor(e) {
        super(), this.prUrl = "", this.filePath = "", this.startLine = 0, this.endLine = 0, Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(bk, e, t);
      }
      static $() {
        return ["SelectedGitPRDiffSelection|1 pr_url 9|2 file_path 9|3 start_line 5|4 end_line 5|5 diff_content 9?|6 blob_id 12?"];
      }
    }
    class Sk extends XS {
      constructor(e) {
        super(), this.pluginId = "", this.capabilityType = QS.UNSPECIFIED, this.sourcePath = "", this.snapshotToken = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Sk, e, t);
      }
      static $() {
        return ["SelectedPluginCapabilityRef|1 plugin_id 9|2 capability_type #0|3 source_path 9|4 snapshot_token 9|5 resolved_commit_sha 9?", QS];
      }
    }
    class kk extends XS {
      constructor(e) {
        super(), this.name = "", this.content = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(kk, e, t);
      }
      static $() {
        return ["SelectedCursorCommand|1 name 9|2 content 9|3 plugin_capability #0?|4 full_path 9?|5 display_name 9?", Sk];
      }
    }
    class Ek extends XS {
      constructor(e) {
        super(), this.docId = "", this.name = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Ek, e, t);
      }
      static $() {
        return ["SelectedDocumentation|1 doc_id 9|2 name 9"];
      }
    }
    class xk extends XS {
      constructor(e) {
        super(), this.agentId = "", this.name = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(xk, e, t);
      }
      static $() {
        return ["SelectedPastChat|1 agent_id 9|2 name 9"];
      }
    }
    class Tk extends XS {
      constructor(e) {
        super(), this.name = "", this.path = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Tk, e, t);
      }
      static $() {
        return ["RecentAgent|1 name 9|2 path 9|3 overview 9?"];
      }
    }
    class Ik extends XS {
      constructor(e) {
        super(), this.recentAgents = [], Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Ik, e, t);
      }
      static $() {
        return ["RecentAgentsContext|1 recent_agents #0*", Tk];
      }
    }
    class Pk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Pk, e, t);
      }
      static $() {
        return ["CallFrame|1 function_name 9?|2 url 9?|3 line_number 5?|4 column_number 5?"];
      }
    }
    class Ok extends XS {
      constructor(e) {
        super(), this.callFrames = [], Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Ok, e, t);
      }
      static $() {
        return ["StackTrace|1 call_frames #0*|2 raw_stack_trace 9?", Pk];
      }
    }
    class Ck extends XS {
      constructor(e) {
        super(), this.message = "", this.timestamp = 0, this.level = "", this.clientName = "", this.sessionId = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Ck, e, t);
      }
      static $() {
        return ["SelectedConsoleLog|1 message 9|2 timestamp 1|3 level 9|4 client_name 9|5 session_id 9|6 stack_trace #0?|7 object_data_json 9?", Ok];
      }
    }
    class Ak extends XS {
      constructor(e) {
        super(), this.element = "", this.xpath = "", this.textContent = "", this.extra = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Ak, e, t);
      }
      static $() {
        return ["SelectedUIElement|1 element 9|2 xpath 9|3 text_content 9|4 extra 9|5 component 9?|6 component_props_json 9?"];
      }
    }
    class Rk extends XS {
      constructor(e) {
        super(), this.name = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Rk, e, t);
      }
      static $() {
        return ["SelectedSubagent|1 name 9"];
      }
    }
    class $k extends XS {
      constructor(e) {
        super(), this.browserId = "", this.url = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals($k, e, t);
      }
      static $() {
        return ["SelectedBrowser|1 browser_id 9|2 url 9|3 page_title 9?"];
      }
    }
    class Nk extends XS {
      constructor(e) {
        super(), this.filesToCommit = [], this.filesToExcludeFromCommit = [], this.shouldStageAllChanges = !1, this.filesToCommitWithStatus = [], this.filesToExcludeFromCommitWithStatus = [], Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Nk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionCommitParams|1 files_to_commit 9*|2 files_to_exclude_from_commit 9*|3 should_stage_all_changes 8|4 create_pr_draft 8?|5 files_to_commit_with_status #0*|6 files_to_exclude_from_commit_with_status #0*", Jk];
      }
    }
    class Mk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Mk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionCreateBranchParams"];
      }
    }
    class Jk extends XS {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Jk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitFileWithStatus|1 path 9|2 status 9?"];
      }
    }
    class jk extends XS {
      constructor(e) {
        super(), this.filesToPush = [], Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(jk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionPushParams|1 files_to_push 9*|2 create_pr_draft 8?"];
      }
    }
    class Dk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Dk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionFixMergeConflictsParams|1 base_branch 9?|2 pr_url 9?"];
      }
    }
    class Fk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Fk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionBabysitPrInCloudParams|1 base_branch 9?"];
      }
    }
    class qk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(qk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionUpdateBranchParams|1 base_branch 9?"];
      }
    }
    class Uk extends XS {
      constructor(e) {
        super(), this.remoteBranch = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Uk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitActionPullLocallyParams|1 remote_branch 9"];
      }
    }
    class Bk extends XS {
      constructor(e) {
        super(), this.params = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Bk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Bk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Bk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Bk, e, t);
      }
      static $() {
        return ["SelectedAgenticGitAction|2 commit_params #0 params|6 commit_and_push_params #0 params|3 push_params #1 params|7 create_pr_params #1 params|8 create_pr_with_changes_params #0 params|4 fix_merge_conflicts_params #2 params|11 babysit_pr_in_cloud_params #3 params|14 apply_locally_params #4 params|15 checkout_branch_params #4 params|12 create_branch_and_commit_params #0 params|13 create_branch_commit_and_push_params #0 params|16 update_branch_params #5 params|17 create_branch_params #6 params|5 branch_context #7?|9 path_to_template_file 9?|10 path_to_template_dir 9?", Nk, jk, Dk, Fk, Uk, qk, Mk, zk];
      }
    }
    class zk extends XS {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(zk, e, t);
      }
      static $() {
        return ["SelectedGitBranchContext|1 current_branch 9?|2 base_branch 9?|3 agent_branch_prefix 9?"];
      }
    }
    class Lk extends XS {
      constructor(e) {
        super(), this.selectedImages = [], this.extraContext = [], this.extraContextEntries = [], this.files = [], this.codeSelections = [], this.terminals = [], this.terminalSelections = [], this.folders = [], this.externalLinks = [], this.cursorRules = [], this.cursorCommands = [], this.documentations = [], this.uiElements = [], this.consoleLogs = [], this.gitCommits = [], this.pastChats = [], this.gitPrDiffSelections = [], this.selectedPullRequests = [], this.selectedSubagents = [], this.selectedVideos = [], this.selectedBrowsers = [], this.selectedDocuments = [], this.selectedSkills = [], Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Lk, e, t);
      }
      static $() {
        return ["SelectedContext|1 selected_images #0*|2 invocation_context #1?|3 extra_context 9*|16 extra_context_entries #2*|4 files #3*|5 code_selections #4*|6 terminals #5*|7 terminal_selections #6*|8 folders #7*|9 external_links #8*|10 cursor_rules #9*|18 git_diff #10?|11 git_diff_from_branch_to_main #11?|12 cursor_commands #12*|13 documentations #13*|14 ui_elements #14*|15 console_logs #15*|17 git_commits #16*|19 past_chats #17*|20 git_pr_diff_selections #18*|21 selected_pull_requests #19*|22 selected_subagents #20*|23 selected_videos #21*|24 selected_browsers #22*|25 selected_documents #23*|26 selected_skills #24*|27 recent_agents_context #25?|34 selected_agentic_git_action #26?", ek, Vk, uk, lk, dk, pk, fk, hk, mk, gk, yk, _k, kk, Ek, Ak, Ck, vk, xk, bk, wk, Rk, ik, $k, sk, zw, Ik, Bk];
      }
    }
    class Vk extends XS {
      constructor(e) {
        super(), this.data = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Vk, e, t);
      }
      static $() {
        return ["InvocationContext|1 slack_thread #0 data|2 github_pr #1 data|3 ide_state #2 data|4 microsoft_teams_thread #3 data|10 blob_id 12 data", Kk, Hk, Zk, Wk];
      }
    }
    class Kk extends XS {
      constructor(e) {
        super(), this.thread = "", Fr.proto3.util.initPartial(e, this);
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
        return Fr.proto3.util.equals(Kk, e, t);
      }
      static $() {
        return ["InvocationContext.SlackThread|1 thread 9|2 channel_name 9?|3 channel_purpose 9?|4 channel_topic 9?|5 sender_name 9?|6 sender_id 9?|7 sender_type 9?|8 is_directly_addressed 8?"];
      }
    }