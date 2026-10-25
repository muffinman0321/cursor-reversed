SuggestQuickActionsResponse = class _SuggestQuickActionsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestQuickActionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestQuickActionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestQuickActionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestQuickActionsResponse, a, b2);
      }
      static $() {
        return ["SuggestQuickActionsResponse|1 suggestions #0*", SuggestedQuickAction];
      }
    };
    SuggestedQuickAction = class _SuggestedQuickAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestedQuickAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestedQuickAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestedQuickAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedQuickAction, a, b2);
      }
      static $() {
        return ["SuggestedQuickAction|1 id 9|2 label 9|3 type 9"];
      }
    };
    GetPassthroughPromptRequest = class _GetPassthroughPromptRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.query = "";
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPassthroughPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPassthroughPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPassthroughPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPassthroughPromptRequest, a, b2);
      }
      static $() {
        return ["GetPassthroughPromptRequest|1 query 9|2 model_name 9"];
      }
    };
    GetPassthroughPromptResponse = class _GetPassthroughPromptResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPassthroughPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPassthroughPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPassthroughPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPassthroughPromptResponse, a, b2);
      }
      static $() {
        return ["GetPassthroughPromptResponse|1 result 9"];
      }
    };
    CheckLongFilesFitResponse = class _CheckLongFilesFitResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.didFit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckLongFilesFitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckLongFilesFitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckLongFilesFitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckLongFilesFitResponse, a, b2);
      }
      static $() {
        return ["CheckLongFilesFitResponse|1 did_fit 8"];
      }
    };
    GetEvaluationPromptRequest = class _GetEvaluationPromptRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.promptType = GetEvaluationPromptRequest_EvaluationPromptType.UNSPECIFIED;
        this.query = "";
        this.bucketId = "";
        this.queryStrategy = "";
        this.tokenLimit = 0;
        this.rerankingStrategy = GetEvaluationPromptRequest_RerankingStrategy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEvaluationPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEvaluationPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEvaluationPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEvaluationPromptRequest, a, b2);
      }
      static $() {
        return ["GetEvaluationPromptRequest|1 prompt_type #0|2 current_file #1|3 query 9|4 bucket_id 9|5 query_strategy 9|6 token_limit 5|7 reranking_strategy #2", GetEvaluationPromptRequest_EvaluationPromptType, CurrentFileInfo, GetEvaluationPromptRequest_RerankingStrategy];
      }
    };
    GetEvaluationPromptRequest_EvaluationPromptType = enumType2(proto3, __protoPackage149, "GetEvaluationPromptRequest.EvaluationPromptType", [[0, "UNSPECIFIED"], [1, "GENERATE"], [2, "CHAT"]], 1);
    GetEvaluationPromptRequest_RerankingStrategy = enumType2(proto3, __protoPackage149, "GetEvaluationPromptRequest.RerankingStrategy", [[0, "UNSPECIFIED"], [1, "DISTANCE_ONLY"], [2, "GPT4_RELEVANCE"]], 1);
    GetEvaluationPromptResponse = class _GetEvaluationPromptResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.prompt = "";
        this.tokenCount = 0;
        this.estimatedTokenCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEvaluationPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEvaluationPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEvaluationPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEvaluationPromptResponse, a, b2);
      }
      static $() {
        return ["GetEvaluationPromptResponse|1 prompt 9|2 token_count 5|3 estimated_token_count 5"];
      }
    };
    GetChatTitleRequest = class _GetChatTitleRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetChatTitleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetChatTitleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetChatTitleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatTitleRequest, a, b2);
      }
      static $() {
        return ["GetChatTitleRequest|2 conversation #0*", ConversationMessage];
      }
    };
    GetChatTitleResponse = class _GetChatTitleResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetChatTitleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetChatTitleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetChatTitleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatTitleResponse, a, b2);
      }
      static $() {
        return ["GetChatTitleResponse|1 title 9"];
      }
    };
    ServerTimingInfo = class _ServerTimingInfo extends __protoMessage3140 {
      constructor(data) {
        super();
        this.serverStartTime = 0;
        this.serverFirstTokenTime = 0;
        this.serverRequestSentTime = 0;
        this.serverEndTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServerTimingInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServerTimingInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServerTimingInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimingInfo, a, b2);
      }
      static $() {
        return ["ServerTimingInfo|1 server_start_time 1|2 server_first_token_time 1|3 server_request_sent_time 1|4 server_end_time 1"];
      }
    };
    StreamChatResponse = class _StreamChatResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse, a, b2);
      }
      static $() {
        return ["StreamChatResponse|1 text 9|22 server_bubble_id 9?|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 is_big_file 8?|7 intermediate_text 9?|10 is_using_slow_request 8?|8 chunk_identity #1?|9 docs_reference #2?|11 web_citation #3?|12 status_updates #4?|13 timing_info #5?|14 symbol_link #6?|15 file_link #7?|16 conversation_summary #8?|17 service_status_update #9?|18 used_code #10?|26 stop_using_dsv3_agentic_model 8?|27 usage_uuid 9?", DocumentationCitation, StreamChatResponse_ChunkIdentity, DocsReference, WebCitation, StatusUpdates, ServerTimingInfo, SymbolLink, FileLink, ConversationSummary2, ServiceStatusUpdate, StreamChatResponse_UsedCode];
      }
    };
    StreamChatResponse_UsedCode = class _StreamChatResponse_UsedCode extends __protoMessage3140 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatResponse_UsedCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatResponse_UsedCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatResponse_UsedCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse_UsedCode, a, b2);
      }
      static $() {
        return ["StreamChatResponse.UsedCode|1 code_results #0*", CodeResult];
      }
    };
    StreamChatResponse_ChunkIdentity = class _StreamChatResponse_ChunkIdentity extends __protoMessage3140 {
      constructor(data) {
        super();
        this.fileName = "";
        this.startLine = 0;
        this.endLine = 0;
        this.text = "";
        this.chunkType = ChunkType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatResponse_ChunkIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatResponse_ChunkIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatResponse_ChunkIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse_ChunkIdentity, a, b2);
      }
      static $() {
        return ["StreamChatResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", ChunkType];
      }
    };
    WarmComposerCacheResponse = class _WarmComposerCacheResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.didWarmCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmComposerCacheResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmComposerCacheResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmComposerCacheResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmComposerCacheResponse, a, b2);
      }
      static $() {
        return ["WarmComposerCacheResponse|1 did_warm_cache 8"];
      }
    };
    WarmChatCacheRequest = class _WarmChatCacheRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmChatCacheRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmChatCacheRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmChatCacheRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmChatCacheRequest, a, b2);
      }
      static $() {
        return ["WarmChatCacheRequest|1 request #0", GetChatRequest];
      }
    };
    WarmChatCacheResponse = class _WarmChatCacheResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.didWarmCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmChatCacheResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmChatCacheResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmChatCacheResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmChatCacheResponse, a, b2);
      }
      static $() {
        return ["WarmChatCacheResponse|1 did_warm_cache 8"];
      }
    };
    SurroundingLines = class _SurroundingLines extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SurroundingLines().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SurroundingLines().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SurroundingLines().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SurroundingLines, a, b2);
      }
      static $() {
        return ["SurroundingLines|1 start_line 5|2 lines 9*"];
      }
    };
    GetCompletionRequest = class _GetCompletionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.suggestionsFromEditor = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCompletionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCompletionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCompletionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCompletionRequest, a, b2);
      }
      static $() {
        return ["GetCompletionRequest|1 file_identifier #0|2 cursor_position #1|3 surrounding_lines #2|4 explicit_context #3|5 suggestions_from_editor 9*", UniqueFileIdentifier, CursorPosition, SurroundingLines, ExplicitContext];
      }
    };
    GetCompletionResponse = class _GetCompletionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.completion = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCompletionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCompletionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCompletionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCompletionResponse, a, b2);
      }
      static $() {
        return ["GetCompletionResponse|1 completion 9|2 score 2|3 debugging_only_completion_prompt 9?"];
      }
    };
    UniqueFileIdentifier = class _UniqueFileIdentifier extends __protoMessage3140 {
      constructor(data) {
        super();
        this.projectUuid = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UniqueFileIdentifier().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UniqueFileIdentifier().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UniqueFileIdentifier().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UniqueFileIdentifier, a, b2);
      }
      static $() {
        return ["UniqueFileIdentifier|1 project_uuid 9|2 relative_path 9|3 language_id 9?"];
      }
    };
    GetUserInfoRequest = class _GetUserInfoRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInfoRequest, a, b2);
      }
      static $() {
        return ["GetUserInfoRequest"];
      }
    };
    UsageData = class _UsageData extends __protoMessage3140 {
      constructor(data) {
        super();
        this.gpt4Requests = 0;
        this.gpt4MaxRequests = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageData, a, b2);
      }
      static $() {
        return ["UsageData|2 gpt4_requests 5|3 gpt4_max_requests 5"];
      }
    };
    GetUserInfoResponse = class _GetUserInfoResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.userId = "";
        this.jupyterToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInfoResponse, a, b2);
      }
      static $() {
        return ["GetUserInfoResponse|1 user_id 9|2 jupyter_token 9|3 usage #0", UsageData];
      }
    };
    DoThisForMeCheckRequest = class _DoThisForMeCheckRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.completion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckRequest, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckRequest|1 generation_uuid 9|2 completion 9"];
      }
    };
    DoThisForMeCheckResponse = class _DoThisForMeCheckResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.action = {
          case: void 0
        };
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckResponse|1 skip_action #0 action|2 edit_action #1 action|3 create_action #2 action|4 run_action #3 action|5 reasoning 9", DoThisForMeCheckResponse_SkipAction, DoThisForMeCheckResponse_EditAction, DoThisForMeCheckResponse_CreateAction, DoThisForMeCheckResponse_RunAction];
      }
    };
    DoThisForMeCheckResponse_SkipAction = class _DoThisForMeCheckResponse_SkipAction extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckResponse_SkipAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckResponse_SkipAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckResponse_SkipAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_SkipAction, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckResponse.SkipAction"];
      }
    };
    DoThisForMeCheckResponse_EditAction = class _DoThisForMeCheckResponse_EditAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckResponse_EditAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckResponse_EditAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckResponse_EditAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_EditAction, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckResponse.EditAction|1 relative_workspace_path 9"];
      }
    };
    DoThisForMeCheckResponse_CreateAction = class _DoThisForMeCheckResponse_CreateAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckResponse_CreateAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckResponse_CreateAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckResponse_CreateAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_CreateAction, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckResponse.CreateAction|1 relative_workspace_path 9"];
      }
    };
    DoThisForMeCheckResponse_RunAction = class _DoThisForMeCheckResponse_RunAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeCheckResponse_RunAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeCheckResponse_RunAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeCheckResponse_RunAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_RunAction, a, b2);
      }
      static $() {
        return ["DoThisForMeCheckResponse.RunAction|1 command 9"];
      }
    };
    DoThisForMeRequest = class _DoThisForMeRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.completion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeRequest, a, b2);
      }
      static $() {
        return ["DoThisForMeRequest|1 generation_uuid 9|2 completion 9|3 action #0", DoThisForMeCheckResponse];
      }
    };
    DoThisForMeResponse = class _DoThisForMeResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponse, a, b2);
      }
      static $() {
        return ["DoThisForMeResponse|1 update_status #0 event", DoThisForMeResponse_UpdateStatus];
      }
    };
    DoThisForMeResponse_UpdateStatus = class _DoThisForMeResponse_UpdateStatus extends __protoMessage3140 {
      constructor(data) {
        super();
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeResponse_UpdateStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeResponse_UpdateStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeResponse_UpdateStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponse_UpdateStatus, a, b2);
      }
      static $() {
        return ["DoThisForMeResponse.UpdateStatus|1 status 9"];
      }
    };
    DoThisForMeResponseWrapped = class _DoThisForMeResponseWrapped extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DoThisForMeResponseWrapped().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoThisForMeResponseWrapped().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoThisForMeResponseWrapped().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponseWrapped, a, b2);
      }
      static $() {
        return ["DoThisForMeResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", DoThisForMeResponse];
      }
    };
    StreamChatToolformerContinueRequest = class _StreamChatToolformerContinueRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.toolformerSessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatToolformerContinueRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatToolformerContinueRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatToolformerContinueRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerContinueRequest, a, b2);
      }
      static $() {
        return ["StreamChatToolformerContinueRequest|1 toolformer_session_id 9|2 tool_result #0", ToolResult];
      }
    };
    StreamChatToolformerResponse = class _StreamChatToolformerResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.responseType = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatToolformerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatToolformerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatToolformerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse, a, b2);
      }
      static $() {
        return ["StreamChatToolformerResponse|1 toolformer_session_id 9?|2 output #0 response_type|3 tool_action #1 response_type|4 thought #2 response_type", StreamChatToolformerResponse_Output, StreamChatToolformerResponse_ToolAction, StreamChatToolformerResponse_Thought];
      }
    };
    StreamChatToolformerResponse_Output = class _StreamChatToolformerResponse_Output extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatToolformerResponse_Output().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatToolformerResponse_Output().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatToolformerResponse_Output().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_Output, a, b2);
      }
      static $() {
        return ["StreamChatToolformerResponse.Output|1 text 9"];
      }
    };
    StreamChatToolformerResponse_Thought = class _StreamChatToolformerResponse_Thought extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatToolformerResponse_Thought().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatToolformerResponse_Thought().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatToolformerResponse_Thought().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_Thought, a, b2);
      }
      static $() {
        return ["StreamChatToolformerResponse.Thought|1 text 9"];
      }
    };
    StreamChatToolformerResponse_ToolAction = class _StreamChatToolformerResponse_ToolAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.userFacingText = "";
        this.rawModelOutput = "";
        this.moreToCome = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatToolformerResponse_ToolAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatToolformerResponse_ToolAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatToolformerResponse_ToolAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_ToolAction, a, b2);
      }
      static $() {
        return ["StreamChatToolformerResponse.ToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0|4 more_to_come 8", ToolCall2];
      }
    };
    TaskInstruction = class _TaskInstruction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.attachedCodeChunks = [];
        this.repositories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInstruction, a, b2);
      }
      static $() {
        return ["TaskInstruction|1 text 9|2 attached_code_chunks #0*|3 current_file #1|4 repositories #2*|5 explicit_context #3", TaskInstruction_CodeChunk, CurrentFileInfo, RepositoryInfo, ExplicitContext];
      }
    };