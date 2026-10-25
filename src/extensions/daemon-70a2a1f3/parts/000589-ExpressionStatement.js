AgentHostSurfaceCloudSubagentAborted = class _AgentHostSurfaceCloudSubagentAborted extends __protoMessage3123 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceCloudSubagentAborted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceCloudSubagentAborted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceCloudSubagentAborted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceCloudSubagentAborted, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceCloudSubagentAborted|1 error 9?"];
      }
    };
    AgentHostSurfaceCloudSubagentFailed = class _AgentHostSurfaceCloudSubagentFailed extends __protoMessage3123 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceCloudSubagentFailed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceCloudSubagentFailed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceCloudSubagentFailed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceCloudSubagentFailed, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceCloudSubagentFailed|1 error 9"];
      }
    };
    AgentHostSurfaceCloudSubagentRunResult = class _AgentHostSurfaceCloudSubagentRunResult extends __protoMessage3123 {
      constructor(data) {
        super();
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceCloudSubagentRunResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceCloudSubagentRunResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceCloudSubagentRunResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceCloudSubagentRunResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceCloudSubagentRunResult|1 completed #0 outcome|2 background #1 outcome|3 aborted #2 outcome|4 failed #3 outcome", AgentHostSurfaceCloudSubagentCompleted, AgentHostSurfaceCloudSubagentBackground, AgentHostSurfaceCloudSubagentAborted, AgentHostSurfaceCloudSubagentFailed];
      }
    };
    AgentHostSurfaceCloudSubagentResult = class _AgentHostSurfaceCloudSubagentResult extends __protoMessage3123 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceCloudSubagentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceCloudSubagentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceCloudSubagentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceCloudSubagentResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceCloudSubagentResult|1 create_or_resume #0 result|2 run #1 result", AgentHostSurfaceCloudSubagentCreateOrResumeResult, AgentHostSurfaceCloudSubagentRunResult];
      }
    };
    AgentHostSurfaceSavedModelParametersRequest = class _AgentHostSurfaceSavedModelParametersRequest extends __protoMessage3123 {
      constructor(data) {
        super();
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceSavedModelParametersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceSavedModelParametersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceSavedModelParametersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceSavedModelParametersRequest, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceSavedModelParametersRequest|1 model_id 9|2 max_mode 8?|3 root_session_id 9?"];
      }
    };
    AgentHostSurfaceSavedModelParametersResult = class _AgentHostSurfaceSavedModelParametersResult extends __protoMessage3123 {
      constructor(data) {
        super();
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceSavedModelParametersResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceSavedModelParametersResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceSavedModelParametersResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceSavedModelParametersResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceSavedModelParametersResult|1 parameters #0*", RequestedModel_ModelParameterValue];
      }
    };
    AgentHostSurfaceRequiredGlobalCommandsRequest = class _AgentHostSurfaceRequiredGlobalCommandsRequest extends __protoMessage3123 {
      constructor(data) {
        super();
        this.subagentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceRequiredGlobalCommandsRequest, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceRequiredGlobalCommandsRequest|1 subagent_type 9|2 root_session_id 9?"];
      }
    };
    AgentHostSurfaceRequiredGlobalCommandsResult = class _AgentHostSurfaceRequiredGlobalCommandsResult extends __protoMessage3123 {
      constructor(data) {
        super();
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceRequiredGlobalCommandsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceRequiredGlobalCommandsResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceRequiredGlobalCommandsResult|1 commands #0*", AgentHostSurfaceGlobalCommand];
      }
    };
    AgentHostSurfaceFindSubagentRequest = class _AgentHostSurfaceFindSubagentRequest extends __protoMessage3123 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceFindSubagentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceFindSubagentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceFindSubagentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceFindSubagentRequest, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceFindSubagentRequest"];
      }
    };
    AgentHostSurfaceFindSubagentResult = class _AgentHostSurfaceFindSubagentResult extends __protoMessage3123 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceFindSubagentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceFindSubagentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceFindSubagentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceFindSubagentResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceFindSubagentResult"];
      }
    };
    AgentHostDurableSubagentInvocationRecord = class _AgentHostDurableSubagentInvocationRecord extends __protoMessage3123 {
      constructor(data) {
        super();
        this.parentSessionId = "";
        this.rootSessionId = "";
        this.parentToolCallId = "";
        this.childSessionId = "";
        this.kind = AgentHostDurableSubagentInvocationKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostDurableSubagentInvocationRecord().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostDurableSubagentInvocationRecord().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostDurableSubagentInvocationRecord().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostDurableSubagentInvocationRecord, a, b2);
      }
      static $() {
        return ["AgentHostDurableSubagentInvocationRecord|1 parent_session_id 9|2 root_session_id 9|3 parent_tool_call_id 9|4 child_session_id 9|5 kind #0|6 outcome #1", AgentHostDurableSubagentInvocationKind, AgentHostSurfaceCloudSubagentRunResult];
      }
    };
    AgentHostSurfaceGlobalCommand = class _AgentHostSurfaceGlobalCommand extends __protoMessage3123 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceGlobalCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceGlobalCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceGlobalCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceGlobalCommand, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceGlobalCommand|1 name 9|2 content 9"];
      }
    };
    AgentHostSurfaceRequestContextRequest = class _AgentHostSurfaceRequestContextRequest extends __protoMessage3123 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceRequestContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceRequestContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceRequestContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceRequestContextRequest, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceRequestContextRequest|1 args #0", RequestContextArgs];
      }
    };
    AgentHostSurfaceRequestContextResult = class _AgentHostSurfaceRequestContextResult extends __protoMessage3123 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSurfaceRequestContextResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSurfaceRequestContextResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSurfaceRequestContextResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSurfaceRequestContextResult, a, b2);
      }
      static $() {
        return ["AgentHostSurfaceRequestContextResult|1 request_context #0", RequestContext];
      }
    };