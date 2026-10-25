"use strict";

    init_esm2();
    init_tools_pb();
    init_utils_pb2();
    init_docs_pb();
    init_repository_pb();
    init_composer_pb();
    init_agent_pb();
    init_request_context_exec_pb();
    init_selected_context_pb();
    init_shadow_workspace_pb();
    init_compact();
    __protoPackage118 = "aiserver.v1.";
    __protoMessage3115 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage118;
      }
    };
    ChunkType = enumType2(proto3, __protoPackage118, "ChunkType", [[0, "UNSPECIFIED"], [1, "CODEBASE"], [2, "LONG_FILE"], [3, "DOCS"]], 1);
    SubagentType2 = enumType2(proto3, __protoPackage118, "SubagentType", [[0, "UNSPECIFIED"], [1, "DEEP_SEARCH"], [2, "FIX_LINTS"], [3, "TASK"], [4, "SPEC"]], 1);
    StreamReplayChatRequest = class _StreamReplayChatRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamReplayChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamReplayChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamReplayChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamReplayChatRequest, a, b2);
      }
      static $() {
        return ["StreamReplayChatRequest|1 request_id 9|3 tokens_per_second 1?"];
      }
    };
    StreamUnifiedChatRequestWithTools = class _StreamUnifiedChatRequestWithTools extends __protoMessage3115 {
      constructor(data) {
        super();
        this.request = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequestWithTools, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequestWithTools|1 stream_unified_chat_request #0 request|2 client_side_tool_v2_result #1 request", StreamUnifiedChatRequest, ClientSideToolV2Result];
      }
    };
    UserRules = class _UserRules extends __protoMessage3115 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserRules().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserRules().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserRules().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserRules, a, b2);
      }
      static $() {
        return ["UserRules|1 rules #0*", ConversationMessage_KnowledgeItem];
      }
    };
    StreamStart = class _StreamStart extends __protoMessage3115 {
      constructor(data) {
        super();
        this.padding = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamStart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamStart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamStart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamStart, a, b2);
      }
      static $() {
        return ["StreamStart|1 padding 9"];
      }
    };
    SpanContext2 = class _SpanContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.traceId = "";
        this.spanId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpanContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpanContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpanContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanContext, a, b2);
      }
      static $() {
        return ["SpanContext|1 trace_id 9|2 span_id 9|3 trace_flags 13?|4 trace_state 9?"];
      }
    };
    StreamUnifiedChatResponseWithTools = class _StreamUnifiedChatResponseWithTools extends __protoMessage3115 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponseWithTools, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponseWithTools|1 client_side_tool_v2_call #0 response|2 stream_unified_chat_response #1 response|3 conversation_summary #2 response|4 user_rules #3 response|5 stream_start #4 response|6 tracing_context #5?|7 event_id 9", ClientSideToolV2Call, StreamUnifiedChatResponse, ConversationSummary2, UserRules, StreamStart, SpanContext2];
      }
    };
    StreamUnifiedChatRequestWithToolsIdempotent = class _StreamUnifiedChatRequestWithToolsIdempotent extends __protoMessage3115 {
      constructor(data) {
        super();
        this.request = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequestWithToolsIdempotent, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequestWithToolsIdempotent|1 client_chunk #0 request|2 abort #1 request|3 close #1 request|4 idempotency_key 9?|5 seqno 13?", StreamUnifiedChatRequestWithTools, Empty];
      }
    };
    WelcomeMessage = class _WelcomeMessage extends __protoMessage3115 {
      constructor(data) {
        super();
        this.message = "";
        this.isDegradedMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WelcomeMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WelcomeMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WelcomeMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WelcomeMessage, a, b2);
      }
      static $() {
        return ["WelcomeMessage|1 message 9|2 is_degraded_mode 8"];
      }
    };
    StreamUnifiedChatResponseWithToolsIdempotent = class _StreamUnifiedChatResponseWithToolsIdempotent extends __protoMessage3115 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponseWithToolsIdempotent, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponseWithToolsIdempotent|1 server_chunk #0 response|3 welcome_message #1 response|4 seqno_ack 13 response", StreamUnifiedChatResponseWithTools, WelcomeMessage];
      }
    };
    ConversationSummary2 = class _ConversationSummary extends __protoMessage3115 {
      constructor(data) {
        super();
        this.summary = "";
        this.truncationLastBubbleIdInclusive = "";
        this.clientShouldStartSendingFromInclusiveBubbleId = "";
        this.previousConversationSummaryBubbleId = "";
        this.includesToolResults = false;
        this.strategy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummary, a, b2);
      }
      static $() {
        return ["ConversationSummary|1 summary 9|2 truncation_last_bubble_id_inclusive 9|3 client_should_start_sending_from_inclusive_bubble_id 9|4 previous_conversation_summary_bubble_id 9|5 includes_tool_results 8|6 strategy 9"];
      }
    };
    ContextToRank = class _ContextToRank extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextToRank().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextToRank().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextToRank().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextToRank, a, b2);
      }
      static $() {
        return ["ContextToRank|1 relative_workspace_path 9|2 contents 9|3 line_range #0?|4 code_block #1?", LineRange, CodeBlock];
      }
    };
    RankedContext = class _RankedContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RankedContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RankedContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RankedContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RankedContext, a, b2);
      }
      static $() {
        return ["RankedContext|1 context #0|2 score 2", ContextToRank];
      }
    };
    DocumentationCitation = class _DocumentationCitation extends __protoMessage3115 {
      constructor(data) {
        super();
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationCitation, a, b2);
      }
      static $() {
        return ["DocumentationCitation|1 chunks #0*", DocumentationChunk];
      }
    };
    WebCitation = class _WebCitation extends __protoMessage3115 {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebCitation, a, b2);
      }
      static $() {
        return ["WebCitation|1 references #0*", WebReference];
      }
    };
    WebReference = class _WebReference extends __protoMessage3115 {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebReference, a, b2);
      }
      static $() {
        return ["WebReference|2 title 9|1 url 9|3 chunk 9"];
      }
    };
    DocsReference = class _DocsReference extends __protoMessage3115 {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocsReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocsReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocsReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocsReference, a, b2);
      }
      static $() {
        return ["DocsReference|1 title 9|2 url 9|3 chunk 9|4 name 9"];
      }
    };
    AiWebSearchResult = class _AiWebSearchResult extends __protoMessage3115 {
      constructor(data) {
        super();
        this.content = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiWebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiWebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiWebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiWebSearchResult, a, b2);
      }
      static $() {
        return ["AiWebSearchResult|1 content 9|2 title 9"];
      }
    };
    AiWebSearchResults = class _AiWebSearchResults extends __protoMessage3115 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiWebSearchResults().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiWebSearchResults().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiWebSearchResults().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiWebSearchResults, a, b2);
      }
      static $() {
        return ["AiWebSearchResults|1 results #0*", AiWebSearchResult];
      }
    };
    StatusUpdate = class _StatusUpdate extends __protoMessage3115 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StatusUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StatusUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StatusUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StatusUpdate, a, b2);
      }
      static $() {
        return ["StatusUpdate|1 message 9|2 metadata 9?"];
      }
    };
    StatusUpdates = class _StatusUpdates extends __protoMessage3115 {
      constructor(data) {
        super();
        this.updates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StatusUpdates().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StatusUpdates().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StatusUpdates().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StatusUpdates, a, b2);
      }
      static $() {
        return ["StatusUpdates|1 updates #0*", StatusUpdate];
      }
    };
    RerankDocumentsRequest = class _RerankDocumentsRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.query = "";
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankDocumentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankDocumentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankDocumentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankDocumentsRequest, a, b2);
      }
      static $() {
        return ["RerankDocumentsRequest|1 query 9|2 documents #0*", Document];
      }
    };
    RerankDocumentsResponse = class _RerankDocumentsResponse extends __protoMessage3115 {
      constructor(data) {
        super();
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankDocumentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankDocumentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankDocumentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankDocumentsResponse, a, b2);
      }
      static $() {
        return ["RerankDocumentsResponse|1 documents #0*", DocumentIdsWithScores];
      }
    };
    Document = class _Document extends __protoMessage3115 {
      constructor(data) {
        super();
        this.content = "";
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Document().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Document().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Document().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Document, a, b2);
      }
      static $() {
        return ["Document|1 content 9|2 id 9"];
      }
    };
    DocumentIdsWithScores = class _DocumentIdsWithScores extends __protoMessage3115 {
      constructor(data) {
        super();
        this.documentId = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentIdsWithScores().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentIdsWithScores().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentIdsWithScores().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentIdsWithScores, a, b2);
      }
      static $() {
        return ["DocumentIdsWithScores|1 document_id 9|2 score 2"];
      }
    };
    ComposerFileDiffHistory = class _ComposerFileDiffHistory extends __protoMessage3115 {
      constructor(data) {
        super();
        this.fileName = "";
        this.diffHistory = [];
        this.diffHistoryTimestamps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiffHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiffHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiffHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiffHistory, a, b2);
      }
      static $() {
        return ["ComposerFileDiffHistory|1 file_name 9|2 diff_history 9*|3 diff_history_timestamps 1*"];
      }
    };
    WorkspaceFolder = class _WorkspaceFolder extends __protoMessage3115 {
      constructor(data) {
        super();
        this.uri = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkspaceFolder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkspaceFolder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkspaceFolder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkspaceFolder, a, b2);
      }
      static $() {
        return ["WorkspaceFolder|1 uri 9|2 name 9"];
      }
    };
    StreamUnifiedChatRequest = class _StreamUnifiedChatRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.conversation = [];
        this.fullConversationHeadersOnly = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.fileDiffHistories = [];
        this.quotes = [];
        this.additionalRankedContext = [];
        this.isChat = false;
        this.conversationId = "";
        this.replyingToRequestId = "";
        this.repositoryInfoShouldQueryStaging = false;
        this.repositoryInfoShouldQueryProd = false;
        this.repoQueryAuthToken = "";
        this.isAgentic = false;
        this.supportedTools = [];
        this.enableYoloMode = false;
        this.yoloPrompt = "";
        this.useUnifiedChatPrompt = false;
        this.mcpTools = [];
        this.isHeadless = false;
        this.isBackgroundComposer = false;
        this.toolsRequiringAcceptedReturn = [];
        this.projectLayouts = [];
        this.supportsGitIndex = false;
        this.forceIsNotDev = false;
        this.allowServerSideSemanticSearch = false;
        this.workspaceFolders = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest|1 conversation #0*|30 full_conversation_headers_only #1*|2 allow_long_file_scan 8?|3 explicit_context #2|4 can_handle_filenames_after_language_ids 8?|5 model_details #3|6 linter_errors #4|7 documentation_identifiers 9*|8 use_web 9?|9 external_links #5*|10 project_context #0?|11 diffs_for_compressing_files #6*|12 compress_edits 8?|13 should_cache 8?|14 multi_file_linter_errors #4*|15 current_file #7|16 recent_edits #8?|17 use_reference_composer_diff_prompt 8?|18 file_diff_histories #9*|19 use_new_compression_scheme 8?|21 quotes #10*|20 additional_ranked_context #11*|22 is_chat 8|23 conversation_id 9|72 replying_to_request_id 9|24 repository_info #12|25 repository_info_should_query_staging 8|39 repository_info_should_query_prod 8|52 query_only_repo_access #13|44 repo_query_auth_token 9|26 environment_info #14|27 is_agentic 8|28 conversation_summary #15?|29 supported_tools #16*|31 enable_yolo_mode 8|32 yolo_prompt 9|33 use_unified_chat_prompt 8|34 mcp_tools #17*|35 use_full_inputs_context 8?|36 is_resume 8?|37 allow_model_fallbacks 8?|38 number_of_times_shown_fallback_model_warning 5?|40 context_bank_session_id 9?|41 context_bank_version 5?|43 context_bank_encryption_key 12?|45 is_headless 8|68 is_background_composer 8|42 uses_codebase_results #18?|46 unified_mode #19?|47 tools_requiring_accepted_return #16*|48 should_disable_tools 8?|49 thinking_level #20?|50 should_use_chat_prompt 8?|55 background_composer_id 9?|51 uses_rules 8?|53 mode_uses_auto_apply 8?|54 unified_mode_name 9?|56 use_generate_rules_prompt 8?|57 edit_tool_supports_search_and_replace 8?|58 project_layouts #21*|59 repository_name_if_unindexed 9?|60 indexing_progress 1?|61 full_file_cmd_k_options #22?|62 indexing_phase_if_unindexed 9?|63 use_knowledge_base_prompt 8?|64 indexing_num_files_if_unindexed 5?|66 subagent_info #23?|67 supports_git_index 8|69 force_is_not_dev 8|70 disable_edit_file_timeout 8?|71 should_attach_linter_errors 8?|73 should_speculatively_route_gpt5 8?|74 force_terminal_hanging_detection 8?|75 force_summarization 8?|76 is_quick_search_query 8?|77 is_spec_mode 8?|78 allow_server_side_semantic_search 8|79 speculative_summarization_encryption_key 12?|81 workspace_folders #24*|82 does_readfile_support_images 8?|83 sandboxing_support_enabled 8?|84 custom_planning_instructions 9?|85 enable_terminal_file_persistence 8?|86 terminals_folder 9?|93 agent_transcripts_folder 9?|87 agent_notes_folder 9?|88 agent_tools_folder 9?|89 current_plan #25?|90 has_mcp_descriptors 8?|91 best_of_n_group_id 9?|92 try_use_best_of_n_promotion 8?", ConversationMessage, ConversationMessageHeader, ExplicitContext, ModelDetails, LinterErrors, ComposerExternalLink, StreamUnifiedChatRequest_RedDiff, CurrentFileInfo, StreamUnifiedChatRequest_RecentEdits, ComposerFileDiffHistory, ChatQuote, RankedContext, RepositoryInfo, QueryOnlyRepoAccess, EnvironmentInfo, ConversationSummary2, ClientSideToolV2, MCPParams_Tool, StreamUnifiedChatRequest_CodeSearchResult, StreamUnifiedChatRequest_UnifiedMode, StreamUnifiedChatRequest_ThinkingLevel, ProjectLayout, StreamUnifiedChatRequest_FullFileCmdKOptions, SubagentInfo, WorkspaceFolder, StreamUnifiedChatRequest_CurrentPlan];
      }
    };
    StreamUnifiedChatRequest_UnifiedMode = enumType2(proto3, __protoPackage118, "StreamUnifiedChatRequest.UnifiedMode", [[0, "UNSPECIFIED"], [1, "CHAT"], [2, "AGENT"], [3, "EDIT"], [4, "CUSTOM"], [5, "PLAN"], [6, "DEBUG"]], 1);
    StreamUnifiedChatRequest_ThinkingLevel = enumType2(proto3, __protoPackage118, "StreamUnifiedChatRequest.ThinkingLevel", [[0, "UNSPECIFIED"], [1, "MEDIUM"], [2, "HIGH"]], 1);
    StreamUnifiedChatRequest_RedDiff = class _StreamUnifiedChatRequest_RedDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.redRanges = [];
        this.redRangesReversed = [];
        this.startHash = "";
        this.endHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RedDiff, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", SimplestRange];
      }
    };
    StreamUnifiedChatRequest_RecentEdits = class _StreamUnifiedChatRequest_RecentEdits extends __protoMessage3115 {
      constructor(data) {
        super();
        this.codeBlockInfo = [];
        this.finalFileValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits|1 code_block_info #0*|2 final_file_values #1*|3 edits_belong_to_composer_generation_uuid 9?", StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo, StreamUnifiedChatRequest_RecentEdits_FileInfo];
      }
    };
    StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo = class _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits.CodeBlockInfo|1 relative_workspace_path 9|2 content_before 9?|3 content_after 9?|4 generation_uuid 9?|5 version 5?"];
      }
    };
    StreamUnifiedChatRequest_RecentEdits_FileInfo = class _StreamUnifiedChatRequest_RecentEdits_FileInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits_FileInfo, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits.FileInfo|1 relative_workspace_path 9|2 content 9"];
      }
    };
    StreamUnifiedChatRequest_CodeSearchResult = class _StreamUnifiedChatRequest_CodeSearchResult extends __protoMessage3115 {
      constructor(data) {
        super();
        this.results = [];
        this.allFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_CodeSearchResult, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.CodeSearchResult|1 results #0*|2 all_files #1*", CodeResult, File2];
      }
    };
    StreamUnifiedChatRequest_FullFileCmdKOptions = class _StreamUnifiedChatRequest_FullFileCmdKOptions extends __protoMessage3115 {
      constructor(data) {
        super();
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_FullFileCmdKOptions, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.FullFileCmdKOptions|1 file_path 9"];
      }
    };
    StreamUnifiedChatRequest_CurrentPlan = class _StreamUnifiedChatRequest_CurrentPlan extends __protoMessage3115 {
      constructor(data) {
        super();
        this.content = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_CurrentPlan, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatRequest.CurrentPlan|1 content 9|2 name 9"];
      }
    };
    ContextPiece = class _ContextPiece extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextPiece().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextPiece().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextPiece().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextPiece, a, b2);
      }
      static $() {
        return ["ContextPiece|1 relative_workspace_path 9|2 content 9|3 score 2"];
      }
    };