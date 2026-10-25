CreateRmFilesResult = class _CreateRmFilesResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.createdFilePaths = [];
        this.removedFilePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateRmFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateRmFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateRmFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateRmFilesResult, a, b2);
      }
      static $() {
        return ["CreateRmFilesResult|1 created_file_paths 9*|2 removed_file_paths 9*"];
      }
    };
    GetProjectStructureParams = class _GetProjectStructureParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureParams, a, b2);
      }
      static $() {
        return ["GetProjectStructureParams"];
      }
    };
    GetProjectStructureResult = class _GetProjectStructureResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.files = [];
        this.rootWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureResult, a, b2);
      }
      static $() {
        return ["GetProjectStructureResult|1 files #0*|2 root_workspace_path 9", GetProjectStructureResult_File];
      }
    };
    GetProjectStructureResult_File = class _GetProjectStructureResult_File extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.outline = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureResult_File, a, b2);
      }
      static $() {
        return ["GetProjectStructureResult.File|1 relative_workspace_path 9|2 outline 9"];
      }
    };
    NewFileParams = class _NewFileParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewFileParams, a, b2);
      }
      static $() {
        return ["NewFileParams|1 relative_workspace_path 9"];
      }
    };
    SemanticSearchParams = class _SemanticSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        this.grabWholeFile = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchParams, a, b2);
      }
      static $() {
        return ["SemanticSearchParams|1 query 9|2 include_pattern 9?|3 exclude_pattern 9?|4 top_k 5|5 index_id 9?|6 grab_whole_file 8"];
      }
    };
    Range3 = class _Range extends __protoMessage3111 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.startCharacter = 0;
        this.endLine = 0;
        this.endCharacter = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Range().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Range().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Range().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Range, a, b2);
      }
      static $() {
        return ["Range|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
      }
    };
    MatchRange = class _MatchRange extends __protoMessage3111 {
      constructor(data) {
        super();
        this.start = 0;
        this.end = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MatchRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MatchRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MatchRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MatchRange, a, b2);
      }
      static $() {
        return ["MatchRange|1 start 5|2 end 5"];
      }
    };
    SemanticSearchResult = class _SemanticSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.results = [];
        this.files = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchResult, a, b2);
      }
      static $() {
        return ["SemanticSearchResult|1 results #0*|2 files 9,9", SemanticSearchResult_Item];
      }
    };
    SemanticSearchResult_Item = class _SemanticSearchResult_Item extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.score = 0;
        this.content = "";
        this.detailedLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchResult_Item().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchResult_Item().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchResult_Item().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchResult_Item, a, b2);
      }
      static $() {
        return ["SemanticSearchResult.Item|1 relative_workspace_path 9|2 score 2|3 content 9|4 range #0|5 original_content 9?|6 detailed_lines #1*", SimpleRange, DetailedLine];
      }
    };
    SearchParams = class _SearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        this.regex = false;
        this.includePattern = "";
        this.excludePattern = "";
        this.filenameSearch = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchParams, a, b2);
      }
      static $() {
        return ["SearchParams|1 query 9|2 regex 8|3 include_pattern 9|4 exclude_pattern 9|5 filename_search 8"];
      }
    };
    SearchToolFileSearchResult = class _SearchToolFileSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.numMatches = 0;
        this.potentiallyRelevantLines = [];
        this.cropped = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchToolFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchToolFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchToolFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchToolFileSearchResult, a, b2);
      }
      static $() {
        return ["SearchToolFileSearchResult|1 relative_workspace_path 9|2 num_matches 5|3 potentially_relevant_lines #0*|4 cropped 8", SearchToolFileSearchResult_Line];
      }
    };
    SearchToolFileSearchResult_Line = class _SearchToolFileSearchResult_Line extends __protoMessage3111 {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchToolFileSearchResult_Line().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchToolFileSearchResult_Line().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchToolFileSearchResult_Line().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchToolFileSearchResult_Line, a, b2);
      }
      static $() {
        return ["SearchToolFileSearchResult.Line|1 line_number 5|2 text 9"];
      }
    };
    SearchResult = class _SearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fileResults = [];
        this.numTotalMatches = 0;
        this.numTotalMatchedFiles = 0;
        this.numTotalMayBeIncomplete = false;
        this.filesOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchResult, a, b2);
      }
      static $() {
        return ["SearchResult|1 file_results #0*|2 num_total_matches 5|3 num_total_matched_files 5|4 num_total_may_be_incomplete 8|5 files_only 8", SearchToolFileSearchResult];
      }
    };
    ReadChunkParams = class _ReadChunkParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadChunkParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadChunkParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadChunkParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadChunkParams, a, b2);
      }
      static $() {
        return ["ReadChunkParams|1 relative_workspace_path 9|2 start_line_number 5|3 num_lines 5?"];
      }
    };
    ReadChunkResult = class _ReadChunkResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.totalNumLines = 0;
        this.cropped = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadChunkResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadChunkResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadChunkResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadChunkResult, a, b2);
      }
      static $() {
        return ["ReadChunkResult|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 total_num_lines 5|5 cropped 8"];
      }
    };
    UndoEditParams = class _UndoEditParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoEditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoEditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoEditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoEditParams, a, b2);
      }
      static $() {
        return ["UndoEditParams"];
      }
    };
    EndParams = class _EndParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EndParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EndParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EndParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EndParams, a, b2);
      }
      static $() {
        return ["EndParams"];
      }
    };
    NewFileResult = class _NewFileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileTotalLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewFileResult, a, b2);
      }
      static $() {
        return ["NewFileResult|1 relative_workspace_path 9|2 file_total_lines 5"];
      }
    };
    UndoEditResult = class _UndoEditResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.feedback = [];
        this.relativeWorkspacePath = "";
        this.contextStartLineNumber = 0;
        this.contextLines = [];
        this.contextTotalNumLines = 0;
        this.fileTotalLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoEditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoEditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoEditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoEditResult, a, b2);
      }
      static $() {
        return ["UndoEditResult|1 feedback 9*|4 relative_workspace_path 9|2 context_start_line_number 5|3 context_lines 9*|5 context_total_num_lines 5|6 file_total_lines 5"];
      }
    };
    EndResult = class _EndResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EndResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EndResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EndResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EndResult, a, b2);
      }
      static $() {
        return ["EndResult"];
      }
    };
    CustomToolCall = class _CustomToolCall extends __protoMessage3111 {
      constructor(data) {
        super();
        this.toolId = "";
        this.params = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomToolCall, a, b2);
      }
      static $() {
        return ["CustomToolCall|1 tool_id 9|2 params 9"];
      }
    };
    CustomToolResult = class _CustomToolResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.toolId = "";
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomToolResult, a, b2);
      }
      static $() {
        return ["CustomToolResult|1 tool_id 9|2 result 9"];
      }
    };
    GotodefParams = class _GotodefParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.symbol = "";
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefParams, a, b2);
      }
      static $() {
        return ["GotodefParams|1 relative_workspace_path 9|2 symbol 9|3 start_line 5|4 end_line 5"];
      }
    };
    GotodefDefinition = class _GotodefDefinition extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.endLine = 0;
        this.codeContextLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefDefinition, a, b2);
      }
      static $() {
        return ["GotodefDefinition|1 relative_workspace_path 9|2 fully_qualified_name 9?|3 symbol_kind 9?|4 start_line 5|5 end_line 5|6 code_context_lines 9*"];
      }
    };
    GotodefResult = class _GotodefResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.definitions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefResult, a, b2);
      }
      static $() {
        return ["GotodefResult|1 definitions #0*", GotodefDefinition];
      }
    };
    ErrorToolResult = class _ErrorToolResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ErrorToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ErrorToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ErrorToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ErrorToolResult, a, b2);
      }
      static $() {
        return ["ErrorToolResult|1 error_message 9"];
      }
    };
    NewEditParams = class _NewEditParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.editId = "";
        this.firstEdit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewEditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewEditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewEditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewEditParams, a, b2);
      }
      static $() {
        return ["NewEditParams|1 relative_workspace_path 9|2 start_line_number 5?|3 end_line_number 5?|4 text 9|5 edit_id 9|6 first_edit 8"];
      }
    };
    NewEditResult = class _NewEditResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewEditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewEditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewEditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewEditResult, a, b2);
      }
      static $() {
        return ["NewEditResult"];
      }
    };
    EditParams = class _EditParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.replaceNumLines = 0;
        this.newLines = [];
        this.editId = "";
        this.frontendEditType = EditParams_FrontendEditType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditParams, a, b2);
      }
      static $() {
        return ["EditParams|1 relative_workspace_path 9|2 line_number 5?|3 replace_num_lines 5|4 new_lines 9*|7 replace_whole_file 8?|5 edit_id 9|6 frontend_edit_type #0|8 auto_fix_all_linter_errors_in_file 8?", EditParams_FrontendEditType];
      }
    };
    EditParams_FrontendEditType = enumType2(proto3, __protoPackage114, "EditParams.FrontendEditType", [[0, "UNSPECIFIED"], [1, "INLINE_DIFFS"], [2, "SIMPLE"]], 1);
    EditResult2 = class _EditResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.feedback = [];
        this.contextStartLineNumber = 0;
        this.contextLines = [];
        this.file = "";
        this.fileTotalLines = 0;
        this.structuredFeedback = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult, a, b2);
      }
      static $() {
        return ["EditResult|1 feedback 9*|2 context_start_line_number 5|3 context_lines 9*|4 file 9|5 file_total_lines 5|6 structured_feedback #0*", EditResult_Feedback];
      }
    };
    EditResult_RelatedInformation = class _EditResult_RelatedInformation extends __protoMessage3111 {
      constructor(data) {
        super();
        this.message = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult_RelatedInformation, a, b2);
      }
      static $() {
        return ["EditResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
      }
    };
    EditResult_Feedback = class _EditResult_Feedback extends __protoMessage3111 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult_Feedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult_Feedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult_Feedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult_Feedback, a, b2);
      }
      static $() {
        return ["EditResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", EditResult_RelatedInformation];
      }
    };
    AddTestParams = class _AddTestParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.testName = "";
        this.testCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestParams, a, b2);
      }
      static $() {
        return ["AddTestParams|1 relative_workspace_path 9|2 test_name 9|3 test_code 9"];
      }
    };
    AddTestResult = class _AddTestResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.feedback = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult, a, b2);
      }
      static $() {
        return ["AddTestResult|1 feedback #0*", AddTestResult_Feedback];
      }
    };
    AddTestResult_RelatedInformation = class _AddTestResult_RelatedInformation extends __protoMessage3111 {
      constructor(data) {
        super();
        this.message = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult_RelatedInformation, a, b2);
      }
      static $() {
        return ["AddTestResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
      }
    };
    AddTestResult_Feedback = class _AddTestResult_Feedback extends __protoMessage3111 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult_Feedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult_Feedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult_Feedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult_Feedback, a, b2);
      }
      static $() {
        return ["AddTestResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", AddTestResult_RelatedInformation];
      }
    };
    RunTestParams = class _RunTestParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTestParams, a, b2);
      }
      static $() {
        return ["RunTestParams|1 relative_workspace_path 9|2 test_name 9?"];
      }
    };
    RunTestResult = class _RunTestResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTestResult, a, b2);
      }
      static $() {
        return ["RunTestResult|1 result 9"];
      }
    };
    GetTestsParams = class _GetTestsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsParams, a, b2);
      }
      static $() {
        return ["GetTestsParams|1 relative_workspace_path 9"];
      }
    };
    GetTestsResult = class _GetTestsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tests = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsResult, a, b2);
      }
      static $() {
        return ["GetTestsResult|1 tests #0*", GetTestsResult_Test];
      }
    };
    GetTestsResult_Test = class _GetTestsResult_Test extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsResult_Test().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsResult_Test().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsResult_Test().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsResult_Test, a, b2);
      }
      static $() {
        return ["GetTestsResult.Test|1 name 9|2 lines 9*"];
      }
    };