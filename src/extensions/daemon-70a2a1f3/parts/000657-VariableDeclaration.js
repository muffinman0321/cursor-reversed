var init_lint_pb = __esm({
  "../proto/dist/generated/aiserver/v1/lint_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb2();
    init_compact();
    __protoPackage146 = "aiserver.v1.";
    __protoMessage3137 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage146;
      }
    };
    LintDiscriminator = enumType2(proto3, __protoPackage146, "LintDiscriminator", [[0, "UNSPECIFIED"], [1, "SPECIFIC_RULES"], [2, "COMPILE_ERRORS"], [3, "CHANGE_BEHAVIOR"], [5, "RELEVANCE"], [6, "USER_AWARENESS"], [7, "CORRECTNESS"], [8, "CHUNKING"], [9, "TYPO"], [10, "CONFIDENCE"], [11, "DISMISSED_BUGS"]], 1);
    LintGenerator = enumType2(proto3, __protoPackage146, "LintGenerator", [[0, "UNSPECIFIED"], [1, "NAIVE"], [2, "COMMENT_PIPELINE"], [3, "SIMPLE_BUG"], [4, "SIMPLE_LINT_RULES"]], 1);
    LintDiscriminatorResult = class _LintDiscriminatorResult extends __protoMessage3137 {
      constructor(data) {
        super();
        this.discriminator = LintDiscriminator.UNSPECIFIED;
        this.allow = false;
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LintDiscriminatorResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LintDiscriminatorResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LintDiscriminatorResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintDiscriminatorResult, a, b2);
      }
      static $() {
        return ["LintDiscriminatorResult|1 discriminator #0|2 allow 8|3 reasoning 9", LintDiscriminator];
      }
    };
    AiLintBug = class _AiLintBug extends __protoMessage3137 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.uuid = "";
        this.message = "";
        this.replaceText = "";
        this.replaceInitialText = "";
        this.reevaluateInitialText = "";
        this.generator = LintGenerator.UNSPECIFIED;
        this.discriminatorResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiLintBug().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiLintBug().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiLintBug().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintBug, a, b2);
      }
      static $() {
        return ["AiLintBug|1 relative_workspace_path 9|8 uuid 9|2 message 9|3 replace_range #0|4 replace_text 9|5 replace_initial_text 9|6 reevaluate_range #0|7 reevaluate_initial_text 9|9 generator #1|10 discriminator_results #2*|11 logprobs_payload #3", SimpleRange, LintGenerator, LintDiscriminatorResult, LogprobsLintPayload];
      }
    };
    LogprobsLintPayload = class _LogprobsLintPayload extends __protoMessage3137 {
      constructor(data) {
        super();
        this.chunk = "";
        this.problematicLine = "";
        this.startCol = 0;
        this.endCol = 0;
        this.mostLikelyReplace = "";
        this.lineChunkIndexZeroBased = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogprobsLintPayload().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogprobsLintPayload().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogprobsLintPayload().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogprobsLintPayload, a, b2);
      }
      static $() {
        return ["LogprobsLintPayload|1 chunk 9|2 problematic_line 9|3 start_col 5|4 end_col 5|5 most_likely_replace 9|6 line_chunk_index_zero_based 5"];
      }
    };
    AiLintRule = class _AiLintRule extends __protoMessage3137 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiLintRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiLintRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiLintRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintRule, a, b2);
      }
      static $() {
        return ["AiLintRule|1 text 9"];
      }
    };
  }
});
var __protoPackage147, __protoMessage3138, ContextAST, ContainerTree, ContainerTreeNode, ContainerTreeNode_Symbol, ContainerTreeNode_Container, ContainerTreeNode_Blob, ContainerTreeNode_Reference;
var init_context_ast_pb = __esm({
  "../proto/dist/generated/aiserver/v1/context_ast_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage147 = "aiserver.v1.";
    __protoMessage3138 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage147;
      }
    };
    ContextAST = class _ContextAST extends __protoMessage3138 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextAST().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextAST().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextAST().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextAST, a, b2);
      }
      static $() {
        return ["ContextAST|1 files #0*", ContainerTree];
      }
    };
    ContainerTree = class _ContainerTree extends __protoMessage3138 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.nodes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTree().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTree().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTree().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTree, a, b2);
      }
      static $() {
        return ["ContainerTree|1 relative_workspace_path 9|2 nodes #0*", ContainerTreeNode];
      }
    };
    ContainerTreeNode = class _ContainerTreeNode extends __protoMessage3138 {
      constructor(data) {
        super();
        this.node = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTreeNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTreeNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTreeNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode, a, b2);
      }
      static $() {
        return ["ContainerTreeNode|1 container #0 node|2 blob #1 node|3 symbol #2 node", ContainerTreeNode_Container, ContainerTreeNode_Blob, ContainerTreeNode_Symbol];
      }
    };
    ContainerTreeNode_Symbol = class _ContainerTreeNode_Symbol extends __protoMessage3138 {
      constructor(data) {
        super();
        this.docString = "";
        this.value = "";
        this.references = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTreeNode_Symbol().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTreeNode_Symbol().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTreeNode_Symbol().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Symbol, a, b2);
      }
      static $() {
        return ["ContainerTreeNode.Symbol|1 doc_string 9|2 value 9|6 references #0*|7 score 1", ContainerTreeNode_Reference];
      }
    };
    ContainerTreeNode_Container = class _ContainerTreeNode_Container extends __protoMessage3138 {
      constructor(data) {
        super();
        this.docString = "";
        this.header = "";
        this.trailer = "";
        this.children = [];
        this.references = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTreeNode_Container().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTreeNode_Container().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTreeNode_Container().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Container, a, b2);
      }
      static $() {
        return ["ContainerTreeNode.Container|1 doc_string 9|2 header 9|3 trailer 9|5 children #0*|6 references #1*|7 score 1", ContainerTreeNode, ContainerTreeNode_Reference];
      }
    };
    ContainerTreeNode_Blob = class _ContainerTreeNode_Blob extends __protoMessage3138 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTreeNode_Blob().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTreeNode_Blob().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTreeNode_Blob().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Blob, a, b2);
      }
      static $() {
        return ["ContainerTreeNode.Blob|1 value 9?"];
      }
    };
    ContainerTreeNode_Reference = class _ContainerTreeNode_Reference extends __protoMessage3138 {
      constructor(data) {
        super();
        this.value = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContainerTreeNode_Reference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContainerTreeNode_Reference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContainerTreeNode_Reference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Reference, a, b2);
      }
      static $() {
        return ["ContainerTreeNode.Reference|1 value 9|2 relative_workspace_path 9"];
      }
    };
  }
});
var __protoPackage148, __protoMessage3139, InterfaceAgentClientState, InterfaceAgentStatus, InterfaceAgentStatus_Status;
var init_interface_agent_pb = __esm({
  "../proto/dist/generated/aiserver/v1/interface_agent_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage148 = "aiserver.v1.";
    __protoMessage3139 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage148;
      }
    };
    InterfaceAgentClientState = class _InterfaceAgentClientState extends __protoMessage3139 {
      constructor(data) {
        super();
        this.interfaceRelativeWorkspacePath = "";
        this.interfaceLines = [];
        this.testLines = [];
        this.implementationLines = [];
        this.language = "";
        this.testingFramework = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterfaceAgentClientState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterfaceAgentClientState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterfaceAgentClientState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentClientState, a, b2);
      }
      static $() {
        return ["InterfaceAgentClientState|3 interface_relative_workspace_path 9|4 interface_lines 9*|5 test_relative_workspace_path 9?|10 test_lines 9*|6 implementation_relative_workspace_path 9?|7 implementation_lines 9*|8 language 9|9 testing_framework 9"];
      }
    };
    InterfaceAgentStatus = class _InterfaceAgentStatus extends __protoMessage3139 {
      constructor(data) {
        super();
        this.validateConfiguration = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.stubNewFunction = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.verifySpec = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeTestPlan = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeTests = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeImplementation = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.implementNewFunction = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.runTests = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.validateConfigurationMessage = "";
        this.stubNewFunctionMessage = "";
        this.verifySpecMessage = "";
        this.writeTestPlanMessage = "";
        this.writeTestsMessage = "";
        this.writeImplementationMessage = "";
        this.implementNewFunctionMessage = "";
        this.runTestsMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterfaceAgentStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterfaceAgentStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterfaceAgentStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentStatus, a, b2);
      }
      static $() {
        return ["InterfaceAgentStatus|1 validate_configuration #0|2 stub_new_function #0|3 verify_spec #0|15 write_test_plan #0|4 write_tests #0|5 write_implementation #0|6 implement_new_function #0|7 run_tests #0|8 validate_configuration_message 9|9 stub_new_function_message 9|10 verify_spec_message 9|16 write_test_plan_message 9|11 write_tests_message 9|12 write_implementation_message 9|13 implement_new_function_message 9|14 run_tests_message 9", InterfaceAgentStatus_Status];
      }
    };
    InterfaceAgentStatus_Status = enumType2(proto3, __protoPackage148, "InterfaceAgentStatus.Status", [[0, "UNSPECIFIED"], [1, "WAITING"], [2, "RUNNING"], [3, "SUCCESS"], [4, "FAILURE"]], 1);
  }
});
var __protoPackage149, __protoMessage3140, TaskListItemState, InferenceHookTestOutcome, AvailableModelsScope, CloudAgentEffortMode, TaskStatus, GetComposerAutocompleteRequest, GetComposerAutocompleteResponse, ComposerAutocompleteContext, CurrentFileContext, CachedFileContext, ChatSuggestionItem, RecentChat, RecentChatMessage, GetChatSuggestionsRequest, GetChatSuggestionsResponse, GetUserInstructionsRequest, GetUserInstructionsResponse, IsTerminalFinishedRequest, IsTerminalFinishedResponseV2, TestBidiRequest, TestBidiResponse, AutoContextFile, AutoContextRequest, AutoContextRankedFile, AutoContextResponse, CheckBugBotPriceRequest, CheckBugBotPriceResponse, AcknowledgeGracePeriodDisclaimerRequest, AcknowledgeGracePeriodDisclaimerResponse, CheckBugBotTelemetryHealthyRequest, CheckBugBotTelemetryHealthyResponse, RecordIdeBugReactionRequest, RecordIdeBugReactionResponse, GetSuggestedBugBotIterationsRequest, GetSuggestedBugBotIterationsResponse, GetEditorBugbotAutoRunStatusRequest, GetEditorBugbotAutoRunStatusResponse, BugBotStatus, BugBotStatus_Status, BugbotTrialNotification, StreamBugBotResponse, StreamBugBotAgenticClientMessage, StreamBugBotAgenticServerMessage, UiBestOfNJudgeCandidate, StreamUiBestOfNJudgeStartRequest, UiBestOfNJudgeFinalResult, StreamUiBestOfNJudgeClientMessage, StreamUiBestOfNJudgeServerMessage, ContextRerankingRequest, ContextRerankingResponse, NameTabRequest, NameTabResponse, TaskListItem, KeepTaskListRequest, TaskListChange, KeepTaskListResponse, TestModelStatusRequest, TestModelStatusResponse, LlmGatewayModelTestStage, LlmGatewayModelTestInspect, LlmGatewayModelTestUsage, LlmGatewayConnectionTesterRequest, LlmGatewayConnectionTesterResponse, TestTeamInferenceHookConnectionRequest, TestTeamInferenceHookConnectionRequest_Headers, TestTeamInferenceHookConnectionResponse, EvaluatePromptHookRequest, EvaluatePromptHookResponse, ComputerUseAxElement, ComputerUsePastAction, ComputerUseTreeDiff, ComputerUseDecideNextActionRequest, ComputerUseActionChoice, ComputerUseDecideNextActionResponse, TryParseTypeScriptTreeSitterRequest, TryParseTypeScriptTreeSitterResponse, DevOnlyGetPastRequestIdsRequest, DevOnlyPastRequest, DevOnlyGetPastRequestIdsResponse, GetCodebaseQuestionsResponse, AtSymbolOption, AtSymbolDependencyInformation, GetAtSymbolSuggestionsRequest, GetAtSymbolSuggestionsResponse, CurrentFolderFileOrFolder, GetTerminalCompletionRequest, GetTerminalCompletionResponse, HeuristicsSelection, HeuristicsSelection_HeuristicsSelectionType, CalculateAutoSelectionRequest, AutoSelectionInstructions, AutoSelectionResult, CalculateAutoSelectionResponse, BackgroundCmdKRequest, BackgroundCmdKRequest_Type, BackgroundCmdKRequest_Lint, BackgroundCmdKRequest_Lint_QuickFix, BackgroundCmdKRequest_Lint_QuickFix_Edit, BackgroundCmdKRequest_ProposedChange, BackgroundCmdKRequest_UsefulType, BackgroundCmdKRequest_RecentlyViewedFile, BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange, BackgroundCmdKRequest_Diff, BackgroundCmdKResponse, BackgroundCmdKEvalRequest, BackgroundCmdKEvalRequest_Experiment, BackgroundCmdKEvalRequest_Lint, BackgroundCmdKEvalRequest_Lint_QuickFix, BackgroundCmdKEvalRequest_Lint_QuickFix_Edit, BackgroundCmdKEvalRequest_ProposedChange, BackgroundCmdKEvalResponse, GetThoughtAnnotationRequest, UpdateVscodeProfileRequest, UpdateVscodeProfileResponse, GetThoughtAnnotationResponse, AiThoughtAnnotation, BulkEmbedRequest, BulkEmbedResponse, EmbeddingResponse, TakeNotesOnCommitDiffRequest, TakeNotesOnCommitDiffResponse, IsCursorPredictionEnabledRequest, IsCursorPredictionEnabledResponse, StreamNextCursorPredictionRequest, StreamNextCursorPredictionRequest_VisibleRange, StreamNextCursorPredictionRequest_FileVisibleRange, StreamNextCursorPredictionResponse, StreamWebCmdKV1Request, StreamWebCmdKV1Response, ContextScoresRequest, ContextScoresResponse, ReportGenerationFeedbackRequest, ReportGenerationFeedbackRequest_FeedbackType, ReportGenerationFeedbackRequest_Source, ReportGenerationFeedbackResponse, ReportAgentFeedbackRequest, ReportAgentFeedbackRequest_Sentiment, ReportAgentFeedbackRequest_Source, ReportAgentFeedbackRequest_Variant, ReportAgentFeedbackResponse, ReportAgentMessageFeedbackRequest, ReportAgentMessageFeedbackResponse, ReportAutoRoutingResultFeedbackRequest, ReportAutoRoutingResultFeedbackResponse, ShowWelcomeScreenRequest, ShowWelcomeScreenResponse, AiProjectRequest, AiProjectResponse, ToCamelCaseRequest, ToCamelCaseResponse, StreamPriomptPromptRequest, StreamPriomptPromptResponse, CheckFeatureStatusRequest, CheckFeaturesStatusRequest, CheckFeaturesStatusResponse, CheckFeaturesStatusResponse_FeatureStatus, GetEffectiveTokenLimitRequest, GetEffectiveTokenLimitResponse, CheckFeatureStatusResponse, CheckNumberConfigRequest, CheckNumberConfigResponse, CheckNumberConfigsRequest, CheckNumberConfigsResponse, CheckNumberConfigsResponse_Config, IntentPredictionRequest, IntentPredictionResponse, IntentPredictionResponse_ChosenDocumentation, IntentPredictionResponse_ChosenFileContents, IntentPredictionResponse_ChosenLinterDiagnostics, ContextOptions, ContextOptions_AllDocumentation, ContextOptions_AllDocumentation_Documentation, ContextOptions_CurrentFileContents, ContextOptions_LinterDiagnostics, ContextOptions_LinterDiagnostics_Diagnostic, ContextOptions_GlobalContext, StreamCursorTutorRequest, StreamCursorTutorResponse, ModelQueryRequest, ModelQueryRequest_QueryType, ModelQueryResponse, ModelQueryResponse_Query, ModelQueryResponseV2, ModelQueryResponseV2_QueryItem, ApiDetails, FullFileSearchResult, CodeSearchResult, RerankerRequest, RerankerResponse, GenerateTldrRequest, GenerateTldrResponse, TaskStreamChatContextRequest, AdvancedCodebaseContextOptions, TaskStreamChatContextResponse, TaskStreamChatContextResponse_Output, TaskStreamChatContextResponse_GatheringFile, TaskStreamChatContextResponse_GatheringStep, TaskStreamChatContextResponse_RerankingStep, TaskStreamChatContextResponse_RerankingFile, TaskStreamChatContextResponse_ReasoningStep, TaskStreamChatContextResponse_ReasoningSubstep, TaskStreamChatContextResponseWrapped, StreamChatContextRequest, StreamChatContextRequest_CodeContext, StreamChatContextResponse, StreamChatContextResponse_UsedCode, StreamChatContextResponse_CodeLink, StreamChatContextResponse_ChunkIdentity, StreamChatDeepContextRequest, StreamChatDeepContextResponse, DocumentationInfo, AvailableDocsRequest, AvailableDocsResponse, RunWebSearchRequest, WebSearchDocument, RunWebSearchResponse, RunWebFetchRequest, RunWebFetchSuccess, RunWebFetchError, RunWebFetchResponse, GenerateImageReferenceImage, RunGenerateImageRequest, RunGenerateImageSuccess, RunGenerateImageError, RunGenerateImageResponse, RunGenerateVideoRequest, RunGenerateVideoSuccess, RunGenerateVideoError, RunGenerateVideoResponse, RunXSearchRequest, RunXSearchCitation, RunXSearchSuccess, RunXSearchError, RunXSearchResponse, ClassifyAgentAutoReviewRequest, ClassifyAgentAutoReviewResponse, RunDescribeImageRequest, RunDescribeImageResponse, DetectShellHangRequest, DetectShellHangResponse, ThrowErrorCheckRequest, ThrowErrorCheckResponse, AvailableModelsRequest, AvailableModelsResponse, AvailableModelsResponse_DegradationStatus, AvailableModelsResponse_ModelVendorId, AvailableModelsResponse_TooltipData, AvailableModelsResponse_ModelVendor, AvailableModelsResponse_ModelPickerBadge, AvailableModelsResponse_ModelPickerBadge_Variant, AvailableModelsResponse_AvailableModel, AvailableModelsResponse_ModelVariantConfig, AvailableModelsResponse_ConfirmationDialogue, AvailableModelsResponse_ConfirmationDialogue_Presentation, AvailableModelsResponse_FeatureModelConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton, ModelParameterDefinition, ModelParameterDefinition_ModelParameterType, ModelParameterDefinition_BooleanParameterDefinition, ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue, ModelParameterDefinition_EnumParameterDefinition, ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue, ServerTimeRequest, ServerTimeResponse, HealthCheckRequest, HealthCheckResponse, HealthCheckResponse_Status, PrivacyCheckRequest, PrivacyCheckResponse, TimeLeftHealthCheckResponse, StreamGenerateRequest, ReviewRequest, ReviewChatMessage, ReviewChatMessage_ReviewChatMessageType, ReviewChatRequest, ReviewChatResponse, ReviewBug, ReviewResponse, SlashEditRequest, SlashEditRequest_FastApplyModelType, SlashEditResponse, SlashEditPreviousEdit, SlashEditFollowUpWithPreviousEditsRequest, StreamSlashEditFollowUpWithPreviousEditsResponse, StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate, StreamFastEditRequest, StreamFastEditResponse, StreamEditRequest, PreloadEditRequest, PreloadEditResponse, StreamAiLintBugRequest, StreamAiLintBugRequest_CodeChunk, StreamAiLintBugRequest_CodeChunkList, StreamAiLintBugRequest_DiscriminatorOptions, StreamAiLintBugResponse, LogUserLintReplyRequest, LogUserLintReplyResponse, LogLinterExplicitUserFeedbackRequest, LogLinterExplicitUserFeedbackRequest_LinterUserFeedback, LogLinterExplicitUserFeedbackResponse, StreamNewRuleRequest, CursorHelpConversationMessage, StreamAiCursorHelpRequest, StreamAiCursorHelpResponse, StreamTerminalAutocompleteRequest, PseudocodeTarget, StreamPseudocodeGeneratorRequest, StreamPseudocodeGeneratorResponse, StreamPseudocodeMapperRequest, StreamPseudocodeMapperResponse, StreamTerminalAutocompleteResponse, DebugInfo, DebugInfo_Variable, DebugInfo_Scope, DebugInfo_CallStackFrame, DebugInfo_Breakpoint, GetChatRequest, PotentialLocsInitialQueriesRequest, PotentialLocsInitialQueriesResponse, PotentialLocsUnderneathRequest, PotentialLocsUnderneathResponse, PotentialLocsRequest, PotentialLocsResponse, GetComposerChatRequest, GetComposerChatRequest_RedDiff, GetComposerChatRequest_RecentEdits, GetComposerChatRequest_RecentEdits_CodeBlockInfo, GetComposerChatRequest_RecentEdits_FileInfo, CheckUsageBasedPriceRequest, CheckUsageBasedPriceResponse, CheckQueuePositionRequest, CheckQueuePositionResponse, CheckQueuePositionResponse_CustomLink, CheckQueuePositionResponse_ModelForSlowPoolNudgeData, IsolatedTreesitterRequest, IsolatedTreesitterResponse, IsolatedTreesitterResponse_TreeSitterPosition, IsolatedTreesitterResponse_TreesitterSymbolNameItem, GetSimplePromptRequest, GetSimplePromptResponse, SuggestQuickActionsRequest, QuickActionCandidate, SuggestQuickActionsResponse, SuggestedQuickAction, GetPassthroughPromptRequest, GetPassthroughPromptResponse, CheckLongFilesFitResponse, GetEvaluationPromptRequest, GetEvaluationPromptRequest_EvaluationPromptType, GetEvaluationPromptRequest_RerankingStrategy, GetEvaluationPromptResponse, GetChatTitleRequest, GetChatTitleResponse, ServerTimingInfo, StreamChatResponse, StreamChatResponse_UsedCode, StreamChatResponse_ChunkIdentity, WarmComposerCacheResponse, WarmChatCacheRequest, WarmChatCacheResponse, SurroundingLines, GetCompletionRequest, GetCompletionResponse, UniqueFileIdentifier, GetUserInfoRequest, UsageData, GetUserInfoResponse, DoThisForMeCheckRequest, DoThisForMeCheckResponse, DoThisForMeCheckResponse_SkipAction, DoThisForMeCheckResponse_EditAction, DoThisForMeCheckResponse_CreateAction, DoThisForMeCheckResponse_RunAction, DoThisForMeRequest, DoThisForMeResponse, DoThisForMeResponse_UpdateStatus, DoThisForMeResponseWrapped, StreamChatToolformerContinueRequest, StreamChatToolformerResponse, StreamChatToolformerResponse_Output, StreamChatToolformerResponse_Thought, StreamChatToolformerResponse_ToolAction, TaskInstruction, TaskInstruction_CodeChunk, TaskUserMessage, TaskUserMessage_CodeChunk, PushAiThoughtRequest, PushAiThoughtRequest_Metadata, PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent, PushAiThoughtResponse, CheckDoableAsTaskRequest, CheckDoableAsTaskResponse, InterfaceAgentInitRequest, InterfaceAgentInitResponse, StreamInterfaceAgentStatusRequest, StreamInterfaceAgentStatusResponse, TaskGetInterfaceAgentStatusRequest, TaskGetInterfaceAgentStatusResponse, TaskGetInterfaceAgentStatusResponseWrapped, TaskInitRequest, TaskInitResponse, TaskStreamLogRequest, TaskLogOutput, TaskLogToolAction, TaskLogThought, TaskLogToolResult, TaskLogItem, TaskInfoRequest, TaskPauseRequest, TaskPauseResponse, TaskInfoResponse, TaskStreamLogResponse, TaskStreamLogResponse_InfoUpdate, TaskProvideResultRequest, TaskProvideResultResponse, TaskSendMessageRequest, TaskSendMessageResponse, ReportFeedbackRequest, ReportFeedbackRequest_FeedbackType, ReportFeedbackResponse, LogFile, BugReportScreenshot, BugContext, BugReportAgentHostModule, BugReportAgentHostModuleServe, ReportBugRequest, ReportBugRequest_BugType, ReportBugResponse, FixMarkersRequest, FixMarkersRequest_Marker, FixMarkersRequest_Marker_RelatedInformation, FixMarkersRequest_Marker_ContextRange, FixMarkersRequest_Marker_AncestorTypeDefinition, FixMarkersRequest_Marker_InsertedSymbolType, FixMarkersRequest_Marker_QuickFix, FixMarkersRequest_Marker_QuickFix_Edit, FixMarkersRequest_Marker_ClassInformation, FixMarkersRequest_Marker_ClassInformation_Constructor, FixMarkersRequest_Marker_FunctionSignature, FixMarkersRequest_Marker_FunctionSignature_FunctionParameter, FixMarkersResponse, FixMarkersResponse_Change, StreamLintRequest, ReportGroundTruthCandidateRequest, ReportGroundTruthCandidateResponse, ReportCmdKFateRequest, ReportCmdKFateRequest_Fate, ReportCmdKFateResponse, GetFilesForComposerRequest, GetFilesForComposerResponse, ComposerEnhancerClientMessage, ComposerEnhancerServerMessage, ComposerEnhancerRequest, ComposerEnhancerResponse, ComposerEnhancerToolCall, ComposerEnhancerToolResult, FindBugsRequest, FindBugsResponse, FindBugsResponse_Bug, WriteGitCommitMessageRequest, WriteGitCommitMessageResponse, WriteGitBranchNameRequest, WriteGitBranchNameResponse, KeepComposerCacheWarmRequest, KeepComposerCacheWarmResponse, GetDiffReviewRequest, GetDiffReviewRequest_SimpleFileDiff, GetDiffReviewRequest_SimpleFileDiff_Chunk, StreamDiffReviewResponse, SemanticDiffGroups, SemanticDiffGroup, SemanticDiffReference, StreamDiffReviewByFileResponse, SemanticFileGroups, SemanticFileGroup, CountTokensRequest, ContextItemTokenDetail, CountTokensResponse, GetModelLabelsRequest, GetModelLabelsResponse, GetModelLabelsResponse_ModelLabel, GetLastDefaultModelNudgeRequest, GetLastDefaultModelNudgeResponse, GetDefaultModelNudgeDataRequest, GetDefaultModelNudgeDataRequest_StartupOpportunity, GetDefaultModelNudgeDataResponse, GetDefaultModelNudgeDataResponse_InitialModel, GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch, GetDefaultModelRequest, GetDefaultModelResponse, CloudSetupBlockerAction, CloudSetupBlocker, GetCloudSetupBlockersRequest, GetCloudSetupBlockersResponse, TestBedrockCredentialsRequest, TestBedrockCredentialsResponse, CommitLineRange, RangeGroup, FileRangeAnnotations, ReportCommitAiAnalyticsRequest, ReportCommitAiAnalyticsResponse, ReportAiCodeChangeMetricsRequest, AiCodeChange, ReportAiCodeChangeMetricsResponse, ReportProcessMetricsRequest, ProcessMetricsRowRequest, ReportProcessMetricsResponse, ReportProcessMetricsV2Request, ProcessMetricsV2RowRequest, ReportProcessMetricsV2Response, ReportSandProcessMetricsRequest, SandProcessMetricsRowRequest, ReportSandProcessMetricsResponse, ReportClientNumericMetricsRequest, ClientNumericMetric, ReportClientNumericMetricsResponse, PotentiallyGenerateMemoryRequest, PotentiallyGenerateMemoryResponse, KnowledgeBaseAddRequest, KnowledgeBaseAddResponse, KnowledgeBaseRemoveRequest, KnowledgeBaseRemoveResponse, KnowledgeBaseUpdateRequest, KnowledgeBaseUpdateResponse, KnowledgeBaseListRequest, KnowledgeBaseListResponse, KnowledgeBaseListResponse_Item, FetchRelevantKnowledgeForConversationRequest, FetchRelevantKnowledgeForConversationResponse, InferBackgroundComposerScriptsRequest, InferBackgroundComposerScriptsRequest_Command, InferBackgroundComposerScriptsResponse, InferBackgroundComposerScriptsResponse_Terminal, GetBackgroundComposerFeedbackLinkRequest, GetBackgroundComposerFeedbackLinkResponse, ScoredAiCodeMetadata, SttConfig, SttAudioChunk, SttControl, SttControl_Type, SttClientMessage, SttServerMessage, SttServerMessage_Kind, TranscribeAudioRequest, TranscribeAudioResponse, TextToSpeechRequest, TextToSpeechResponse, MintRealtimeVoiceSecretRequest, MintRealtimeVoiceSecretResponse, SetRealtimeVoiceRequest, SetRealtimeVoiceResponse, GetRealtimeVoiceRequest, GetRealtimeVoiceResponse, RealtimeVoiceSessionPlan, RealtimeVoiceSessionPlan_Receipt, RealtimeVoiceSessionPlan_StaySilentRefusals, RealtimeVoiceSessionPlan_ReplyLines, RealtimeVoiceSessionPlan_Option, RealtimeVoiceSessionPlan_SpeedOption;