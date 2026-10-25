var __protoPackage26, __protoMessage326, SemSearchToolCall, SemSearchToolArgs, SemSearchToolResult, SemSearchToolSuccess, SemSearchToolError;
var init_semsearch_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/semsearch_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_repository_pb();
    init_compact();
    __protoPackage26 = "agent.v1.";
    __protoMessage326 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage26;
      }
    };
    SemSearchToolCall = class _SemSearchToolCall extends __protoMessage326 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolCall, a, b2);
      }
      static $() {
        return ["SemSearchToolCall|1 args #0|2 result #1", SemSearchToolArgs, SemSearchToolResult];
      }
    };
    SemSearchToolArgs = class _SemSearchToolArgs extends __protoMessage326 {
      constructor(data) {
        super();
        this.query = "";
        this.targetDirectories = [];
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolArgs, a, b2);
      }
      static $() {
        return ["SemSearchToolArgs|1 query 9|2 target_directories 9*|3 explanation 9"];
      }
    };
    SemSearchToolResult = class _SemSearchToolResult extends __protoMessage326 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolResult, a, b2);
      }
      static $() {
        return ["SemSearchToolResult|1 success #0 result|2 error #1 result", SemSearchToolSuccess, SemSearchToolError];
      }
    };
    SemSearchToolSuccess = class _SemSearchToolSuccess extends __protoMessage326 {
      constructor(data) {
        super();
        this.results = "";
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolSuccess, a, b2);
      }
      static $() {
        return ["SemSearchToolSuccess|1 results 9|2 code_results #0*", CodeResult];
      }
    };
    SemSearchToolError = class _SemSearchToolError extends __protoMessage326 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolError, a, b2);
      }
      static $() {
        return ["SemSearchToolError|1 error_message 9"];
      }
    };
  }
});
var __protoPackage27, __protoMessage327, CreatePlanToolCall, Phase, CreatePlanArgs, CreatePlanResult, CreatePlanSuccess, CreatePlanError, CreatePlanRequestQuery, CreatePlanRequestResponse;
var init_create_plan_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/create_plan_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_todo_tool_pb();
    init_compact();
    __protoPackage27 = "agent.v1.";
    __protoMessage327 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage27;
      }
    };
    CreatePlanToolCall = class _CreatePlanToolCall extends __protoMessage327 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanToolCall, a, b2);
      }
      static $() {
        return ["CreatePlanToolCall|1 args #0|2 result #1", CreatePlanArgs, CreatePlanResult];
      }
    };
    Phase = class _Phase extends __protoMessage327 {
      constructor(data) {
        super();
        this.name = "";
        this.todos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Phase().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Phase().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Phase().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Phase, a, b2);
      }
      static $() {
        return ["Phase|1 name 9|2 todos #0*", TodoItem];
      }
    };
    CreatePlanArgs = class _CreatePlanArgs extends __protoMessage327 {
      constructor(data) {
        super();
        this.plan = "";
        this.todos = [];
        this.overview = "";
        this.name = "";
        this.isProject = false;
        this.phases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanArgs, a, b2);
      }
      static $() {
        return ["CreatePlanArgs|1 plan 9|2 todos #0*|3 overview 9|4 name 9|5 is_project 8|6 phases #1*", TodoItem, Phase];
      }
    };
    CreatePlanResult = class _CreatePlanResult extends __protoMessage327 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        this.planUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult, a, b2);
      }
      static $() {
        return ["CreatePlanResult|1 success #0 result|2 error #1 result|3 plan_uri 9", CreatePlanSuccess, CreatePlanError];
      }
    };
    CreatePlanSuccess = class _CreatePlanSuccess extends __protoMessage327 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanSuccess, a, b2);
      }
      static $() {
        return ["CreatePlanSuccess"];
      }
    };
    CreatePlanError = class _CreatePlanError extends __protoMessage327 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanError, a, b2);
      }
      static $() {
        return ["CreatePlanError|1 error 9"];
      }
    };
    CreatePlanRequestQuery = class _CreatePlanRequestQuery extends __protoMessage327 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanRequestQuery, a, b2);
      }
      static $() {
        return ["CreatePlanRequestQuery|1 args #0|2 tool_call_id 9", CreatePlanArgs];
      }
    };
    CreatePlanRequestResponse = class _CreatePlanRequestResponse extends __protoMessage327 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanRequestResponse, a, b2);
      }
      static $() {
        return ["CreatePlanRequestResponse|1 result #0", CreatePlanResult];
      }
    };
  }
});
var __protoPackage28, __protoMessage328, WebSearchArgs, WebSearchResult, WebSearchSuccess, WebSearchError, WebSearchRejected, WebSearchReference, WebSearchToolCall, WebSearchRequestQuery, WebSearchRequestResponse, WebSearchRequestResponse_Approved, WebSearchRequestResponse_Rejected;
var init_web_search_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/web_search_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage28 = "agent.v1.";
    __protoMessage328 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage28;
      }
    };
    WebSearchArgs = class _WebSearchArgs extends __protoMessage328 {
      constructor(data) {
        super();
        this.searchTerm = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchArgs, a, b2);
      }
      static $() {
        return ["WebSearchArgs|1 search_term 9|2 tool_call_id 9"];
      }
    };
    WebSearchResult = class _WebSearchResult extends __protoMessage328 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult, a, b2);
      }
      static $() {
        return ["WebSearchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", WebSearchSuccess, WebSearchError, WebSearchRejected];
      }
    };
    WebSearchSuccess = class _WebSearchSuccess extends __protoMessage328 {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchSuccess, a, b2);
      }
      static $() {
        return ["WebSearchSuccess|1 references #0*", WebSearchReference];
      }
    };
    WebSearchError = class _WebSearchError extends __protoMessage328 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchError, a, b2);
      }
      static $() {
        return ["WebSearchError|1 error 9"];
      }
    };
    WebSearchRejected = class _WebSearchRejected extends __protoMessage328 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRejected, a, b2);
      }
      static $() {
        return ["WebSearchRejected|1 reason 9"];
      }
    };
    WebSearchReference = class _WebSearchReference extends __protoMessage328 {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchReference, a, b2);
      }
      static $() {
        return ["WebSearchReference|1 title 9|2 url 9|3 chunk 9"];
      }
    };
    WebSearchToolCall = class _WebSearchToolCall extends __protoMessage328 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchToolCall, a, b2);
      }
      static $() {
        return ["WebSearchToolCall|1 args #0|2 result #1", WebSearchArgs, WebSearchResult];
      }
    };
    WebSearchRequestQuery = class _WebSearchRequestQuery extends __protoMessage328 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestQuery, a, b2);
      }
      static $() {
        return ["WebSearchRequestQuery|1 args #0", WebSearchArgs];
      }
    };
    WebSearchRequestResponse = class _WebSearchRequestResponse extends __protoMessage328 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse, a, b2);
      }
      static $() {
        return ["WebSearchRequestResponse|1 approved #0 result|2 rejected #1 result", WebSearchRequestResponse_Approved, WebSearchRequestResponse_Rejected];
      }
    };
    WebSearchRequestResponse_Approved = class _WebSearchRequestResponse_Approved extends __protoMessage328 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse_Approved, a, b2);
      }
      static $() {
        return ["WebSearchRequestResponse.Approved"];
      }
    };
    WebSearchRequestResponse_Rejected = class _WebSearchRequestResponse_Rejected extends __protoMessage328 {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse_Rejected, a, b2);
      }
      static $() {
        return ["WebSearchRequestResponse.Rejected|1 reason 9"];
      }
    };
  }
});
var __protoPackage29, __protoMessage329, ListMcpResourcesToolCall, ReadMcpResourceToolCall;
var init_mcp_resource_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/mcp_resource_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_mcp_exec_pb();
    init_compact();
    __protoPackage29 = "agent.v1.";
    __protoMessage329 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage29;
      }
    };
    ListMcpResourcesToolCall = class _ListMcpResourcesToolCall extends __protoMessage329 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesToolCall, a, b2);
      }
      static $() {
        return ["ListMcpResourcesToolCall|1 args #0|2 result #1", ListMcpResourcesExecArgs, ListMcpResourcesExecResult];
      }
    };
    ReadMcpResourceToolCall = class _ReadMcpResourceToolCall extends __protoMessage329 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceToolCall, a, b2);
      }
      static $() {
        return ["ReadMcpResourceToolCall|1 args #0|2 result #1", ReadMcpResourceExecArgs, ReadMcpResourceExecResult];
      }
    };
  }
});
var __protoPackage30, __protoMessage330, ApplyAgentDiffToolCall, ApplyAgentDiffArgs, ApplyAgentDiffResult, ApplyAgentDiffSuccess, AppliedAgentChange, AppliedAgentChange_ChangeType, ApplyAgentDiffError;
var init_apply_agent_diff_tool_pb = __esm({
  "../proto/dist/generated/agent/v1/apply_agent_diff_tool_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage30 = "agent.v1.";
    __protoMessage330 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage30;
      }
    };
    ApplyAgentDiffToolCall = class _ApplyAgentDiffToolCall extends __protoMessage330 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffToolCall, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffToolCall|1 args #0|2 result #1", ApplyAgentDiffArgs, ApplyAgentDiffResult];
      }
    };
    ApplyAgentDiffArgs = class _ApplyAgentDiffArgs extends __protoMessage330 {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffArgs, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffArgs|1 agent_id 9"];
      }
    };
    ApplyAgentDiffResult = class _ApplyAgentDiffResult extends __protoMessage330 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffResult, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffResult|1 success #0 result|2 error #1 result", ApplyAgentDiffSuccess, ApplyAgentDiffError];
      }
    };
    ApplyAgentDiffSuccess = class _ApplyAgentDiffSuccess extends __protoMessage330 {
      constructor(data) {
        super();
        this.appliedChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffSuccess, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffSuccess|1 applied_changes #0*", AppliedAgentChange];
      }
    };
    AppliedAgentChange = class _AppliedAgentChange extends __protoMessage330 {
      constructor(data) {
        super();
        this.path = "";
        this.changeType = AppliedAgentChange_ChangeType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AppliedAgentChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AppliedAgentChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AppliedAgentChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AppliedAgentChange, a, b2);
      }
      static $() {
        return ["AppliedAgentChange|1 path 9|2 change_type #0|3 before_content 9?|4 after_content 9?|5 error 9?|6 message_for_model 9?", AppliedAgentChange_ChangeType];
      }
    };
    AppliedAgentChange_ChangeType = enumType2(proto3, __protoPackage30, "AppliedAgentChange.ChangeType", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "MODIFIED"], [3, "DELETED"]], 1);
    ApplyAgentDiffError = class _ApplyAgentDiffError extends __protoMessage330 {
      constructor(data) {
        super();
        this.error = "";
        this.appliedChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffError, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffError|1 error 9|2 applied_changes #0*", AppliedAgentChange];
      }
    };
  }
});
var __protoPackage31, __protoMessage331, AskQuestionToolCall, AskQuestionArgs, AskQuestionArgs_Question, AskQuestionArgs_Option, AskQuestionAsync, AskQuestionResult, AskQuestionSuccess, AskQuestionSuccess_Answer, AskQuestionError, AskQuestionRejected;