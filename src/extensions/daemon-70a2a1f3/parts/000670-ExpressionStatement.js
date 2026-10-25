IsCursorPredictionEnabledResponse = class _IsCursorPredictionEnabledResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsCursorPredictionEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsCursorPredictionEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsCursorPredictionEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsCursorPredictionEnabledResponse, a, b2);
      }
      static $() {
        return ["IsCursorPredictionEnabledResponse|1 enabled 8"];
      }
    };
    StreamNextCursorPredictionRequest = class _StreamNextCursorPredictionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffHistory = [];
        this.contextItems = [];
        this.diffHistoryKeys = [];
        this.fileDiffHistories = [];
        this.mergedDiffHistories = [];
        this.blockDiffPatches = [];
        this.parameterHints = [];
        this.lspContexts = [];
        this.fileSyncUpdates = [];
        this.fileVisibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamNextCursorPredictionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamNextCursorPredictionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamNextCursorPredictionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest, a, b2);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 file_sync_updates #8*|20 file_visible_ranges #9*", CurrentFileInfo, LinterErrors, CppContextItem, CppFileDiffHistory, BlockDiffPatch, CppParameterHint, LspSubgraphFullContext, CppIntentInfo, FilesyncUpdateWithModelVersion, StreamNextCursorPredictionRequest_FileVisibleRange];
      }
    };
    StreamNextCursorPredictionRequest_VisibleRange = class _StreamNextCursorPredictionRequest_VisibleRange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLineNumberInclusive = 0;
        this.endLineNumberExclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest_VisibleRange, a, b2);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest.VisibleRange|1 start_line_number_inclusive 5|2 end_line_number_exclusive 5"];
      }
    };
    StreamNextCursorPredictionRequest_FileVisibleRange = class _StreamNextCursorPredictionRequest_FileVisibleRange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.filename = "";
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest_FileVisibleRange, a, b2);
      }
      static $() {
        return ["StreamNextCursorPredictionRequest.FileVisibleRange|1 filename 9|2 visible_ranges #0*", StreamNextCursorPredictionRequest_VisibleRange];
      }
    };
    StreamNextCursorPredictionResponse = class _StreamNextCursorPredictionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamNextCursorPredictionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamNextCursorPredictionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamNextCursorPredictionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionResponse, a, b2);
      }
      static $() {
        return ["StreamNextCursorPredictionResponse|1 text 9 response|2 line_number 5 response|3 is_not_in_range 8 response|4 file_name 9 response"];
      }
    };
    StreamWebCmdKV1Request = class _StreamWebCmdKV1Request extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileContents = "";
        this.prompt = "";
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamWebCmdKV1Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamWebCmdKV1Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamWebCmdKV1Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamWebCmdKV1Request, a, b2);
      }
      static $() {
        return ["StreamWebCmdKV1Request|1 relative_workspace_path 9|2 file_contents 9|3 prompt 9|4 selection_range #0|5 model_details #1|10 images #2*", LineRange, ModelDetails, ImageProto];
      }
    };
    StreamWebCmdKV1Response = class _StreamWebCmdKV1Response extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamWebCmdKV1Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamWebCmdKV1Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamWebCmdKV1Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamWebCmdKV1Response, a, b2);
      }
      static $() {
        return ["StreamWebCmdKV1Response|1 cmd_k_response #0", StreamCmdKResponse];
      }
    };
    ContextScoresRequest = class _ContextScoresRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sourceRange = "";
        this.methodSignatures = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextScoresRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextScoresRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextScoresRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextScoresRequest, a, b2);
      }
      static $() {
        return ["ContextScoresRequest|1 source_range 9|2 method_signatures 9*"];
      }
    };
    ContextScoresResponse = class _ContextScoresResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.scores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextScoresResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextScoresResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextScoresResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextScoresResponse, a, b2);
      }
      static $() {
        return ["ContextScoresResponse|1 scores 2*"];
      }
    };
    ReportGenerationFeedbackRequest = class _ReportGenerationFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.feedbackType = ReportGenerationFeedbackRequest_FeedbackType.UNSPECIFIED;
        this.requestId = "";
        this.source = ReportGenerationFeedbackRequest_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportGenerationFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportGenerationFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportGenerationFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGenerationFeedbackRequest, a, b2);
      }
      static $() {
        return ["ReportGenerationFeedbackRequest|1 feedback_type #0|2 request_id 9|3 comment 9?|4 stars_overall 5?|6 stars_speed 5?|7 stars_accuracy 5?|8 stars_style_taste 5?|9 never_ask_again 8?|10 did_popup 8?|11 source #1", ReportGenerationFeedbackRequest_FeedbackType, ReportGenerationFeedbackRequest_Source];
      }
    };
    ReportGenerationFeedbackRequest_FeedbackType = enumType2(proto3, __protoPackage149, "ReportGenerationFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "THUMBS_UP"], [2, "THUMBS_DOWN"], [3, "NEUTRAL"], [4, "STARS"]], 1);
    ReportGenerationFeedbackRequest_Source = enumType2(proto3, __protoPackage149, "ReportGenerationFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "INLINE"], [2, "VIBEOMETER"]], 1);
    ReportGenerationFeedbackResponse = class _ReportGenerationFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportGenerationFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportGenerationFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportGenerationFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGenerationFeedbackResponse, a, b2);
      }
      static $() {
        return ["ReportGenerationFeedbackResponse"];
      }
    };
    ReportAgentFeedbackRequest = class _ReportAgentFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.sentiment = ReportAgentFeedbackRequest_Sentiment.UNSPECIFIED;
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAgentFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAgentFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAgentFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentFeedbackRequest, a, b2);
      }
      static $() {
        return ["ReportAgentFeedbackRequest|1 request_id 9|2 sentiment #0|3 categories 9*|4 comment 9?|5 canonical_model_name 9?|6 source #1?|7 variant #2?", ReportAgentFeedbackRequest_Sentiment, ReportAgentFeedbackRequest_Source, ReportAgentFeedbackRequest_Variant];
      }
    };
    ReportAgentFeedbackRequest_Sentiment = enumType2(proto3, __protoPackage149, "ReportAgentFeedbackRequest.Sentiment", [[0, "UNSPECIFIED"], [1, "UP"], [2, "DOWN"], [3, "RETRACTED"]], 1);
    ReportAgentFeedbackRequest_Source = enumType2(proto3, __protoPackage149, "ReportAgentFeedbackRequest.Source", [[0, "UNSPECIFIED"], [1, "IDE"], [2, "GLASS"], [3, "SAND"], [4, "WEB"]], 1);
    ReportAgentFeedbackRequest_Variant = enumType2(proto3, __protoPackage149, "ReportAgentFeedbackRequest.Variant", [[0, "UNSPECIFIED"], [1, "PROMINENT"], [2, "INLINE"]], 1);
    ReportAgentFeedbackResponse = class _ReportAgentFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAgentFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAgentFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAgentFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentFeedbackResponse, a, b2);
      }
      static $() {
        return ["ReportAgentFeedbackResponse"];
      }
    };
    ReportAgentMessageFeedbackRequest = class _ReportAgentMessageFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.bubbleId = "";
        this.selectedText = "";
        this.comment = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAgentMessageFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAgentMessageFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAgentMessageFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentMessageFeedbackRequest, a, b2);
      }
      static $() {
        return ["ReportAgentMessageFeedbackRequest|1 request_id 9|2 bubble_id 9|3 composer_id 9?|4 selected_text 9|5 selection_start 5?|6 selection_end 5?|7 comment 9|8 canonical_model_name 9?|9 category 9?|10 sentiment 9?"];
      }
    };
    ReportAgentMessageFeedbackResponse = class _ReportAgentMessageFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.s3Uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAgentMessageFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAgentMessageFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAgentMessageFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentMessageFeedbackResponse, a, b2);
      }
      static $() {
        return ["ReportAgentMessageFeedbackResponse|1 s3_uri 9"];
      }
    };
    ReportAutoRoutingResultFeedbackRequest = class _ReportAutoRoutingResultFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.rating = "";
        this.source = "";
        this.displayedModelLabel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAutoRoutingResultFeedbackRequest, a, b2);
      }
      static $() {
        return ["ReportAutoRoutingResultFeedbackRequest|1 request_id 9|2 rating 9|3 source 9|4 displayed_model_label 9"];
      }
    };
    ReportAutoRoutingResultFeedbackResponse = class _ReportAutoRoutingResultFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAutoRoutingResultFeedbackResponse, a, b2);
      }
      static $() {
        return ["ReportAutoRoutingResultFeedbackResponse"];
      }
    };
    ShowWelcomeScreenRequest = class _ShowWelcomeScreenRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShowWelcomeScreenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShowWelcomeScreenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShowWelcomeScreenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShowWelcomeScreenRequest, a, b2);
      }
      static $() {
        return ["ShowWelcomeScreenRequest"];
      }
    };
    ShowWelcomeScreenResponse = class _ShowWelcomeScreenResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.enableCards = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShowWelcomeScreenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShowWelcomeScreenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShowWelcomeScreenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShowWelcomeScreenResponse, a, b2);
      }
      static $() {
        return ["ShowWelcomeScreenResponse|1 enable_cards 9*"];
      }
    };
    AiProjectRequest = class _AiProjectRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiProjectRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiProjectRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiProjectRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiProjectRequest, a, b2);
      }
      static $() {
        return ["AiProjectRequest|1 description 9|2 model_details #0", ModelDetails];
      }
    };
    AiProjectResponse = class _AiProjectResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiProjectResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiProjectResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiProjectResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiProjectResponse, a, b2);
      }
      static $() {
        return ["AiProjectResponse|1 text 9"];
      }
    };
    ToCamelCaseRequest = class _ToCamelCaseRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToCamelCaseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToCamelCaseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToCamelCaseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToCamelCaseRequest, a, b2);
      }
      static $() {
        return ["ToCamelCaseRequest|1 text 9"];
      }
    };
    ToCamelCaseResponse = class _ToCamelCaseResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToCamelCaseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToCamelCaseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToCamelCaseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToCamelCaseResponse, a, b2);
      }
      static $() {
        return ["ToCamelCaseResponse|1 text 9"];
      }
    };
    StreamPriomptPromptRequest = class _StreamPriomptPromptRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.promptProps = "";
        this.promptPropsTypeName = "";
        this.skipLoginCheck = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPriomptPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPriomptPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPriomptPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPriomptPromptRequest, a, b2);
      }
      static $() {
        return ["StreamPriomptPromptRequest|2 prompt_props 9|3 prompt_props_type_name 9|5 skip_login_check 8|4 model_details #0", ModelDetails];
      }
    };
    StreamPriomptPromptResponse = class _StreamPriomptPromptResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPriomptPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPriomptPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPriomptPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPriomptPromptResponse, a, b2);
      }
      static $() {
        return ["StreamPriomptPromptResponse|1 text 9"];
      }
    };
    CheckFeatureStatusRequest = class _CheckFeatureStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.featureName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckFeatureStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckFeatureStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckFeatureStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeatureStatusRequest, a, b2);
      }
      static $() {
        return ["CheckFeatureStatusRequest|1 feature_name 9"];
      }
    };
    CheckFeaturesStatusRequest = class _CheckFeaturesStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.featureNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckFeaturesStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckFeaturesStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckFeaturesStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusRequest, a, b2);
      }
      static $() {
        return ["CheckFeaturesStatusRequest|1 feature_names 9*"];
      }
    };
    CheckFeaturesStatusResponse = class _CheckFeaturesStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.featureStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckFeaturesStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckFeaturesStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckFeaturesStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusResponse, a, b2);
      }
      static $() {
        return ["CheckFeaturesStatusResponse|1 feature_statuses #0*", CheckFeaturesStatusResponse_FeatureStatus];
      }
    };
    CheckFeaturesStatusResponse_FeatureStatus = class _CheckFeaturesStatusResponse_FeatureStatus extends __protoMessage3140 {
      constructor(data) {
        super();
        this.featureName = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusResponse_FeatureStatus, a, b2);
      }
      static $() {
        return ["CheckFeaturesStatusResponse.FeatureStatus|1 feature_name 9|2 enabled 8"];
      }
    };
    GetEffectiveTokenLimitRequest = class _GetEffectiveTokenLimitRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveTokenLimitRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveTokenLimitRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveTokenLimitRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveTokenLimitRequest, a, b2);
      }
      static $() {
        return ["GetEffectiveTokenLimitRequest|1 model_details #0", ModelDetails];
      }
    };
    GetEffectiveTokenLimitResponse = class _GetEffectiveTokenLimitResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.tokenLimit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveTokenLimitResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveTokenLimitResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveTokenLimitResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveTokenLimitResponse, a, b2);
      }
      static $() {
        return ["GetEffectiveTokenLimitResponse|1 token_limit 5"];
      }
    };
    CheckFeatureStatusResponse = class _CheckFeatureStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckFeatureStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckFeatureStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckFeatureStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeatureStatusResponse, a, b2);
      }
      static $() {
        return ["CheckFeatureStatusResponse|1 enabled 8"];
      }
    };
    CheckNumberConfigRequest = class _CheckNumberConfigRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.key = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckNumberConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckNumberConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckNumberConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigRequest, a, b2);
      }
      static $() {
        return ["CheckNumberConfigRequest|1 key 9"];
      }
    };
    CheckNumberConfigResponse = class _CheckNumberConfigResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckNumberConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckNumberConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckNumberConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigResponse, a, b2);
      }
      static $() {
        return ["CheckNumberConfigResponse|1 value 5"];
      }
    };
    CheckNumberConfigsRequest = class _CheckNumberConfigsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.configNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckNumberConfigsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckNumberConfigsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckNumberConfigsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsRequest, a, b2);
      }
      static $() {
        return ["CheckNumberConfigsRequest|1 config_names 9*"];
      }
    };
    CheckNumberConfigsResponse = class _CheckNumberConfigsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.configs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckNumberConfigsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckNumberConfigsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckNumberConfigsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsResponse, a, b2);
      }
      static $() {
        return ["CheckNumberConfigsResponse|1 configs #0*", CheckNumberConfigsResponse_Config];
      }
    };
    CheckNumberConfigsResponse_Config = class _CheckNumberConfigsResponse_Config extends __protoMessage3140 {
      constructor(data) {
        super();
        this.configName = "";
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckNumberConfigsResponse_Config().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckNumberConfigsResponse_Config().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckNumberConfigsResponse_Config().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsResponse_Config, a, b2);
      }
      static $() {
        return ["CheckNumberConfigsResponse.Config|1 config_name 9|2 value 5"];
      }
    };
    IntentPredictionRequest = class _IntentPredictionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IntentPredictionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IntentPredictionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IntentPredictionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionRequest, a, b2);
      }
      static $() {
        return ["IntentPredictionRequest|1 messages #0*|2 context_options #1|3 model_details #2", ConversationMessage, ContextOptions, ModelDetails];
      }
    };