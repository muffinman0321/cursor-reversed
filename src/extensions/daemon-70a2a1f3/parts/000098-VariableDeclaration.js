var __protoPackage86, __protoMessage385, ApiKeyCredentials, AzureCredentials, BedrockCredentials, RequestedModel, RequestedModel_ModelParameterValue;
var init_requested_model_pb = __esm({
  "../proto/dist/generated/agent/v1/requested_model_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage86 = "agent.v1.";
    __protoMessage385 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage86;
      }
    };
    ApiKeyCredentials = class _ApiKeyCredentials extends __protoMessage385 {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApiKeyCredentials().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApiKeyCredentials().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApiKeyCredentials().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApiKeyCredentials, a, b2);
      }
      static $() {
        return ["ApiKeyCredentials|1 api_key 9|2 base_url 9?"];
      }
    };
    AzureCredentials = class _AzureCredentials extends __protoMessage385 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.baseUrl = "";
        this.deployment = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AzureCredentials().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AzureCredentials().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AzureCredentials().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AzureCredentials, a, b2);
      }
      static $() {
        return ["AzureCredentials|1 api_key 9|2 base_url 9|3 deployment 9"];
      }
    };
    BedrockCredentials = class _BedrockCredentials extends __protoMessage385 {
      constructor(data) {
        super();
        this.accessKey = "";
        this.secretKey = "";
        this.region = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BedrockCredentials().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BedrockCredentials().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BedrockCredentials().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BedrockCredentials, a, b2);
      }
      static $() {
        return ["BedrockCredentials|1 access_key 9|2 secret_key 9|3 region 9|4 session_token 9?"];
      }
    };
    RequestedModel = class _RequestedModel extends __protoMessage385 {
      constructor(data) {
        super();
        this.modelId = "";
        this.maxMode = false;
        this.parameters = [];
        this.credentials = {
          case: void 0
        };
        this.builtInModel = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestedModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestedModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestedModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestedModel, a, b2);
      }
      static $() {
        return ["RequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*|4 api_key_credentials #1 credentials|5 azure_credentials #2 credentials|6 bedrock_credentials #3 credentials|7 built_in_model 8", RequestedModel_ModelParameterValue, ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    RequestedModel_ModelParameterValue = class _RequestedModel_ModelParameterValue extends __protoMessage385 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestedModel_ModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestedModel_ModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestedModel_ModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestedModel_ModelParameterValue, a, b2);
      }
      static $() {
        return ["RequestedModel.ModelParameterValue|1 id 9|2 value 9"];
      }
    };
  }
});
var __protoPackage87, __protoMessage386, AgentMode, BackgroundTaskKind, BackgroundTaskStatus, BackgroundTaskNotificationContext, SubagentRunStatus, SubagentDispatchTool, CustomModeSource, SimulatedMsgReason, SubscriptionSource, ThinkingStyle, ResponseComparisonDisplayOrder, ResponseComparisonSkipReason, TaskArgs, TargetMachine, SameMachineTarget, NewCloudVmTarget, SelfHostedWorkerTarget, SelfHostedPoolTarget, SelfHostedWorkerLabel, TaskSuccess, TaskError, TaskResult, TaskToolCall, TaskToolCallDelta, SetActiveBranchArgs, SetActiveBranchSuccess, SetActiveBranchError, SetActiveBranchResult, SetActiveBranchToolCall, ToolCall, TruncatedToolCallArgs, TruncatedToolCallSuccess, TruncatedToolCallError, TruncatedToolCallResult, TruncatedToolCall, ToolCallDelta, ConversationStep, ConversationAction, TriggeringUserInfo, BackgroundTaskCompletionAction, BackgroundTaskCompletion, SubagentRunState, SubagentDispatchStep, CancelSubagentAction, BackgroundShellAction, BackgroundSubagentAction, InterruptedPendingToolCallResolution, InterruptedPendingToolCallResolutions, ConversationHistory, ConversationHistoryMessage, ConversationHistoryUserMessage, ConversationHistoryUserContent, ConversationHistoryTextContent, ConversationHistoryImageContent, ConversationHistoryAssistantMessage, ConversationHistoryAssistantContent, ConversationHistoryReasoningContent, ConversationHistoryRedactedReasoningContent, ConversationHistoryToolCall, ConversationHistoryToolMessage, ConversationHistoryToolResultContent, UserMessageAction, SubscriptionNotificationAction, GoalContinuationAction, InjectContextAction, UserContextInjection, SystemContextInjection, ContextInjectionState, ContextInjectionQueued, ContextInjectionDelivered, ContextInjectionQueuedForNextTurn, ContextInjectionCancelled, ContextInjectionRejected, SubmittedCustomMode, CustomModeDescriptor, SubmittedExitedCustomMode, CustomModeExitIntent, CustomModeIntent, CancelAction, ResumeAction, AsyncAskQuestionCompletionAction, SummarizeAction, ShellCommandAction, StartPlanAction, ExecutePlanAction, InteractionResponseMetadata, SubscriptionEventDisplay, UserDisplayInfo, ExecutePlanInfo, ProjectDetails, ProjectSubagentDetails, ProjectSideChatDetails, UserMessage, UserMessage_SimulatedMessageMetadata, MessageSender, MessageSender_Kind, AssistantMessage, ThinkingMessage, ShellCommand, ShellOutput, ConversationTurn, ConversationPlan, PlanRegistryEntry, GoalState, ConversationTurnStructure, AgentConversationTurn, AgentConversationTurnStructure, LongReasoningReminderState, ShellConversationTurn, ShellConversationTurnStructure, ConversationSummary, ConversationSummaryArchive, PromptTokenBreakdownCategory, PromptTokenBreakdownSnapshot, PromptContextSourceRef, PromptContextNode, PromptContextUsageTree, ConversationTokenDetails, FileState, FileStateStructure, StepTiming, TurnTelemetryState, ConversationState, CommunicateUpdateHistoryEntry, CommunicateUpdateTurnState, SubagentPersistedState, CloudSubagentReference, TrackedGitRepo, ConversationStateStructure, ThinkingDetails, ClientLlmGatewayCredential, ModelDetails2, SubagentModelOverride, PreFetchedBlob, AgentRunRequest, TextDeltaUpdate, RoutedModelUpdate, ToolCallStartedUpdate, ToolCallCompletedUpdate, ToolCallDeltaUpdate, PartialToolCallUpdate, ThinkingDeltaUpdate, ThinkingCompletedUpdate, TokenDeltaUpdate, SummaryUpdate, SummaryStartedUpdate, HeartbeatUpdate, SummaryCompletedUpdate, ShellOutputDeltaUpdate, TurnEndedUpdate, UserMessageAppendedUpdate, StepStartedUpdate, ToolRequestsListedUpdate, StepCompletedUpdate, ActiveBranchChange, FeedbackRequestCategory, FeedbackRequestCategoryGroup, FeedbackRequestUpdate, ResponseComparisonStarted, ResponseComparisonTextDelta, ResponseComparisonCompleted, ResponseComparisonSkipped, ResponseComparisonUpdate, InteractionUpdate, ContextInjectionStateUpdate, PostRequestPromptUpdate, GrokBotNudgeUpdate, InteractionQuery, InteractionResponse, AskQuestionInteractionQuery, AskQuestionInteractionResponse, TaskToolCallArgsProto, SubagentCredentials, CloudSubagentInheritedContext, PreparedTaskSubagent;