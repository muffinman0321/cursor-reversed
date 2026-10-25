RipgrepSearchResultInternal_ITextSearchContext = class _RipgrepSearchResultInternal_ITextSearchContext extends __protoMessage3111 {
      constructor(data) {
        super();
        this.text = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchContext, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchContext|1 uri 9?|2 text 9|3 line_number 5"];
      }
    };
    RipgrepSearchResultInternal_ISearchRangeSetPairing = class _RipgrepSearchResultInternal_ISearchRangeSetPairing extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchRangeSetPairing, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchRangeSetPairing|1 source #0|2 preview #0", RipgrepSearchResultInternal_ISearchRange];
      }
    };
    RipgrepSearchResultInternal_ISearchRange = class _RipgrepSearchResultInternal_ISearchRange extends __protoMessage3111 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchRange, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    };
    RipgrepSearchResultInternal_ITextSearchCompleteMessage = class _RipgrepSearchResultInternal_ITextSearchCompleteMessage extends __protoMessage3111 {
      constructor(data) {
        super();
        this.text = "";
        this.type = RipgrepSearchResultInternal_TextSearchCompleteMessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchCompleteMessage, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchCompleteMessage|1 text 9|2 type #0|3 trusted 8?", RipgrepSearchResultInternal_TextSearchCompleteMessageType];
      }
    };
    RipgrepSearchResultInternal_IFileSearchStats = class _RipgrepSearchResultInternal_IFileSearchStats extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fromCache = false;
        this.detailStats = {
          case: void 0
        };
        this.resultCount = 0;
        this.type = RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileSearchStats, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileSearchStats|1 from_cache 8|2 search_engine_stats #0 detail_stats|3 cached_search_stats #1 detail_stats|4 file_search_provider_stats #2 detail_stats|5 result_count 5|6 type #3|7 sorting_time 5?", RipgrepSearchResultInternal_ISearchEngineStats, RipgrepSearchResultInternal_ICachedSearchStats, RipgrepSearchResultInternal_IFileSearchProviderStats, RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType];
      }
    };
    RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType = enumType2(proto3, __protoPackage114, "RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType", [[0, "UNSPECIFIED"], [1, "FILE_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"]], 1);
    RipgrepSearchResultInternal_ITextSearchStats = class _RipgrepSearchResultInternal_ITextSearchStats extends __protoMessage3111 {
      constructor(data) {
        super();
        this.type = RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchStats, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchStats|1 type #0", RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType];
      }
    };
    RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType = enumType2(proto3, __protoPackage114, "RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType", [[0, "UNSPECIFIED"], [1, "TEXT_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"], [3, "AI_TEXT_SEARCH_PROVIDER"]], 1);
    RipgrepSearchResultInternal_ISearchEngineStats = class _RipgrepSearchResultInternal_ISearchEngineStats extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fileWalkTime = 0;
        this.directoriesWalked = 0;
        this.filesWalked = 0;
        this.cmdTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchEngineStats, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchEngineStats|1 file_walk_time 5|2 directories_walked 5|3 files_walked 5|4 cmd_time 5|5 cmd_result_count 5?"];
      }
    };
    RipgrepSearchResultInternal_ICachedSearchStats = class _RipgrepSearchResultInternal_ICachedSearchStats extends __protoMessage3111 {
      constructor(data) {
        super();
        this.cacheWasResolved = false;
        this.cacheLookupTime = 0;
        this.cacheFilterTime = 0;
        this.cacheEntryCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ICachedSearchStats, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ICachedSearchStats|1 cache_was_resolved 8|2 cache_lookup_time 5|3 cache_filter_time 5|4 cache_entry_count 5"];
      }
    };
    RipgrepSearchResultInternal_IFileSearchProviderStats = class _RipgrepSearchResultInternal_IFileSearchProviderStats extends __protoMessage3111 {
      constructor(data) {
        super();
        this.providerTime = 0;
        this.postProcessTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileSearchProviderStats, a, b2);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileSearchProviderStats|1 provider_time 5|2 post_process_time 5"];
      }
    };
    RipgrepSearchStream = class _RipgrepSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchStream, a, b2);
      }
      static $() {
        return ["RipgrepSearchStream|1 query 9"];
      }
    };
    ReadSemsearchFilesParams = class _ReadSemsearchFilesParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.codeResults = [];
        this.query = "";
        this.prReferences = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesParams, a, b2);
      }
      static $() {
        return ["ReadSemsearchFilesParams|1 repository_info #0|2 code_results #1*|3 query 9|4 pr_references #2*|5 pr_search_on 8?", RepositoryInfo, CodeResult, PullRequestReference];
      }
    };
    MissingFile = class _MissingFile extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.missingReason = MissingFile_MissingReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MissingFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MissingFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MissingFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MissingFile, a, b2);
      }
      static $() {
        return ["MissingFile|1 relative_workspace_path 9|2 missing_reason #0|3 num_lines 5?", MissingFile_MissingReason];
      }
    };
    MissingFile_MissingReason = enumType2(proto3, __protoPackage114, "MissingFile.MissingReason", [[0, "UNSPECIFIED"], [1, "TOO_LARGE"], [2, "NOT_FOUND"]], 1);
    Knowledge = class _Knowledge extends __protoMessage3111 {
      constructor(data) {
        super();
        this.knowledge = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Knowledge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Knowledge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Knowledge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Knowledge, a, b2);
      }
      static $() {
        return ["Knowledge|1 knowledge 9|2 title 9"];
      }
    };
    ToolPullRequestResult = class _ToolPullRequestResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.sha = "";
        this.fullPrContents = "";
        this.score = 0;
        this.changedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolPullRequestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolPullRequestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolPullRequestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolPullRequestResult, a, b2);
      }
      static $() {
        return ["ToolPullRequestResult|1 sha 9|2 full_pr_contents 9|3 score 2|4 title 9?|5 summary 9?|6 pr_number 13?|7 changed_files 9*|8 author 9?|9 date 9?"];
      }
    };
    ReadSemsearchFilesResult = class _ReadSemsearchFilesResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.codeResults = [];
        this.allFiles = [];
        this.missingFiles = [];
        this.knowledgeResults = [];
        this.prResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesResult, a, b2);
      }
      static $() {
        return ["ReadSemsearchFilesResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", CodeResult, File2, MissingFile, Knowledge, ToolPullRequestResult];
      }
    };
    ReadSemsearchFilesStream = class _ReadSemsearchFilesStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesStream, a, b2);
      }
      static $() {
        return ["ReadSemsearchFilesStream|1 num_files 5"];
      }
    };
    SemanticSearchFullParams = class _SemanticSearchFullParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        this.prReferences = [];
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullParams, a, b2);
      }
      static $() {
        return ["SemanticSearchFullParams|1 repository_info #0|2 query 9|3 include_pattern 9?|4 exclude_pattern 9?|5 top_k 5|6 pr_references #1*|7 pr_search_on 8?|8 explanation 9?|9 code_results #2*", RepositoryInfo, PullRequestReference, CodeResult];
      }
    };
    SemanticSearchFullResult = class _SemanticSearchFullResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.codeResults = [];
        this.allFiles = [];
        this.missingFiles = [];
        this.knowledgeResults = [];
        this.prResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullResult, a, b2);
      }
      static $() {
        return ["SemanticSearchFullResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", CodeResult, File2, MissingFile, Knowledge, ToolPullRequestResult];
      }
    };
    SemanticSearchFullStream = class _SemanticSearchFullStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullStream, a, b2);
      }
      static $() {
        return ["SemanticSearchFullStream|1 num_files 5"];
      }
    };
    DeleteFileParams = class _DeleteFileParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileParams, a, b2);
      }
      static $() {
        return ["DeleteFileParams|1 relative_workspace_path 9"];
      }
    };
    DeleteFileResult = class _DeleteFileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.rejected = false;
        this.fileNonExistent = false;
        this.fileDeletedSuccessfully = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileResult, a, b2);
      }
      static $() {
        return ["DeleteFileResult|1 rejected 8|2 file_non_existent 8|3 file_deleted_successfully 8"];
      }
    };
    DeleteFileStream = class _DeleteFileStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileStream, a, b2);
      }
      static $() {
        return ["DeleteFileStream|1 relative_workspace_path 9"];
      }
    };
    BuiltinToolCall = class _BuiltinToolCall extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = BuiltinTool.UNSPECIFIED;
        this.params = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuiltinToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuiltinToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuiltinToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuiltinToolCall, a, b2);
      }
      static $() {
        return ["BuiltinToolCall|1 tool #0|2 search_params #1 params|3 read_chunk_params #2 params|4 gotodef_params #3 params|5 edit_params #4 params|6 undo_edit_params #5 params|7 end_params #6 params|8 new_file_params #7 params|9 add_test_params #8 params|10 run_test_params #9 params|11 delete_test_params #10 params|12 save_file_params #11 params|13 get_tests_params #12 params|14 get_symbols_params #13 params|15 semantic_search_params #14 params|16 get_project_structure_params #15 params|17 create_rm_files_params #16 params|18 run_terminal_commands_params #17 params|19 new_edit_params #18 params|20 read_with_linter_params #19 params|21 add_ui_step_params #20 params|23 read_semsearch_files_params #21 params|26 delete_file_params #22 params|22 tool_call_id 9?", BuiltinTool, SearchParams, ReadChunkParams, GotodefParams, EditParams, UndoEditParams, EndParams, NewFileParams, AddTestParams, RunTestParams, DeleteTestParams, SaveFileParams, GetTestsParams, GetSymbolsParams, SemanticSearchParams, GetProjectStructureParams, CreateRmFilesParams, RunTerminalCommandsParams, NewEditParams, ReadWithLinterParams, AddUiStepParams, ReadSemsearchFilesParams, DeleteFileParams];
      }
    };
    BuiltinToolResult = class _BuiltinToolResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = BuiltinTool.UNSPECIFIED;
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuiltinToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuiltinToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuiltinToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuiltinToolResult, a, b2);
      }
      static $() {
        return ["BuiltinToolResult|1 tool #0|2 search_result #1 result|3 read_chunk_result #2 result|4 gotodef_result #3 result|5 edit_result #4 result|6 undo_edit_result #5 result|7 end_result #6 result|8 new_file_result #7 result|9 add_test_result #8 result|10 run_test_result #9 result|11 delete_test_result #10 result|12 save_file_result #11 result|13 get_tests_result #12 result|14 get_symbols_result #13 result|15 semantic_search_result #14 result|16 get_project_structure_result #15 result|17 create_rm_files_result #16 result|18 run_terminal_commands_result #17 result|19 new_edit_result #18 result|20 read_with_linter_result #19 result|21 add_ui_step_result #20 result|22 read_semsearch_files_result #21 result|24 delete_file_result #22 result", BuiltinTool, SearchResult, ReadChunkResult, GotodefResult, EditResult2, UndoEditResult, EndResult, NewFileResult, AddTestResult, RunTestResult, DeleteTestResult, SaveFileResult, GetTestsResult, GetSymbolsResult, SemanticSearchResult, GetProjectStructureResult, CreateRmFilesResult, RunTerminalCommandsResult, NewEditResult, ReadWithLinterResult, AddUiStepResult, ReadSemsearchFilesResult, DeleteFileResult];
      }
    };
    AddUiStepParams = class _AddUiStepParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.step = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams, a, b2);
      }
      static $() {
        return ["AddUiStepParams|1 conversation_id 9|2 search_results #0 step", AddUiStepParams_SearchResults];
      }
    };
    AddUiStepParams_SearchResult = class _AddUiStepParams_SearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams_SearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams_SearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams_SearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams_SearchResult, a, b2);
      }
      static $() {
        return ["AddUiStepParams.SearchResult|1 relative_workspace_path 9"];
      }
    };
    AddUiStepParams_SearchResults = class _AddUiStepParams_SearchResults extends __protoMessage3111 {
      constructor(data) {
        super();
        this.searchResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams_SearchResults().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams_SearchResults().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams_SearchResults().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams_SearchResults, a, b2);
      }
      static $() {
        return ["AddUiStepParams.SearchResults|1 search_results #0*", AddUiStepParams_SearchResult];
      }
    };
    AddUiStepResult = class _AddUiStepResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepResult, a, b2);
      }
      static $() {
        return ["AddUiStepResult"];
      }
    };
    ToolCall2 = class _ToolCall extends __protoMessage3111 {
      constructor(data) {
        super();
        this.toolCall = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCall, a, b2);
      }
      static $() {
        return ["ToolCall|1 builtin_tool_call #0 tool_call|2 custom_tool_call #1 tool_call", BuiltinToolCall, CustomToolCall];
      }
    };
    ToolResult = class _ToolResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.toolResult = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResult, a, b2);
      }
      static $() {
        return ["ToolResult|1 builtin_tool_result #0 tool_result|2 custom_tool_result #1 tool_result|3 error_tool_result #2 tool_result", BuiltinToolResult, CustomToolResult, ErrorToolResult];
      }
    };
    ReadWithLinterParams = class _ReadWithLinterParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadWithLinterParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadWithLinterParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadWithLinterParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadWithLinterParams, a, b2);
      }
      static $() {
        return ["ReadWithLinterParams|1 relative_workspace_path 9"];
      }
    };
    ReadWithLinterResult = class _ReadWithLinterResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.contents = "";
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadWithLinterResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadWithLinterResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadWithLinterResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadWithLinterResult, a, b2);
      }
      static $() {
        return ["ReadWithLinterResult|1 contents 9|2 diagnostics #0*", Diagnostic2];
      }
    };
    RunTerminalCommandsParams = class _RunTerminalCommandsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.commands = [];
        this.commandsUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandsParams, a, b2);
      }
      static $() {
        return ["RunTerminalCommandsParams|1 commands 9*|2 commands_uuid 9"];
      }
    };
    RunTerminalCommandsResult = class _RunTerminalCommandsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.outputs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandsResult, a, b2);
      }
      static $() {
        return ["RunTerminalCommandsResult|1 outputs 9*"];
      }
    };
    CreateRmFilesParams = class _CreateRmFilesParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.removedFilePaths = [];
        this.createdFilePaths = [];
        this.createdDirectoryPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateRmFilesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateRmFilesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateRmFilesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateRmFilesParams, a, b2);
      }
      static $() {
        return ["CreateRmFilesParams|1 removed_file_paths 9*|2 created_file_paths 9*|3 created_directory_paths 9*"];
      }
    };