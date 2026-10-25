InferenceProviderOptions = class _InferenceProviderOptions extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceProviderOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceProviderOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceProviderOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceProviderOptions, a, b2);
      }
      static $() {
        return ["InferenceProviderOptions|1 anthropic #0?|2 cursor #1?", InferenceAnthropicOptions, InferenceCursorOptions];
      }
    };
    InferenceCursorOptions = class _InferenceCursorOptions extends __protoMessage3153 {
      constructor(data) {
        super();
        this.imageDescriptions = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCursorOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCursorOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCursorOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCursorOptions, a, b2);
      }
      static $() {
        return ["InferenceCursorOptions|1 image_description 9?|2 image_descriptions 5,9|3 image_content_sha256 9?"];
      }
    };
    InferenceAnthropicOptions = class _InferenceAnthropicOptions extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceAnthropicOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceAnthropicOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceAnthropicOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceAnthropicOptions, a, b2);
      }
      static $() {
        return ["InferenceAnthropicOptions|1 cache_control #0?", InferenceCacheControl];
      }
    };
    InferenceCacheControl = class _InferenceCacheControl extends __protoMessage3153 {
      constructor(data) {
        super();
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCacheControl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCacheControl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCacheControl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCacheControl, a, b2);
      }
      static $() {
        return ["InferenceCacheControl|1 type 9"];
      }
    };
    AgentFollowupCategorizationRequest = class _AgentFollowupCategorizationRequest extends __protoMessage3153 {
      constructor(data) {
        super();
        this.requestId = "";
        this.replyingToRequestId = "";
        this.messages = [];
        this.messageRequestIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentFollowupCategorizationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentFollowupCategorizationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentFollowupCategorizationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentFollowupCategorizationRequest, a, b2);
      }
      static $() {
        return ["AgentFollowupCategorizationRequest|1 request_id 9|2 replying_to_request_id 9|3 messages #0*|4 conversation_id 9?|5 agent_mode 9?|6 model_name 9?|7 served_model_name 9?|8 turn_agent_mode 9?|9 message_request_ids 9*", InferenceCoreMessage];
      }
    };
    AgentPostTurnLabelingRequest = class _AgentPostTurnLabelingRequest extends __protoMessage3153 {
      constructor(data) {
        super();
        this.requestId = "";
        this.messages = [];
        this.externalSends = [];
        this.parentMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentPostTurnLabelingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentPostTurnLabelingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentPostTurnLabelingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentPostTurnLabelingRequest, a, b2);
      }
      static $() {
        return ["AgentPostTurnLabelingRequest|1 request_id 9|2 messages #0*|3 conversation_id 9?|4 agent_mode 9?|5 model_name 9?|6 external_sends #1*|7 external_send_only 8?|8 request_source 9?|9 is_subagent 8?|10 parent_messages #0*|11 external_send_reported 8?|12 turn_agent_mode 9?", InferenceCoreMessage, AgentPostTurnExternalSend];
      }
    };
    AgentPostTurnExternalSend = class _AgentPostTurnExternalSend extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.connector = "";
        this.humanApprovedCard = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentPostTurnExternalSend().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentPostTurnExternalSend().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentPostTurnExternalSend().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentPostTurnExternalSend, a, b2);
      }
      static $() {
        return ["AgentPostTurnExternalSend|1 tool_call_id 9|2 tool_name 9|3 connector 9|4 human_approved_card 8"];
      }
    };
    RunInferenceClientMessage = class _RunInferenceClientMessage extends __protoMessage3153 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceClientMessage, a, b2);
      }
      static $() {
        return ["RunInferenceClientMessage|1 run_request #0 message|2 invoke_model #1 message|3 cancel_invocation #2 message|4 finish_run #3 message|5 client_heartbeat #4 message|6 agent_event #5 message|7 run_request_log #6 message|9 resolve_subagent_models #7 message", RunInferenceRunRequest, RunInferenceInvokeModel, RunInferenceCancelInvocation, RunInferenceFinishRun, RunInferenceClientHeartbeat, RunInferenceAgentEvent, RunInferenceRunRequestLog, RunInferenceResolveSubagentModels];
      }
    };
    RunInferenceClientHeartbeat = class _RunInferenceClientHeartbeat extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceClientHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceClientHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceClientHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceClientHeartbeat, a, b2);
      }
      static $() {
        return ["RunInferenceClientHeartbeat"];
      }
    };
    RunInferenceRunRequestLog = class _RunInferenceRunRequestLog extends __protoMessage3153 {
      constructor(data) {
        super();
        this.agentRunRequest = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceRunRequestLog().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceRunRequestLog().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceRunRequestLog().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceRunRequestLog, a, b2);
      }
      static $() {
        return ["RunInferenceRunRequestLog|1 agent_run_request 12"];
      }
    };
    RunInferenceResolveSubagentModels = class _RunInferenceResolveSubagentModels extends __protoMessage3153 {
      constructor(data) {
        super();
        this.resolutionId = "";
        this.requestedModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceResolveSubagentModels().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceResolveSubagentModels().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceResolveSubagentModels().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceResolveSubagentModels, a, b2);
      }
      static $() {
        return ["RunInferenceResolveSubagentModels|1 resolution_id 9|2 requested_models 9*"];
      }
    };
    RunInferenceAgentEvent = class _RunInferenceAgentEvent extends __protoMessage3153 {
      constructor(data) {
        super();
        this.methodName = "";
        this.optionsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceAgentEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceAgentEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceAgentEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceAgentEvent, a, b2);
      }
      static $() {
        return ["RunInferenceAgentEvent|1 method_name 9|2 options_json 9|3 client_reported_at_ms 3?"];
      }
    };
    RunInferenceRunRequest = class _RunInferenceRunRequest extends __protoMessage3153 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.routingConversation = [];
        this.selectedSubagentModels = [];
        this.subagentModelOverrides = [];
        this.supportsLongReasoningReminder = false;
        this.supportsAgentLoopError = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceRunRequest, a, b2);
      }
      static $() {
        return ["RunInferenceRunRequest|1 conversation_id 9|2 conversation_group_id 9?|3 requested_model #0|4 routing_conversation #1*|5 agent_mode 9?|6 subagent_type_name 9?|7 selected_subagent_models #0*|8 subagent_model_overrides #2*|9 is_summarize_action 8?|10 supports_long_reasoning_reminder 8|11 agent_module #3?|12 previous_request_id 9?|15 execute_plan #4?|16 turn_agent_mode 9?|17 supports_agent_loop_error 8", InferenceRequestedModel, RunInferenceRoutingMessage, RunInferenceSubagentModelOverride, RunInferenceAgentModule, RunInferenceExecutePlan];
      }
    };
    RunInferenceExecutePlan = class _RunInferenceExecutePlan extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceExecutePlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceExecutePlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceExecutePlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceExecutePlan, a, b2);
      }
      static $() {
        return ["RunInferenceExecutePlan|1 plan_file_uri 9?|2 plan_file_content 9?"];
      }
    };
    RunInferenceAgentModule = class _RunInferenceAgentModule extends __protoMessage3153 {
      constructor(data) {
        super();
        this.generation = "";
        this.source = RunInferenceAgentModuleSource.UNSPECIFIED;
        this.channel = "";
        this.interfaceRevision = 0;
        this.promptVersions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceAgentModule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceAgentModule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceAgentModule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceAgentModule, a, b2);
      }
      static $() {
        return ["RunInferenceAgentModule|1 generation 9|2 source #0|3 channel 9|4 commit 9?|5 interface_revision 13|6 prompt_versions 9*", RunInferenceAgentModuleSource];
      }
    };
    RunInferenceSubagentModelOverride = class _RunInferenceSubagentModelOverride extends __protoMessage3153 {
      constructor(data) {
        super();
        this.subagentType = "";
        this.selection = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSubagentModelOverride().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSubagentModelOverride().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSubagentModelOverride().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSubagentModelOverride, a, b2);
      }
      static $() {
        return ["RunInferenceSubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", InferenceRequestedModel];
      }
    };
    RunInferenceRoutingMessage = class _RunInferenceRoutingMessage extends __protoMessage3153 {
      constructor(data) {
        super();
        this.role = RunInferenceRoutingRole.UNSPECIFIED;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceRoutingMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceRoutingMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceRoutingMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceRoutingMessage, a, b2);
      }
      static $() {
        return ["RunInferenceRoutingMessage|1 role #0|2 text 9", RunInferenceRoutingRole];
      }
    };
    RunInferenceInvokeModel = class _RunInferenceInvokeModel extends __protoMessage3153 {
      constructor(data) {
        super();
        this.invocationId = "";
        this.purpose = RunInferenceInvocationPurpose.UNSPECIFIED;
        this.toolCallBatches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceInvokeModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceInvokeModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceInvokeModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceInvokeModel, a, b2);
      }
      static $() {
        return ["RunInferenceInvokeModel|1 invocation_id 9|2 request #0|3 purpose #1|4 tool_call_batches #2*", InferenceStreamRequest, RunInferenceInvocationPurpose, RunInferenceToolCallBatch];
      }
    };
    RunInferenceToolCallBatch = class _RunInferenceToolCallBatch extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCalls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceToolCallBatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceToolCallBatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceToolCallBatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceToolCallBatch, a, b2);
      }
      static $() {
        return ["RunInferenceToolCallBatch|1 invocation_id 9?|2 tool_calls #0*", RunInferenceToolCallEvent];
      }
    };
    RunInferenceToolCallEvent = class _RunInferenceToolCallEvent extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolIdentifier = "";
        this.startedAtMs = protoInt64.zero;
        this.endedAtMs = protoInt64.zero;
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceToolCallEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceToolCallEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceToolCallEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceToolCallEvent, a, b2);
      }
      static $() {
        return ["RunInferenceToolCallEvent|1 tool_call_id 9|2 tool_identifier 9|3 started_at_ms 3|4 ended_at_ms 3|5 success 8|6 error_class 9?|7 error_classification 9?|8 result_chars 13?|9 result_images 13?"];
      }
    };
    RunInferenceCancelInvocation = class _RunInferenceCancelInvocation extends __protoMessage3153 {
      constructor(data) {
        super();
        this.invocationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceCancelInvocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceCancelInvocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceCancelInvocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceCancelInvocation, a, b2);
      }
      static $() {
        return ["RunInferenceCancelInvocation|1 invocation_id 9"];
      }
    };
    RunInferenceFinishRun = class _RunInferenceFinishRun extends __protoMessage3153 {
      constructor(data) {
        super();
        this.aborted = false;
        this.toolCallBatches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceFinishRun().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceFinishRun().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceFinishRun().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceFinishRun, a, b2);
      }
      static $() {
        return ["RunInferenceFinishRun|1 aborted 8|2 turn_completed 8?|3 tool_call_batches #0*", RunInferenceToolCallBatch];
      }
    };
    RunInferenceServerMessage = class _RunInferenceServerMessage extends __protoMessage3153 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceServerMessage, a, b2);
      }
      static $() {
        return ["RunInferenceServerMessage|1 heartbeat #0 message|2 run_ready #1 message|3 invocation_response #2 message|4 invocation_end #3 message|5 subagent_models_resolved #4 message", RunInferenceHeartbeat, RunInferenceRunReady, RunInferenceInvocationResponse, RunInferenceInvocationEnd, RunInferenceSubagentModelsResolved];
      }
    };
    RunInferenceHeartbeat = class _RunInferenceHeartbeat extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceHeartbeat, a, b2);
      }
      static $() {
        return ["RunInferenceHeartbeat"];
      }
    };
    RunInferenceSubagentModelsResolved = class _RunInferenceSubagentModelsResolved extends __protoMessage3153 {
      constructor(data) {
        super();
        this.resolutionId = "";
        this.models = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSubagentModelsResolved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSubagentModelsResolved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSubagentModelsResolved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSubagentModelsResolved, a, b2);
      }
      static $() {
        return ["RunInferenceSubagentModelsResolved|1 resolution_id 9|2 models #0*", RunInferenceResolvedSubagentModel];
      }
    };
    RunInferenceResolvedSubagentModel = class _RunInferenceResolvedSubagentModel extends __protoMessage3153 {
      constructor(data) {
        super();
        this.requested = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceResolvedSubagentModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceResolvedSubagentModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceResolvedSubagentModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceResolvedSubagentModel, a, b2);
      }
      static $() {
        return ["RunInferenceResolvedSubagentModel|1 requested 9|2 resolved_slug 9?"];
      }
    };
    RunInferenceRunReady = class _RunInferenceRunReady extends __protoMessage3153 {
      constructor(data) {
        super();
        this.supportsSelfSummary = false;
        this.nonFileRules = [];
        this.acceptsClientHeartbeat = false;
        this.acceptsAgentEvents = false;
        this.agentRunRequestLogRequested = false;
        this.kvBlobTelemetryEnabled = false;
        this.acceptsAbortedFinish = false;
        this.metricLabels = {};
        this.acceptsSubagentModelResolution = false;
        this.acceptsToolCallEvents = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceRunReady().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceRunReady().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceRunReady().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceRunReady, a, b2);
      }
      static $() {
        return ["RunInferenceRunReady|1 resolved_model #0|2 supports_self_summary 8|3 routed_model_display_name 9?|4 prompt_model_metadata #1|5 summarization #2|6 non_file_rules #3*|7 accepts_client_heartbeat 8|8 accepts_agent_events 8|10 agent_run_request_log_requested 8|9 kv_blob_telemetry_enabled 8|13 accepts_aborted_finish 8|12 metric_labels 9,9|14 accepts_subagent_model_resolution 8|15 accepts_tool_call_events 8", InferenceRequestedModel, RunInferencePromptModelMetadata, RunInferenceSummarizationConfig, CursorRule];
      }
    };
    RunInferenceSummarizationConfig = class _RunInferenceSummarizationConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.isFallbackToMainModel = false;
        this.maxPromptChars = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSummarizationConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSummarizationConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSummarizationConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSummarizationConfig, a, b2);
      }
      static $() {
        return ["RunInferenceSummarizationConfig|1 model #0|2 is_fallback_to_main_model 8|3 max_prompt_chars 5|4 background #1", InferenceRequestedModel, RunInferenceBackgroundSummarizationConfig];
      }
    };
    RunInferenceBackgroundSummarizationConfig = class _RunInferenceBackgroundSummarizationConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.requireTriggerThresholdForMidLoopPersist = false;
        this.discardOnError = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceBackgroundSummarizationConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceBackgroundSummarizationConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceBackgroundSummarizationConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceBackgroundSummarizationConfig, a, b2);
      }
      static $() {
        return ["RunInferenceBackgroundSummarizationConfig|1 unused_tokens_threshold_to_start 5?|2 unused_percent_tokens_threshold_to_start 1?|3 unused_tokens_threshold_to_persist 5?|4 unused_percent_tokens_threshold_to_persist 1?|5 require_trigger_threshold_for_mid_loop_persist 8|6 discard_on_error 8"];
      }
    };
    RunInferencePromptModelMetadata = class _RunInferencePromptModelMetadata extends __protoMessage3153 {
      constructor(data) {
        super();
        this.vendor = "";
        this.promptVersion = "";
        this.isSonnet45 = false;
        this.isGemini3 = false;
        this.isGpt51 = false;
        this.isGpt52 = false;
        this.isGpt5 = false;
        this.isGpt55 = false;
        this.isGpt56 = false;
        this.isSonnet4 = false;
        this.isCodexFamily = false;
        this.isGpt54 = false;
        this.isGpt52Codex = false;
        this.isGpt53Codex = false;
        this.isGpt53CodexSpark = false;
        this.isClaude4x = false;
        this.isOpus45 = false;
        this.isOpus46 = false;
        this.isOpus48 = false;
        this.isOpus5 = false;
        this.isOpus55 = false;
        this.isFable5 = false;
        this.isFable51 = false;
        this.isFruitcake = false;
        this.isGpt5Family = false;
        this.isComposer1 = false;
        this.isComposer15 = false;
        this.isComposer2 = false;
        this.isComposerMatterhorn = false;
        this.isGrok45ProductPrompt = false;
        this.isRawTrainingSlug = false;
        this.isGrok46ProductPrompt = false;
        this.useDsv3Harness = false;
        this.persona = "";
        this.featureFlags = {};
        this.supportsAssistantMessagePrefill = false;
        this.enableLineNumbers = false;
        this.useSparseReadLineNumbers = false;
        this.selfIdentityName = "";
        this.agentModeConfigs = [];
        this.postToolReminders = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferencePromptModelMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferencePromptModelMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferencePromptModelMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferencePromptModelMetadata, a, b2);
      }
      static $() {
        return ["RunInferencePromptModelMetadata|1 vendor 9|2 prompt_version 9|3 is_sonnet45 8|4 is_gemini3 8|5 is_gpt51 8|6 is_gpt52 8|7 is_gpt5 8|8 is_gpt55 8|9 is_gpt56 8|10 is_sonnet4 8|11 is_codex_family 8|12 is_gpt54 8|13 is_gpt52_codex 8|14 is_gpt53_codex 8|15 is_gpt53_codex_spark 8|16 is_claude_4x 8|17 is_opus45 8|18 is_opus46 8|19 is_opus48 8|20 is_opus5 8|50 is_opus55 8|21 is_fable5 8|43 is_fable51 8|22 is_fruitcake 8|23 is_gpt5_family 8|24 is_composer1 8|25 is_composer15 8|26 is_composer2 8|27 is_composer_matterhorn 8|28 is_grok45_product_prompt 8|29 is_raw_training_slug 8|34 is_grok46_product_prompt 8|30 reasoning_effort 9?|31 use_dsv3_harness 8|32 agent_token_limit 5?|33 estimated_cache_ttl_ms 5?|35 persona 9|36 feature_flags 9,#0|37 loop_nudge #1?|38 progress_reminder_threshold 5?|39 effort_level 9?|40 supports_assistant_message_prefill 8|41 enable_line_numbers 8|42 use_sparse_read_line_numbers 8|44 self_identity_name 9|45 dsv3_is_thinking 8?|46 agent_mode_configs #2*|47 use_new_plan_mode_prompts 8?|48 ask_question_config #3?|49 subagent_model_config #4?|51 post_tool_reminders #5*|52 enable_semantic_search 8?|53 long_reasoning_reminder #6?|54 smart_mode_classifier_mode 8?|55 smart_mode_classifier_shadow_mode 8?", RunInferenceFlagValue, RunInferenceLoopNudgeConfig, RunInferenceAgentModeConfig, RunInferenceAskQuestionConfig, RunInferenceSubagentModelConfig, RunInferencePostToolReminder, RunInferenceLongReasoningReminderConfig];
      }
    };
    RunInferencePostToolReminder = class _RunInferencePostToolReminder extends __protoMessage3153 {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferencePostToolReminder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferencePostToolReminder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferencePostToolReminder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferencePostToolReminder, a, b2);
      }
      static $() {
        return ["RunInferencePostToolReminder|1 id 9|2 interval_tool_calls 13?"];
      }
    };
    RunInferenceLongReasoningReminderConfig = class _RunInferenceLongReasoningReminderConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.arm = "";
        this.enabled = false;
        this.thresholdTokens = 0;
        this.delayCalls = 0;
        this.reminderText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceLongReasoningReminderConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceLongReasoningReminderConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceLongReasoningReminderConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceLongReasoningReminderConfig, a, b2);
      }
      static $() {
        return ["RunInferenceLongReasoningReminderConfig|1 arm 9|2 enabled 8|3 threshold_tokens 13|4 delay_calls 13|5 reminder_text 9"];
      }
    };
    RunInferenceSubagentModelConfig = class _RunInferenceSubagentModelConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.forcePolicy = "";
        this.parentMaxMode = false;
        this.models = [];
        this.overrides = [];
        this.taskToolOmitted = false;
        this.parentRequestedModelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSubagentModelConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSubagentModelConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSubagentModelConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSubagentModelConfig, a, b2);
      }
      static $() {
        return ["RunInferenceSubagentModelConfig|1 force_policy 9|2 force_model_id 9?|3 parent_max_mode 8|4 models #0*|5 overrides #1*|6 task_tool_omitted 8|7 parent_requested_model_name 9", RunInferenceSubagentModelPolicy, RunInferenceResolvedSubagentModelOverride];
      }
    };