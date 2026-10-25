IntentPredictionResponse = class _IntentPredictionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.useGlobalContext = false;
        this.useWithFolderContext = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IntentPredictionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IntentPredictionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IntentPredictionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse, a, b2);
      }
      static $() {
        return ["IntentPredictionResponse|1 chosen_documentation #0|2 chosen_file_contents #1|3 chosen_linter_diagnostics #2|4 use_global_context 8|5 use_with_folder_context 8", IntentPredictionResponse_ChosenDocumentation, IntentPredictionResponse_ChosenFileContents, IntentPredictionResponse_ChosenLinterDiagnostics];
      }
    };
    IntentPredictionResponse_ChosenDocumentation = class _IntentPredictionResponse_ChosenDocumentation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.docIndices = [];
        this.docIdentifiers = [];
        this.docNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenDocumentation, a, b2);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenDocumentation|1 doc_indices 5*|2 doc_identifiers 9*|3 doc_names 9*"];
      }
    };
    IntentPredictionResponse_ChosenFileContents = class _IntentPredictionResponse_ChosenFileContents extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IntentPredictionResponse_ChosenFileContents().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IntentPredictionResponse_ChosenFileContents().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IntentPredictionResponse_ChosenFileContents().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenFileContents, a, b2);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenFileContents"];
      }
    };
    IntentPredictionResponse_ChosenLinterDiagnostics = class _IntentPredictionResponse_ChosenLinterDiagnostics extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diagnosticIndices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenLinterDiagnostics, a, b2);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenLinterDiagnostics|1 diagnostic_indices 5*"];
      }
    };
    ContextOptions = class _ContextOptions extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions, a, b2);
      }
      static $() {
        return ["ContextOptions|1 all_documentation #0|2 current_file_contents #1|3 linter_diagnostics #2|4 global_context #3", ContextOptions_AllDocumentation, ContextOptions_CurrentFileContents, ContextOptions_LinterDiagnostics, ContextOptions_GlobalContext];
      }
    };
    ContextOptions_AllDocumentation = class _ContextOptions_AllDocumentation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.availableDocs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_AllDocumentation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_AllDocumentation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_AllDocumentation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_AllDocumentation, a, b2);
      }
      static $() {
        return ["ContextOptions.AllDocumentation|1 available_docs #0*", ContextOptions_AllDocumentation_Documentation];
      }
    };
    ContextOptions_AllDocumentation_Documentation = class _ContextOptions_AllDocumentation_Documentation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.url = "";
        this.identifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_AllDocumentation_Documentation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_AllDocumentation_Documentation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_AllDocumentation_Documentation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_AllDocumentation_Documentation, a, b2);
      }
      static $() {
        return ["ContextOptions.AllDocumentation.Documentation|1 name 9|2 url 9|3 identifier 9"];
      }
    };
    ContextOptions_CurrentFileContents = class _ContextOptions_CurrentFileContents extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.dataframes = [];
        this.languageId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_CurrentFileContents().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_CurrentFileContents().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_CurrentFileContents().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_CurrentFileContents, a, b2);
      }
      static $() {
        return ["ContextOptions.CurrentFileContents|1 relative_workspace_path 9|2 contents 9|3 cursor_position #0|4 dataframes #1*|5 language_id 9|6 selection #2", CursorPosition, DataframeInfo, CursorRange];
      }
    };
    ContextOptions_LinterDiagnostics = class _ContextOptions_LinterDiagnostics extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_LinterDiagnostics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_LinterDiagnostics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_LinterDiagnostics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_LinterDiagnostics, a, b2);
      }
      static $() {
        return ["ContextOptions.LinterDiagnostics|1 relative_workspace_path 9|2 contents 9|3 diagnostics #0*", ContextOptions_LinterDiagnostics_Diagnostic];
      }
    };
    ContextOptions_LinterDiagnostics_Diagnostic = class _ContextOptions_LinterDiagnostics_Diagnostic extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.source = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_LinterDiagnostics_Diagnostic, a, b2);
      }
      static $() {
        return ["ContextOptions.LinterDiagnostics.Diagnostic|1 message 9|2 source 9|3 range #0|4 relative_workspace_path 9", CursorRange];
      }
    };
    ContextOptions_GlobalContext = class _ContextOptions_GlobalContext extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextOptions_GlobalContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextOptions_GlobalContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextOptions_GlobalContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_GlobalContext, a, b2);
      }
      static $() {
        return ["ContextOptions.GlobalContext"];
      }
    };
    StreamCursorTutorRequest = class _StreamCursorTutorRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCursorTutorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCursorTutorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCursorTutorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCursorTutorRequest, a, b2);
      }
      static $() {
        return ["StreamCursorTutorRequest|1 conversation #0*|2 model_details #1", ConversationMessage, ModelDetails];
      }
    };
    StreamCursorTutorResponse = class _StreamCursorTutorResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCursorTutorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCursorTutorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCursorTutorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCursorTutorResponse, a, b2);
      }
      static $() {
        return ["StreamCursorTutorResponse|1 text 9"];
      }
    };
    ModelQueryRequest = class _ModelQueryRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.queryType = ModelQueryRequest_QueryType.UNSPECIFIED;
        this.fasterAndStupider = false;
        this.useGlobs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelQueryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelQueryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelQueryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryRequest, a, b2);
      }
      static $() {
        return ["ModelQueryRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 query_type #6|9 repository_info #2|10 faster_and_stupider 8|11 use_globs 8", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, ModelQueryRequest_QueryType];
      }
    };
    ModelQueryRequest_QueryType = enumType2(proto3, __protoPackage149, "ModelQueryRequest.QueryType", [[0, "UNSPECIFIED"], [1, "KEYWORDS"], [2, "EMBEDDINGS"]], 1);
    ModelQueryResponse = class _ModelQueryResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.queries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelQueryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelQueryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelQueryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponse, a, b2);
      }
      static $() {
        return ["ModelQueryResponse|1 queries #0*", ModelQueryResponse_Query];
      }
    };
    ModelQueryResponse_Query = class _ModelQueryResponse_Query extends __protoMessage3140 {
      constructor(data) {
        super();
        this.query = "";
        this.successfulParse = false;
        this.goodFileExtensions = [];
        this.badFileExtensions = [];
        this.goodPaths = [];
        this.badPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelQueryResponse_Query().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelQueryResponse_Query().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelQueryResponse_Query().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponse_Query, a, b2);
      }
      static $() {
        return ["ModelQueryResponse.Query|1 query 9|2 successful_parse 8|3 good_file_extensions 9*|4 bad_file_extensions 9*|5 good_paths 9*|6 bad_paths 9*"];
      }
    };
    ModelQueryResponseV2 = class _ModelQueryResponseV2 extends __protoMessage3140 {
      constructor(data) {
        super();
        this.queryOrReasoning = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelQueryResponseV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelQueryResponseV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelQueryResponseV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponseV2, a, b2);
      }
      static $() {
        return ["ModelQueryResponseV2|1 query #0 query_or_reasoning|2 reasoning 9 query_or_reasoning", ModelQueryResponseV2_QueryItem];
      }
    };
    ModelQueryResponseV2_QueryItem = class _ModelQueryResponseV2_QueryItem extends __protoMessage3140 {
      constructor(data) {
        super();
        this.partialQuery = {
          case: void 0
        };
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelQueryResponseV2_QueryItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelQueryResponseV2_QueryItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelQueryResponseV2_QueryItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponseV2_QueryItem, a, b2);
      }
      static $() {
        return ["ModelQueryResponseV2.QueryItem|1 text 9 partial_query|2 glob 9 partial_query|3 index 5"];
      }
    };
    ApiDetails = class _ApiDetails extends __protoMessage3140 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApiDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApiDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApiDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApiDetails, a, b2);
      }
      static $() {
        return ["ApiDetails|1 api_key 9|2 enable_ghost_mode 8?"];
      }
    };
    FullFileSearchResult = class _FullFileSearchResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullFileSearchResult, a, b2);
      }
      static $() {
        return ["FullFileSearchResult|1 results #0*", FileResult];
      }
    };
    CodeSearchResult = class _CodeSearchResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.results = [];
        this.allFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeSearchResult, a, b2);
      }
      static $() {
        return ["CodeSearchResult|1 results #0*|2 all_files #1*", CodeResult, File2];
      }
    };
    RerankerRequest = class _RerankerRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.codeResults = [];
        this.query = "";
        this.numBlocks = 0;
        this.conversation = [];
        this.contextResults = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankerRequest, a, b2);
      }
      static $() {
        return ["RerankerRequest|1 code_results #0*|2 query 9|3 num_blocks 5|4 current_file #1|5 conversation #2*|6 api_details #3|7 file_search_results #4 context_results|8 code_search_results #5 context_results", CodeResult, CurrentFileInfo, ConversationMessage, ApiDetails, FullFileSearchResult, CodeSearchResult];
      }
    };
    RerankerResponse = class _RerankerResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankerResponse, a, b2);
      }
      static $() {
        return ["RerankerResponse|1 results #0*", CodeResult];
      }
    };
    GenerateTldrRequest = class _GenerateTldrRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateTldrRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateTldrRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateTldrRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateTldrRequest, a, b2);
      }
      static $() {
        return ["GenerateTldrRequest|1 text 9"];
      }
    };
    GenerateTldrResponse = class _GenerateTldrResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.summary = "";
        this.all = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateTldrResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateTldrResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateTldrResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateTldrResponse, a, b2);
      }
      static $() {
        return ["GenerateTldrResponse|1 summary 9|2 all 9"];
      }
    };
    TaskStreamChatContextRequest = class _TaskStreamChatContextRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextRequest, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|14 linter_errors #6|15 advanced_codebase_context #7|16 is_eval 8?|17 request_id 9|18 desired_token_limit 5?", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, LinterErrors, AdvancedCodebaseContextOptions];
      }
    };
    AdvancedCodebaseContextOptions = class _AdvancedCodebaseContextOptions extends __protoMessage3140 {
      constructor(data) {
        super();
        this.numResultsPerSearch = 0;
        this.reranker = RerankerAlgorithm.UNSPECIFIED;
        this.reasoningStep = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdvancedCodebaseContextOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdvancedCodebaseContextOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdvancedCodebaseContextOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvancedCodebaseContextOptions, a, b2);
      }
      static $() {
        return ["AdvancedCodebaseContextOptions|1 num_results_per_search 5|2 include_pattern 9?|3 exclude_pattern 9?|4 reranker #0|5 index_id 9?|6 reasoning_step 8|7 rechunker #1?", RerankerAlgorithm, RechunkerChoice];
      }
    };
    TaskStreamChatContextResponse = class _TaskStreamChatContextResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse|1 output #0 response|2 gathering_step #1 response|3 gathering_file #2 response|4 reranking_step #3 response|5 reranking_file #4 response|6 reasoning_step #5 response|7 reasoning_substep #6 response", TaskStreamChatContextResponse_Output, TaskStreamChatContextResponse_GatheringStep, TaskStreamChatContextResponse_GatheringFile, TaskStreamChatContextResponse_RerankingStep, TaskStreamChatContextResponse_RerankingFile, TaskStreamChatContextResponse_ReasoningStep, TaskStreamChatContextResponse_ReasoningSubstep];
      }
    };
    TaskStreamChatContextResponse_Output = class _TaskStreamChatContextResponse_Output extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_Output().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_Output().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_Output().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_Output, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.Output|1 text 9"];
      }
    };
    TaskStreamChatContextResponse_GatheringFile = class _TaskStreamChatContextResponse_GatheringFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.stepIndex = 0;
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_GatheringFile, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.GatheringFile|1 relative_workspace_path 9|2 range #0|3 step_index 5|4 score 2", SimpleRange];
      }
    };
    TaskStreamChatContextResponse_GatheringStep = class _TaskStreamChatContextResponse_GatheringStep extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_GatheringStep, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.GatheringStep|1 title 9|2 index 5|3 query 9"];
      }
    };
    TaskStreamChatContextResponse_RerankingStep = class _TaskStreamChatContextResponse_RerankingStep extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_RerankingStep, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.RerankingStep|1 title 9|2 index 5"];
      }
    };
    TaskStreamChatContextResponse_RerankingFile = class _TaskStreamChatContextResponse_RerankingFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.reason = "";
        this.failed = false;
        this.score = 0;
        this.stepIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_RerankingFile, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.RerankingFile|1 relative_workspace_path 9|2 range #0|3 reason 9|4 failed 8|5 score 2|6 step_index 5", SimpleRange];
      }
    };
    TaskStreamChatContextResponse_ReasoningStep = class _TaskStreamChatContextResponse_ReasoningStep extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_ReasoningStep, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.ReasoningStep|1 title 9|2 index 5"];
      }
    };
    TaskStreamChatContextResponse_ReasoningSubstep = class _TaskStreamChatContextResponse_ReasoningSubstep extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markdownExplanation = "";
        this.stepIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_ReasoningSubstep, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponse.ReasoningSubstep|1 markdown_explanation 9|2 step_index 5"];
      }
    };
    TaskStreamChatContextResponseWrapped = class _TaskStreamChatContextResponseWrapped extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStreamChatContextResponseWrapped().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStreamChatContextResponseWrapped().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStreamChatContextResponseWrapped().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponseWrapped, a, b2);
      }
      static $() {
        return ["TaskStreamChatContextResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", TaskStreamChatContextResponse];
      }
    };