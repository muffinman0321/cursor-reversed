class hj extends Pz {
      constructor(t) {
        super(), this.message = "", this.severity = "", this.relativeWorkspacePath = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, this.quickFixes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", gj];
      }
    }
    class gj extends Pz {
      constructor(t) {
        super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", _j];
      }
    }
    class _j extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.text = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _j().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _j().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _j().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_j, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
      }
    }
    class yj extends Pz {
      constructor(t) {
        super(), this.change = "", this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.ProposedChange|1 change 9|2 linter_errors #0*", hj];
      }
    }
    class wj extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLine = 0, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.UsefulType|1 relative_workspace_path 9|2 start_line 5|3 text 9|4 score 1?"];
      }
    }
    class Jj extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.visibleRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.RecentlyViewedFile|1 relative_workspace_path 9|2 contents 9|3 visible_ranges #0*", Sj];
      }
    }
    class Sj extends Pz {
      constructor(t) {
        super(), this.startLineNumberInclusive = 0, this.endLineNumberExclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5|3 viewed_at 5?|4 global_order_descending 5?"];
      }
    }
    class Bj extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.diff = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest.Diff|1 relative_workspace_path 9|2 diff 9"];
      }
    }
    class qj extends Pz {
      constructor(t) {
        super(), this.proposedChange = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qj, t, r);
      }
      static $() {
        return ["BackgroundCmdKResponse|1 proposed_change 9"];
      }
    }
    class bj extends Pz {
      constructor(t) {
        super(), this.instruction = "", this.groundTruth = "", this.experiment = vj.UNSPECIFIED, this.runAutomatedEval = !1, this.proposedChangeHistory = [], this.commitNotes = [], this.relatedCodeBlocks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bj, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 ground_truth 9|5 experiment #2|6 run_automated_eval 8|7 proposed_change_history #3*|8 commit_notes #4*|9 related_code_blocks #5*", iu, Da, vj, Tj, Hu, Wa];
      }
    }
    var vj = (0, u.QT)(a.proto3, kz, "BackgroundCmdKEvalRequest.Experiment", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "CMD_K_ORIGINAL_RADIUS"], [3, "LOOP_ON_LINTS"], [4, "CHAT_AND_APPLY"], [5, "COMMIT_NOTES"], [6, "COALESCE_GENERATIONS"], [7, "REWORD_INSTRUCTIONS"], [8, "CODEBASE_CHUNKS"], [9, "SPEC_AND_APPLY"], [10, "ASK_CODEBASE"]], 1);
    class kj extends Pz {
      constructor(t) {
        super(), this.message = "", this.severity = "", this.relativeWorkspacePath = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, this.quickFixes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kj, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", Pj];
      }
    }
    class Pj extends Pz {
      constructor(t) {
        super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pj, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", Ij];
      }
    }
    class Ij extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.text = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ij().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ij().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ij().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ij, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
      }
    }
    class Tj extends Pz {
      constructor(t) {
        super(), this.change = "", this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tj, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.ProposedChange|1 change 9|2 linter_errors #0*", kj];
      }
    }
    class xj extends Pz {
      constructor(t) {
        super(), this.proposedChange = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xj, t, r);
      }
      static $() {
        return ["BackgroundCmdKEvalResponse|1 proposed_change 9"];
      }
    }
    class Ej extends Pz {
      constructor(t) {
        super(), this.requestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ej().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ej().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ej().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ej, t, r);
      }
      static $() {
        return ["GetThoughtAnnotationRequest|1 request_id 9"];
      }
    }
    class Rj extends Pz {
      constructor(t) {
        super(), this.machineId = "", this.workspaceExtensions = [], this.extensions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rj, t, r);
      }
      static $() {
        return ["UpdateVscodeProfileRequest|1 machine_id 9|2 workspace_extensions 9*|3 extensions 9*"];
      }
    }
    class Cj extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cj, t, r);
      }
      static $() {
        return ["UpdateVscodeProfileResponse"];
      }
    }
    class Uj extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uj, t, r);
      }
      static $() {
        return ["GetThoughtAnnotationResponse|1 thought_annotation #0", Aj];
      }
    }
    class Aj extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.authId = "", this.thought = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aj, t, r);
      }
      static $() {
        return ["AiThoughtAnnotation|1 request_id 9|2 auth_id 9|3 debug_info #0|4 thought 9", Fa];
      }
    }
    class Oj extends Pz {
      constructor(t) {
        super(), this.texts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oj, t, r);
      }
      static $() {
        return ["BulkEmbedRequest|1 texts 9*"];
      }
    }
    class Nj extends Pz {
      constructor(t) {
        super(), this.embeddings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nj, t, r);
      }
      static $() {
        return ["BulkEmbedResponse|1 embeddings #0*", Mj];
      }
    }
    class Mj extends Pz {
      constructor(t) {
        super(), this.embedding = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mj, t, r);
      }
      static $() {
        return ["EmbeddingResponse|1 embedding 1*"];
      }
    }
    class $j extends Pz {
      constructor(t) {
        super(), this.commitHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $j().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $j().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $j().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($j, t, r);
      }
      static $() {
        return ["TakeNotesOnCommitDiffRequest|1 diff #0|2 commit_hash 9", Qu];
      }
    }
    class Dj extends Pz {
      constructor(t) {
        super(), this.notes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dj, t, r);
      }
      static $() {
        return ["TakeNotesOnCommitDiffResponse|1 notes #0*", Wu];
      }
    }
    class Fj extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fj, t, r);
      }
      static $() {
        return ["IsCursorPredictionEnabledRequest"];
      }
    }
    class Lj extends Pz {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lj, t, r);
      }
      static $() {
        return ["IsCursorPredictionEnabledResponse|1 enabled 8"];
      }
    }
    class Gj extends Pz {
      constructor(t) {
        super(), this.diffHistory = [], this.contextItems = [], this.diffHistoryKeys = [], this.fileDiffHistories = [], this.mergedDiffHistories = [], this.blockDiffPatches = [], this.parameterHints = [], this.lspContexts = [], this.fileSyncUpdates = [], this.fileVisibleRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gj, t, r);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 file_sync_updates #8*|20 file_visible_ranges #9*", iu, gu, C$, x$, yF, U$, AM, a$, LM, Kj];
      }
    }
    class zj extends Pz {
      constructor(t) {
        super(), this.startLineNumberInclusive = 0, this.endLineNumberExclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zj, t, r);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5"];
      }
    }
    class Kj extends Pz {
      constructor(t) {
        super(), this.filename = "", this.visibleRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kj, t, r);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest.FileVisibleRange|1 filename 9|2 visible_ranges #0*", zj];
      }
    }
    class jj extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jj, t, r);
      }
      static $() {
        return ["StreamNextCursorPredictionResponse|1 text 9 response|2 line_number 5 response|3 is_not_in_range 8 response|4 file_name 9 response"];
      }
    }
    class Vj extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.fileContents = "", this.prompt = "", this.images = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vj, t, r);
      }
      static $() {
        return ["StreamWebCmdKV1Request|1 relative_workspace_path 9|2 file_contents 9|3 prompt 9|4 selection_range #0|5 model_details #1|10 images #2*", ja, cu, Lu];
      }
    }
    class Hj extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hj, t, r);
      }
      static $() {
        return ["StreamWebCmdKV1Response|1 cmd_k_response #0", wG];
      }
    }
    class Wj extends Pz {
      constructor(t) {
        super(), this.sourceRange = "", this.methodSignatures = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wj, t, r);
      }
      static $() {
        return ["ContextScoresRequest|1 source_range 9|2 method_signatures 9*"];
      }
    }
    class Qj extends Pz {
      constructor(t) {
        super(), this.scores = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qj, t, r);
      }
      static $() {
        return ["ContextScoresResponse|1 scores 2*"];
      }
    }
    class Yj extends Pz {
      constructor(t) {
        super(), this.feedbackType = Xj.UNSPECIFIED, this.requestId = "", this.source = Zj.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yj, t, r);
      }
      static $() {
        return ["ReportGenerationFeedbackRequest|1 feedback_type #0|2 request_id 9|3 comment 9?|4 stars_overall 5?|6 stars_speed 5?|7 stars_accuracy 5?|8 stars_style_taste 5?|9 never_ask_again 8?|10 did_popup 8?|11 source #1", Xj, Zj];
      }
    }
    var Xj = (0, u.QT)(a.proto3, kz, "ReportGenerationFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "THUMBS_UP"], [2, "THUMBS_DOWN"], [3, "NEUTRAL"], [4, "STARS"]], 1),
      Zj = (0, u.QT)(a.proto3, kz, "ReportGenerationFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "INLINE"], [2, "VIBEOMETER"]], 1);
    class tV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tV, t, r);
      }
      static $() {
        return ["ReportGenerationFeedbackResponse"];
      }
    }
    class rV extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.sentiment = eV.UNSPECIFIED, this.categories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rV, t, r);
      }
      static $() {
        return ["ReportAgentFeedbackRequest|1 request_id 9|2 sentiment #0|3 categories 9*|4 comment 9?|5 canonical_model_name 9?|6 source #1?|7 variant #2?", eV, nV, sV];
      }
    }
    var eV = (0, u.QT)(a.proto3, kz, "ReportAgentFeedbackRequest.Sentiment", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "RETRACTED"]], 1),
      nV = (0, u.QT)(a.proto3, kz, "ReportAgentFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "IDE"], [2, "GLASS"], [3, "SAND"], [4, "WEB"]], 1),
      sV = (0, u.QT)(a.proto3, kz, "ReportAgentFeedbackRequest.Variant", [[0, "UNSPECIFIED"], [1, "PROMINENT"], [2, "INLINE"]], 1);
    class iV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iV, t, r);
      }
      static $() {
        return ["ReportAgentFeedbackResponse"];
      }
    }
    class oV extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.bubbleId = "", this.selectedText = "", this.comment = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oV, t, r);
      }
      static $() {
        return ["ReportAgentMessageFeedbackRequest|1 request_id 9|2 bubble_id 9|3 composer_id 9?|4 selected_text 9|5 selection_start 5?|6 selection_end 5?|7 comment 9|8 canonical_model_name 9?|9 category 9?|10 sentiment 9?"];
      }
    }
    class aV extends Pz {
      constructor(t) {
        super(), this.s3Uri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aV, t, r);
      }
      static $() {
        return ["ReportAgentMessageFeedbackResponse|1 s3_uri 9"];
      }
    }
    class uV extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.rating = "", this.source = "", this.displayedModelLabel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uV, t, r);
      }
      static $() {
        return ["ReportAutoRoutingResultFeedbackRequest|1 request_id 9|2 rating 9|3 source 9|4 displayed_model_label 9"];
      }
    }
    class cV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cV, t, r);
      }
      static $() {
        return ["ReportAutoRoutingResultFeedbackResponse"];
      }
    }
    class lV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lV, t, r);
      }
      static $() {
        return ["ShowWelcomeScreenRequest"];
      }
    }
    class mV extends Pz {
      constructor(t) {
        super(), this.enableCards = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mV, t, r);
      }
      static $() {
        return ["ShowWelcomeScreenResponse|1 enable_cards 9*"];
      }
    }
    class dV extends Pz {
      constructor(t) {
        super(), this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dV, t, r);
      }
      static $() {
        return ["AiProjectRequest|1 description 9|2 model_details #0", cu];
      }
    }
    class fV extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fV, t, r);
      }
      static $() {
        return ["AiProjectResponse|1 text 9"];
      }
    }
    class pV extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pV, t, r);
      }
      static $() {
        return ["ToCamelCaseRequest|1 text 9"];
      }
    }
    class hV extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hV, t, r);
      }
      static $() {
        return ["ToCamelCaseResponse|1 text 9"];
      }
    }
    class gV extends Pz {
      constructor(t) {
        super(), this.promptProps = "", this.promptPropsTypeName = "", this.skipLoginCheck = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gV, t, r);
      }
      static $() {
        return ["StreamPriomptPromptRequest|2 prompt_props 9|3 prompt_props_type_name 9|5 skip_login_check 8|4 model_details #0", cu];
      }
    }
    class _V extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _V().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _V().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _V().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_V, t, r);
      }
      static $() {
        return ["StreamPriomptPromptResponse|1 text 9"];
      }
    }
    class yV extends Pz {
      constructor(t) {
        super(), this.featureName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yV, t, r);
      }
      static $() {
        return ["CheckFeatureStatusRequest|1 feature_name 9"];
      }
    }
    class wV extends Pz {
      constructor(t) {
        super(), this.featureNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wV, t, r);
      }
      static $() {
        return ["CheckFeaturesStatusRequest|1 feature_names 9*"];
      }
    }
    class JV extends Pz {
      constructor(t) {
        super(), this.featureStatuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JV, t, r);
      }
      static $() {
        return ["CheckFeaturesStatusResponse|1 feature_statuses #0*", SV];
      }
    }
    class SV extends Pz {
      constructor(t) {
        super(), this.featureName = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SV, t, r);
      }
      static $() {
        return ["CheckFeaturesStatusResponse.FeatureStatus|1 feature_name 9|2 enabled 8"];
      }
    }