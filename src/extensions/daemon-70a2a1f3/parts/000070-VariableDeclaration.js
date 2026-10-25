var init_blame_by_file_path_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/blame_by_file_path_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage51 = "agent.v1.";
    __protoMessage351 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage51;
      }
    };
    BlameByFilePathArgs = class _BlameByFilePathArgs extends __protoMessage351 {
      constructor(data) {
        super();
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathArgs, a, b2);
      }
      static $() {
        return ["BlameByFilePathArgs|1 file_path 9|2 start_line 5?|3 end_line 5?"];
      }
    };
    BlameByFilePathSuccess = class _BlameByFilePathSuccess extends __protoMessage351 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathSuccess, a, b2);
      }
      static $() {
        return ["BlameByFilePathSuccess|1 content 9"];
      }
    };
    BlameByFilePathError = class _BlameByFilePathError extends __protoMessage351 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathError, a, b2);
      }
      static $() {
        return ["BlameByFilePathError|1 error_message 9"];
      }
    };
    BlameByFilePathResult = class _BlameByFilePathResult extends __protoMessage351 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathResult, a, b2);
      }
      static $() {
        return ["BlameByFilePathResult|1 success #0 result|2 error #1 result", BlameByFilePathSuccess, BlameByFilePathError];
      }
    };
    BlameByFilePathToolCall = class _BlameByFilePathToolCall extends __protoMessage351 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathToolCall, a, b2);
      }
      static $() {
        return ["BlameByFilePathToolCall|1 args #0|2 result #1", BlameByFilePathArgs, BlameByFilePathResult];
      }
    };
  }
});
var __protoPackage52, __protoMessage352, GetMcpToolsArgs, GetMcpToolsAgentResult, GetMcpToolsSuccess, GetMcpToolsError, GetMcpToolsToolCall;
var init_get_mcp_tools_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/get_mcp_tools_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage52 = "agent.v1.";
    __protoMessage352 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage52;
      }
    };
    GetMcpToolsArgs = class _GetMcpToolsArgs extends __protoMessage352 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsArgs, a, b2);
      }
      static $() {
        return ["GetMcpToolsArgs|1 server 9?|2 tool_name 9?|3 pattern 9?|4 tool_call_id 9"];
      }
    };
    GetMcpToolsAgentResult = class _GetMcpToolsAgentResult extends __protoMessage352 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsAgentResult, a, b2);
      }
      static $() {
        return ["GetMcpToolsAgentResult|1 success #0 result|2 error #1 result", GetMcpToolsSuccess, GetMcpToolsError];
      }
    };
    GetMcpToolsSuccess = class _GetMcpToolsSuccess extends __protoMessage352 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsSuccess, a, b2);
      }
      static $() {
        return ["GetMcpToolsSuccess|1 content 9|2 output_file_path 9?"];
      }
    };
    GetMcpToolsError = class _GetMcpToolsError extends __protoMessage352 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsError, a, b2);
      }
      static $() {
        return ["GetMcpToolsError|1 error 9"];
      }
    };
    GetMcpToolsToolCall = class _GetMcpToolsToolCall extends __protoMessage352 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsToolCall, a, b2);
      }
      static $() {
        return ["GetMcpToolsToolCall|1 args #0|2 result #1", GetMcpToolsArgs, GetMcpToolsAgentResult];
      }
    };
  }
});
var __protoPackage53, __protoMessage353, ReportBugArgs, ReportBugSuccess, ReportBugError, ReportBugResult, ReportBugToolCall;
var init_report_bug_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/report_bug_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage53 = "agent.v1.";
    __protoMessage353 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage53;
      }
    };
    ReportBugArgs = class _ReportBugArgs extends __protoMessage353 {
      constructor(data) {
        super();
        this.title = "";
        this.file = "";
        this.startLine = 0;
        this.endLine = 0;
        this.description = "";
        this.severity = "";
        this.category = "";
        this.rationale = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugArgs, a, b2);
      }
      static $() {
        return ["ReportBugArgs|1 title 9|2 file 9|3 start_line 5|4 end_line 5|5 description 9|6 severity 9|7 category 9|8 rationale 9"];
      }
    };
    ReportBugSuccess = class _ReportBugSuccess extends __protoMessage353 {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugSuccess, a, b2);
      }
      static $() {
        return ["ReportBugSuccess|1 output 9"];
      }
    };
    ReportBugError = class _ReportBugError extends __protoMessage353 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugError, a, b2);
      }
      static $() {
        return ["ReportBugError|1 error_message 9"];
      }
    };
    ReportBugResult = class _ReportBugResult extends __protoMessage353 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugResult, a, b2);
      }
      static $() {
        return ["ReportBugResult|1 success #0 result|2 error #1 result", ReportBugSuccess, ReportBugError];
      }
    };
    ReportBugToolCall = class _ReportBugToolCall extends __protoMessage353 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugToolCall, a, b2);
      }
      static $() {
        return ["ReportBugToolCall|1 args #0|2 result #1", ReportBugArgs, ReportBugResult];
      }
    };
  }
});
var __protoPackage54, __protoMessage354, CommunicateUpdateArgs, CommunicateUpdateSuccess, CommunicateUpdateError, CommunicateUpdateResult, CommunicateUpdateToolCall;
var init_communicate_update_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/communicate_update_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage54 = "agent.v1.";
    __protoMessage354 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage54;
      }
    };
    CommunicateUpdateArgs = class _CommunicateUpdateArgs extends __protoMessage354 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateArgs, a, b2);
      }
      static $() {
        return ["CommunicateUpdateArgs|1 current_step 9?|3 final_summary 9?|4 completed_subtitle 9?"];
      }
    };
    CommunicateUpdateSuccess = class _CommunicateUpdateSuccess extends __protoMessage354 {
      constructor(data) {
        super();
        this.currentStep = "";
        this.messageIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateSuccess, a, b2);
      }
      static $() {
        return ["CommunicateUpdateSuccess|1 current_step 9|3 message_index 13"];
      }
    };
    CommunicateUpdateError = class _CommunicateUpdateError extends __protoMessage354 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateError, a, b2);
      }
      static $() {
        return ["CommunicateUpdateError|1 error 9"];
      }
    };
    CommunicateUpdateResult = class _CommunicateUpdateResult extends __protoMessage354 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateResult, a, b2);
      }
      static $() {
        return ["CommunicateUpdateResult|1 success #0 result|2 error #1 result", CommunicateUpdateSuccess, CommunicateUpdateError];
      }
    };
    CommunicateUpdateToolCall = class _CommunicateUpdateToolCall extends __protoMessage354 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateToolCall, a, b2);
      }
      static $() {
        return ["CommunicateUpdateToolCall|1 args #0|2 result #1", CommunicateUpdateArgs, CommunicateUpdateResult];
      }
    };
  }
});
var __protoPackage55, __protoMessage355, SendFinalSummaryArgs, SendFinalSummarySuccess, SendFinalSummaryError, SendFinalSummaryResult, SendFinalSummaryToolCall;
var init_send_final_summary_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/send_final_summary_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage55 = "agent.v1.";
    __protoMessage355 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage55;
      }
    };
    SendFinalSummaryArgs = class _SendFinalSummaryArgs extends __protoMessage355 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryArgs, a, b2);
      }
      static $() {
        return ["SendFinalSummaryArgs|1 final_summary 9?"];
      }
    };
    SendFinalSummarySuccess = class _SendFinalSummarySuccess extends __protoMessage355 {
      constructor(data) {
        super();
        this.finalSummary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummarySuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummarySuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummarySuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummarySuccess, a, b2);
      }
      static $() {
        return ["SendFinalSummarySuccess|1 final_summary 9"];
      }
    };
    SendFinalSummaryError = class _SendFinalSummaryError extends __protoMessage355 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryError, a, b2);
      }
      static $() {
        return ["SendFinalSummaryError|1 error 9"];
      }
    };
    SendFinalSummaryResult = class _SendFinalSummaryResult extends __protoMessage355 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryResult, a, b2);
      }
      static $() {
        return ["SendFinalSummaryResult|1 success #0 result|2 error #1 result", SendFinalSummarySuccess, SendFinalSummaryError];
      }
    };
    SendFinalSummaryToolCall = class _SendFinalSummaryToolCall extends __protoMessage355 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryToolCall, a, b2);
      }
      static $() {
        return ["SendFinalSummaryToolCall|1 args #0|2 result #1", SendFinalSummaryArgs, SendFinalSummaryResult];
      }
    };
  }
});
var __protoPackage56, __protoMessage356, ReplaceEnvMode, RepoCheckoutRefOverride, ReplaceEnvConfig, ReplaceEnvArgs, ReplaceEnvSuccess, ReplaceEnvFailure, ReplaceEnvResult, ReplaceEnvToolCall, ReplaceEnvToolCallDelta;
var init_replace_env_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/replace_env_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage56 = "agent.v1.";
    __protoMessage356 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage56;
      }
    };
    ReplaceEnvMode = enumType2(proto3, __protoPackage56, "ReplaceEnvMode", [[0, "UNSPECIFIED"], [1, "CUSTOM"], [2, "CLEAN_SLATE"], [3, "DEFAULT"]], 1);
    RepoCheckoutRefOverride = class _RepoCheckoutRefOverride extends __protoMessage356 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.ref = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoCheckoutRefOverride().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoCheckoutRefOverride().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoCheckoutRefOverride().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoCheckoutRefOverride, a, b2);
      }
      static $() {
        return ["RepoCheckoutRefOverride|1 repo_url 9|2 ref 9"];
      }
    };
    ReplaceEnvConfig = class _ReplaceEnvConfig extends __protoMessage356 {
      constructor(data) {
        super();
        this.installScript = "";
        this.dockerfileContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvConfig, a, b2);
      }
      static $() {
        return ["ReplaceEnvConfig|1 install_script 9|2 dockerfile_contents 9"];
      }
    };
    ReplaceEnvArgs = class _ReplaceEnvArgs extends __protoMessage356 {
      constructor(data) {
        super();
        this.mode = ReplaceEnvMode.UNSPECIFIED;
        this.checkoutRefOverrides = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvArgs, a, b2);
      }
      static $() {
        return ["ReplaceEnvArgs|1 config #0|2 mode #1|3 checkout_ref_overrides #2*", ReplaceEnvConfig, ReplaceEnvMode, RepoCheckoutRefOverride];
      }
    };
    ReplaceEnvSuccess = class _ReplaceEnvSuccess extends __protoMessage356 {
      constructor(data) {
        super();
        this.setupLogs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvSuccess, a, b2);
      }
      static $() {
        return ["ReplaceEnvSuccess|1 setup_logs 9"];
      }
    };
    ReplaceEnvFailure = class _ReplaceEnvFailure extends __protoMessage356 {
      constructor(data) {
        super();
        this.errorMessage = "";
        this.setupLogs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvFailure, a, b2);
      }
      static $() {
        return ["ReplaceEnvFailure|1 error_message 9|2 setup_logs 9"];
      }
    };
    ReplaceEnvResult = class _ReplaceEnvResult extends __protoMessage356 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvResult, a, b2);
      }
      static $() {
        return ["ReplaceEnvResult|1 success #0 result|2 failure #1 result", ReplaceEnvSuccess, ReplaceEnvFailure];
      }
    };
    ReplaceEnvToolCall = class _ReplaceEnvToolCall extends __protoMessage356 {
      constructor(data) {
        super();
        this.associatedPodKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvToolCall, a, b2);
      }
      static $() {
        return ["ReplaceEnvToolCall|1 args #0|2 result #1|3 associated_pod_key 9", ReplaceEnvArgs, ReplaceEnvResult];
      }
    };
    ReplaceEnvToolCallDelta = class _ReplaceEnvToolCallDelta extends __protoMessage356 {
      constructor(data) {
        super();
        this.associatedPodKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceEnvToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceEnvToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceEnvToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceEnvToolCallDelta, a, b2);
      }
      static $() {
        return ["ReplaceEnvToolCallDelta|1 associated_pod_key 9"];
      }
    };
  }
});
var __protoPackage57, __protoMessage357, EditPrLabelsArgs, EditPrLabelsResult, EditPrLabelsSuccess, EditPrLabelsError, EditPrLabelsToolCall;
var init_edit_pr_labels_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/edit_pr_labels_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage57 = "agent.v1.";
    __protoMessage357 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage57;
      }
    };
    EditPrLabelsArgs = class _EditPrLabelsArgs extends __protoMessage357 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.prUrl = "";
        this.addLabels = [];
        this.removeLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditPrLabelsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditPrLabelsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditPrLabelsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPrLabelsArgs, a, b2);
      }
      static $() {
        return ["EditPrLabelsArgs|1 tool_call_id 9|2 pr_url 9|4 add_labels 9*|5 remove_labels 9*"];
      }
    };
    EditPrLabelsResult = class _EditPrLabelsResult extends __protoMessage357 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditPrLabelsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditPrLabelsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditPrLabelsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPrLabelsResult, a, b2);
      }
      static $() {
        return ["EditPrLabelsResult|1 success #0 result|2 error #1 result", EditPrLabelsSuccess, EditPrLabelsError];
      }
    };
    EditPrLabelsSuccess = class _EditPrLabelsSuccess extends __protoMessage357 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prNumber = 0;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditPrLabelsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditPrLabelsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditPrLabelsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPrLabelsSuccess, a, b2);
      }
      static $() {
        return ["EditPrLabelsSuccess|1 pr_url 9|2 pr_number 5|3 message 9"];
      }
    };
    EditPrLabelsError = class _EditPrLabelsError extends __protoMessage357 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditPrLabelsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditPrLabelsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditPrLabelsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPrLabelsError, a, b2);
      }
      static $() {
        return ["EditPrLabelsError|1 error 9"];
      }
    };
    EditPrLabelsToolCall = class _EditPrLabelsToolCall extends __protoMessage357 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditPrLabelsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditPrLabelsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditPrLabelsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPrLabelsToolCall, a, b2);
      }
      static $() {
        return ["EditPrLabelsToolCall|1 args #0|2 result #1", EditPrLabelsArgs, EditPrLabelsResult];
      }
    };
  }
});
var __protoPackage58, __protoMessage358, RecordCiInvestigationFinding, RecordCiInvestigationOverall, RecordCiInvestigationFindingsArgs, RecordCiInvestigationFindingsSuccess, RecordCiInvestigationFindingsError, RecordCiInvestigationFindingsResult, RecordCiInvestigationFindingsToolCall;