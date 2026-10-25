CurrentFolderFileOrFolder = class _CurrentFolderFileOrFolder extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.isFolder = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFolderFileOrFolder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFolderFileOrFolder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFolderFileOrFolder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFolderFileOrFolder, a, b2);
      }
      static $() {
        return ["CurrentFolderFileOrFolder|1 name 9|2 is_folder 8"];
      }
    };
    GetTerminalCompletionRequest = class _GetTerminalCompletionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.currentCommand = "";
        this.commandHistory = [];
        this.fileDiffHistories = [];
        this.commitHistory = [];
        this.pastResults = [];
        this.userPlatform = "";
        this.currentFolder = "";
        this.currentFolderStructure = [];
        this.relevantFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTerminalCompletionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTerminalCompletionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTerminalCompletionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTerminalCompletionRequest, a, b2);
      }
      static $() {
        return ["GetTerminalCompletionRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*|8 model_details #1|9 user_platform 9|10 current_folder 9|11 current_folder_structure #2*|12 relevant_files #3*", CppFileDiffHistory, ModelDetails, CurrentFolderFileOrFolder, File2];
      }
    };
    GetTerminalCompletionResponse = class _GetTerminalCompletionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTerminalCompletionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTerminalCompletionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTerminalCompletionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTerminalCompletionResponse, a, b2);
      }
      static $() {
        return ["GetTerminalCompletionResponse|1 command 9"];
      }
    };
    HeuristicsSelection = class _HeuristicsSelection extends __protoMessage3140 {
      constructor(data) {
        super();
        this.type = HeuristicsSelection_HeuristicsSelectionType.UNSPECIFIED;
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeuristicsSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeuristicsSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeuristicsSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeuristicsSelection, a, b2);
      }
      static $() {
        return ["HeuristicsSelection|1 type #0|2 start_line 5|3 end_line 5", HeuristicsSelection_HeuristicsSelectionType];
      }
    };
    HeuristicsSelection_HeuristicsSelectionType = enumType2(proto3, __protoPackage149, "HeuristicsSelection.HeuristicsSelectionType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "LINE"], [3, "FOLDING"]], 1);
    CalculateAutoSelectionRequest = class _CalculateAutoSelectionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.heuristicsSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CalculateAutoSelectionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CalculateAutoSelectionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CalculateAutoSelectionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CalculateAutoSelectionRequest, a, b2);
      }
      static $() {
        return ["CalculateAutoSelectionRequest|1 current_file_info #0|2 cursor_position #1|3 selection_range #2|4 model_details #3|5 heuristics_selections #4*", CurrentFileInfo, CursorPosition, SimpleRange, ModelDetails, HeuristicsSelection];
      }
    };
    AutoSelectionInstructions = class _AutoSelectionInstructions extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoSelectionInstructions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoSelectionInstructions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoSelectionInstructions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoSelectionInstructions, a, b2);
      }
      static $() {
        return ["AutoSelectionInstructions|1 text 9|2 start_line 5|3 end_line 5"];
      }
    };
    AutoSelectionResult = class _AutoSelectionResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLine = 0;
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoSelectionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoSelectionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoSelectionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoSelectionResult, a, b2);
      }
      static $() {
        return ["AutoSelectionResult|1 start_line 5|2 end_line 5|3 instructions #0*", AutoSelectionInstructions];
      }
    };
    CalculateAutoSelectionResponse = class _CalculateAutoSelectionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CalculateAutoSelectionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CalculateAutoSelectionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CalculateAutoSelectionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CalculateAutoSelectionResponse, a, b2);
      }
      static $() {
        return ["CalculateAutoSelectionResponse|1 results #0*", AutoSelectionResult];
      }
    };
    BackgroundCmdKRequest = class _BackgroundCmdKRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.instruction = "";
        this.type = BackgroundCmdKRequest_Type.UNSPECIFIED;
        this.proposedChangeHistory = [];
        this.relatedCodeBlocks = [];
        this.diffHistory = [];
        this.linterErrors = [];
        this.usefulTypes = [];
        this.recentlyViewedFiles = [];
        this.recentDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 type #2|5 proposed_change_history #3*|6 related_code_blocks #4*|7 diff_history #5*|8 linter_errors #6*|9 useful_types #7*|10 recently_viewed_files #8*|11 recent_diffs #9*|12 multiple_completions 8?", CurrentFileInfo, SimpleRange, BackgroundCmdKRequest_Type, BackgroundCmdKRequest_ProposedChange, CodeBlock, CppFileDiffHistory, BackgroundCmdKRequest_Lint, BackgroundCmdKRequest_UsefulType, BackgroundCmdKRequest_RecentlyViewedFile, BackgroundCmdKRequest_Diff];
      }
    };
    BackgroundCmdKRequest_Type = enumType2(proto3, __protoPackage149, "BackgroundCmdKRequest.Type", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "LOOP_ON_LINTS"], [3, "CHAT_AND_APPLY"], [4, "COALESCE_GENERATIONS"], [5, "CODEBASE_CHUNKS"], [6, "SPEC_AND_APPLY"], [7, "ASK_CODEBASE"], [8, "FINETUNED_INSTRUCTIONS"], [9, "USEFUL_TYPES"], [10, "CHAT_AND_APPLY_UNDERSPECIFIED"]], 1);
    BackgroundCmdKRequest_Lint = class _BackgroundCmdKRequest_Lint extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.relativeWorkspacePath = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        this.quickFixes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_Lint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_Lint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_Lint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", BackgroundCmdKRequest_Lint_QuickFix];
      }
    };
    BackgroundCmdKRequest_Lint_QuickFix = class _BackgroundCmdKRequest_Lint_QuickFix extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint_QuickFix, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", BackgroundCmdKRequest_Lint_QuickFix_Edit];
      }
    };
    BackgroundCmdKRequest_Lint_QuickFix_Edit = class _BackgroundCmdKRequest_Lint_QuickFix_Edit extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint_QuickFix_Edit, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
      }
    };
    BackgroundCmdKRequest_ProposedChange = class _BackgroundCmdKRequest_ProposedChange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.change = "";
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_ProposedChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_ProposedChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_ProposedChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_ProposedChange, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.ProposedChange|1 change 9|2 linter_errors #0*", BackgroundCmdKRequest_Lint];
      }
    };
    BackgroundCmdKRequest_UsefulType = class _BackgroundCmdKRequest_UsefulType extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_UsefulType().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_UsefulType().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_UsefulType().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_UsefulType, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.UsefulType|1 relative_workspace_path 9|2 start_line 5|3 text 9|4 score 1?"];
      }
    };
    BackgroundCmdKRequest_RecentlyViewedFile = class _BackgroundCmdKRequest_RecentlyViewedFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_RecentlyViewedFile, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.RecentlyViewedFile|1 relative_workspace_path 9|2 contents 9|3 visible_ranges #0*", BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange];
      }
    };
    BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange = class _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLineNumberInclusive = 0;
        this.endLineNumberExclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5|3 viewed_at 5?|4 global_order_descending 5?"];
      }
    };
    BackgroundCmdKRequest_Diff = class _BackgroundCmdKRequest_Diff extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.diff = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKRequest_Diff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKRequest_Diff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKRequest_Diff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Diff, a, b2);
      }
      static $() {
        return ["BackgroundCmdKRequest.Diff|1 relative_workspace_path 9|2 diff 9"];
      }
    };
    BackgroundCmdKResponse = class _BackgroundCmdKResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.proposedChange = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKResponse, a, b2);
      }
      static $() {
        return ["BackgroundCmdKResponse|1 proposed_change 9"];
      }
    };
    BackgroundCmdKEvalRequest = class _BackgroundCmdKEvalRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.instruction = "";
        this.groundTruth = "";
        this.experiment = BackgroundCmdKEvalRequest_Experiment.UNSPECIFIED;
        this.runAutomatedEval = false;
        this.proposedChangeHistory = [];
        this.commitNotes = [];
        this.relatedCodeBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 ground_truth 9|5 experiment #2|6 run_automated_eval 8|7 proposed_change_history #3*|8 commit_notes #4*|9 related_code_blocks #5*", CurrentFileInfo, SimpleRange, BackgroundCmdKEvalRequest_Experiment, BackgroundCmdKEvalRequest_ProposedChange, CommitNote, CodeBlock];
      }
    };
    BackgroundCmdKEvalRequest_Experiment = enumType2(proto3, __protoPackage149, "BackgroundCmdKEvalRequest.Experiment", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "CMD_K_ORIGINAL_RADIUS"], [3, "LOOP_ON_LINTS"], [4, "CHAT_AND_APPLY"], [5, "COMMIT_NOTES"], [6, "COALESCE_GENERATIONS"], [7, "REWORD_INSTRUCTIONS"], [8, "CODEBASE_CHUNKS"], [9, "SPEC_AND_APPLY"], [10, "ASK_CODEBASE"]], 1);
    BackgroundCmdKEvalRequest_Lint = class _BackgroundCmdKEvalRequest_Lint extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.relativeWorkspacePath = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        this.quickFixes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalRequest_Lint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalRequest_Lint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalRequest_Lint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", BackgroundCmdKEvalRequest_Lint_QuickFix];
      }
    };
    BackgroundCmdKEvalRequest_Lint_QuickFix = class _BackgroundCmdKEvalRequest_Lint_QuickFix extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint_QuickFix, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", BackgroundCmdKEvalRequest_Lint_QuickFix_Edit];
      }
    };
    BackgroundCmdKEvalRequest_Lint_QuickFix_Edit = class _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint_QuickFix_Edit, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
      }
    };
    BackgroundCmdKEvalRequest_ProposedChange = class _BackgroundCmdKEvalRequest_ProposedChange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.change = "";
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_ProposedChange, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalRequest.ProposedChange|1 change 9|2 linter_errors #0*", BackgroundCmdKEvalRequest_Lint];
      }
    };
    BackgroundCmdKEvalResponse = class _BackgroundCmdKEvalResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.proposedChange = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundCmdKEvalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundCmdKEvalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundCmdKEvalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalResponse, a, b2);
      }
      static $() {
        return ["BackgroundCmdKEvalResponse|1 proposed_change 9"];
      }
    };
    GetThoughtAnnotationRequest = class _GetThoughtAnnotationRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetThoughtAnnotationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetThoughtAnnotationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetThoughtAnnotationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetThoughtAnnotationRequest, a, b2);
      }
      static $() {
        return ["GetThoughtAnnotationRequest|1 request_id 9"];
      }
    };
    UpdateVscodeProfileRequest = class _UpdateVscodeProfileRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.machineId = "";
        this.workspaceExtensions = [];
        this.extensions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateVscodeProfileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateVscodeProfileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateVscodeProfileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateVscodeProfileRequest, a, b2);
      }
      static $() {
        return ["UpdateVscodeProfileRequest|1 machine_id 9|2 workspace_extensions 9*|3 extensions 9*"];
      }
    };
    UpdateVscodeProfileResponse = class _UpdateVscodeProfileResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateVscodeProfileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateVscodeProfileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateVscodeProfileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateVscodeProfileResponse, a, b2);
      }
      static $() {
        return ["UpdateVscodeProfileResponse"];
      }
    };
    GetThoughtAnnotationResponse = class _GetThoughtAnnotationResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetThoughtAnnotationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetThoughtAnnotationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetThoughtAnnotationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetThoughtAnnotationResponse, a, b2);
      }
      static $() {
        return ["GetThoughtAnnotationResponse|1 thought_annotation #0", AiThoughtAnnotation];
      }
    };
    AiThoughtAnnotation = class _AiThoughtAnnotation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.authId = "";
        this.thought = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiThoughtAnnotation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiThoughtAnnotation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiThoughtAnnotation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiThoughtAnnotation, a, b2);
      }
      static $() {
        return ["AiThoughtAnnotation|1 request_id 9|2 auth_id 9|3 debug_info #0|4 thought 9", CmdKDebugInfo];
      }
    };
    BulkEmbedRequest = class _BulkEmbedRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.texts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkEmbedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkEmbedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkEmbedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkEmbedRequest, a, b2);
      }
      static $() {
        return ["BulkEmbedRequest|1 texts 9*"];
      }
    };
    BulkEmbedResponse = class _BulkEmbedResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.embeddings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkEmbedResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkEmbedResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkEmbedResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkEmbedResponse, a, b2);
      }
      static $() {
        return ["BulkEmbedResponse|1 embeddings #0*", EmbeddingResponse];
      }
    };
    EmbeddingResponse = class _EmbeddingResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.embedding = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EmbeddingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EmbeddingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EmbeddingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EmbeddingResponse, a, b2);
      }
      static $() {
        return ["EmbeddingResponse|1 embedding 1*"];
      }
    };
    TakeNotesOnCommitDiffRequest = class _TakeNotesOnCommitDiffRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.commitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TakeNotesOnCommitDiffRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TakeNotesOnCommitDiffRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TakeNotesOnCommitDiffRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TakeNotesOnCommitDiffRequest, a, b2);
      }
      static $() {
        return ["TakeNotesOnCommitDiffRequest|1 diff #0|2 commit_hash 9", CommitDiffString];
      }
    };
    TakeNotesOnCommitDiffResponse = class _TakeNotesOnCommitDiffResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.notes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TakeNotesOnCommitDiffResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TakeNotesOnCommitDiffResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TakeNotesOnCommitDiffResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TakeNotesOnCommitDiffResponse, a, b2);
      }
      static $() {
        return ["TakeNotesOnCommitDiffResponse|1 notes #0*", CommitNoteWithEmbeddings];
      }
    };
    IsCursorPredictionEnabledRequest = class _IsCursorPredictionEnabledRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsCursorPredictionEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsCursorPredictionEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsCursorPredictionEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsCursorPredictionEnabledRequest, a, b2);
      }
      static $() {
        return ["IsCursorPredictionEnabledRequest"];
      }
    };