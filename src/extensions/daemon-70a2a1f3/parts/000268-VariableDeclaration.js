var init_smart_mode_classifier_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/smart_mode_classifier_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage91 = "agent.v1.";
    __protoMessage390 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage91;
      }
    };
    SmartModeClassifierDecision = enumType2(proto3, __protoPackage91, "SmartModeClassifierDecision", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"]], 1);
    SmartModeClassifierRuleEffect = enumType2(proto3, __protoPackage91, "SmartModeClassifierRuleEffect", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "ASK_FIRST"]], 1);
    SmartModeClassifierRuleSource = enumType2(proto3, __protoPackage91, "SmartModeClassifierRuleSource", [[0, "UNSPECIFIED"], [1, "CUSTOM_RULE"], [2, "TEAM_RULE"]], 1);
    SmartModeClassifierConversationMessage = class _SmartModeClassifierConversationMessage extends __protoMessage390 {
      constructor(data) {
        super();
        this.role = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierConversationMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierConversationMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierConversationMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierConversationMessage, a, b2);
      }
      static $() {
        return ["SmartModeClassifierConversationMessage|1 role 9|2 content 9|3 position 13?"];
      }
    };
    SmartModeClassifierArgs = class _SmartModeClassifierArgs extends __protoMessage390 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.conversationContext = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierArgs, a, b2);
      }
      static $() {
        return ["SmartModeClassifierArgs|1 tool_call_id 9|2 parent_conversation_id 9?|3 target #0|4 conversation_context #1*", SmartModeRiskTarget, SmartModeClassifierConversationMessage];
      }
    };
    SmartModeRiskTarget = class _SmartModeRiskTarget extends __protoMessage390 {
      constructor(data) {
        super();
        this.action = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeRiskTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeRiskTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeRiskTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeRiskTarget, a, b2);
      }
      static $() {
        return ["SmartModeRiskTarget|1 action 9|2 arguments #0", Struct];
      }
    };
    SmartModeClassifierResult = class _SmartModeClassifierResult extends __protoMessage390 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierResult, a, b2);
      }
      static $() {
        return ["SmartModeClassifierResult|1 success #0 result|2 error #1 result", SmartModeClassifierSuccess, SmartModeClassifierError];
      }
    };
    SmartModeClassifierSuccess = class _SmartModeClassifierSuccess extends __protoMessage390 {
      constructor(data) {
        super();
        this.decision = SmartModeClassifierDecision.UNSPECIFIED;
        this.appliedRules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierSuccess, a, b2);
      }
      static $() {
        return ["SmartModeClassifierSuccess|1 decision #0|2 block_reason 9?|3 proposed_allow_rule 9?|4 applied_rules #1*|5 proposed_allow_rule_replaces 9?", SmartModeClassifierDecision, SmartModeClassifierAppliedRule];
      }
    };
    SmartModeClassifierAppliedRule = class _SmartModeClassifierAppliedRule extends __protoMessage390 {
      constructor(data) {
        super();
        this.effect = SmartModeClassifierRuleEffect.UNSPECIFIED;
        this.text = "";
        this.source = SmartModeClassifierRuleSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierAppliedRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierAppliedRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierAppliedRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierAppliedRule, a, b2);
      }
      static $() {
        return ["SmartModeClassifierAppliedRule|1 effect #0|2 text 9|3 source #1", SmartModeClassifierRuleEffect, SmartModeClassifierRuleSource];
      }
    };
    SmartModeClassifierError = class _SmartModeClassifierError extends __protoMessage390 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeClassifierError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeClassifierError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeClassifierError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeClassifierError, a, b2);
      }
      static $() {
        return ["SmartModeClassifierError|1 error 9"];
      }
    };
  }
});
var __protoPackage92, __protoMessage391, CanvasDiagnosticsArgs, CanvasDiagnosticsResult, CanvasDiagnosticsSuccess, CanvasDiagnosticsError;
var init_canvas_diagnostics_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/canvas_diagnostics_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_diagnostics_exec_pb();
    init_compact();
    __protoPackage92 = "agent.v1.";
    __protoMessage391 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage92;
      }
    };
    CanvasDiagnosticsArgs = class _CanvasDiagnosticsArgs extends __protoMessage391 {
      constructor(data) {
        super();
        this.path = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasDiagnosticsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasDiagnosticsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasDiagnosticsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasDiagnosticsArgs, a, b2);
      }
      static $() {
        return ["CanvasDiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    };
    CanvasDiagnosticsResult = class _CanvasDiagnosticsResult extends __protoMessage391 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasDiagnosticsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasDiagnosticsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasDiagnosticsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasDiagnosticsResult, a, b2);
      }
      static $() {
        return ["CanvasDiagnosticsResult|1 success #0 result|2 error #1 result|3 canvas_id 9?|4 title 9?|5 save_state 9?|6 save_detail 9?", CanvasDiagnosticsSuccess, CanvasDiagnosticsError];
      }
    };
    CanvasDiagnosticsSuccess = class _CanvasDiagnosticsSuccess extends __protoMessage391 {
      constructor(data) {
        super();
        this.path = "";
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasDiagnosticsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasDiagnosticsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasDiagnosticsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasDiagnosticsSuccess, a, b2);
      }
      static $() {
        return ["CanvasDiagnosticsSuccess|1 path 9|2 diagnostics #0*", Diagnostic];
      }
    };
    CanvasDiagnosticsError = class _CanvasDiagnosticsError extends __protoMessage391 {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasDiagnosticsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasDiagnosticsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasDiagnosticsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasDiagnosticsError, a, b2);
      }
      static $() {
        return ["CanvasDiagnosticsError|1 path 9|2 error 9"];
      }
    };
  }
});
var __protoPackage93, __protoMessage392, ShellAllowlistPrecheckArgs, ShellAllowlistPrecheckResult;
var init_shell_allowlist_precheck_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/shell_allowlist_precheck_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_shell_exec_pb();
    init_compact();
    __protoPackage93 = "agent.v1.";
    __protoMessage392 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage93;
      }
    };
    ShellAllowlistPrecheckArgs = class _ShellAllowlistPrecheckArgs extends __protoMessage392 {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellAllowlistPrecheckArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellAllowlistPrecheckArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellAllowlistPrecheckArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellAllowlistPrecheckArgs, a, b2);
      }
      static $() {
        return ["ShellAllowlistPrecheckArgs|1 command 9|2 working_directory 9|3 parsing_result #0|4 classifier_result #1?|5 tool_call_id 9?", ShellCommandParsingResult, CommandClassifierResult];
      }
    };
    ShellAllowlistPrecheckResult = class _ShellAllowlistPrecheckResult extends __protoMessage392 {
      constructor(data) {
        super();
        this.allowlisted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellAllowlistPrecheckResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellAllowlistPrecheckResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellAllowlistPrecheckResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellAllowlistPrecheckResult, a, b2);
      }
      static $() {
        return ["ShellAllowlistPrecheckResult|1 allowlisted 8"];
      }
    };
  }
});
var __protoPackage94, __protoMessage393, McpAllowlistPrecheckArgs, McpAllowlistPrecheckResult;
var init_mcp_allowlist_precheck_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/mcp_allowlist_precheck_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage94 = "agent.v1.";
    __protoMessage393 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage94;
      }
    };
    McpAllowlistPrecheckArgs = class _McpAllowlistPrecheckArgs extends __protoMessage393 {
      constructor(data) {
        super();
        this.providerIdentifier = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistPrecheckArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistPrecheckArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistPrecheckArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistPrecheckArgs, a, b2);
      }
      static $() {
        return ["McpAllowlistPrecheckArgs|1 provider_identifier 9|2 tool_name 9|3 tool_call_id 9?|4 annotations_json 9?"];
      }
    };
    McpAllowlistPrecheckResult = class _McpAllowlistPrecheckResult extends __protoMessage393 {
      constructor(data) {
        super();
        this.allowlisted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAllowlistPrecheckResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAllowlistPrecheckResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAllowlistPrecheckResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistPrecheckResult, a, b2);
      }
      static $() {
        return ["McpAllowlistPrecheckResult|1 allowlisted 8"];
      }
    };
  }
});
var __protoPackage95, __protoMessage394, WebFetchAllowlistPrecheckArgs, WebFetchAllowlistPrecheckResult;
var init_web_fetch_allowlist_precheck_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/web_fetch_allowlist_precheck_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage95 = "agent.v1.";
    __protoMessage394 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage95;
      }
    };
    WebFetchAllowlistPrecheckArgs = class _WebFetchAllowlistPrecheckArgs extends __protoMessage394 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchAllowlistPrecheckArgs, a, b2);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckArgs|1 url 9|2 tool_call_id 9?"];
      }
    };
    WebFetchAllowlistPrecheckResult = class _WebFetchAllowlistPrecheckResult extends __protoMessage394 {
      constructor(data) {
        super();
        this.allowlisted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchAllowlistPrecheckResult, a, b2);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckResult|1 allowlisted 8"];
      }
    };
  }
});
var __protoPackage96, __protoMessage395, PiReadExecArgs, PiReadExecResult, PiReadExecSuccess, PiReadExecError;
var init_pi_read_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_read_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage96 = "agent.v1.";
    __protoMessage395 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage96;
      }
    };
    PiReadExecArgs = class _PiReadExecArgs extends __protoMessage395 {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadExecArgs, a, b2);
      }
      static $() {
        return ["PiReadExecArgs|1 path 9|2 offset 5?|3 limit 5?"];
      }
    };
    PiReadExecResult = class _PiReadExecResult extends __protoMessage395 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadExecResult, a, b2);
      }
      static $() {
        return ["PiReadExecResult|1 success #0 result|2 error #1 result", PiReadExecSuccess, PiReadExecError];
      }
    };
    PiReadExecSuccess = class _PiReadExecSuccess extends __protoMessage395 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadExecSuccess, a, b2);
      }
      static $() {
        return ["PiReadExecSuccess|1 output 9|2 truncation #0?", PiTruncation];
      }
    };
    PiReadExecError = class _PiReadExecError extends __protoMessage395 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiReadExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiReadExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiReadExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiReadExecError, a, b2);
      }
      static $() {
        return ["PiReadExecError|1 error 9"];
      }
    };
  }
});
var __protoPackage97, __protoMessage396, PiBashExecArgs, PiBashExecResult, PiBashExecSuccess, PiBashExecError;
var init_pi_bash_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_bash_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_common_pb();
    init_compact();
    __protoPackage97 = "agent.v1.";
    __protoMessage396 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage97;
      }
    };
    PiBashExecArgs = class _PiBashExecArgs extends __protoMessage396 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashExecArgs, a, b2);
      }
      static $() {
        return ["PiBashExecArgs|1 command 9|2 timeout 1?"];
      }
    };
    PiBashExecResult = class _PiBashExecResult extends __protoMessage396 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashExecResult, a, b2);
      }
      static $() {
        return ["PiBashExecResult|1 success #0 result|2 error #1 result", PiBashExecSuccess, PiBashExecError];
      }
    };
    PiBashExecSuccess = class _PiBashExecSuccess extends __protoMessage396 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashExecSuccess, a, b2);
      }
      static $() {
        return ["PiBashExecSuccess|1 output 9|2 truncation #0?|3 full_output_path 9?", PiTruncation];
      }
    };
    PiBashExecError = class _PiBashExecError extends __protoMessage396 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashExecError, a, b2);
      }
      static $() {
        return ["PiBashExecError|1 error 9|2 truncation #0?|3 full_output_path 9?", PiTruncation];
      }
    };
  }
});
var __protoPackage98, __protoMessage397, PiEditExecArgs, PiEditExecResult, PiEditExecSuccess, PiEditExecError, PiEditExecRejected;
var init_pi_edit_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_edit_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_pi_edit_tool_pb();
    init_compact();
    __protoPackage98 = "agent.v1.";
    __protoMessage397 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage98;
      }
    };
    PiEditExecArgs = class _PiEditExecArgs extends __protoMessage397 {
      constructor(data) {
        super();
        this.path = "";
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditExecArgs, a, b2);
      }
      static $() {
        return ["PiEditExecArgs|1 path 9|2 edits #0*", PiEditReplacement];
      }
    };
    PiEditExecResult = class _PiEditExecResult extends __protoMessage397 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditExecResult, a, b2);
      }
      static $() {
        return ["PiEditExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", PiEditExecSuccess, PiEditExecError, PiEditExecRejected];
      }
    };
    PiEditExecSuccess = class _PiEditExecSuccess extends __protoMessage397 {
      constructor(data) {
        super();
        this.output = "";
        this.diff = "";
        this.patch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditExecSuccess, a, b2);
      }
      static $() {
        return ["PiEditExecSuccess|1 output 9|2 diff 9|3 patch 9|4 first_changed_line 13?"];
      }
    };
    PiEditExecError = class _PiEditExecError extends __protoMessage397 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditExecError, a, b2);
      }
      static $() {
        return ["PiEditExecError|1 error 9"];
      }
    };
    PiEditExecRejected = class _PiEditExecRejected extends __protoMessage397 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiEditExecRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiEditExecRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiEditExecRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiEditExecRejected, a, b2);
      }
      static $() {
        return ["PiEditExecRejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage99, __protoMessage398, PiWriteExecArgs, PiWriteExecResult, PiWriteExecSuccess, PiWriteExecError, PiWriteExecRejected;
var init_pi_write_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/pi_write_exec_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage99 = "agent.v1.";
    __protoMessage398 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage99;
      }
    };
    PiWriteExecArgs = class _PiWriteExecArgs extends __protoMessage398 {
      constructor(data) {
        super();
        this.path = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteExecArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteExecArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteExecArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteExecArgs, a, b2);
      }
      static $() {
        return ["PiWriteExecArgs|1 path 9|2 content 9"];
      }
    };
    PiWriteExecResult = class _PiWriteExecResult extends __protoMessage398 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteExecResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteExecResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteExecResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteExecResult, a, b2);
      }
      static $() {
        return ["PiWriteExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", PiWriteExecSuccess, PiWriteExecError, PiWriteExecRejected];
      }
    };
    PiWriteExecSuccess = class _PiWriteExecSuccess extends __protoMessage398 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteExecSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteExecSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteExecSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteExecSuccess, a, b2);
      }
      static $() {
        return ["PiWriteExecSuccess|1 output 9"];
      }
    };
    PiWriteExecError = class _PiWriteExecError extends __protoMessage398 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteExecError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteExecError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteExecError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteExecError, a, b2);
      }
      static $() {
        return ["PiWriteExecError|1 error 9"];
      }
    };
    PiWriteExecRejected = class _PiWriteExecRejected extends __protoMessage398 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteExecRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteExecRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteExecRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteExecRejected, a, b2);
      }
      static $() {
        return ["PiWriteExecRejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage100, __protoMessage399, PiGrepExecArgs, PiGrepExecResult, PiGrepExecSuccess, PiGrepExecError;