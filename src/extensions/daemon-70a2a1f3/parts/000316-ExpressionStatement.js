EditFileResult = class _EditFileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult, a, b2);
      }
      static $() {
        return ["EditFileResult|1 diff #0|2 is_applied 8|3 apply_failed 8|4 linter_errors #1*|5 rejected 8?|6 num_matches 5?|7 whitespace_insensitive_fallback_found_match 8?|8 no_match_found_in_line_ranges 8?|11 recoverable_error #2?|9 num_lines_in_file 5?|10 is_subagent_edit 8?|12 diff_became_no_op_due_to_on_save_fixes 8?|13 human_review #3?|14 human_feedback #4?|15 should_eagerly_process_lints 8?|16 human_review_v2 #5?|17 were_all_new_linter_errors_resolved_by_this_edit 8?", EditFileResult_FileDiff, LinterError, EditFileResult_RecoverableError, EditFileResult_EditFileHumanReview, EditFileResult_HumanFeedback, HumanReview];
      }
    };
    EditFileResult_FileDiff = class _EditFileResult_FileDiff extends __protoMessage3111 {
      constructor(data) {
        super();
        this.chunks = [];
        this.editor = EditFileResult_FileDiff_Editor.UNSPECIFIED;
        this.hitTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_FileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_FileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_FileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_FileDiff, a, b2);
      }
      static $() {
        return ["EditFileResult.FileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", EditFileResult_FileDiff_ChunkDiff, EditFileResult_FileDiff_Editor];
      }
    };
    EditFileResult_FileDiff_Editor = enumType2(proto3, __protoPackage114, "EditFileResult.FileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
    EditFileResult_FileDiff_ChunkDiff = class _EditFileResult_FileDiff_ChunkDiff extends __protoMessage3111 {
      constructor(data) {
        super();
        this.diffString = "";
        this.oldStart = 0;
        this.newStart = 0;
        this.oldLines = 0;
        this.newLines = 0;
        this.linesRemoved = 0;
        this.linesAdded = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_FileDiff_ChunkDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_FileDiff_ChunkDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_FileDiff_ChunkDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_FileDiff_ChunkDiff, a, b2);
      }
      static $() {
        return ["EditFileResult.FileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
      }
    };
    EditFileResult_RecoverableError = class _EditFileResult_RecoverableError extends __protoMessage3111 {
      constructor(data) {
        super();
        this.errorType = EditFileResult_RecoverableError_RecoverableErrorType.UNSPECIFIED;
        this.modelMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_RecoverableError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_RecoverableError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_RecoverableError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_RecoverableError, a, b2);
      }
      static $() {
        return ["EditFileResult.RecoverableError|1 error_type #0|2 model_message 9", EditFileResult_RecoverableError_RecoverableErrorType];
      }
    };
    EditFileResult_RecoverableError_RecoverableErrorType = enumType2(proto3, __protoPackage114, "EditFileResult.RecoverableError.RecoverableErrorType", [[0, "UNSPECIFIED"], [1, "SEARCH_STRING_NOT_FOUND"], [2, "AMBIGUOUS_SEARCH_STRING"]], 1);
    EditFileResult_EditFileHumanReview = class _EditFileResult_EditFileHumanReview extends __protoMessage3111 {
      constructor(data) {
        super();
        this.isEditAccepted = false;
        this.textResult = "";
        this.stopAndGetNewUserInput = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_EditFileHumanReview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_EditFileHumanReview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_EditFileHumanReview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_EditFileHumanReview, a, b2);
      }
      static $() {
        return ["EditFileResult.EditFileHumanReview|1 is_edit_accepted 8|2 text_result 9|3 stop_and_get_new_user_input 8"];
      }
    };
    EditFileResult_HumanFeedback = class _EditFileResult_HumanFeedback extends __protoMessage3111 {
      constructor(data) {
        super();
        this.selectedOption = "";
        this.feedbackText = "";
        this.submitFeedbackAsNewMessage = false;
        this.bubbleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_HumanFeedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_HumanFeedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_HumanFeedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_HumanFeedback, a, b2);
      }
      static $() {
        return ["EditFileResult.HumanFeedback|1 selected_option 9|2 feedback_text 9|3 submit_feedback_as_new_message 8|4 bubble_id 9"];
      }
    };
    HumanReview = class _HumanReview extends __protoMessage3111 {
      constructor(data) {
        super();
        this.selectedOption = "";
        this.feedbackText = "";
        this.submitFeedbackAsNewMessage = false;
        this.bubbleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HumanReview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HumanReview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HumanReview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HumanReview, a, b2);
      }
      static $() {
        return ["HumanReview|1 selected_option 9|2 feedback_text 9|3 submit_feedback_as_new_message 8|4 bubble_id 9"];
      }
    };
    EditFileStream = class _EditFileStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileStream, a, b2);
      }
      static $() {
        return ["EditFileStream"];
      }
    };
    ToolCallFileSearchParams = class _ToolCallFileSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchParams, a, b2);
      }
      static $() {
        return ["ToolCallFileSearchParams|1 query 9"];
      }
    };
    ToolCallFileSearchStream = class _ToolCallFileSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchStream, a, b2);
      }
      static $() {
        return ["ToolCallFileSearchStream|1 query 9"];
      }
    };
    ToolCallFileSearchResult = class _ToolCallFileSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.files = [];
        this.numResults = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchResult, a, b2);
      }
      static $() {
        return ["ToolCallFileSearchResult|1 files #0*|2 limit_hit 8?|3 num_results 5", ToolCallFileSearchResult_File];
      }
    };
    ToolCallFileSearchResult_File = class _ToolCallFileSearchResult_File extends __protoMessage3111 {
      constructor(data) {
        super();
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchResult_File, a, b2);
      }
      static $() {
        return ["ToolCallFileSearchResult.File|1 uri 9"];
      }
    };
    ListDirParams = class _ListDirParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.directoryPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirParams, a, b2);
      }
      static $() {
        return ["ListDirParams|1 directory_path 9"];
      }
    };
    ListDirResult = class _ListDirResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.files = [];
        this.directoryRelativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirResult, a, b2);
      }
      static $() {
        return ["ListDirResult|1 files #0*|2 directory_relative_workspace_path 9", ListDirResult_File];
      }
    };
    ListDirResult_File = class _ListDirResult_File extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.isDirectory = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirResult_File, a, b2);
      }
      static $() {
        return ["ListDirResult.File|1 name 9|2 is_directory 8|3 size 3?|4 last_modified #0?|5 num_children 5?|6 num_lines 5?", Timestamp];
      }
    };
    ListDirStream = class _ListDirStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirStream, a, b2);
      }
      static $() {
        return ["ListDirStream"];
      }
    };
    ReadFileParams = class _ReadFileParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.readEntireFile = false;
        this.fileIsAllowedToBeReadEntirely = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileParams, a, b2);
      }
      static $() {
        return ["ReadFileParams|1 relative_workspace_path 9|2 read_entire_file 8|3 start_line_one_indexed 5?|4 end_line_one_indexed_inclusive 5?|5 file_is_allowed_to_be_read_entirely 8|6 max_lines 5?|7 max_chars 5?|8 min_lines 5?"];
      }
    };
    ReadFileResult = class _ReadFileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.contents = "";
        this.didDowngradeToLineRange = false;
        this.didShortenLineRange = false;
        this.didSetDefaultLineRange = false;
        this.relativeWorkspacePath = "";
        this.didShortenCharRange = false;
        this.matchingCursorRules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileResult, a, b2);
      }
      static $() {
        return ["ReadFileResult|1 contents 9|2 did_downgrade_to_line_range 8|3 did_shorten_line_range 8|4 did_set_default_line_range 8|5 full_file_contents 9?|6 outline 9?|7 start_line_one_indexed 5?|8 end_line_one_indexed_inclusive 5?|9 relative_workspace_path 9|10 did_shorten_char_range 8|11 read_full_file 8?|12 total_lines 5?|13 matching_cursor_rules #0*|14 file_git_context #1", CursorRule2, FileGit];
      }
    };
    ReadFileStream = class _ReadFileStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileStream, a, b2);
      }
      static $() {
        return ["ReadFileStream"];
      }
    };
    RipgrepSearchParams = class _RipgrepSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams|1 options #0|2 pattern_info #1", RipgrepSearchParams_ITextQueryBuilderOptionsProto, RipgrepSearchParams_IPatternInfoProto];
      }
    };
    RipgrepSearchParams_IPatternInfoProto = class _RipgrepSearchParams_IPatternInfoProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_IPatternInfoProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.IPatternInfoProto|1 pattern 9|2 is_reg_exp 8?|3 is_word_match 8?|4 word_separators 9?|5 is_multiline 8?|6 is_unicode 8?|7 is_case_sensitive 8?|8 notebook_info #0|9 pattern_was_escaped 8?", RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto];
      }
    };
    RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto = class _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto|1 is_in_notebook_markdown_input 8?|2 is_in_notebook_markdown_preview 8?|3 is_in_notebook_cell_input 8?|4 is_in_notebook_cell_output 8?"];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto|1 preview_options #0|2 file_encoding 9?|3 surrounding_context 5?|4 is_smart_case 8?|5 notebook_search_config #1|6 exclude_pattern #2|7 include_pattern #3|8 expand_patterns 8?|9 max_results 5?|10 max_file_size 5?|11 disregard_ignore_files 8?|12 disregard_global_ignore_files 8?|13 disregard_parent_ignore_files 8?|14 disregard_exclude_settings 8?|15 disregard_search_exclude_settings 8?|16 ignore_symlinks 8?|17 only_open_editors 8?|18 only_file_scheme 8?|19 reason 9?|20 extra_file_resources #4", RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.extraFileResources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto|1 extra_file_resources 9*"];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.excludePattern = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto|1 exclude_pattern #0*", RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto|1 uri 9?|2 pattern #0", RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.patterns = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto|1 pattern 9?|2 patterns 9*"];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.matchLines = 0;
        this.charsPerLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto|1 match_lines 5|2 chars_per_line 5"];
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto extends __protoMessage3111 {
      constructor(data) {
        super();
        this.includeMarkupInput = false;
        this.includeMarkupPreview = false;
        this.includeCodeInput = false;
        this.includeOutput = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto, a, b2);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto|1 include_markup_input 8|2 include_markup_preview 8|3 include_code_input 8|4 include_output 8"];
      }
    };
    RipgrepSearchResult = class _RipgrepSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResult, a, b2);
      }
      static $() {
        return ["RipgrepSearchResult|1 internal #0", RipgrepSearchResultInternal];
      }
    };
    RipgrepSearchResultInternal = class _RipgrepSearchResultInternal extends __protoMessage3111 {
      constructor(data) {
        super();
        this.results = [];
        this.messages = [];
        this.stats = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal|1 results #0*|2 exit #1?|3 limit_hit 8?|4 messages #2*|5 file_search_stats #3 stats|6 text_search_stats #4 stats", RipgrepSearchResultInternal_IFileMatch, RipgrepSearchResultInternal_SearchCompletionExitCode, RipgrepSearchResultInternal_ITextSearchCompleteMessage, RipgrepSearchResultInternal_IFileSearchStats, RipgrepSearchResultInternal_ITextSearchStats];
      }
    };
    RipgrepSearchResultInternal_TextSearchCompleteMessageType = enumType2(proto3, __protoPackage114, "RipgrepSearchResultInternal.TextSearchCompleteMessageType", [[0, "UNSPECIFIED"], [1, "INFORMATION"], [2, "WARNING"]], 1);
    RipgrepSearchResultInternal_SearchCompletionExitCode = enumType2(proto3, __protoPackage114, "RipgrepSearchResultInternal.SearchCompletionExitCode", [[0, "UNSPECIFIED"], [1, "NORMAL"], [2, "NEW_SEARCH_STARTED"]], 1);
    RipgrepSearchResultInternal_IFileMatch = class _RipgrepSearchResultInternal_IFileMatch extends __protoMessage3111 {
      constructor(data) {
        super();
        this.resource = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileMatch, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileMatch|1 resource 9|2 results #0*", RipgrepSearchResultInternal_ITextSearchResult];
      }
    };
    RipgrepSearchResultInternal_ITextSearchResult = class _RipgrepSearchResultInternal_ITextSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchResult, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchResult|1 match #0 result|2 context #1 result", RipgrepSearchResultInternal_ITextSearchMatch, RipgrepSearchResultInternal_ITextSearchContext];
      }
    };
    RipgrepSearchResultInternal_ITextSearchMatch = class _RipgrepSearchResultInternal_ITextSearchMatch extends __protoMessage3111 {
      constructor(data) {
        super();
        this.rangeLocations = [];
        this.previewText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchMatch, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchMatch|1 uri 9?|2 range_locations #0*|3 preview_text 9|4 webview_index 5?|5 cell_fragment 9?", RipgrepSearchResultInternal_ISearchRangeSetPairing];
      }
    };