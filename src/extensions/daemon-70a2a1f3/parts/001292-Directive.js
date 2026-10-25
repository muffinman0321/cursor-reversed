"use strict";

    init_esm2();
    init_cursor_rules_pb();
    init_compact();
    __protoPackage162 = "aiserver.v1.";
    __protoMessage3153 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage162;
      }
    };
    InferenceReason = enumType2(proto3, __protoPackage162, "InferenceReason", [[0, "UNSPECIFIED"], [1, "GEMINI_VIDEO_SUBAGENT"], [2, "GROK_BOT_PROACTIVITY_SUBAGENT"]], 1);
    InferenceAssistantPartKind = enumType2(proto3, __protoPackage162, "InferenceAssistantPartKind", [[0, "UNSPECIFIED"], [1, "REASONING"], [2, "TEXT"], [3, "TOOL_CALL"]], 1);
    InferenceMessageRole = enumType2(proto3, __protoPackage162, "InferenceMessageRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"], [3, "TOOL"], [4, "SYSTEM"]], 1);
    InferenceStreamErrorType = enumType2(proto3, __protoPackage162, "InferenceStreamErrorType", [[0, "UNSPECIFIED"], [1, "UNKNOWN"], [2, "INPUT_TOKEN_LIMIT"], [3, "OUTPUT_TOKEN_LIMIT"], [4, "RATE_LIMIT"], [5, "AUTHENTICATION"], [6, "PERMISSION"], [7, "OVERLOADED"], [8, "CONTENT_FILTER"]], 1);
    RunInferenceAgentModuleSource = enumType2(proto3, __protoPackage162, "RunInferenceAgentModuleSource", [[0, "UNSPECIFIED"], [1, "STATIC"], [2, "FLOOR"], [3, "INSTALLED"]], 1);
    RunInferenceRoutingRole = enumType2(proto3, __protoPackage162, "RunInferenceRoutingRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1);
    RunInferenceInvocationPurpose = enumType2(proto3, __protoPackage162, "RunInferenceInvocationPurpose", [[0, "UNSPECIFIED"], [1, "CONTEXT_SUMMARIZATION"]], 1);
    InferenceStreamRequest = class _InferenceStreamRequest extends __protoMessage3153 {
      constructor(data) {
        super();
        this.messages = [];
        this.tools = [];
        this.providerDefinedTools = [];
        this.acceptedUnadvertisedToolNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamRequest, a, b2);
      }
      static $() {
        return ["InferenceStreamRequest|1 messages #0*|2 tools #1*|3 provider_defined_tools #2*|4 model_config #3?|5 model_id 9?|6 invocation_id 9?|7 requested_model #4?|8 conversation_id 9?|9 accepted_unadvertised_tool_names 9*|10 automation_id 9?|11 inference_reason #5?|12 conversation_group_id 9?|13 parent_request_id 9?|14 root_parent_request_id 9?|15 parent_agent_tool_call_id 9?|16 subagent_type 9?|17 compaction_epoch 5?|18 turn_unit_id 9?|19 turn_unit_type 9?|20 originating_flow 9?|21 routing_reason 9?|22 summarized_message_count 5?|23 is_simulated_msg 8?|24 simulated_msg_reason 5?", InferenceCoreMessage, InferenceAgentTool, InferenceNamedProviderDefinedTool, InferenceModelConfig, InferenceRequestedModel, InferenceReason];
      }
    };
    InferenceRequestedModel = class _InferenceRequestedModel extends __protoMessage3153 {
      constructor(data) {
        super();
        this.modelId = "";
        this.maxMode = false;
        this.parameters = [];
        this.builtInModel = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceRequestedModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceRequestedModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceRequestedModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceRequestedModel, a, b2);
      }
      static $() {
        return ["InferenceRequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*|4 built_in_model 8", InferenceModelParameterValue];
      }
    };
    InferenceModelParameterValue = class _InferenceModelParameterValue extends __protoMessage3153 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceModelParameterValue, a, b2);
      }
      static $() {
        return ["InferenceModelParameterValue|1 id 9|2 value 9"];
      }
    };
    InferenceCoreMessage = class _InferenceCoreMessage extends __protoMessage3153 {
      constructor(data) {
        super();
        this.role = InferenceMessageRole.UNSPECIFIED;
        this.content = {
          case: void 0
        };
        this.toolCalls = [];
        this.reasoningParts = [];
        this.assistantPartOrder = [];
        this.assistantTextParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCoreMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCoreMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCoreMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCoreMessage, a, b2);
      }
      static $() {
        return ["InferenceCoreMessage|1 role #0|2 text 9 content|3 parts #1 content|6 tool_content #2 content|4 tool_calls #3*|7 reasoning_parts #4*|8 model_provider_message_id 9?|9 openai_phase 9?|10 openai_phase_null 8?|11 cursor_inference_reason 9?|12 cursor_feature_type 9?|13 cursor_is_summary 8?|14 cursor_clear_at 9?|15 cursor_fallback_insert_before 9?|16 assistant_part_order #5*|17 assistant_text_parts 9*|18 anthropic_native_content 9?|19 lineage_tag 9?|20 cursor_request_id 9?", InferenceMessageRole, InferenceContentParts, InferenceToolResultContent, InferenceToolCall, InferenceReasoningPart, InferenceAssistantPartKind];
      }
    };
    InferenceReasoningPart = class _InferenceReasoningPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.isRedacted = false;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceReasoningPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceReasoningPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceReasoningPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceReasoningPart, a, b2);
      }
      static $() {
        return ["InferenceReasoningPart|1 is_redacted 8|2 text 9|3 signature 9?|4 redacted_data 9?|5 model_name 9?|6 lineage_tag 9?"];
      }
    };
    InferenceContentParts = class _InferenceContentParts extends __protoMessage3153 {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceContentParts().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceContentParts().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceContentParts().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceContentParts, a, b2);
      }
      static $() {
        return ["InferenceContentParts|1 parts #0*", InferenceContentPart];
      }
    };
    InferenceContentPart = class _InferenceContentPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.part = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceContentPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceContentPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceContentPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceContentPart, a, b2);
      }
      static $() {
        return ["InferenceContentPart|1 text #0 part|2 image #1 part|3 file #2 part", InferenceTextPart, InferenceImagePart, InferenceFilePart];
      }
    };
    InferenceTextPart = class _InferenceTextPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTextPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTextPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTextPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTextPart, a, b2);
      }
      static $() {
        return ["InferenceTextPart|1 text 9|2 provider_options #0?", InferenceProviderOptions];
      }
    };
    InferenceImagePart = class _InferenceImagePart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImagePart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImagePart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImagePart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImagePart, a, b2);
      }
      static $() {
        return ["InferenceImagePart|1 data 9|2 mime_type 9?|3 provider_options #0?", InferenceProviderOptions];
      }
    };
    InferenceFilePart = class _InferenceFilePart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.data = "";
        this.mediaType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceFilePart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceFilePart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceFilePart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceFilePart, a, b2);
      }
      static $() {
        return ["InferenceFilePart|1 data 9|2 media_type 9|3 filename 9?|4 provider_options #0?", InferenceProviderOptions];
      }
    };
    InferenceToolCall = class _InferenceToolCall extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolCall, a, b2);
      }
      static $() {
        return ["InferenceToolCall|1 tool_call_id 9|2 tool_name 9|3 args #0|4 raw_tool_call_args 9?", Struct];
      }
    };
    InferenceAgentTool = class _InferenceAgentTool extends __protoMessage3153 {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceAgentTool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceAgentTool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceAgentTool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceAgentTool, a, b2);
      }
      static $() {
        return ["InferenceAgentTool|1 name 9|2 description 9|3 parameters #0|4 custom_tool_format #1?", Struct, InferenceCustomToolFormat];
      }
    };
    InferenceCustomToolFormat = class _InferenceCustomToolFormat extends __protoMessage3153 {
      constructor(data) {
        super();
        this.type = "";
        this.definition = "";
        this.syntax = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCustomToolFormat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCustomToolFormat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCustomToolFormat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCustomToolFormat, a, b2);
      }
      static $() {
        return ["InferenceCustomToolFormat|1 type 9|2 definition 9|3 syntax 9"];
      }
    };
    InferenceNamedProviderDefinedTool = class _InferenceNamedProviderDefinedTool extends __protoMessage3153 {
      constructor(data) {
        super();
        this.name = "";
        this.id = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceNamedProviderDefinedTool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceNamedProviderDefinedTool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceNamedProviderDefinedTool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceNamedProviderDefinedTool, a, b2);
      }
      static $() {
        return ["InferenceNamedProviderDefinedTool|1 name 9|2 id 9|3 type 9|4 options #0", Struct];
      }
    };
    InferenceModelConfig = class _InferenceModelConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.stopSequences = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceModelConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceModelConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceModelConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceModelConfig, a, b2);
      }
      static $() {
        return ["InferenceModelConfig|1 max_tokens 5?|2 temperature 2?|3 top_p 2?|4 stop_sequences 9*|5 top_k 5?|6 chat_template_kwargs #0?|7 continue_final_message 8?", Struct];
      }
    };
    InferenceStreamResponse = class _InferenceStreamResponse extends __protoMessage3153 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamResponse, a, b2);
      }
      static $() {
        return ["InferenceStreamResponse|1 text_part #0 response|2 tool_call_part #1 response|3 usage #2 response|4 response_info #3 response|5 extended_usage #4 response|6 provider_metadata #5 response|7 invocation_id #6 response|8 error #7 response|9 thinking_part #8 response|10 image_descriptions #9 response|11 lineage_tags #10 response", InferenceTextStreamPart, InferenceToolCallStreamPart, InferenceUsageInfo, InferenceResponseInfo, InferenceExtendedUsageInfo, InferenceProviderMetadataInfo, InferenceInvocationIdInfo, InferenceStreamError, InferenceThinkingStreamPart, InferenceImageDescriptionsInfo, InferenceLineageTagsInfo];
      }
    };
    InferenceLineageTagsInfo = class _InferenceLineageTagsInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.tags = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceLineageTagsInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceLineageTagsInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceLineageTagsInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceLineageTagsInfo, a, b2);
      }
      static $() {
        return ["InferenceLineageTagsInfo|1 tags #0*", InferenceLineageTag];
      }
    };
    InferenceLineageTag = class _InferenceLineageTag extends __protoMessage3153 {
      constructor(data) {
        super();
        this.messageIndex = 0;
        this.tag = "";
        this.reasoningTags = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceLineageTag().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceLineageTag().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceLineageTag().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceLineageTag, a, b2);
      }
      static $() {
        return ["InferenceLineageTag|1 message_index 5|2 tag 9|3 reasoning_tags 9*"];
      }
    };
    InferenceImageDescriptionsInfo = class _InferenceImageDescriptionsInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.descriptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImageDescriptionsInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImageDescriptionsInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImageDescriptionsInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImageDescriptionsInfo, a, b2);
      }
      static $() {
        return ["InferenceImageDescriptionsInfo|1 descriptions #0*", InferenceImageDescription];
      }
    };
    InferenceImageDescription = class _InferenceImageDescription extends __protoMessage3153 {
      constructor(data) {
        super();
        this.messageIndex = 0;
        this.partIndex = 0;
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImageDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImageDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImageDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImageDescription, a, b2);
      }
      static $() {
        return ["InferenceImageDescription|1 message_index 5|2 part_index 5|3 exp_content_index 5?|4 description 9"];
      }
    };
    InferenceTextStreamPart = class _InferenceTextStreamPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTextStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTextStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTextStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTextStreamPart, a, b2);
      }
      static $() {
        return ["InferenceTextStreamPart|1 text 9|2 is_final 8"];
      }
    };
    InferenceThinkingStreamPart = class _InferenceThinkingStreamPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceThinkingStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceThinkingStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceThinkingStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceThinkingStreamPart, a, b2);
      }
      static $() {
        return ["InferenceThinkingStreamPart|1 text 9|2 signature 9?|3 is_final 8|4 is_already_summarized 8?|5 model_name 9?|6 redacted_data 9?"];
      }
    };
    InferenceToolCallStreamPart = class _InferenceToolCallStreamPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.args = "";
        this.isComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolCallStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolCallStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolCallStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolCallStreamPart, a, b2);
      }
      static $() {
        return ["InferenceToolCallStreamPart|1 tool_call_id 9|2 tool_name 9|3 args 9|4 is_complete 8|5 tool_index 5?|6 call_signature 9?"];
      }
    };
    InferenceUsageInfo = class _InferenceUsageInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.promptTokens = 0;
        this.completionTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceUsageInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceUsageInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceUsageInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceUsageInfo, a, b2);
      }
      static $() {
        return ["InferenceUsageInfo|1 prompt_tokens 5|2 completion_tokens 5|3 total_tokens 5?"];
      }
    };
    InferenceExtendedUsageInfo = class _InferenceExtendedUsageInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.inputTokens = 0;
        this.outputTokens = 0;
        this.cacheReadTokens = 0;
        this.cacheWriteTokens = 0;
        this.maxTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceExtendedUsageInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceExtendedUsageInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceExtendedUsageInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceExtendedUsageInfo, a, b2);
      }
      static $() {
        return ["InferenceExtendedUsageInfo|1 input_tokens 5|2 output_tokens 5|3 cache_read_tokens 5|4 cache_write_tokens 5|5 max_tokens 5|6 reasoning_tokens 5?"];
      }
    };
    InferenceResponseInfo = class _InferenceResponseInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.id = "";
        this.model = "";
        this.createdAt = protoInt64.zero;
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceResponseInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceResponseInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceResponseInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceResponseInfo, a, b2);
      }
      static $() {
        return ["InferenceResponseInfo|1 id 9|2 model 9|3 created_at 3|4 messages #0*|5 error_message 9?|6 inference_extra_data #1?|7 supports_self_summary 8?|8 early_compaction_context_token_threshold 5?|9 self_summary_flavor 9?", InferenceResponseMessage, InferenceExtraData];
      }
    };
    InferenceResponseMessage = class _InferenceResponseMessage extends __protoMessage3153 {
      constructor(data) {
        super();
        this.id = "";
        this.role = InferenceMessageRole.UNSPECIFIED;
        this.toolCalls = [];
        this.reasoningParts = [];
        this.assistantPartOrder = [];
        this.assistantTextParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceResponseMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceResponseMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceResponseMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceResponseMessage, a, b2);
      }
      static $() {
        return ["InferenceResponseMessage|1 id 9|2 role #0|3 content 9?|4 tool_calls #1*|5 tool_result #2?|6 reasoning_parts #3*|7 model_provider_message_id 9?|8 openai_phase 9?|9 openai_phase_null 8?|10 assistant_part_order #4*|11 assistant_text_parts 9*|12 anthropic_native_content 9?|13 lineage_tag 9?", InferenceMessageRole, InferenceToolCall, InferenceToolResultContent, InferenceReasoningPart, InferenceAssistantPartKind];
      }
    };
    InferenceToolResultContent = class _InferenceToolResultContent extends __protoMessage3153 {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolResultContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolResultContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolResultContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolResultContent, a, b2);
      }
      static $() {
        return ["InferenceToolResultContent|1 parts #0*", InferenceToolResultPart];
      }
    };
    InferenceToolResultPart = class _InferenceToolResultPart extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.isError = false;
        this.experimentalContent = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolResultPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolResultPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolResultPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolResultPart, a, b2);
      }
      static $() {
        return ["InferenceToolResultPart|1 tool_call_id 9|2 tool_name 9|3 result #0|4 is_error 8|5 experimental_content #1*|6 provider_options #2?|7 cursor_tool_call_is_error 8?", Value, InferenceContentPart, InferenceProviderOptions];
      }
    };
    InferenceExtraData = class _InferenceExtraData extends __protoMessage3153 {
      constructor(data) {
        super();
        this.tokenLogprobs = [];
        this.tokenIds = [];
        this.promptTokenIds = [];
        this.extraTokens = [];
        this.extraLogprobs = [];
        this.routingMatrix = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceExtraData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceExtraData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceExtraData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceExtraData, a, b2);
      }
      static $() {
        return ["InferenceExtraData|1 token_logprobs #0*|2 token_ids #1*|3 prompt_token_ids #1*|4 extra_tokens #1*|5 extra_logprobs #0*|6 routing_matrix #2*", InferenceTokenLogprobs, InferenceTokenIds, InferenceRoutingRow];
      }
    };
    InferenceTokenLogprobs = class _InferenceTokenLogprobs extends __protoMessage3153 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTokenLogprobs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTokenLogprobs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTokenLogprobs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTokenLogprobs, a, b2);
      }
      static $() {
        return ["InferenceTokenLogprobs|1 values 1*"];
      }
    };
    InferenceTokenIds = class _InferenceTokenIds extends __protoMessage3153 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTokenIds().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTokenIds().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTokenIds().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTokenIds, a, b2);
      }
      static $() {
        return ["InferenceTokenIds|1 values 3*"];
      }
    };
    InferenceRoutingRow = class _InferenceRoutingRow extends __protoMessage3153 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceRoutingRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceRoutingRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceRoutingRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceRoutingRow, a, b2);
      }
      static $() {
        return ["InferenceRoutingRow|1 values 9*"];
      }
    };
    InferenceProviderMetadataInfo = class _InferenceProviderMetadataInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceProviderMetadataInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceProviderMetadataInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceProviderMetadataInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceProviderMetadataInfo, a, b2);
      }
      static $() {
        return ["InferenceProviderMetadataInfo|1 metadata #0", Struct];
      }
    };
    InferenceInvocationIdInfo = class _InferenceInvocationIdInfo extends __protoMessage3153 {
      constructor(data) {
        super();
        this.invocationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceInvocationIdInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceInvocationIdInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceInvocationIdInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceInvocationIdInfo, a, b2);
      }
      static $() {
        return ["InferenceInvocationIdInfo|1 invocation_id 9"];
      }
    };
    InferenceStreamError = class _InferenceStreamError extends __protoMessage3153 {
      constructor(data) {
        super();
        this.message = "";
        this.code = "";
        this.isInputTokenLimitError = false;
        this.isOutputTokenLimitError = false;
        this.errorType = InferenceStreamErrorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamError, a, b2);
      }
      static $() {
        return ["InferenceStreamError|1 message 9|2 code 9|3 is_input_token_limit_error 8|4 is_output_token_limit_error 8|5 error_type #0", InferenceStreamErrorType];
      }
    };