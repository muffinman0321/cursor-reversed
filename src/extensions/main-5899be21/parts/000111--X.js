class $X extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLine = 0, this.endLineInclusive = 0, this.deletedLines = [], this.addLines = [], this.snapshot = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $X().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $X().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $X().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($X, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.QuickFix.Edit|1 relative_workspace_path 9|2 start_line 5|3 end_line_inclusive 5|4 deleted_lines 9*|5 add_lines 9*|6 snapshot 5"];
      }
    }
    class DX extends Pz {
      constructor(t) {
        super(), this.className = "", this.startLine = 0, this.topLevelLines = [], this.lines = [], this.constructors = [], this.detail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ClassInformation|1 class_name 9|2 start_line 5|3 top_level_lines 5*|4 lines 9*|5 constructors #0*|6 detail 9", FX];
      }
    }
    class FX extends Pz {
      constructor(t) {
        super(), this.startLine = 0, this.endLineInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ClassInformation.Constructor|1 start_line 5|2 end_line_inclusive 5"];
      }
    }
    class LX extends Pz {
      constructor(t) {
        super(), this.label = "", this.documentation = "", this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.FunctionSignature|1 label 9|2 documentation 9|3 parameters #0*", GX];
      }
    }
    class GX extends Pz {
      constructor(t) {
        super(), this.label = "", this.documentation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.FunctionSignature.FunctionParameter|1 label 9|2 documentation 9"];
      }
    }
    class zX extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.changes = [], this.success = !1, this.iterationNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zX, t, r);
      }
      static $() {
        return ["FixMarkersResponse|1 relative_workspace_path 9|2 changes #0*|3 success 8|4 iteration_number 5", KX];
      }
    }
    class KX extends Pz {
      constructor(t) {
        super(), this.startLine = 0, this.endLineExclusive = 0, this.deletedLines = [], this.addLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KX, t, r);
      }
      static $() {
        return ["FixMarkersResponse.Change|1 start_line 5|2 end_line_exclusive 5|3 deleted_lines 9*|4 add_lines 9*"];
      }
    }
    class jX extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.badNotifications = [], this.lintRules = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jX, t, r);
      }
      static $() {
        return ["StreamLintRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 bad_notifications 9*|12 lint_rules 9", iu, iN, mm, wu, Wa, cu];
      }
    }
    class VX extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.timeSinceCompletedActionMs = 0, this.featureType = ka.UNSPECIFIED, this.relativeWorkspacePath = "", this.contents = "", this.linesAboveAndBelow = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VX, t, r);
      }
      static $() {
        return ["ReportGroundTruthCandidateRequest|1 request_id 9|2 time_since_completed_action_ms 5|3 feature_type #0|4 relative_workspace_path 9|5 contents 9|6 selection_in_question #1|7 lines_above_and_below 5", ka, ja];
      }
    }
    class HX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HX, t, r);
      }
      static $() {
        return ["ReportGroundTruthCandidateResponse"];
      }
    }
    class WX extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.fate = QX.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WX, t, r);
      }
      static $() {
        return ["ReportCmdKFateRequest|1 request_id 9|2 fate #0", QX];
      }
    }
    var QX = (0, u.QT)(a.proto3, kz, "ReportCmdKFateRequest.Fate", [[0, "UNSPECIFIED"], [1, "CANCELLED"], [2, "ACCEPTED"], [3, "REJECTED"], [4, "FOLLOWED_UP"], [5, "REPROMPTED"]], 1);
    class YX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YX, t, r);
      }
      static $() {
        return ["ReportCmdKFateResponse"];
      }
    }
    class XX extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.files = [], this.contextResults = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XX, t, r);
      }
      static $() {
        return ["GetFilesForComposerRequest|1 conversation #0*|2 files #1*|3 rerank_results 8?|4 file_search_results #2 context_results|5 code_search_results #3 context_results|6 rerank_results_v2 8?|7 long_context_mode 8?|8 is_eval 8?|9 request_id 9?|10 model_details #4", iN, iu, YV, XV, cu];
      }
    }
    class ZX extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZX, t, r);
      }
      static $() {
        return ["GetFilesForComposerResponse|1 relative_workspace_paths 9*"];
      }
    }
    class tZ extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerClientMessage|1 request #0 message|2 tool_result #1 message", eZ, iZ];
      }
    }
    class rZ extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerServerMessage|1 response #0 message|2 tool_call #1 message", nZ, sZ];
      }
    }
    class eZ extends Pz {
      constructor(t) {
        super(), this.inputText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerRequest|1 input_text 9|2 composer_id 9?"];
      }
    }
    class nZ extends Pz {
      constructor(t) {
        super(), this.improvedText = "", this.isFinal = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerResponse|1 improved_text 9|2 is_final 8"];
      }
    }
    class sZ extends Pz {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.toolArgs = "", this.toolIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerToolCall|1 tool_call_id 9|2 tool_name 9|3 tool_args 9|4 tool_index 5"];
      }
    }
    class iZ extends Pz {
      constructor(t) {
        super(), this.toolCallId = "", this.result = "", this.isError = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iZ, t, r);
      }
      static $() {
        return ["ComposerEnhancerToolResult|1 tool_call_id 9|2 result 9|3 is_error 8"];
      }
    }
    class oZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oZ, t, r);
      }
      static $() {
        return ["FindBugsRequest|1 current_file #0|2 model_details #1", iu, cu];
      }
    }
    class aZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aZ, t, r);
      }
      static $() {
        return ["FindBugsResponse|1 bug #0?", uZ];
      }
    }
    class uZ extends Pz {
      constructor(t) {
        super(), this.description = "", this.lineNumber = 0, this.confidence = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uZ, t, r);
      }
      static $() {
        return ["FindBugsResponse.Bug|1 description 9|2 line_number 5|3 confidence 2"];
      }
    }
    class cZ extends Pz {
      constructor(t) {
        super(), this.diffs = [], this.previousCommitMessages = [], this.credentials = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cZ, t, r);
      }
      static $() {
        return ["WriteGitCommitMessageRequest|1 diffs 9*|2 previous_commit_messages 9*|3 explicit_context #0|4 api_key_credentials #1 credentials|5 azure_credentials #2 credentials|6 bedrock_credentials #3 credentials", wu, UB, AB, OB];
      }
    }
    class lZ extends Pz {
      constructor(t) {
        super(), this.commitMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lZ, t, r);
      }
      static $() {
        return ["WriteGitCommitMessageResponse|1 commit_message 9"];
      }
    }
    class mZ extends Pz {
      constructor(t) {
        super(), this.diffs = "", this.credentials = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mZ, t, r);
      }
      static $() {
        return ["WriteGitBranchNameRequest|1 diffs 9|2 context 9?|3 conversation_id 9?|4 api_key_credentials #0 credentials|5 azure_credentials #1 credentials|6 bedrock_credentials #2 credentials", UB, AB, OB];
      }
    }
    class dZ extends Pz {
      constructor(t) {
        super(), this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dZ, t, r);
      }
      static $() {
        return ["WriteGitBranchNameResponse|1 branch_name 9"];
      }
    }
    class fZ extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.isComposerVisible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fZ, t, r);
      }
      static $() {
        return ["KeepComposerCacheWarmRequest|1 request #0|2 request_id 9|3 is_composer_visible 8", AQ];
      }
    }
    class pZ extends Pz {
      constructor(t) {
        super(), this.didKeepWarm = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pZ, t, r);
      }
      static $() {
        return ["KeepComposerCacheWarmResponse|1 did_keep_warm 8"];
      }
    }
    class hZ extends Pz {
      constructor(t) {
        super(), this.diffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hZ, t, r);
      }
      static $() {
        return ["GetDiffReviewRequest|1 diffs #0*|2 model 9?", gZ];
      }
    }
    class gZ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.chunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gZ, t, r);
      }
      static $() {
        return ["GetDiffReviewRequest.SimpleFileDiff|1 relative_workspace_path 9|2 chunks #0*", _Z];
      }
    }
    class _Z extends Pz {
      constructor(t) {
        super(), this.oldLines = [], this.newLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Z().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Z().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Z().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Z, t, r);
      }
      static $() {
        return ["GetDiffReviewRequest.SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", ja];
      }
    }
    class yZ extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yZ, t, r);
      }
      static $() {
        return ["StreamDiffReviewResponse|1 text 9 response|2 groups #0 response", wZ];
      }
    }
    class wZ extends Pz {
      constructor(t) {
        super(), this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wZ, t, r);
      }
      static $() {
        return ["SemanticDiffGroups|1 groups #0*|2 summary 9?", JZ];
      }
    }
    class JZ extends Pz {
      constructor(t) {
        super(), this.description = "", this.diffs = [], this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JZ, t, r);
      }
      static $() {
        return ["SemanticDiffGroup|1 description 9|2 diffs #0*|3 title 9", SZ];
      }
    }
    class SZ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.chunkIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SZ, t, r);
      }
      static $() {
        return ["SemanticDiffReference|1 relative_workspace_path 9|2 chunk_index 5"];
      }
    }
    class BZ extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BZ, t, r);
      }
      static $() {
        return ["StreamDiffReviewByFileResponse|1 text 9 response|2 groups #0 response", qZ];
      }
    }
    class qZ extends Pz {
      constructor(t) {
        super(), this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qZ, t, r);
      }
      static $() {
        return ["SemanticFileGroups|1 groups #0*|2 summary 9?", bZ];
      }
    }
    class bZ extends Pz {
      constructor(t) {
        super(), this.title = "", this.description = "", this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bZ, t, r);
      }
      static $() {
        return ["SemanticFileGroup|1 title 9|2 description 9|3 files 9*"];
      }
    }
    class vZ extends Pz {
      constructor(t) {
        super(), this.contextItems = [], this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vZ, t, r);
      }
      static $() {
        return ["CountTokensRequest|1 context_items #0*|2 model_name 9", sL];
      }
    }
    class kZ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.count = 0, this.lineCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kZ, t, r);
      }
      static $() {
        return ["ContextItemTokenDetail|1 relative_workspace_path 9|2 count 5|3 line_count 5"];
      }
    }
    class PZ extends Pz {
      constructor(t) {
        super(), this.count = 0, this.tokenDetails = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PZ, t, r);
      }
      static $() {
        return ["CountTokensResponse|1 count 5|2 token_details #0*", kZ];
      }
    }
    class IZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IZ, t, r);
      }
      static $() {
        return ["GetModelLabelsRequest"];
      }
    }
    class TZ extends Pz {
      constructor(t) {
        super(), this.modelLabels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TZ, t, r);
      }
      static $() {
        return ["GetModelLabelsResponse|1 model_labels #0*", xZ];
      }
    }
    class xZ extends Pz {
      constructor(t) {
        super(), this.name = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xZ, t, r);
      }
      static $() {
        return ["GetModelLabelsResponse.ModelLabel|1 name 9|2 label 9|3 short_label 9?|4 supports_agent 8?"];
      }
    }
    class EZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EZ, t, r);
      }
      static $() {
        return ["GetLastDefaultModelNudgeRequest"];
      }
    }
    class RZ extends Pz {
      constructor(t) {
        super(), this.nudgeDate = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RZ, t, r);
      }
      static $() {
        return ["GetLastDefaultModelNudgeResponse|1 nudge_date 9"];
      }
    }
    class CZ extends Pz {
      constructor(t) {
        super(), this.startupOpportunity = UZ.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CZ, t, r);
      }
      static $() {
        return ["GetDefaultModelNudgeDataRequest|1 startup_opportunity #0|2 current_model #1", UZ, NB];
      }
    }
    var UZ = (0, u.QT)(a.proto3, kz, "GetDefaultModelNudgeDataRequest.StartupOpportunity", [[0, "UNSPECIFIED"], [1, "FIRST_OPEN"], [2, "REOPEN"]], 1);
    class AZ extends Pz {
      constructor(t) {
        super(), this.nudgeDate = "", this.shouldDefaultSwitchOnNewChat = !1, this.modelsWithNoDefaultSwitch = [], this.conversionModelOverride = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AZ, t, r);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse|1 nudge_date 9|2 should_default_switch_on_new_chat 8|3 models_with_no_default_switch 9*|4 conversion_model_override 9|5 initial_model #0|6 application_open_model_switch #1", OZ, NZ];
      }
    }
    class OZ extends Pz {
      constructor(t) {
        super(), this.modelId = "", this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OZ, t, r);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse.InitialModel|1 model_id 9|2 parameters #0*", MB];
      }
    }
    class NZ extends Pz {
      constructor(t) {
        super(), this.nudgeId = "", this.experimentName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NZ, t, r);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch|1 nudge_id 9|2 experiment_name 9|3 target_model #0", OZ];
      }
    }
    class MZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MZ, t, r);
      }
      static $() {
        return ["GetDefaultModelRequest"];
      }
    }
    class $Z extends Pz {
      constructor(t) {
        super(), this.model = "", this.thinkingModel = "", this.maxMode = !1, this.nextDefaultSetDate = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Z().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Z().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Z().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Z, t, r);
      }
      static $() {
        return ["GetDefaultModelResponse|1 model 9|2 thinking_model 9|3 max_mode 8|4 next_default_set_date 9"];
      }
    }
    class DZ extends Pz {
      constructor(t) {
        super(), this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DZ, t, r);
      }
      static $() {
        return ["CloudSetupBlockerAction|1 url 9 action|2 open_privacy_settings #0 action|3 open_github_connect #0 action|4 open_repo_picker #0 action", a.Empty];
      }
    }
    class FZ extends Pz {
      constructor(t) {
        super(), this.id = "", this.icon = "", this.ctaLabel = "", this.checklistTitle = "", this.checklistDescription = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FZ, t, r);
      }
      static $() {
        return ["CloudSetupBlocker|1 id 9|2 icon 9|3 action #0|4 cta_label 9|7 checklist_title 9|8 checklist_description 9", DZ];
      }
    }
    class LZ extends Pz {
      constructor(t) {
        super(), this.selectedTargetRepoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LZ, t, r);
      }
      static $() {
        return ["GetCloudSetupBlockersRequest|1 selected_target_repo_url 9"];
      }
    }
    class GZ extends Pz {
      constructor(t) {
        super(), this.pending = [], this.completed = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GZ, t, r);
      }
      static $() {
        return ["GetCloudSetupBlockersResponse|1 pending #0*|2 completed #0*", FZ];
      }
    }