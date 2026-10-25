StreamChatContextRequest = class _StreamChatContextRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.query = "";
        this.rerankResults = false;
        this.contextResults = {
          case: void 0
        };
        this.rerankResultsV2 = false;
        this.conversationId = "";
        this.canHandleFilenamesAfterLanguageIds = false;
        this.longContextMode = false;
        this.isEval = false;
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextRequest, a, b2);
      }
      static $() {
        return ["StreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 query 9|10 code_context #6|11 rerank_results 8|12 file_search_results #7 context_results|13 code_search_results #8 context_results|14 linter_errors #9|15 is_bash 8?|16 rerank_results_v2 8|17 conversation_id 9|18 can_handle_filenames_after_language_ids 8|19 long_context_mode 8|20 is_eval 8|21 request_id 9|22 desired_max_tokens 5?|23 runnable_code_blocks 8?", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, StreamChatContextRequest_CodeContext, FullFileSearchResult, CodeSearchResult, LinterErrors];
      }
    };
    StreamChatContextRequest_CodeContext = class _StreamChatContextRequest_CodeContext extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chunks = [];
        this.scoredChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatContextRequest_CodeContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextRequest_CodeContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextRequest_CodeContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextRequest_CodeContext, a, b2);
      }
      static $() {
        return ["StreamChatContextRequest.CodeContext|1 chunks #0*|2 scored_chunks #1*", CodeBlock, CodeResult];
      }
    };
    StreamChatContextResponse = class _StreamChatContextResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse, a, b2);
      }
      static $() {
        return ["StreamChatContextResponse|1 text 9|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 used_code #1|7 code_link #2|8 chunk_identity #3?|9 docs_reference #4?|10 symbol_link #5?|11 file_link #6?", DocumentationCitation, StreamChatContextResponse_UsedCode, StreamChatContextResponse_CodeLink, StreamChatContextResponse_ChunkIdentity, DocsReference, SymbolLink, FileLink];
      }
    };
    StreamChatContextResponse_UsedCode = class _StreamChatContextResponse_UsedCode extends __protoMessage3140 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatContextResponse_UsedCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextResponse_UsedCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextResponse_UsedCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_UsedCode, a, b2);
      }
      static $() {
        return ["StreamChatContextResponse.UsedCode|1 code_results #0*", CodeResult];
      }
    };
    StreamChatContextResponse_CodeLink = class _StreamChatContextResponse_CodeLink extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatContextResponse_CodeLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextResponse_CodeLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextResponse_CodeLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_CodeLink, a, b2);
      }
      static $() {
        return ["StreamChatContextResponse.CodeLink|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number 5"];
      }
    };
    StreamChatContextResponse_ChunkIdentity = class _StreamChatContextResponse_ChunkIdentity extends __protoMessage3140 {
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
        return new _StreamChatContextResponse_ChunkIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatContextResponse_ChunkIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatContextResponse_ChunkIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_ChunkIdentity, a, b2);
      }
      static $() {
        return ["StreamChatContextResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", ChunkType];
      }
    };
    StreamChatDeepContextRequest = class _StreamChatDeepContextRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.rerankResults = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatDeepContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatDeepContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatDeepContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatDeepContextRequest, a, b2);
      }
      static $() {
        return ["StreamChatDeepContextRequest|1 conversation #0*|2 explicit_context #1|3 model_details #2|4 context_results #3|5 rerank_results 8", ConversationMessage, ExplicitContext, ModelDetails, SearchRepositoryDeepContextResponse];
      }
    };
    StreamChatDeepContextResponse = class _StreamChatDeepContextResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamChatDeepContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamChatDeepContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamChatDeepContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatDeepContextResponse, a, b2);
      }
      static $() {
        return ["StreamChatDeepContextResponse|1 text 9"];
      }
    };
    DocumentationInfo = class _DocumentationInfo extends __protoMessage3140 {
      constructor(data) {
        super();
        this.docIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationInfo, a, b2);
      }
      static $() {
        return ["DocumentationInfo|1 doc_identifier 9|2 metadata #0", DocumentationMetadata];
      }
    };
    AvailableDocsRequest = class _AvailableDocsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.partialDoc = {
          case: void 0
        };
        this.additionalDocIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableDocsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableDocsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableDocsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableDocsRequest, a, b2);
      }
      static $() {
        return ["AvailableDocsRequest|1 partial_url 9 partial_doc|2 partial_doc_name 9 partial_doc|3 get_all 8 partial_doc|4 additional_doc_identifiers 9*"];
      }
    };
    AvailableDocsResponse = class _AvailableDocsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.docs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableDocsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableDocsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableDocsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableDocsResponse, a, b2);
      }
      static $() {
        return ["AvailableDocsResponse|1 docs #0*", DocumentationInfo];
      }
    };
    RunWebSearchRequest = class _RunWebSearchRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.searchTerm = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebSearchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebSearchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebSearchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebSearchRequest, a, b2);
      }
      static $() {
        return ["RunWebSearchRequest|1 search_term 9|2 explanation 9?|3 model_id 9|4 snapshot_as_of 9?|5 call_signature 9?"];
      }
    };
    WebSearchDocument = class _WebSearchDocument extends __protoMessage3140 {
      constructor(data) {
        super();
        this.url = "";
        this.title = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchDocument().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchDocument().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchDocument().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchDocument, a, b2);
      }
      static $() {
        return ["WebSearchDocument|1 url 9|2 title 9|3 text 9"];
      }
    };
    RunWebSearchResponse = class _RunWebSearchResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebSearchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebSearchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebSearchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebSearchResponse, a, b2);
      }
      static $() {
        return ["RunWebSearchResponse|1 answer 9?|2 documents #0*", WebSearchDocument];
      }
    };
    RunWebFetchRequest = class _RunWebFetchRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebFetchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebFetchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebFetchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchRequest, a, b2);
      }
      static $() {
        return ["RunWebFetchRequest|1 url 9|2 snapshot_as_of 9?|3 call_signature 9?"];
      }
    };
    RunWebFetchSuccess = class _RunWebFetchSuccess extends __protoMessage3140 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebFetchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebFetchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebFetchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchSuccess, a, b2);
      }
      static $() {
        return ["RunWebFetchSuccess|1 content 9"];
      }
    };
    RunWebFetchError = class _RunWebFetchError extends __protoMessage3140 {
      constructor(data) {
        super();
        this.error = "";
        this.isTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebFetchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebFetchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebFetchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchError, a, b2);
      }
      static $() {
        return ["RunWebFetchError|1 error 9|2 is_timeout 8"];
      }
    };
    RunWebFetchResponse = class _RunWebFetchResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunWebFetchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunWebFetchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunWebFetchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchResponse, a, b2);
      }
      static $() {
        return ["RunWebFetchResponse|1 success #0 result|2 error #1 result", RunWebFetchSuccess, RunWebFetchError];
      }
    };
    GenerateImageReferenceImage = class _GenerateImageReferenceImage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.data = "";
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageReferenceImage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageReferenceImage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageReferenceImage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageReferenceImage, a, b2);
      }
      static $() {
        return ["GenerateImageReferenceImage|1 data 9|2 mime_type 9"];
      }
    };
    RunGenerateImageRequest = class _RunGenerateImageRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.description = "";
        this.referenceImages = [];
        this.modelId = "";
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateImageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateImageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateImageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageRequest, a, b2);
      }
      static $() {
        return ["RunGenerateImageRequest|1 description 9|2 reference_images #0*|3 model_id 9|4 max_mode 8|5 aspect_ratio 9?", GenerateImageReferenceImage];
      }
    };
    RunGenerateImageSuccess = class _RunGenerateImageSuccess extends __protoMessage3140 {
      constructor(data) {
        super();
        this.imageData = "";
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateImageSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateImageSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateImageSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageSuccess, a, b2);
      }
      static $() {
        return ["RunGenerateImageSuccess|1 image_data 9|2 mime_type 9"];
      }
    };
    RunGenerateImageError = class _RunGenerateImageError extends __protoMessage3140 {
      constructor(data) {
        super();
        this.error = "";
        this.modelRestricted = false;
        this.contentSafetyBlocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateImageError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateImageError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateImageError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageError, a, b2);
      }
      static $() {
        return ["RunGenerateImageError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
      }
    };
    RunGenerateImageResponse = class _RunGenerateImageResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateImageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateImageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateImageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageResponse, a, b2);
      }
      static $() {
        return ["RunGenerateImageResponse|1 success #0 result|2 error #1 result", RunGenerateImageSuccess, RunGenerateImageError];
      }
    };
    RunGenerateVideoRequest = class _RunGenerateVideoRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.prompt = "";
        this.referenceImages = [];
        this.modelId = "";
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateVideoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateVideoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateVideoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateVideoRequest, a, b2);
      }
      static $() {
        return ["RunGenerateVideoRequest|1 prompt 9|2 image #0|3 reference_images #0*|4 model_id 9|5 max_mode 8|6 duration_seconds 13?|7 aspect_ratio 9?|8 resolution 9?|9 last_frame #0", GenerateImageReferenceImage];
      }
    };
    RunGenerateVideoSuccess = class _RunGenerateVideoSuccess extends __protoMessage3140 {
      constructor(data) {
        super();
        this.videoData = "";
        this.mimeType = "";
        this.durationSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateVideoSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateVideoSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateVideoSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateVideoSuccess, a, b2);
      }
      static $() {
        return ["RunGenerateVideoSuccess|1 video_data 9|2 mime_type 9|3 duration_seconds 13"];
      }
    };
    RunGenerateVideoError = class _RunGenerateVideoError extends __protoMessage3140 {
      constructor(data) {
        super();
        this.error = "";
        this.modelRestricted = false;
        this.contentSafetyBlocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateVideoError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateVideoError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateVideoError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateVideoError, a, b2);
      }
      static $() {
        return ["RunGenerateVideoError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
      }
    };
    RunGenerateVideoResponse = class _RunGenerateVideoResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunGenerateVideoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunGenerateVideoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunGenerateVideoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateVideoResponse, a, b2);
      }
      static $() {
        return ["RunGenerateVideoResponse|1 success #0 result|2 error #1 result", RunGenerateVideoSuccess, RunGenerateVideoError];
      }
    };
    RunXSearchRequest = class _RunXSearchRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.query = "";
        this.allowedXHandles = [];
        this.excludedXHandles = [];
        this.modelId = "";
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunXSearchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunXSearchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunXSearchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunXSearchRequest, a, b2);
      }
      static $() {
        return ["RunXSearchRequest|1 query 9|2 from_date 9?|3 to_date 9?|4 allowed_x_handles 9*|5 excluded_x_handles 9*|6 model_id 9|7 max_mode 8"];
      }
    };
    RunXSearchCitation = class _RunXSearchCitation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.url = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunXSearchCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunXSearchCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunXSearchCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunXSearchCitation, a, b2);
      }
      static $() {
        return ["RunXSearchCitation|1 url 9|2 title 9"];
      }
    };
    RunXSearchSuccess = class _RunXSearchSuccess extends __protoMessage3140 {
      constructor(data) {
        super();
        this.answer = "";
        this.citations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunXSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunXSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunXSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunXSearchSuccess, a, b2);
      }
      static $() {
        return ["RunXSearchSuccess|1 answer 9|2 citations #0*", RunXSearchCitation];
      }
    };
    RunXSearchError = class _RunXSearchError extends __protoMessage3140 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunXSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunXSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunXSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunXSearchError, a, b2);
      }
      static $() {
        return ["RunXSearchError|1 error 9|2 provider_status_code 5?"];
      }
    };
    RunXSearchResponse = class _RunXSearchResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunXSearchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunXSearchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunXSearchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunXSearchResponse, a, b2);
      }
      static $() {
        return ["RunXSearchResponse|1 success #0 result|2 error #1 result", RunXSearchSuccess, RunXSearchError];
      }
    };
    ClassifyAgentAutoReviewRequest = class _ClassifyAgentAutoReviewRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.workspacePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClassifyAgentAutoReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClassifyAgentAutoReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClassifyAgentAutoReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClassifyAgentAutoReviewRequest, a, b2);
      }
      static $() {
        return ["ClassifyAgentAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?|4 workspace_paths 9*|5 caller_records_classifier_call 8?", SmartModeClassifierArgs];
      }
    };
    ClassifyAgentAutoReviewResponse = class _ClassifyAgentAutoReviewResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClassifyAgentAutoReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClassifyAgentAutoReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClassifyAgentAutoReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClassifyAgentAutoReviewResponse, a, b2);
      }
      static $() {
        return ["ClassifyAgentAutoReviewResponse|1 result #0", SmartModeClassifierResult];
      }
    };
    RunDescribeImageRequest = class _RunDescribeImageRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.imageData = "";
        this.mimeType = "";
        this.contextText = "";
        this.modelId = "";
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunDescribeImageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunDescribeImageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunDescribeImageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunDescribeImageRequest, a, b2);
      }
      static $() {
        return ["RunDescribeImageRequest|1 image_data 9|2 mime_type 9|3 context_text 9|4 model_id 9|5 max_mode 8"];
      }
    };
    RunDescribeImageResponse = class _RunDescribeImageResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.applicable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunDescribeImageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunDescribeImageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunDescribeImageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunDescribeImageResponse, a, b2);
      }
      static $() {
        return ["RunDescribeImageResponse|1 applicable 8|2 description 9?"];
      }
    };
    DetectShellHangRequest = class _DetectShellHangRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.command = "";
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetectShellHangRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetectShellHangRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetectShellHangRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetectShellHangRequest, a, b2);
      }
      static $() {
        return ["DetectShellHangRequest|1 command 9|2 output 9"];
      }
    };
    DetectShellHangResponse = class _DetectShellHangResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.hanging = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetectShellHangResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetectShellHangResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetectShellHangResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetectShellHangResponse, a, b2);
      }
      static $() {
        return ["DetectShellHangResponse|1 hanging 8"];
      }
    };
    ThrowErrorCheckRequest = class _ThrowErrorCheckRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.error = ErrorDetails_Error.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThrowErrorCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThrowErrorCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThrowErrorCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThrowErrorCheckRequest, a, b2);
      }
      static $() {
        return ["ThrowErrorCheckRequest|1 error #0", ErrorDetails_Error];
      }
    };