SubagentRunState = class _SubagentRunState extends __protoMessage386 {
      constructor(data) {
        super();
        this.parentToolCallId = "";
        this.environment = SubagentExecutionEnvironment.UNSPECIFIED;
        this.status = SubagentRunStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentRunState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentRunState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentRunState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentRunState, a, b2);
      }
      static $() {
        return ["SubagentRunState|1 parent_tool_call_id 9|2 subagent_id 9?|3 environment #0|4 status #1|5 title 9?|6 detail 9?|7 transcript_path 9?|8 output_path 9?|9 completed_timestamp_ms 4?|10 completion_reason #2?", SubagentExecutionEnvironment, SubagentRunStatus, BackgroundTaskCompletionReason];
      }
    };
    SubagentDispatchStep = class _SubagentDispatchStep extends __protoMessage386 {
      constructor(data) {
        super();
        this.stepIndex = 0;
        this.toolCallId = "";
        this.tool = SubagentDispatchTool.UNSPECIFIED;
        this.backgrounded = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentDispatchStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentDispatchStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentDispatchStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentDispatchStep, a, b2);
      }
      static $() {
        return ["SubagentDispatchStep|1 step_index 13|2 tool_call_id 9|3 tool #0|4 backgrounded 8", SubagentDispatchTool];
      }
    };
    CancelSubagentAction = class _CancelSubagentAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.subagentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelSubagentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelSubagentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelSubagentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelSubagentAction, a, b2);
      }
      static $() {
        return ["CancelSubagentAction|1 subagent_id 9"];
      }
    };
    BackgroundShellAction = class _BackgroundShellAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellAction, a, b2);
      }
      static $() {
        return ["BackgroundShellAction|1 tool_call_id 9"];
      }
    };
    BackgroundSubagentAction = class _BackgroundSubagentAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundSubagentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundSubagentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundSubagentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundSubagentAction, a, b2);
      }
      static $() {
        return ["BackgroundSubagentAction|1 tool_call_id 9"];
      }
    };
    InterruptedPendingToolCallResolution = class _InterruptedPendingToolCallResolution extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.resolution = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterruptedPendingToolCallResolution().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterruptedPendingToolCallResolution().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterruptedPendingToolCallResolution().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterruptedPendingToolCallResolution, a, b2);
      }
      static $() {
        return ["InterruptedPendingToolCallResolution|1 tool_call_id 9|2 shell_result #0 resolution|3 task_result #1 resolution", ShellResult, TaskResult];
      }
    };
    InterruptedPendingToolCallResolutions = class _InterruptedPendingToolCallResolutions extends __protoMessage386 {
      constructor(data) {
        super();
        this.resolutions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterruptedPendingToolCallResolutions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterruptedPendingToolCallResolutions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterruptedPendingToolCallResolutions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterruptedPendingToolCallResolutions, a, b2);
      }
      static $() {
        return ["InterruptedPendingToolCallResolutions|1 resolutions #0*", InterruptedPendingToolCallResolution];
      }
    };
    ConversationHistory = class _ConversationHistory extends __protoMessage386 {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistory, a, b2);
      }
      static $() {
        return ["ConversationHistory|1 messages #0*|2 replace_user_info 8?", ConversationHistoryMessage];
      }
    };
    ConversationHistoryMessage = class _ConversationHistoryMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryMessage, a, b2);
      }
      static $() {
        return ["ConversationHistoryMessage|1 user #0 message|2 assistant #1 message|3 tool #2 message", ConversationHistoryUserMessage, ConversationHistoryAssistantMessage, ConversationHistoryToolMessage];
      }
    };
    ConversationHistoryUserMessage = class _ConversationHistoryUserMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.content = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryUserMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryUserMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryUserMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryUserMessage, a, b2);
      }
      static $() {
        return ["ConversationHistoryUserMessage|1 content #0*", ConversationHistoryUserContent];
      }
    };
    ConversationHistoryUserContent = class _ConversationHistoryUserContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.content = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryUserContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryUserContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryUserContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryUserContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryUserContent|1 text #0 content|2 image #1 content", ConversationHistoryTextContent, ConversationHistoryImageContent];
      }
    };
    ConversationHistoryTextContent = class _ConversationHistoryTextContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryTextContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryTextContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryTextContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryTextContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryTextContent|1 text 9"];
      }
    };
    ConversationHistoryImageContent = class _ConversationHistoryImageContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryImageContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryImageContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryImageContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryImageContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryImageContent|1 data 9|2 mime_type 9?"];
      }
    };
    ConversationHistoryAssistantMessage = class _ConversationHistoryAssistantMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.content = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryAssistantMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryAssistantMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryAssistantMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryAssistantMessage, a, b2);
      }
      static $() {
        return ["ConversationHistoryAssistantMessage|1 content #0*", ConversationHistoryAssistantContent];
      }
    };
    ConversationHistoryAssistantContent = class _ConversationHistoryAssistantContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.content = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryAssistantContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryAssistantContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryAssistantContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryAssistantContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryAssistantContent|1 text #0 content|2 reasoning #1 content|3 redacted_reasoning #2 content|4 tool_call #3 content", ConversationHistoryTextContent, ConversationHistoryReasoningContent, ConversationHistoryRedactedReasoningContent, ConversationHistoryToolCall];
      }
    };
    ConversationHistoryReasoningContent = class _ConversationHistoryReasoningContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryReasoningContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryReasoningContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryReasoningContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryReasoningContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryReasoningContent|1 text 9|2 signature 9?"];
      }
    };
    ConversationHistoryRedactedReasoningContent = class _ConversationHistoryRedactedReasoningContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryRedactedReasoningContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryRedactedReasoningContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryRedactedReasoningContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryRedactedReasoningContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryRedactedReasoningContent|1 data 9"];
      }
    };
    ConversationHistoryToolCall = class _ConversationHistoryToolCall extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.argsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryToolCall, a, b2);
      }
      static $() {
        return ["ConversationHistoryToolCall|1 tool_call_id 9|2 tool_name 9|3 args_json 9"];
      }
    };
    ConversationHistoryToolMessage = class _ConversationHistoryToolMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.content = [];
        this.hookAdditionalContexts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryToolMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryToolMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryToolMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryToolMessage, a, b2);
      }
      static $() {
        return ["ConversationHistoryToolMessage|1 tool_call_id 9|2 tool_name 9|3 content #0*|4 is_error 8?|5 hook_additional_contexts #1*", ConversationHistoryToolResultContent, HookAdditionalContext];
      }
    };
    ConversationHistoryToolResultContent = class _ConversationHistoryToolResultContent extends __protoMessage386 {
      constructor(data) {
        super();
        this.content = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationHistoryToolResultContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationHistoryToolResultContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationHistoryToolResultContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationHistoryToolResultContent, a, b2);
      }
      static $() {
        return ["ConversationHistoryToolResultContent|1 text #0 content|2 image #1 content", ConversationHistoryTextContent, ConversationHistoryImageContent];
      }
    };
    UserMessageAction = class _UserMessageAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.prependUserMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserMessageAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserMessageAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserMessageAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserMessageAction, a, b2);
      }
      static $() {
        return ["UserMessageAction|1 user_message #0|2 request_context #1|3 send_to_interaction_listener 8?|4 prepend_user_messages #0*|6 interrupted_pending_tool_call_resolutions #2?|7 conversation_history #3?|8 trailing_conversation_history #3?", UserMessage, RequestContext, InterruptedPendingToolCallResolutions, ConversationHistory];
      }
    };
    SubscriptionNotificationAction = class _SubscriptionNotificationAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.notifications = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubscriptionNotificationAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubscriptionNotificationAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubscriptionNotificationAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubscriptionNotificationAction, a, b2);
      }
      static $() {
        return ["SubscriptionNotificationAction|1 notifications #0*|2 request_context #1|3 send_to_interaction_listener 8?", UserMessage, RequestContext];
      }
    };
    GoalContinuationAction = class _GoalContinuationAction extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GoalContinuationAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GoalContinuationAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GoalContinuationAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GoalContinuationAction, a, b2);
      }
      static $() {
        return ["GoalContinuationAction"];
      }
    };
    InjectContextAction = class _InjectContextAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.injectionId = "";
        this.expectedRunId = "";
        this.payload = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InjectContextAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InjectContextAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InjectContextAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InjectContextAction, a, b2);
      }
      static $() {
        return ["InjectContextAction|1 injection_id 9|2 expected_run_id 9|3 user_context #0 payload|4 system_context #1 payload", UserContextInjection, SystemContextInjection];
      }
    };
    UserContextInjection = class _UserContextInjection extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserContextInjection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserContextInjection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserContextInjection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserContextInjection, a, b2);
      }
      static $() {
        return ["UserContextInjection|1 user_message #0|2 request_context #1", UserMessage, RequestContext];
      }
    };
    SystemContextInjection = class _SystemContextInjection extends __protoMessage386 {
      constructor(data) {
        super();
        this.producer = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SystemContextInjection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SystemContextInjection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SystemContextInjection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SystemContextInjection, a, b2);
      }
      static $() {
        return ["SystemContextInjection|1 producer 9|2 content 9"];
      }
    };
    ContextInjectionState = class _ContextInjectionState extends __protoMessage386 {
      constructor(data) {
        super();
        this.state = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionState, a, b2);
      }
      static $() {
        return ["ContextInjectionState|1 queued #0 state|2 delivered #1 state|3 queued_for_next_turn #2 state|4 cancelled #3 state|5 rejected #4 state", ContextInjectionQueued, ContextInjectionDelivered, ContextInjectionQueuedForNextTurn, ContextInjectionCancelled, ContextInjectionRejected];
      }
    };
    ContextInjectionQueued = class _ContextInjectionQueued extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionQueued().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionQueued().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionQueued().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionQueued, a, b2);
      }
      static $() {
        return ["ContextInjectionQueued"];
      }
    };
    ContextInjectionDelivered = class _ContextInjectionDelivered extends __protoMessage386 {
      constructor(data) {
        super();
        this.step = 0;
        this.deliveryBatchId = "";
        this.deliveredAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionDelivered().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionDelivered().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionDelivered().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionDelivered, a, b2);
      }
      static $() {
        return ["ContextInjectionDelivered|1 step 5|2 delivery_batch_id 9|3 delivered_at_ms 3"];
      }
    };
    ContextInjectionQueuedForNextTurn = class _ContextInjectionQueuedForNextTurn extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionQueuedForNextTurn().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionQueuedForNextTurn().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionQueuedForNextTurn().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionQueuedForNextTurn, a, b2);
      }
      static $() {
        return ["ContextInjectionQueuedForNextTurn"];
      }
    };
    ContextInjectionCancelled = class _ContextInjectionCancelled extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionCancelled().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionCancelled().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionCancelled().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionCancelled, a, b2);
      }
      static $() {
        return ["ContextInjectionCancelled"];
      }
    };
    ContextInjectionRejected = class _ContextInjectionRejected extends __protoMessage386 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionRejected, a, b2);
      }
      static $() {
        return ["ContextInjectionRejected|1 reason 9"];
      }
    };
    SubmittedCustomMode = class _SubmittedCustomMode extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.source = CustomModeSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmittedCustomMode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmittedCustomMode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmittedCustomMode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmittedCustomMode, a, b2);
      }
      static $() {
        return ["SubmittedCustomMode|1 id 9|2 label 9|5 source #0|6 source_path 9?|7 source_hash 9?|10 managed_skill_id 9?|11 plugin_id 9?|12 plugin_snapshot_token 9?", CustomModeSource];
      }
    };
    CustomModeDescriptor = class _CustomModeDescriptor extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.source = CustomModeSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomModeDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomModeDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomModeDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomModeDescriptor, a, b2);
      }
      static $() {
        return ["CustomModeDescriptor|1 id 9|2 label 9|3 description 9?|4 icon 9?|5 color 9?|6 source #0|7 source_path 9?|8 source_hash 9?|9 managed_skill_id 9?|10 plugin_id 9?|11 plugin_snapshot_token 9?", CustomModeSource];
      }
    };
    SubmittedExitedCustomMode = class _SubmittedExitedCustomMode extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmittedExitedCustomMode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmittedExitedCustomMode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmittedExitedCustomMode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmittedExitedCustomMode, a, b2);
      }
      static $() {
        return ["SubmittedExitedCustomMode|1 id 9|2 label 9"];
      }
    };
    CustomModeExitIntent = class _CustomModeExitIntent extends __protoMessage386 {
      constructor(data) {
        super();
        this.nextMode = AgentMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomModeExitIntent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomModeExitIntent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomModeExitIntent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomModeExitIntent, a, b2);
      }
      static $() {
        return ["CustomModeExitIntent|1 next_mode #0|2 exited_mode #1", AgentMode, SubmittedExitedCustomMode];
      }
    };
    CustomModeIntent = class _CustomModeIntent extends __protoMessage386 {
      constructor(data) {
        super();
        this.intent = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomModeIntent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomModeIntent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomModeIntent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomModeIntent, a, b2);
      }
      static $() {
        return ["CustomModeIntent|1 enter #0 intent|2 exit #1 intent", SubmittedCustomMode, CustomModeExitIntent];
      }
    };
    CancelAction = class _CancelAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelAction, a, b2);
      }
      static $() {
        return ["CancelAction|1 reason 9|3 interrupted_pending_tool_call_resolutions #0?", InterruptedPendingToolCallResolutions];
      }
    };
    ResumeAction = class _ResumeAction extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeAction, a, b2);
      }
      static $() {
        return ["ResumeAction|2 request_context #0", RequestContext];
      }
    };
    AsyncAskQuestionCompletionAction = class _AsyncAskQuestionCompletionAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.originalToolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AsyncAskQuestionCompletionAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AsyncAskQuestionCompletionAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AsyncAskQuestionCompletionAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AsyncAskQuestionCompletionAction, a, b2);
      }
      static $() {
        return ["AsyncAskQuestionCompletionAction|1 original_tool_call_id 9|2 original_args #0|3 result #1|4 request_context #2", AskQuestionArgs, AskQuestionResult, RequestContext];
      }
    };