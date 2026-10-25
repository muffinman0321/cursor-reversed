var init_reflect_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/reflect_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage41 = "agent.v1.";
    __protoMessage341 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage41;
      }
    };
    ReflectArgs = class _ReflectArgs extends __protoMessage341 {
      constructor(data) {
        super();
        this.unexpectedActionOutcomes = "";
        this.relevantInstructions = "";
        this.scenarioAnalysis = "";
        this.criticalSynthesis = "";
        this.nextSteps = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectArgs, a, b2);
      }
      static $() {
        return ["ReflectArgs|1 unexpected_action_outcomes 9|2 relevant_instructions 9|3 scenario_analysis 9|4 critical_synthesis 9|5 next_steps 9|6 tool_call_id 9"];
      }
    };
    ReflectResult = class _ReflectResult extends __protoMessage341 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectResult, a, b2);
      }
      static $() {
        return ["ReflectResult|1 success #0 result|2 error #1 result", ReflectSuccess, ReflectError];
      }
    };
    ReflectSuccess = class _ReflectSuccess extends __protoMessage341 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectSuccess, a, b2);
      }
      static $() {
        return ["ReflectSuccess"];
      }
    };
    ReflectError = class _ReflectError extends __protoMessage341 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectError, a, b2);
      }
      static $() {
        return ["ReflectError|1 error 9"];
      }
    };
    ReflectToolCall = class _ReflectToolCall extends __protoMessage341 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectToolCall, a, b2);
      }
      static $() {
        return ["ReflectToolCall|1 args #0|2 result #1", ReflectArgs, ReflectResult];
      }
    };
  }
});
var __protoPackage42, __protoMessage342, SetupVmEnvironmentArgs, SetupVmEnvironmentResult, SetupVmEnvironmentSuccess, SetupVmEnvironmentToolCall;
var init_setup_vm_environment_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/setup_vm_environment_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage42 = "agent.v1.";
    __protoMessage342 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage42;
      }
    };
    SetupVmEnvironmentArgs = class _SetupVmEnvironmentArgs extends __protoMessage342 {
      constructor(data) {
        super();
        this.installCommand = "";
        this.startCommand = "";
        this.dockerfileContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentArgs, a, b2);
      }
      static $() {
        return ["SetupVmEnvironmentArgs|2 install_command 9|3 start_command 9|4 dockerfile_contents 9"];
      }
    };
    SetupVmEnvironmentResult = class _SetupVmEnvironmentResult extends __protoMessage342 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentResult, a, b2);
      }
      static $() {
        return ["SetupVmEnvironmentResult|1 success #0 result", SetupVmEnvironmentSuccess];
      }
    };
    SetupVmEnvironmentSuccess = class _SetupVmEnvironmentSuccess extends __protoMessage342 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentSuccess, a, b2);
      }
      static $() {
        return ["SetupVmEnvironmentSuccess"];
      }
    };
    SetupVmEnvironmentToolCall = class _SetupVmEnvironmentToolCall extends __protoMessage342 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentToolCall, a, b2);
      }
      static $() {
        return ["SetupVmEnvironmentToolCall|1 args #0|2 result #1", SetupVmEnvironmentArgs, SetupVmEnvironmentResult];
      }
    };
  }
});
var __protoPackage43, __protoMessage343, StartGrindExecutionArgs, StartGrindExecutionResult, StartGrindExecutionSuccess, StartGrindExecutionError, StartGrindExecutionToolCall;
var init_start_grind_execution_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/start_grind_execution_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage43 = "agent.v1.";
    __protoMessage343 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage43;
      }
    };
    StartGrindExecutionArgs = class _StartGrindExecutionArgs extends __protoMessage343 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionArgs, a, b2);
      }
      static $() {
        return ["StartGrindExecutionArgs|1 explanation 9?|2 tool_call_id 9"];
      }
    };
    StartGrindExecutionResult = class _StartGrindExecutionResult extends __protoMessage343 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionResult, a, b2);
      }
      static $() {
        return ["StartGrindExecutionResult|1 success #0 result|2 error #1 result", StartGrindExecutionSuccess, StartGrindExecutionError];
      }
    };
    StartGrindExecutionSuccess = class _StartGrindExecutionSuccess extends __protoMessage343 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionSuccess, a, b2);
      }
      static $() {
        return ["StartGrindExecutionSuccess"];
      }
    };
    StartGrindExecutionError = class _StartGrindExecutionError extends __protoMessage343 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionError, a, b2);
      }
      static $() {
        return ["StartGrindExecutionError|1 error 9"];
      }
    };
    StartGrindExecutionToolCall = class _StartGrindExecutionToolCall extends __protoMessage343 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionToolCall, a, b2);
      }
      static $() {
        return ["StartGrindExecutionToolCall|1 args #0|2 result #1", StartGrindExecutionArgs, StartGrindExecutionResult];
      }
    };
  }
});
var __protoPackage44, __protoMessage344, StartGrindPlanningArgs, StartGrindPlanningResult, StartGrindPlanningSuccess, StartGrindPlanningError, StartGrindPlanningToolCall;
var init_start_grind_planning_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/start_grind_planning_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage44 = "agent.v1.";
    __protoMessage344 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage44;
      }
    };
    StartGrindPlanningArgs = class _StartGrindPlanningArgs extends __protoMessage344 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningArgs, a, b2);
      }
      static $() {
        return ["StartGrindPlanningArgs|1 explanation 9?|2 tool_call_id 9"];
      }
    };
    StartGrindPlanningResult = class _StartGrindPlanningResult extends __protoMessage344 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningResult, a, b2);
      }
      static $() {
        return ["StartGrindPlanningResult|1 success #0 result|2 error #1 result", StartGrindPlanningSuccess, StartGrindPlanningError];
      }
    };
    StartGrindPlanningSuccess = class _StartGrindPlanningSuccess extends __protoMessage344 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningSuccess, a, b2);
      }
      static $() {
        return ["StartGrindPlanningSuccess"];
      }
    };
    StartGrindPlanningError = class _StartGrindPlanningError extends __protoMessage344 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningError, a, b2);
      }
      static $() {
        return ["StartGrindPlanningError|1 error 9"];
      }
    };
    StartGrindPlanningToolCall = class _StartGrindPlanningToolCall extends __protoMessage344 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningToolCall, a, b2);
      }
      static $() {
        return ["StartGrindPlanningToolCall|1 args #0|2 result #1", StartGrindPlanningArgs, StartGrindPlanningResult];
      }
    };
  }
});
var __protoPackage45, __protoMessage345, WebFetchArgs, WebFetchResult, WebFetchSuccess, WebFetchError, WebFetchRejected, WebFetchToolCall, WebFetchRequestQuery, WebFetchRequestResponse, WebFetchRequestResponse_Approved, WebFetchRequestResponse_Rejected;
var init_web_fetch_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/web_fetch_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_utils_pb();
    init_compact();
    __protoPackage45 = "agent.v1.";
    __protoMessage345 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage45;
      }
    };
    WebFetchArgs = class _WebFetchArgs extends __protoMessage345 {
      constructor(data) {
        super();
        this.url = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchArgs, a, b2);
      }
      static $() {
        return ["WebFetchArgs|1 url 9|2 tool_call_id 9"];
      }
    };
    WebFetchResult = class _WebFetchResult extends __protoMessage345 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchResult, a, b2);
      }
      static $() {
        return ["WebFetchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", WebFetchSuccess, WebFetchError, WebFetchRejected];
      }
    };
    WebFetchSuccess = class _WebFetchSuccess extends __protoMessage345 {
      constructor(data) {
        super();
        this.url = "";
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchSuccess, a, b2);
      }
      static $() {
        return ["WebFetchSuccess|1 url 9|2 markdown 9|3 output_location #0?", OutputLocation];
      }
    };
    WebFetchError = class _WebFetchError extends __protoMessage345 {
      constructor(data) {
        super();
        this.url = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchError, a, b2);
      }
      static $() {
        return ["WebFetchError|1 url 9|2 error 9"];
      }
    };
    WebFetchRejected = class _WebFetchRejected extends __protoMessage345 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRejected, a, b2);
      }
      static $() {
        return ["WebFetchRejected|1 reason 9"];
      }
    };
    WebFetchToolCall = class _WebFetchToolCall extends __protoMessage345 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchToolCall, a, b2);
      }
      static $() {
        return ["WebFetchToolCall|1 args #0|2 result #1", WebFetchArgs, WebFetchResult];
      }
    };
    WebFetchRequestQuery = class _WebFetchRequestQuery extends __protoMessage345 {
      constructor(data) {
        super();
        this.skipApproval = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestQuery, a, b2);
      }
      static $() {
        return ["WebFetchRequestQuery|1 args #0|2 skip_approval 8|3 smart_mode_approval #1", WebFetchArgs, SmartModeApproval];
      }
    };
    WebFetchRequestResponse = class _WebFetchRequestResponse extends __protoMessage345 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse, a, b2);
      }
      static $() {
        return ["WebFetchRequestResponse|1 approved #0 result|2 rejected #1 result", WebFetchRequestResponse_Approved, WebFetchRequestResponse_Rejected];
      }
    };
    WebFetchRequestResponse_Approved = class _WebFetchRequestResponse_Approved extends __protoMessage345 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["WebFetchRequestResponse.Approved"];
      }
    };
    WebFetchRequestResponse_Rejected = class _WebFetchRequestResponse_Rejected extends __protoMessage345 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["WebFetchRequestResponse.Rejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage46, __protoMessage346, BugfixVerdict, BugfixResultItem, ReportBugfixResultsArgs, ReportBugfixResultsSuccess, ReportBugfixResultsError, ReportBugfixResultsResult, ReportBugfixResultsToolCall;
var init_report_bugfix_results_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/report_bugfix_results_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage46 = "agent.v1.";
    __protoMessage346 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage46;
      }
    };
    BugfixVerdict = enumType2(proto3, __protoPackage46, "BugfixVerdict", [[0, "UNSPECIFIED"], [1, "FIXED"], [2, "FALSE_POSITIVE"], [3, "COULD_NOT_FIX"], [4, "RESOLVED_BY_OTHER_FIX"]], 1);
    BugfixResultItem = class _BugfixResultItem extends __protoMessage346 {
      constructor(data) {
        super();
        this.bugId = "";
        this.bugTitle = "";
        this.verdict = BugfixVerdict.UNSPECIFIED;
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugfixResultItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugfixResultItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugfixResultItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugfixResultItem, a, b2);
      }
      static $() {
        return ["BugfixResultItem|1 bug_id 9|2 bug_title 9|3 verdict #0|4 explanation 9|5 severity 9?", BugfixVerdict];
      }
    };
    ReportBugfixResultsArgs = class _ReportBugfixResultsArgs extends __protoMessage346 {
      constructor(data) {
        super();
        this.summary = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsArgs, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsArgs|1 summary 9|2 results #0*", BugfixResultItem];
      }
    };
    ReportBugfixResultsSuccess = class _ReportBugfixResultsSuccess extends __protoMessage346 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsSuccess, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsSuccess|1 results #0*", BugfixResultItem];
      }
    };
    ReportBugfixResultsError = class _ReportBugfixResultsError extends __protoMessage346 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsError, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsError|1 error 9"];
      }
    };
    ReportBugfixResultsResult = class _ReportBugfixResultsResult extends __protoMessage346 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsResult, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsResult|1 success #0 result|2 error #1 result", ReportBugfixResultsSuccess, ReportBugfixResultsError];
      }
    };
    ReportBugfixResultsToolCall = class _ReportBugfixResultsToolCall extends __protoMessage346 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsToolCall, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsToolCall|1 args #0|2 result #1", ReportBugfixResultsArgs, ReportBugfixResultsResult];
      }
    };
  }
});
var __protoPackage47, __protoMessage347, AiAttributionArgs, AiAttributionResult, AiAttributionSuccess, AiAttributionError, AiAttributionToolCall;