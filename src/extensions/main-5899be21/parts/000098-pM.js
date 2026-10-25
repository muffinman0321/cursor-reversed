class pM extends tO {
      constructor(t) {
        super(), this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pM, t, r);
      }
      static $() {
        return ["TaskSubagentReturnValue|1 summary 9"];
      }
    }
    class hM extends tO {
      constructor(t) {
        super(), this.plan = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hM, t, r);
      }
      static $() {
        return ["SpecSubagentParams|1 plan 9"];
      }
    }
    class gM extends tO {
      constructor(t) {
        super(), this.summary = "", this.stringReplacements = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gM, t, r);
      }
      static $() {
        return ["SpecSubagentReturnValue|1 summary 9|2 string_replacements #0*", _M];
      }
    }
    class _M extends tO {
      constructor(t) {
        super(), this.oldString = "", this.newString = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _M().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _M().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _M().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_M, t, r);
      }
      static $() {
        return ["StringReplacement|1 old_string 9|2 new_string 9"];
      }
    }
    class yM extends tO {
      constructor(t) {
        super(), this.rootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yM, t, r);
      }
      static $() {
        return ["ProjectLayout|1 root_path 9|2 content #0|3 list_dir_v2_result #1?", wM, uU];
      }
    }
    class wM extends tO {
      constructor(t) {
        super(), this.directories = [], this.files = [], this.hiddenFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wM, t, r);
      }
      static $() {
        return ["ProjectLayoutDirectoryContent|1 directories #0*|2 files #1*|3 total_files 5?|4 total_subfolders 5?|5 hidden_files #1*", JM, SM];
      }
    }
    class JM extends tO {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JM, t, r);
      }
      static $() {
        return ["ProjectLayoutDirectory|1 name 9|2 content #0", wM];
      }
    }
    class SM extends tO {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SM, t, r);
      }
      static $() {
        return ["ProjectLayoutFile|1 name 9"];
      }
    }
    class BM extends tO {
      constructor(t) {
        super(), this.fileStates = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BM, t, r);
      }
      static $() {
        return ["ConvertOALToNALRequest|1 request #0|2 file_states 9,#1", TO, $b];
      }
    }
    class qM extends tO {
      constructor(t) {
        super(), this.blobs = {}, this.bubbleCheckpoints = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qM, t, r);
      }
      static $() {
        return ["ConvertOALToNALResponse|1 conversation_state #0|2 blobs 9,12|3 bubble_checkpoints 9,#0", Hb];
      }
    }
    const bM = "aiserver.v1.";
    class vM extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return bM;
      }
    }
    a.proto3, a.proto3, a.proto3;
    class kM extends vM {
      constructor(t) {
        super(), this.file = "", this.startLine = 0, this.endLine = 0, this.codeLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kM, t, r);
      }
      static $() {
        return ["BugLocation|1 file 9|2 start_line 5|3 end_line 5|4 code_lines 9*"];
      }
    }
    class PM extends vM {
      constructor(t) {
        super(), this.locations = [], this.id = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PM, t, r);
      }
      static $() {
        return ["BugReport|1 locations #0*|2 id 9|3 description 9|4 confidence 2?|5 category 9?|6 severity 9?|7 title 9?|9 rationale 9?|10 triggered_by_rule_id 9?|11 model_confidence 2?", kM];
      }
    }
    class IM extends vM {
      constructor(t) {
        super(), this.bugReports = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IM, t, r);
      }
      static $() {
        return ["BugReports|1 bug_reports #0*", PM];
      }
    }
    class TM extends vM {
      constructor(t) {
        super(), this.contextFiles = [], this.inBackgroundSubsidized = !1, this.hasTelemetry = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TM, t, r);
      }
      static $() {
        return ["StreamBugBotRequest|1 git_diff #0|13 context_files #1*|2 model_details #2|3 user_instructions 9?|4 bug_detection_guidelines 9?|5 iterations 5?|12 unified_context_lines 5?|6 in_background_subsidized 8|7 session_id 9?|8 price_id 9?|9 has_telemetry 8|10 constrain_to_file 9?|11 constrain_to_range #3?|14 deep_review 8?", Oa, Wa, cu, xM];
      }
    }
    class xM extends vM {
      constructor(t) {
        super(), this.startLine = 0, this.endLineInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xM, t, r);
      }
      static $() {
        return ["StreamBugBotRequest.Range|1 start_line 5|2 end_line_inclusive 5"];
      }
    }
    class EM extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class RM extends EM {
      constructor(t) {
        super(), this.line = 0, this.character = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RM, t, r);
      }
      static $() {
        return ["LspSubgraphPosition|1 line 5|2 character 5"];
      }
    }
    class CM extends EM {
      constructor(t) {
        super(), this.startLine = 0, this.startCharacter = 0, this.endLine = 0, this.endCharacter = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CM, t, r);
      }
      static $() {
        return ["LspSubgraphRange|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
      }
    }
    class UM extends EM {
      constructor(t) {
        super(), this.type = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UM, t, r);
      }
      static $() {
        return ["LspSubgraphContextItem|1 uri 9?|2 type 9|3 content 9|4 range #0?", CM];
      }
    }
    class AM extends EM {
      constructor(t) {
        super(), this.uri = "", this.symbolName = "", this.positions = [], this.contextItems = [], this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AM, t, r);
      }
      static $() {
        return ["LspSubgraphFullContext|1 uri 9|2 symbol_name 9|3 positions #0*|4 context_items #1*|5 score 2", RM, UM];
      }
    }
    const OM = "aiserver.v1.";
    class NM extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return OM;
      }
    }
    var MM = (0, u.QT)(a.proto3, OM, "FSUploadErrorType", [[0, "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"], [1, "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"], [2, "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"]]),
      $M = (0, u.QT)(a.proto3, OM, "FSSyncErrorType", [[0, "FS_SYNC_ERROR_TYPE_UNSPECIFIED"], [1, "FS_SYNC_ERROR_TYPE_NON_EXISTANT"], [2, "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"]]);
    class DM extends NM {
      constructor(t) {
        super(), this.uuid = "", this.relativeWorkspacePath = "", this.contents = "", this.modelVersion = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DM, t, r);
      }
      static $() {
        return ["FSUploadFileRequest|1 uuid 9|2 relative_workspace_path 9|3 contents 9|4 model_version 5|5 sha256_hash 9?"];
      }
    }
    class FM extends NM {
      constructor(t) {
        super(), this.error = MM.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FM, t, r);
      }
      static $() {
        return ["FSUploadFileResponse|1 error #0", MM];
      }
    }
    class LM extends NM {
      constructor(t) {
        super(), this.modelVersion = 0, this.relativeWorkspacePath = "", this.updates = [], this.expectedFileLength = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LM, t, r);
      }
      static $() {
        return ["FilesyncUpdateWithModelVersion|1 model_version 5|2 relative_workspace_path 9|3 updates #0*|4 expected_file_length 5", GM];
      }
    }
    class GM extends NM {
      constructor(t) {
        super(), this.startPosition = 0, this.endPosition = 0, this.changeLength = 0, this.replacedString = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GM, t, r);
      }
      static $() {
        return ["SingleUpdateRequest|1 start_position 5|2 end_position 5|3 change_length 5|4 replaced_string 9|5 range #0", Da];
      }
    }
    class zM extends NM {
      constructor(t) {
        super(), this.uuid = "", this.relativeWorkspacePath = "", this.modelVersion = 0, this.filesyncUpdates = [], this.sha256Hash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zM, t, r);
      }
      static $() {
        return ["FSSyncFileRequest|1 uuid 9|2 relative_workspace_path 9|3 model_version 5|4 filesync_updates #0*|5 sha256_hash 9", LM];
      }
    }
    class KM extends NM {
      constructor(t) {
        super(), this.error = $M.FS_SYNC_ERROR_TYPE_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KM, t, r);
      }
      static $() {
        return ["FSSyncFileResponse|1 error #0", $M];
      }
    }
    class jM extends NM {
      constructor(t) {
        super(), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jM, t, r);
      }
      static $() {
        return ["FSIsEnabledForUserRequest|1 uuid 9"];
      }
    }
    class VM extends NM {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VM, t, r);
      }
      static $() {
        return ["FSIsEnabledForUserResponse|1 enabled 8"];
      }
    }
    class HM extends NM {
      constructor(t) {
        super(), this.uuid = "", this.authId = "", this.relativeWorkspacePath = "", this.modelVersion = 0, this.filesyncUpdates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HM, t, r);
      }
      static $() {
        return ["FSGetFileContentsRequest|1 uuid 9|2 auth_id 9|3 relative_workspace_path 9|4 model_version 5|5 filesync_updates #0*|6 sha256_hash 9?|7 earliest_time #1?", LM, a.Timestamp];
      }
    }
    class WM extends NM {
      constructor(t) {
        super(), this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WM, t, r);
      }
      static $() {
        return ["FSGetFileContentsResponse|1 contents 9|2 sha256_hash 9?"];
      }
    }
    class QM extends NM {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.required = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QM, t, r);
      }
      static $() {
        return ["FileRequest|1 relative_workspace_path 9|2 requested_version 5?|3 sha256_hash 9?|4 required 8|5 earliest_time #0?", a.Timestamp];
      }
    }
    class YM extends NM {
      constructor(t) {
        super(), this.authId = "", this.filesyncUpdates = [], this.fileRequests = [], this.getAllRecentFiles = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YM, t, r);
      }
      static $() {
        return ["FSGetMultiFileContentsRequest|1 auth_id 9|2 filesync_updates #0*|3 file_requests #1*|4 get_all_recent_files 8", LM, QM];
      }
    }
    class XM extends NM {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.modelVersion = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XM, t, r);
      }
      static $() {
        return ["FileRetrieved|1 relative_workspace_path 9|2 contents 9|3 model_version 5|4 last_modified #0", a.Timestamp];
      }
    }
    class ZM extends NM {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZM, t, r);
      }
      static $() {
        return ["FSGetMultiFileContentsResponse|1 files #0*", XM];
      }
    }
    class t$ extends NM {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t$, t, r);
      }
      static $() {
        return ["FSInternalHealthCheckRequest|1 from_server 8?"];
      }
    }
    class r$ extends NM {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r$, t, r);
      }
      static $() {
        return ["FSInternalHealthCheckResponse|1 success 8"];
      }
    }
    class e$ extends NM {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e$, t, r);
      }
      static $() {
        return ["FSConfigRequest"];
      }
    }
    class n$ extends NM {
      constructor(t) {
        super(), this.checkFilesyncHashPercent = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n$, t, r);
      }
      static $() {
        return ["FSConfigResponse|1 check_filesync_hash_percent 2|2 rate_limiter_breaker_reset_time_ms 5?|3 rate_limiter_rps 5?|4 rate_limiter_burst_capacity 5?|5 max_recent_updates_stored 5?|6 max_model_version_cache_size 5?|7 max_file_size_to_sync_bytes 5?|8 sync_retry_max_attempts 5?|9 sync_retry_initial_delay_ms 5?|10 sync_retry_time_multiplier 5?|11 file_sync_status_max_cache_size 5?|12 successive_syncs_required_for_reliance 5?|13 extra_successful_syncs_needed_after_errors 5?|14 big_change_stripping_threshold_bytes 5?|15 last_n_updates_to_send 5?|16 file_sync_status_ttl_ms 5?|17 sync_debounce_ms 5?|18 sync_update_threshold 5?"];
      }
    }
    const s$ = "aiserver.v1.";
    class i$ extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return s$;
      }
    }
    a.proto3;
    var o$ = (0, u.QT)(a.proto3, s$, "CppSource", [[0, "UNSPECIFIED"], [1, "LINE_CHANGE"], [2, "TYPING"], [3, "OPTION_HOLD"], [4, "LINTER_ERRORS"], [5, "PARAMETER_HINTS"], [6, "CURSOR_PREDICTION"], [7, "MANUAL_TRIGGER"], [8, "EDITOR_CHANGE"], [9, "LSP_SUGGESTIONS"]], 1);
    class a$ extends i$ {
      constructor(t) {
        super(), this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a$, t, r);
      }
      static $() {
        return ["CppIntentInfo|1 source 9"];
      }
    }
    class u$ extends i$ {
      constructor(t) {
        super(), this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u$, t, r);
      }
      static $() {
        return ["LspSuggestion|1 label 9"];
      }
    }
    class c$ extends i$ {
      constructor(t) {
        super(), this.suggestions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c$, t, r);
      }
      static $() {
        return ["LspSuggestedItems|1 suggestions #0*", u$];
      }
    }
    class l$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l$, t, r);
      }
      static $() {
        return ["ShouldTurnOnCppOnboardingRequest"];
      }
    }
    class m$ extends i$ {
      constructor(t) {
        super(), this.shouldTurnOnCppOnboarding = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m$, t, r);
      }
      static $() {
        return ["ShouldTurnOnCppOnboardingResponse|1 should_turn_on_cpp_onboarding 8"];
      }
    }
    class d$ extends i$ {
      constructor(t) {
        super(), this.diffHistory = [], this.contextItems = [], this.diffHistoryKeys = [], this.fileDiffHistories = [], this.mergedDiffHistories = [], this.blockDiffPatches = [], this.parameterHints = [], this.lspContexts = [], this.additionalFiles = [], this.filesyncUpdates = [], this.timeSinceRequestStart = 0, this.timeAtRequestSend = 0, this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d$, t, r);
      }
      static $() {
        return ["StreamCppRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 additional_files #8*|20 control_token #9?|21 client_time 1?|22 filesync_updates #10*|23 time_since_request_start 1|24 time_at_request_send 1|25 client_timezone_offset 1?|26 lsp_suggested_items #11?|27 supports_cpt 8?|28 supports_crlf_cpt 8?|29 code_results #12*", iu, gu, C$, x$, yF, U$, AM, a$, T$, f$, LM, c$, nm];
      }
    }
    var f$ = (0, u.QT)(a.proto3, s$, "StreamCppRequest.ControlToken", [[0, "UNSPECIFIED"], [1, "QUIET"], [2, "LOUD"], [3, "OP"]], 1);
    class p$ extends i$ {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p$, t, r);
      }
      static $() {
        return ["StreamCppResponse|1 text 9|2 suggestion_start_line 5?|3 suggestion_confidence 5?|4 done_stream 8?|5 debug_model_output 9?|6 debug_model_input 9?|7 debug_stream_time 9?|8 debug_total_time 9?|9 debug_ttft_time 9?|10 debug_server_timing 9?|11 range_to_replace #0?|12 cursor_prediction_target #1?|13 done_edit 8?|14 model_info #2?|15 begin_edit 8?|16 should_remove_leading_eol 8?|17 binding_id 9?", ja, h$, g$];
      }
    }
    class h$ extends i$ {
      constructor(t) {
        super(), this.relativePath = "", this.lineNumberOneIndexed = 0, this.expectedContent = "", this.shouldRetriggerCpp = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h$, t, r);
      }
      static $() {
        return ["StreamCppResponse.CursorPredictionTarget|1 relative_path 9|2 line_number_one_indexed 5|3 expected_content 9|4 should_retrigger_cpp 8"];
      }
    }
    class g$ extends i$ {
      constructor(t) {
        super(), this.isFusedCursorPredictionModel = !1, this.isMultidiffModel = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g$, t, r);
      }
      static $() {
        return ["StreamCppResponse.ModelInfo|1 is_fused_cursor_prediction_model 8|2 is_multidiff_model 8"];
      }
    }
    class _$ extends i$ {
      constructor(t) {
        super(), this.model = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_$, t, r);
      }
      static $() {
        return ["CppConfigRequest|1 is_nightly 8?|2 model 9|3 supports_cpt 8?"];
      }
    }
    class y$ extends i$ {
      constructor(t) {
        super(), this.heuristics = [], this.excludeRecentlyViewedFilesPatterns = [], this.enableRvfTracking = !1, this.globalDebounceDurationMillis = 0, this.clientDebounceDurationMillis = 0, this.cppUrl = "", this.useWhitespaceDiffHistory = !1, this.enableFilesyncDebounceSkipping = !1, this.checkFilesyncHashPercent = 0, this.geoCppBackendUrl = "", this.isFusedCursorPredictionModel = !1, this.includeUnchangedLines = !1, this.shouldFetchRvfText = !1, this.allowsTabChunks = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y$, t, r);
      }
      static $() {
        return ["CppConfigResponse|1 above_radius 5?|2 below_radius 5?|4 merge_behavior #0?|5 is_on 8?|6 is_ghost_text 8?|7 should_let_user_enable_cpp_even_if_not_pro 8?|8 heuristics #1*|9 exclude_recently_viewed_files_patterns 9*|10 enable_rvf_tracking 8|11 global_debounce_duration_millis 5|12 client_debounce_duration_millis 5|13 cpp_url 9|14 use_whitespace_diff_history 8|15 import_prediction_config #2|16 enable_filesync_debounce_skipping 8|17 check_filesync_hash_percent 2|18 geo_cpp_backend_url 9|19 recently_rejected_edit_thresholds #3?|20 is_fused_cursor_prediction_model 8|21 include_unchanged_lines 8|22 should_fetch_rvf_text 8|23 max_number_of_cleared_suggestions_since_last_accept 5?|24 suggestion_hint_config #4?|25 allows_tab_chunks 8|26 tab_context_refresh_debounce_ms 5?|27 tab_context_refresh_editor_change_debounce_ms 5?", S$, w$, J$, B$, q$];
      }
    }
    var w$ = (0, u.QT)(a.proto3, s$, "CppConfigResponse.Heuristic", [[0, "UNSPECIFIED"], [1, "LOTS_OF_ADDED_TEXT"], [2, "DUPLICATING_LINE_AFTER_SUGGESTION"], [3, "DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION"], [4, "REVERTING_USER_CHANGE"], [5, "OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED"], [6, "SUGGESTING_RECENTLY_REJECTED_EDIT"]], 1);
    class J$ extends i$ {
      constructor(t) {
        super(), this.isDisabledByBackend = !1, this.shouldTurnOnAutomatically = !1, this.pythonEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J$, t, r);
      }
      static $() {
        return ["CppConfigResponse.ImportPredictionConfig|1 is_disabled_by_backend 8|2 should_turn_on_automatically 8|3 python_enabled 8"];
      }
    }
    class S$ extends i$ {
      constructor(t) {
        super(), this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S$, t, r);
      }
      static $() {
        return ["CppConfigResponse.MergeBehavior|1 type 9|2 limit 5?|3 radius 5?"];
      }
    }
    class B$ extends i$ {
      constructor(t) {
        super(), this.hardRejectThreshold = 0, this.softRejectThreshold = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B$, t, r);
      }
      static $() {
        return ["CppConfigResponse.RecentlyRejectedEditThresholds|1 hard_reject_threshold 5|2 soft_reject_threshold 5"];
      }
    }