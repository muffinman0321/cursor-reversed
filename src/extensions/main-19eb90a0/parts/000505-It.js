class It extends H {
        constructor(e) {
          super(), this.currentCommand = "", this.commandHistory = [], this.fileDiffHistories = [], this.commitHistory = [], this.pastResults = [], this.userPlatform = "", this.currentFolder = "", this.currentFolderStructure = [], this.relevantFiles = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new It().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new It().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new It().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(It, e, t);
        }
        static $() {
          return ["GetTerminalCompletionRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*|8 model_details #1|9 user_platform 9|10 current_folder 9|11 current_folder_structure #2*|12 relevant_files #3*", l.lIu, i.Gm, kt, i.ZH];
        }
      }
      class xt extends H {
        constructor(e) {
          super(), this.command = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xt, e, t);
        }
        static $() {
          return ["GetTerminalCompletionResponse|1 command 9"];
        }
      }
      class Et extends H {
        constructor(e) {
          super(), this.type = Ct.UNSPECIFIED, this.startLine = 0, this.endLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Et, e, t);
        }
        static $() {
          return ["HeuristicsSelection|1 type #0|2 start_line 5|3 end_line 5", Ct];
        }
      }
      var Ct = (0, v.QT)(n.proto3, z, "HeuristicsSelection.HeuristicsSelectionType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "LINE"], [3, "FOLDING"]], 1);
      class Tt extends H {
        constructor(e) {
          super(), this.heuristicsSelections = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tt, e, t);
        }
        static $() {
          return ["CalculateAutoSelectionRequest|1 current_file_info #0|2 cursor_position #1|3 selection_range #2|4 model_details #3|5 heuristics_selections #4*", i.qW, i.Yd, i._u, i.Gm, Et];
        }
      }
      class Pt extends H {
        constructor(e) {
          super(), this.text = "", this.startLine = 0, this.endLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pt, e, t);
        }
        static $() {
          return ["AutoSelectionInstructions|1 text 9|2 start_line 5|3 end_line 5"];
        }
      }
      class At extends H {
        constructor(e) {
          super(), this.startLine = 0, this.endLine = 0, this.instructions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new At().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new At().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new At().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(At, e, t);
        }
        static $() {
          return ["AutoSelectionResult|1 start_line 5|2 end_line 5|3 instructions #0*", Pt];
        }
      }
      class Jt extends H {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jt, e, t);
        }
        static $() {
          return ["CalculateAutoSelectionResponse|1 results #0*", At];
        }
      }
      class Rt extends H {
        constructor(e) {
          super(), this.instruction = "", this.type = Bt.UNSPECIFIED, this.proposedChangeHistory = [], this.relatedCodeBlocks = [], this.diffHistory = [], this.linterErrors = [], this.usefulTypes = [], this.recentlyViewedFiles = [], this.recentDiffs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rt, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 type #2|5 proposed_change_history #3*|6 related_code_blocks #4*|7 diff_history #5*|8 linter_errors #6*|9 useful_types #7*|10 recently_viewed_files #8*|11 recent_diffs #9*|12 multiple_completions 8?", i.qW, i._u, Bt, Dt, i.NG, l.lIu, Mt, Nt, Ut, $t];
        }
      }
      var Bt = (0, v.QT)(n.proto3, z, "BackgroundCmdKRequest.Type", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "LOOP_ON_LINTS"], [3, "CHAT_AND_APPLY"], [4, "COALESCE_GENERATIONS"], [5, "CODEBASE_CHUNKS"], [6, "SPEC_AND_APPLY"], [7, "ASK_CODEBASE"], [8, "FINETUNED_INSTRUCTIONS"], [9, "USEFUL_TYPES"], [10, "CHAT_AND_APPLY_UNDERSPECIFIED"]], 1);
      class Mt extends H {
        constructor(e) {
          super(), this.message = "", this.severity = "", this.relativeWorkspacePath = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, this.quickFixes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mt, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", qt];
        }
      }
      class qt extends H {
        constructor(e) {
          super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qt, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", Ot];
        }
      }
      class Ot extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.text = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ot, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
        }
      }
      class Dt extends H {
        constructor(e) {
          super(), this.change = "", this.linterErrors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dt, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.ProposedChange|1 change 9|2 linter_errors #0*", Mt];
        }
      }
      class Nt extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLine = 0, this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nt, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.UsefulType|1 relative_workspace_path 9|2 start_line 5|3 text 9|4 score 1?"];
        }
      }
      class Ut extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", this.visibleRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ut, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.RecentlyViewedFile|1 relative_workspace_path 9|2 contents 9|3 visible_ranges #0*", Ft];
        }
      }
      class Ft extends H {
        constructor(e) {
          super(), this.startLineNumberInclusive = 0, this.endLineNumberExclusive = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ft, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5|3 viewed_at 5?|4 global_order_descending 5?"];
        }
      }
      class $t extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.diff = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($t, e, t);
        }
        static $() {
          return ["BackgroundCmdKRequest.Diff|1 relative_workspace_path 9|2 diff 9"];
        }
      }
      class Lt extends H {
        constructor(e) {
          super(), this.proposedChange = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lt, e, t);
        }
        static $() {
          return ["BackgroundCmdKResponse|1 proposed_change 9"];
        }
      }
      class jt extends H {
        constructor(e) {
          super(), this.instruction = "", this.groundTruth = "", this.experiment = Gt.UNSPECIFIED, this.runAutomatedEval = !1, this.proposedChangeHistory = [], this.commitNotes = [], this.relatedCodeBlocks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jt, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 ground_truth 9|5 experiment #2|6 run_automated_eval 8|7 proposed_change_history #3*|8 commit_notes #4*|9 related_code_blocks #5*", i.qW, i._u, Gt, Kt, i.Q9, i.NG];
        }
      }
      var Gt = (0, v.QT)(n.proto3, z, "BackgroundCmdKEvalRequest.Experiment", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "CMD_K_ORIGINAL_RADIUS"], [3, "LOOP_ON_LINTS"], [4, "CHAT_AND_APPLY"], [5, "COMMIT_NOTES"], [6, "COALESCE_GENERATIONS"], [7, "REWORD_INSTRUCTIONS"], [8, "CODEBASE_CHUNKS"], [9, "SPEC_AND_APPLY"], [10, "ASK_CODEBASE"]], 1);
      class zt extends H {
        constructor(e) {
          super(), this.message = "", this.severity = "", this.relativeWorkspacePath = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, this.quickFixes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zt, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", Ht];
        }
      }
      class Ht extends H {
        constructor(e) {
          super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ht, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", Wt];
        }
      }
      class Wt extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.text = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wt, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
        }
      }
      class Kt extends H {
        constructor(e) {
          super(), this.change = "", this.linterErrors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kt, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalRequest.ProposedChange|1 change 9|2 linter_errors #0*", zt];
        }
      }
      class Vt extends H {
        constructor(e) {
          super(), this.proposedChange = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vt, e, t);
        }
        static $() {
          return ["BackgroundCmdKEvalResponse|1 proposed_change 9"];
        }
      }
      class Yt extends H {
        constructor(e) {
          super(), this.requestId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yt, e, t);
        }
        static $() {
          return ["GetThoughtAnnotationRequest|1 request_id 9"];
        }
      }
      class Zt extends H {
        constructor(e) {
          super(), this.machineId = "", this.workspaceExtensions = [], this.extensions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zt, e, t);
        }
        static $() {
          return ["UpdateVscodeProfileRequest|1 machine_id 9|2 workspace_extensions 9*|3 extensions 9*"];
        }
      }
      class Qt extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qt, e, t);
        }
        static $() {
          return ["UpdateVscodeProfileResponse"];
        }
      }
      class Xt extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xt, e, t);
        }
        static $() {
          return ["GetThoughtAnnotationResponse|1 thought_annotation #0", er];
        }
      }
      class er extends H {
        constructor(e) {
          super(), this.requestId = "", this.authId = "", this.thought = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(er, e, t);
        }
        static $() {
          return ["AiThoughtAnnotation|1 request_id 9|2 auth_id 9|3 debug_info #0|4 thought 9", i.n6];
        }
      }
      class tr extends H {
        constructor(e) {
          super(), this.texts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tr, e, t);
        }
        static $() {
          return ["BulkEmbedRequest|1 texts 9*"];
        }
      }
      class rr extends H {
        constructor(e) {
          super(), this.embeddings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rr, e, t);
        }
        static $() {
          return ["BulkEmbedResponse|1 embeddings #0*", nr];
        }
      }
      class nr extends H {
        constructor(e) {
          super(), this.embedding = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nr, e, t);
        }
        static $() {
          return ["EmbeddingResponse|1 embedding 1*"];
        }
      }
      class sr extends H {
        constructor(e) {
          super(), this.commitHash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sr, e, t);
        }
        static $() {
          return ["TakeNotesOnCommitDiffRequest|1 diff #0|2 commit_hash 9", i.Us];
        }
      }
      class or extends H {
        constructor(e) {
          super(), this.notes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(or, e, t);
        }
        static $() {
          return ["TakeNotesOnCommitDiffResponse|1 notes #0*", i.qv];
        }
      }
      class ir extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ir, e, t);
        }
        static $() {
          return ["IsCursorPredictionEnabledRequest"];
        }
      }
      class ar extends H {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ar, e, t);
        }
        static $() {
          return ["IsCursorPredictionEnabledResponse|1 enabled 8"];
        }
      }
      class cr extends H {
        constructor(e) {
          super(), this.diffHistory = [], this.contextItems = [], this.diffHistoryKeys = [], this.fileDiffHistories = [], this.mergedDiffHistories = [], this.blockDiffPatches = [], this.parameterHints = [], this.lspContexts = [], this.fileSyncUpdates = [], this.fileVisibleRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cr, e, t);
        }
        static $() {
          return ["StreamNextCursorPredictionRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 file_sync_updates #8*|20 file_visible_ranges #9*", i.qW, i.wZ, l.mv, l.lIu, l.JEF, l.Ijy, d.i9, l.qcI, p.m3, ur];
        }
      }
      class lr extends H {
        constructor(e) {
          super(), this.startLineNumberInclusive = 0, this.endLineNumberExclusive = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lr, e, t);
        }
        static $() {
          return ["StreamNextCursorPredictionRequest.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5"];
        }
      }
      class ur extends H {
        constructor(e) {
          super(), this.filename = "", this.visibleRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ur, e, t);
        }
        static $() {
          return ["StreamNextCursorPredictionRequest.FileVisibleRange|1 filename 9|2 visible_ranges #0*", lr];
        }
      }
      class dr extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dr, e, t);
        }
        static $() {
          return ["StreamNextCursorPredictionResponse|1 text 9 response|2 line_number 5 response|3 is_not_in_range 8 response|4 file_name 9 response"];
        }
      }
      class pr extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.fileContents = "", this.prompt = "", this.images = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pr, e, t);
        }
        static $() {
          return ["StreamWebCmdKV1Request|1 relative_workspace_path 9|2 file_contents 9|3 prompt 9|4 selection_range #0|5 model_details #1|10 images #2*", i.MT, i.Gm, i.UR];
        }
      }
      class mr extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mr, e, t);
        }
        static $() {
          return ["StreamWebCmdKV1Response|1 cmd_k_response #0", m.Z$];
        }
      }
      class hr extends H {
        constructor(e) {
          super(), this.sourceRange = "", this.methodSignatures = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hr, e, t);
        }
        static $() {
          return ["ContextScoresRequest|1 source_range 9|2 method_signatures 9*"];
        }
      }
      class fr extends H {
        constructor(e) {
          super(), this.scores = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fr, e, t);
        }
        static $() {
          return ["ContextScoresResponse|1 scores 2*"];
        }
      }
      class gr extends H {
        constructor(e) {
          super(), this.feedbackType = yr.UNSPECIFIED, this.requestId = "", this.source = wr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gr, e, t);
        }
        static $() {
          return ["ReportGenerationFeedbackRequest|1 feedback_type #0|2 request_id 9|3 comment 9?|4 stars_overall 5?|6 stars_speed 5?|7 stars_accuracy 5?|8 stars_style_taste 5?|9 never_ask_again 8?|10 did_popup 8?|11 source #1", yr, wr];
        }
      }
      var yr = (0, v.QT)(n.proto3, z, "ReportGenerationFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "THUMBS_UP"], [2, "THUMBS_DOWN"], [3, "NEUTRAL"], [4, "STARS"]], 1),
        wr = (0, v.QT)(n.proto3, z, "ReportGenerationFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "INLINE"], [2, "VIBEOMETER"]], 1);
      class vr extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vr, e, t);
        }
        static $() {
          return ["ReportGenerationFeedbackResponse"];
        }
      }
      class _r extends H {
        constructor(e) {
          super(), this.requestId = "", this.sentiment = br.UNSPECIFIED, this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_r, e, t);
        }
        static $() {
          return ["ReportAgentFeedbackRequest|1 request_id 9|2 sentiment #0|3 categories 9*|4 comment 9?|5 canonical_model_name 9?|6 source #1?|7 variant #2?", br, Sr, kr];
        }
      }
      var br = (0, v.QT)(n.proto3, z, "ReportAgentFeedbackRequest.Sentiment", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "RETRACTED"]], 1),
        Sr = (0, v.QT)(n.proto3, z, "ReportAgentFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "IDE"], [2, "GLASS"], [3, "SAND"], [4, "WEB"]], 1),
        kr = (0, v.QT)(n.proto3, z, "ReportAgentFeedbackRequest.Variant", [[0, "UNSPECIFIED"], [1, "PROMINENT"], [2, "INLINE"]], 1);
      class Ir extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ir, e, t);
        }
        static $() {
          return ["ReportAgentFeedbackResponse"];
        }
      }
      class xr extends H {
        constructor(e) {
          super(), this.requestId = "", this.bubbleId = "", this.selectedText = "", this.comment = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xr, e, t);
        }
        static $() {
          return ["ReportAgentMessageFeedbackRequest|1 request_id 9|2 bubble_id 9|3 composer_id 9?|4 selected_text 9|5 selection_start 5?|6 selection_end 5?|7 comment 9|8 canonical_model_name 9?|9 category 9?|10 sentiment 9?"];
        }
      }
      class Er extends H {
        constructor(e) {
          super(), this.s3Uri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Er, e, t);
        }
        static $() {
          return ["ReportAgentMessageFeedbackResponse|1 s3_uri 9"];
        }
      }