var init_exec_pb = __esm({
  "../proto/dist/generated/agent/v1/exec_pb.js"() {
    "use strict";

    init_esm2();
    init_shell_exec_pb();
    init_write_exec_pb();
    init_delete_exec_pb();
    init_grep_exec_pb();
    init_read_exec_pb();
    init_ls_exec_pb();
    init_diagnostics_exec_pb();
    init_request_context_exec_pb();
    init_mcp_exec_pb();
    init_background_shell_exec_pb();
    init_fetch_exec_pb();
    init_record_screen_exec_pb();
    init_computer_use_tool_pb();
    init_subagent_exec_pb();
    init_smart_mode_classifier_exec_pb();
    init_canvas_diagnostics_exec_pb();
    init_shell_allowlist_precheck_exec_pb();
    init_mcp_allowlist_precheck_exec_pb();
    init_web_fetch_allowlist_precheck_exec_pb();
    init_utils_pb2();
    init_pi_read_exec_pb();
    init_pi_bash_exec_pb();
    init_pi_edit_exec_pb();
    init_pi_write_exec_pb();
    init_pi_grep_exec_pb();
    init_pi_find_exec_pb();
    init_pi_ls_exec_pb();
    init_conversation_search_exec_pb();
    init_agent_store_conflict_exec_pb();
    init_hook_additional_context_pb();
    init_hooks_pb();
    init_compact();
    __protoPackage105 = "agent.v1.";
    __protoMessage3104 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage105;
      }
    };
    ExecClientStreamClose = class _ExecClientStreamClose extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecClientStreamClose().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecClientStreamClose().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecClientStreamClose().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecClientStreamClose, a, b2);
      }
      static $() {
        return ["ExecClientStreamClose|1 id 13"];
      }
    };
    ExecClientThrow = class _ExecClientThrow extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecClientThrow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecClientThrow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecClientThrow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecClientThrow, a, b2);
      }
      static $() {
        return ["ExecClientThrow|1 id 13|2 error 9|3 stack_trace 9?|4 error_code 9?"];
      }
    };
    ExecClientHeartbeat = class _ExecClientHeartbeat extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecClientHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecClientHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecClientHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecClientHeartbeat, a, b2);
      }
      static $() {
        return ["ExecClientHeartbeat|1 id 13"];
      }
    };
    ExecClientControlMessage = class _ExecClientControlMessage extends __protoMessage3104 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecClientControlMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecClientControlMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecClientControlMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecClientControlMessage, a, b2);
      }
      static $() {
        return ["ExecClientControlMessage|1 stream_close #0 message|2 throw #1 message|3 heartbeat #2 message", ExecClientStreamClose, ExecClientThrow, ExecClientHeartbeat];
      }
    };
    ExecServerAbort = class _ExecServerAbort extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecServerAbort().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecServerAbort().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecServerAbort().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecServerAbort, a, b2);
      }
      static $() {
        return ["ExecServerAbort|1 id 13"];
      }
    };
    ExecServerControlMessage = class _ExecServerControlMessage extends __protoMessage3104 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecServerControlMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecServerControlMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecServerControlMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecServerControlMessage, a, b2);
      }
      static $() {
        return ["ExecServerControlMessage|1 abort #0 message", ExecServerAbort];
      }
    };
    SpanContext = class _SpanContext extends __protoMessage3104 {
      constructor(data) {
        super();
        this.traceId = "";
        this.spanId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpanContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpanContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpanContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanContext, a, b2);
      }
      static $() {
        return ["SpanContext|1 trace_id 9|2 span_id 9|3 trace_flags 13?|4 trace_state 9?"];
      }
    };
    ExecServerMessage = class _ExecServerMessage extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        this.execId = "";
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecServerMessage, a, b2);
      }
      static $() {
        return ["ExecServerMessage|1 id 13|15 exec_id 9|57 machine_id 9?|2 shell_args #0 message|3 write_args #1 message|4 delete_args #2 message|5 grep_args #3 message|7 read_args #4 message|29 redacted_read_args #4 message|8 ls_args #5 message|9 diagnostics_args #6 message|10 request_context_args #7 message|11 mcp_args #8 message|14 shell_stream_args #0 message|16 background_shell_spawn_args #9 message|17 list_mcp_resources_exec_args #10 message|18 read_mcp_resource_exec_args #11 message|36 mcp_state_exec_args #12 message|20 fetch_args #13 message|21 record_screen_args #14 message|22 computer_use_args #15 message|23 write_shell_stdin_args #16 message|27 execute_hook_args #17 message|28 subagent_args #18 message|30 force_background_shell_args #19 message|31 force_background_subagent_args #20 message|37 subagent_await_args #21 message|38 smart_mode_classifier_args #22 message|40 canvas_diagnostics_args #23 message|41 shell_allowlist_precheck_args #24 message|42 mcp_allowlist_precheck_args #25 message|43 web_fetch_allowlist_precheck_args #26 message|44 git_diff_request #27 message|45 pi_read_args #28 message|46 pi_bash_args #29 message|47 pi_edit_args #30 message|48 pi_write_args #31 message|49 pi_grep_args #32 message|50 pi_find_args #33 message|51 pi_ls_args #34 message|52 mini_swe_agent_bash_args #0 message|53 conversation_search_args #35 message|54 agent_store_conflict_args #36 message|19 span_context #37?|55 accept_hook_additional_contexts 8?", ShellArgs, WriteArgs, DeleteArgs, GrepArgs, ReadArgs, LsArgs, DiagnosticsArgs, RequestContextArgs, McpArgs, BackgroundShellSpawnArgs, ListMcpResourcesExecArgs, ReadMcpResourceExecArgs, McpStateExecArgs, FetchArgs, RecordScreenArgs, ComputerUseArgs, WriteShellStdinArgs, ExecuteHookArgs, SubagentArgs, ForceBackgroundShellArgs, ForceBackgroundSubagentArgs, SubagentAwaitArgs, SmartModeClassifierArgs, CanvasDiagnosticsArgs, ShellAllowlistPrecheckArgs, McpAllowlistPrecheckArgs, WebFetchAllowlistPrecheckArgs, GetDiffRequest, PiReadExecArgs, PiBashExecArgs, PiEditExecArgs, PiWriteExecArgs, PiGrepExecArgs, PiFindExecArgs, PiLsExecArgs, ConversationSearchArgs, AgentStoreConflictArgs, SpanContext];
      }
    };
    ExecClientMessage = class _ExecClientMessage extends __protoMessage3104 {
      constructor(data) {
        super();
        this.id = 0;
        this.execId = "";
        this.hookAdditionalContexts = [];
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecClientMessage, a, b2);
      }
      static $() {
        return ["ExecClientMessage|1 id 13|15 exec_id 9|39 local_execution_time_ms 5?|45 hook_additional_contexts #0*|2 shell_result #1 message|3 write_result #2 message|4 delete_result #3 message|5 grep_result #4 message|7 read_result #5 message|29 redacted_read_result #5 message|8 ls_result #6 message|9 diagnostics_result #7 message|10 request_context_result #8 message|11 mcp_result #9 message|14 shell_stream #10 message|16 background_shell_spawn_result #11 message|17 list_mcp_resources_exec_result #12 message|18 read_mcp_resource_exec_result #13 message|36 mcp_state_exec_result #14 message|20 fetch_result #15 message|21 record_screen_result #16 message|22 computer_use_result #17 message|23 write_shell_stdin_result #18 message|27 execute_hook_result #19 message|28 subagent_result #20 message|30 force_background_shell_result #21 message|31 force_background_subagent_result #22 message|37 subagent_await_result #23 message|38 smart_mode_classifier_result #24 message|40 canvas_diagnostics_result #25 message|41 shell_allowlist_precheck_result #26 message|42 mcp_allowlist_precheck_result #27 message|43 web_fetch_allowlist_precheck_result #28 message|44 git_diff_response #29 message|46 pi_read_result #30 message|47 pi_bash_result #31 message|48 pi_edit_result #32 message|49 pi_write_result #33 message|50 pi_grep_result #34 message|51 pi_find_result #35 message|52 pi_ls_result #36 message|53 conversation_search_result #37 message|54 agent_store_conflict_result #38 message|55 mini_swe_agent_bash_result #1 message", HookAdditionalContext, ShellResult, WriteResult, DeleteResult, GrepResult, ReadResult, LsResult, DiagnosticsResult, RequestContextResult, McpResult, ShellStream, BackgroundShellSpawnResult, ListMcpResourcesExecResult, ReadMcpResourceExecResult, McpStateExecResult, FetchResult, RecordScreenResult, ComputerUseResult, WriteShellStdinResult, ExecuteHookResult, SubagentResult, ForceBackgroundShellResult, ForceBackgroundSubagentResult, SubagentAwaitResult, SmartModeClassifierResult, CanvasDiagnosticsResult, ShellAllowlistPrecheckResult, McpAllowlistPrecheckResult, WebFetchAllowlistPrecheckResult, GetDiffResponse, PiReadExecResult, PiBashExecResult, PiEditExecResult, PiWriteExecResult, PiGrepExecResult, PiFindExecResult, PiLsExecResult, ConversationSearchResult, AgentStoreConflictResult];
      }
    };
    ExecuteHookArgs = class _ExecuteHookArgs extends __protoMessage3104 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteHookArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteHookArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteHookArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteHookArgs, a, b2);
      }
      static $() {
        return ["ExecuteHookArgs|1 request #0", ExecuteHookRequest];
      }
    };
    ExecuteHookResult = class _ExecuteHookResult extends __protoMessage3104 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteHookResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteHookResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteHookResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteHookResult, a, b2);
      }
      static $() {
        return ["ExecuteHookResult|1 response #0", ExecuteHookResponse];
      }
    };
    ExecuteHookRequest = class _ExecuteHookRequest extends __protoMessage3104 {
      constructor(data) {
        super();
        this.request = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteHookRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteHookRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteHookRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteHookRequest, a, b2);
      }
      static $() {
        return ["ExecuteHookRequest|1 pre_compact #0 request|2 subagent_start #1 request|3 subagent_stop #2 request|4 pre_tool_use #3 request|5 post_tool_use #4 request|6 post_tool_use_failure #5 request|7 before_submit_prompt #6 request|8 after_agent_response #7 request|9 after_agent_thought #8 request|11 stop #9 request", PreCompactRequestQuery, SubagentStartRequestQuery, SubagentStopRequestQuery, PreToolUseRequestQuery, PostToolUseRequestQuery, PostToolUseFailureRequestQuery, BeforeSubmitPromptRequestQuery, AfterAgentResponseRequestQuery, AfterAgentThoughtRequestQuery, StopRequestQuery];
      }
    };
    ExecuteHookResponse = class _ExecuteHookResponse extends __protoMessage3104 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteHookResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteHookResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteHookResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteHookResponse, a, b2);
      }
      static $() {
        return ["ExecuteHookResponse|1 pre_compact #0 response|2 subagent_start #1 response|3 subagent_stop #2 response|4 pre_tool_use #3 response|5 post_tool_use #4 response|6 post_tool_use_failure #5 response|7 before_submit_prompt #6 response|8 after_agent_response #7 response|9 after_agent_thought #8 response|11 stop #9 response", PreCompactRequestResponse, SubagentStartRequestResponse, SubagentStopRequestResponse, PreToolUseRequestResponse, PostToolUseRequestResponse, PostToolUseFailureRequestResponse, BeforeSubmitPromptRequestResponse, AfterAgentResponseRequestResponse, AfterAgentThoughtRequestResponse, StopRequestResponse];
      }
    };
  }
});
var __protoPackage106, __protoMessage3105, Error2, GetBlobArgs, GetBlobResult, SetBlobArgs, SetBlobResult, KvServerMessage, KvClientMessage;
var init_kv_pb = __esm({
  "../proto/dist/generated/agent/v1/kv_pb.js"() {
    "use strict";

    init_esm2();
    init_exec_pb();
    init_compact();
    __protoPackage106 = "agent.v1.";
    __protoMessage3105 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage106;
      }
    };
    Error2 = class _Error extends __protoMessage3105 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Error().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Error().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Error().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Error, a, b2);
      }
      static $() {
        return ["Error|1 message 9"];
      }
    };
    GetBlobArgs = class _GetBlobArgs extends __protoMessage3105 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBlobArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBlobArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBlobArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobArgs, a, b2);
      }
      static $() {
        return ["GetBlobArgs|1 blob_id 12"];
      }
    };
    GetBlobResult = class _GetBlobResult extends __protoMessage3105 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBlobResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBlobResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBlobResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobResult, a, b2);
      }
      static $() {
        return ["GetBlobResult|1 blob_data 12?|2 error #0?", Error2];
      }
    };
    SetBlobArgs = class _SetBlobArgs extends __protoMessage3105 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.blobData = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetBlobArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetBlobArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetBlobArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetBlobArgs, a, b2);
      }
      static $() {
        return ["SetBlobArgs|1 blob_id 12|2 blob_data 12"];
      }
    };
    SetBlobResult = class _SetBlobResult extends __protoMessage3105 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetBlobResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetBlobResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetBlobResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetBlobResult, a, b2);
      }
      static $() {
        return ["SetBlobResult|1 error #0?", Error2];
      }
    };
    KvServerMessage = class _KvServerMessage extends __protoMessage3105 {
      constructor(data) {
        super();
        this.id = 0;
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KvServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KvServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KvServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KvServerMessage, a, b2);
      }
      static $() {
        return ["KvServerMessage|1 id 13|2 get_blob_args #0 message|3 set_blob_args #1 message|4 span_context #2?", GetBlobArgs, SetBlobArgs, SpanContext];
      }
    };
    KvClientMessage = class _KvClientMessage extends __protoMessage3105 {
      constructor(data) {
        super();
        this.id = 0;
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KvClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KvClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KvClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KvClientMessage, a, b2);
      }
      static $() {
        return ["KvClientMessage|1 id 13|2 get_blob_result #0 message|3 set_blob_result #1 message", GetBlobResult, SetBlobResult];
      }
    };
  }
});
function createLinkedContext(spanContext, name17, baseCtx) {
  if (!spanContext) {
    return baseCtx;
  }
  return createContextFromRemoteSpanContext({
    traceId: spanContext.traceId,
    spanId: spanContext.spanId,
    traceFlags: spanContext.traceFlags ?? 1
  }, name17, baseCtx);
}
function recordSlowSpan(ctx, name17, thresholdMs, startEpochMs, durationMs2) {
  if (durationMs2 <= thresholdMs) {
    return;
  }
  recordCompletedSpanIfParented(ctx.withName(`${name17}.slow`), {
    startTime: startEpochMs,
    attributes: {
      durationMs: durationMs2,
      slowThresholdMs: thresholdMs
    }
  }, startEpochMs + durationMs2);
}
var __addDisposableResource, __disposeResources, logger3, SLOW_GET_BLOB_THRESHOLD_MS, SLOW_SET_BLOB_THRESHOLD_MS, controlledGetBlobLatency, controlledSetBlobLatency, ControlledKvManager;
var init_controlled = __esm({
  "../agent-kv/dist/controlled.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_kv_pb();
    init_blob_store();
    __addDisposableResource = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger3 = createLogger("ControlledKvManager");
    SLOW_GET_BLOB_THRESHOLD_MS = 50;
    SLOW_SET_BLOB_THRESHOLD_MS = 100;
    controlledGetBlobLatency = createHistogram("agent_kv.controlled.get_blob.duration_ms", {
      description: "Duration of ControlledKvManager getBlob operations in milliseconds"
    });
    controlledSetBlobLatency = createHistogram("agent_kv.controlled.set_blob.duration_ms", {
      description: "Duration of ControlledKvManager setBlob operations in milliseconds"
    });
    ControlledKvManager = class {
      constructor(serverStream, clientStream, blobStore, options2 = {}) {
        this.serverStream = serverStream;
        this.clientStream = clientStream;
        this.blobStore = blobStore;
        this.options = options2;
      }
      async run(parentCtx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const runSpan = __addDisposableResource(env_1, createSpan(parentCtx.withName("ControlledKvManager.run")), false);
          const baseCtx = runSpan.ctx;
          const inFlightHandlers = new Set();
          const trackHandler = handler => {
            inFlightHandlers.add(handler);
            void handler.finally(() => {
              inFlightHandlers.delete(handler);
            });
          };
          try {
            for await (const message of this.serverStream) {
              const startTime = performance.now();
              const startEpochMs = Date.now();
              switch (message.message.case) {
                case "getBlobArgs":
                  {
                    const blobId = message.message.value.blobId;
                    trackHandler((async () => {
                      const ctx = createLinkedContext(message.spanContext, "ControlledKvManager.getBlob", baseCtx);
                      try {
                        await this.options.beforeGetBlob?.(ctx, blobId);
                        const response = await this.blobStore.getBlob(ctx, blobId);
                        await this.clientStream.write(new KvClientMessage({
                          id: message.id,
                          message: {
                            case: "getBlobResult",
                            value: {
                              blobData: response ? toUint8Array(response) : void 0
                            }
                          }
                        }));
                      } catch (error3) {
                        logger3.error(ctx, "Error handling getBlob", error3);
                        const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
                        try {
                          await this.clientStream.write(new KvClientMessage({
                            id: message.id,
                            message: {
                              case: "getBlobResult",
                              value: {
                                blobData: void 0,
                                error: {
                                  message: errorMessage4
                                }
                              }
                            }
                          }));
                        } catch (writeError) {
                          logger3.error(ctx, "Error writing failed getBlobResult", writeError);
                        }
                      } finally {
                        const duration3 = performance.now() - startTime;
                        controlledGetBlobLatency.histogram(ctx, duration3);
                        recordSlowSpan(ctx, "ControlledKvManager.getBlob", SLOW_GET_BLOB_THRESHOLD_MS, startEpochMs, duration3);
                      }
                    })());
                    break;
                  }
                case "setBlobArgs":
                  {
                    const blobId = message.message.value.blobId;
                    const blobData = message.message.value.blobData;
                    trackHandler((async () => {
                      const ctx = createLinkedContext(message.spanContext, "ControlledKvManager.setBlob", baseCtx);
                      try {
                        await this.blobStore.setBlob(ctx, blobId, blobData);
                        await this.clientStream.write(new KvClientMessage({
                          id: message.id,
                          message: {
                            case: "setBlobResult",
                            value: {
                              error: void 0
                            }
                          }
                        }));
                      } catch (error3) {
                        const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
                        try {
                          await this.clientStream.write(new KvClientMessage({
                            id: message.id,
                            message: {
                              case: "setBlobResult",
                              value: {
                                error: {
                                  message: errorMessage4
                                }
                              }
                            }
                          }));
                        } catch (writeError) {
                          logger3.error(ctx, "Error writing setBlobResult", writeError);
                        }
                      } finally {
                        const duration3 = performance.now() - startTime;
                        controlledSetBlobLatency.histogram(ctx, duration3);
                        recordSlowSpan(ctx, "ControlledKvManager.setBlob", SLOW_SET_BLOB_THRESHOLD_MS, startEpochMs, duration3);
                      }
                    })());
                    break;
                  }
              }
            }
          } finally {
            await Promise.allSettled(inFlightHandlers);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources(env_1);
        }
      }
    };
  }
});
var __addDisposableResource2, __disposeResources2, logger4, writethroughGetBlobLatency, writethroughSetBlobLatency, writethroughFlushLatency, WritethroughBlobStore;