RunInferenceSubagentModelPolicy = class _RunInferenceSubagentModelPolicy extends __protoMessage3153 {
      constructor(data) {
        super();
        this.slug = "";
        this.advertised = false;
        this.valid = false;
        this.blocked = false;
        this.requiresMaxMode = false;
        this.representativeCostDollars = 0;
        this.legacyAliases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSubagentModelPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSubagentModelPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSubagentModelPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSubagentModelPolicy, a, b2);
      }
      static $() {
        return ["RunInferenceSubagentModelPolicy|1 slug 9|2 advertised 8|3 valid 8|4 blocked 8|5 requires_max_mode 8|6 representative_cost_dollars 1|7 legacy_aliases 9*"];
      }
    };
    RunInferenceResolvedSubagentModelOverride = class _RunInferenceResolvedSubagentModelOverride extends __protoMessage3153 {
      constructor(data) {
        super();
        this.subagentType = "";
        this.kind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceResolvedSubagentModelOverride().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceResolvedSubagentModelOverride().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceResolvedSubagentModelOverride().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceResolvedSubagentModelOverride, a, b2);
      }
      static $() {
        return ["RunInferenceResolvedSubagentModelOverride|1 subagent_type 9|2 kind 9|3 model_id 9?"];
      }
    };
    RunInferenceAskQuestionConfig = class _RunInferenceAskQuestionConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.toolName = "";
        this.autoRejectFirst = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceAskQuestionConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceAskQuestionConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceAskQuestionConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceAskQuestionConfig, a, b2);
      }
      static $() {
        return ["RunInferenceAskQuestionConfig|1 tool_name 9|2 auto_reject_first 8"];
      }
    };
    RunInferenceAgentModeConfig = class _RunInferenceAgentModeConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.modeId = "";
        this.enableAskQuestionTool = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceAgentModeConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceAgentModeConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceAgentModeConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceAgentModeConfig, a, b2);
      }
      static $() {
        return ["RunInferenceAgentModeConfig|1 mode_id 9|2 enable_ask_question_tool 8|3 switch_mode_tool_config #0?", RunInferenceSwitchModeToolConfig];
      }
    };
    RunInferenceSwitchModeToolConfig = class _RunInferenceSwitchModeToolConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.targetModes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceSwitchModeToolConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceSwitchModeToolConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceSwitchModeToolConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceSwitchModeToolConfig, a, b2);
      }
      static $() {
        return ["RunInferenceSwitchModeToolConfig|1 target_modes 9*"];
      }
    };
    RunInferenceFlagValue = class _RunInferenceFlagValue extends __protoMessage3153 {
      constructor(data) {
        super();
        this.value = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceFlagValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceFlagValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceFlagValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceFlagValue, a, b2);
      }
      static $() {
        return ["RunInferenceFlagValue|1 bool_value 8 value|2 number_value 1 value|3 string_value 9 value"];
      }
    };
    RunInferenceLoopNudgeConfig = class _RunInferenceLoopNudgeConfig extends __protoMessage3153 {
      constructor(data) {
        super();
        this.minRepetitions = 0;
        this.minMessageLength = 0;
        this.injectReminder = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceLoopNudgeConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceLoopNudgeConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceLoopNudgeConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceLoopNudgeConfig, a, b2);
      }
      static $() {
        return ["RunInferenceLoopNudgeConfig|1 min_repetitions 5|2 min_message_length 5|3 inject_reminder 8"];
      }
    };
    RunInferenceInvocationResponse = class _RunInferenceInvocationResponse extends __protoMessage3153 {
      constructor(data) {
        super();
        this.invocationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceInvocationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceInvocationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceInvocationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceInvocationResponse, a, b2);
      }
      static $() {
        return ["RunInferenceInvocationResponse|1 invocation_id 9|2 response #0", InferenceStreamResponse];
      }
    };
    RunInferenceInvocationEnd = class _RunInferenceInvocationEnd extends __protoMessage3153 {
      constructor(data) {
        super();
        this.invocationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceInvocationEnd().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceInvocationEnd().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceInvocationEnd().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceInvocationEnd, a, b2);
      }
      static $() {
        return ["RunInferenceInvocationEnd|1 invocation_id 9|2 error #0?", RunInferenceInvocationError];
      }
    };
    RunInferenceInvocationError = class _RunInferenceInvocationError extends __protoMessage3153 {
      constructor(data) {
        super();
        this.code = 0;
        this.message = "";
        this.details = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceInvocationError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceInvocationError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceInvocationError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceInvocationError, a, b2);
      }
      static $() {
        return ["RunInferenceInvocationError|1 code 5|2 message 9|3 details #0*", RunInferenceErrorDetail];
      }
    };
    RunInferenceErrorDetail = class _RunInferenceErrorDetail extends __protoMessage3153 {
      constructor(data) {
        super();
        this.type = "";
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunInferenceErrorDetail().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunInferenceErrorDetail().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunInferenceErrorDetail().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunInferenceErrorDetail, a, b2);
      }
      static $() {
        return ["RunInferenceErrorDetail|1 type 9|2 value 12"];
      }
    };