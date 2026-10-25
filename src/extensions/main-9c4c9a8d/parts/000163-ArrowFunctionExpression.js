(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */AbortArgs: () => (/* binding */AbortArgs),
      /* harmony export */AbortResult: () => (/* binding */AbortResult),
      /* harmony export */ExecClientControlMessage: () => (/* binding */ExecClientControlMessage),
      /* harmony export */ExecClientHeartbeat: () => (/* binding */ExecClientHeartbeat),
      /* harmony export */ExecClientMessage: () => (/* binding */ExecClientMessage),
      /* harmony export */ExecClientStreamClose: () => (/* binding */ExecClientStreamClose),
      /* harmony export */ExecClientThrow: () => (/* binding */ExecClientThrow),
      /* harmony export */ExecServerAbort: () => (/* binding */ExecServerAbort),
      /* harmony export */ExecServerControlMessage: () => (/* binding */ExecServerControlMessage),
      /* harmony export */ExecServerMessage: () => (/* binding */ExecServerMessage),
      /* harmony export */ExecuteHookArgs: () => (/* binding */ExecuteHookArgs),
      /* harmony export */ExecuteHookRequest: () => (/* binding */ExecuteHookRequest),
      /* harmony export */ExecuteHookResponse: () => (/* binding */ExecuteHookResponse),
      /* harmony export */ExecuteHookResult: () => (/* binding */ExecuteHookResult),
      /* harmony export */SpanContext: () => (/* binding */SpanContext)
      /* harmony export */
    });
    /* harmony import */
    var _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
    /* harmony import */
    var _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(75);
    /* harmony import */
    var _write_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(164);
    /* harmony import */
    var _delete_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(80);
    /* harmony import */
    var _grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(83);
    /* harmony import */
    var _read_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(165);
    /* harmony import */
    var _ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(89);
    /* harmony import */
    var _diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(91);
    /* harmony import */
    var _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(151);
    /* harmony import */
    var _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(93);
    /* harmony import */
    var _background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(111);
    /* harmony import */
    var _fetch_exec_pb_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(104);
    /* harmony import */
    var _record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(108);
    /* harmony import */
    var _computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(109);
    /* harmony import */
    var _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(166);
    /* harmony import */
    var _smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(167);
    /* harmony import */
    var _canvas_diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(168);
    /* harmony import */
    var _shell_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(169);
    /* harmony import */
    var _mcp_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(170);
    /* harmony import */
    var _web_fetch_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(171);
    /* harmony import */
    var _aiserver_v1_utils_pb_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(58);
    /* harmony import */
    var _pi_read_exec_pb_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(172);
    /* harmony import */
    var _pi_bash_exec_pb_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(173);
    /* harmony import */
    var _pi_edit_exec_pb_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(174);
    /* harmony import */
    var _pi_write_exec_pb_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(175);
    /* harmony import */
    var _pi_grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(176);
    /* harmony import */
    var _pi_find_exec_pb_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(177);
    /* harmony import */
    var _pi_ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(178);
    /* harmony import */
    var _conversation_search_exec_pb_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(143);
    /* harmony import */
    var _agent_store_conflict_exec_pb_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(179);
    /* harmony import */
    var _hook_additional_context_pb_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(78);
    /* harmony import */
    var _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(180);
    // @generated by protoc-gen-es v1.10.1 with parameter "target=js+dts"
    // @generated from file agent/v1/exec.proto (package agent.v1, syntax proto3)
    /* eslint-disable */
    // @ts-nocheck

    /**
     * @generated from message agent.v1.ExecClientStreamClose
     */
    const ExecClientStreamClose = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecClientStreamClose", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.ExecClientThrow
     */
    const ExecClientThrow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecClientThrow", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "stack_trace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "error_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ExecClientHeartbeat
     */
    const ExecClientHeartbeat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecClientHeartbeat", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.ExecClientControlMessage
     */
    const ExecClientControlMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecClientControlMessage", () => [{
      no: 1,
      name: "stream_close",
      kind: "message",
      T: ExecClientStreamClose,
      oneof: "message"
    }, {
      no: 2,
      name: "throw",
      kind: "message",
      T: ExecClientThrow,
      oneof: "message"
    }, {
      no: 3,
      name: "heartbeat",
      kind: "message",
      T: ExecClientHeartbeat,
      oneof: "message"
    }]);

    /**
     * @generated from message agent.v1.ExecServerAbort
     */
    const ExecServerAbort = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecServerAbort", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.ExecServerControlMessage
     */
    const ExecServerControlMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecServerControlMessage", () => [{
      no: 1,
      name: "abort",
      kind: "message",
      T: ExecServerAbort,
      oneof: "message"
    }]);

    /**
     * Simplified span context for tracing exec calls
     *
     * @generated from message agent.v1.SpanContext
     */
    const SpanContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SpanContext", () => [{
      no: 1,
      name: "trace_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "span_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "trace_flags",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 4,
      name: "trace_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Empty abort message for aborting running execs
     *
     * @generated from message agent.v1.AbortArgs
     */
    const AbortArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AbortArgs", []);

    /**
     * @generated from message agent.v1.AbortResult
     */
    const AbortResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AbortResult", []);

    /**
     * @generated from message agent.v1.ExecServerMessage
     */
    const ExecServerMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecServerMessage", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 15,
      name: "exec_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 57,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "shell_args",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellArgs,
      oneof: "message"
    }, {
      no: 3,
      name: "write_args",
      kind: "message",
      T: _write_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteArgs,
      oneof: "message"
    }, {
      no: 4,
      name: "delete_args",
      kind: "message",
      T: _delete_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__.DeleteArgs,
      oneof: "message"
    }, {
      no: 5,
      name: "grep_args",
      kind: "message",
      T: _grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_4__.GrepArgs,
      oneof: "message"
    }, {
      no: 7,
      name: "read_args",
      kind: "message",
      T: _read_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__.ReadArgs,
      oneof: "message"
    }, {
      no: 29,
      name: "redacted_read_args",
      kind: "message",
      T: _read_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__.ReadArgs,
      oneof: "message"
    }, {
      no: 8,
      name: "ls_args",
      kind: "message",
      T: _ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_6__.LsArgs,
      oneof: "message"
    }, {
      no: 9,
      name: "diagnostics_args",
      kind: "message",
      T: _diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_7__.DiagnosticsArgs,
      oneof: "message"
    }, {
      no: 10,
      name: "request_context_args",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_8__.RequestContextArgs,
      oneof: "message"
    }, {
      no: 11,
      name: "mcp_args",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.McpArgs,
      oneof: "message"
    }, {
      no: 14,
      name: "shell_stream_args",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellArgs,
      oneof: "message"
    }, {
      no: 16,
      name: "background_shell_spawn_args",
      kind: "message",
      T: _background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_10__.BackgroundShellSpawnArgs,
      oneof: "message"
    }, {
      no: 17,
      name: "list_mcp_resources_exec_args",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.ListMcpResourcesExecArgs,
      oneof: "message"
    }, {
      no: 18,
      name: "read_mcp_resource_exec_args",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.ReadMcpResourceExecArgs,
      oneof: "message"
    }, {
      no: 36,
      name: "mcp_state_exec_args",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.McpStateExecArgs,
      oneof: "message"
    }, {
      no: 20,
      name: "fetch_args",
      kind: "message",
      T: _fetch_exec_pb_js__WEBPACK_IMPORTED_MODULE_11__.FetchArgs,
      oneof: "message"
    }, {
      no: 21,
      name: "record_screen_args",
      kind: "message",
      T: _record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_12__.RecordScreenArgs,
      oneof: "message"
    }, {
      no: 22,
      name: "computer_use_args",
      kind: "message",
      T: _computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.ComputerUseArgs,
      oneof: "message"
    }, {
      no: 23,
      name: "write_shell_stdin_args",
      kind: "message",
      T: _background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_10__.WriteShellStdinArgs,
      oneof: "message"
    }, {
      no: 27,
      name: "execute_hook_args",
      kind: "message",
      T: ExecuteHookArgs,
      oneof: "message"
    }, {
      no: 28,
      name: "subagent_args",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.SubagentArgs,
      oneof: "message"
    }, {
      no: 30,
      name: "force_background_shell_args",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ForceBackgroundShellArgs,
      oneof: "message"
    }, {
      no: 31,
      name: "force_background_subagent_args",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.ForceBackgroundSubagentArgs,
      oneof: "message"
    }, {
      no: 37,
      name: "subagent_await_args",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.SubagentAwaitArgs,
      oneof: "message"
    }, {
      no: 38,
      name: "smart_mode_classifier_args",
      kind: "message",
      T: _smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_15__.SmartModeClassifierArgs,
      oneof: "message"
    }, {
      no: 40,
      name: "canvas_diagnostics_args",
      kind: "message",
      T: _canvas_diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_16__.CanvasDiagnosticsArgs,
      oneof: "message"
    }, {
      no: 41,
      name: "shell_allowlist_precheck_args",
      kind: "message",
      T: _shell_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_17__.ShellAllowlistPrecheckArgs,
      oneof: "message"
    }, {
      no: 42,
      name: "mcp_allowlist_precheck_args",
      kind: "message",
      T: _mcp_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_18__.McpAllowlistPrecheckArgs,
      oneof: "message"
    }, {
      no: 43,
      name: "web_fetch_allowlist_precheck_args",
      kind: "message",
      T: _web_fetch_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_19__.WebFetchAllowlistPrecheckArgs,
      oneof: "message"
    }, {
      no: 44,
      name: "git_diff_request",
      kind: "message",
      T: _aiserver_v1_utils_pb_js__WEBPACK_IMPORTED_MODULE_20__.GetDiffRequest,
      oneof: "message"
    }, {
      no: 45,
      name: "pi_read_args",
      kind: "message",
      T: _pi_read_exec_pb_js__WEBPACK_IMPORTED_MODULE_21__.PiReadExecArgs,
      oneof: "message"
    }, {
      no: 46,
      name: "pi_bash_args",
      kind: "message",
      T: _pi_bash_exec_pb_js__WEBPACK_IMPORTED_MODULE_22__.PiBashExecArgs,
      oneof: "message"
    }, {
      no: 47,
      name: "pi_edit_args",
      kind: "message",
      T: _pi_edit_exec_pb_js__WEBPACK_IMPORTED_MODULE_23__.PiEditExecArgs,
      oneof: "message"
    }, {
      no: 48,
      name: "pi_write_args",
      kind: "message",
      T: _pi_write_exec_pb_js__WEBPACK_IMPORTED_MODULE_24__.PiWriteExecArgs,
      oneof: "message"
    }, {
      no: 49,
      name: "pi_grep_args",
      kind: "message",
      T: _pi_grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_25__.PiGrepExecArgs,
      oneof: "message"
    }, {
      no: 50,
      name: "pi_find_args",
      kind: "message",
      T: _pi_find_exec_pb_js__WEBPACK_IMPORTED_MODULE_26__.PiFindExecArgs,
      oneof: "message"
    }, {
      no: 51,
      name: "pi_ls_args",
      kind: "message",
      T: _pi_ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_27__.PiLsExecArgs,
      oneof: "message"
    }, {
      no: 52,
      name: "mini_swe_agent_bash_args",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellArgs,
      oneof: "message"
    }, {
      no: 53,
      name: "conversation_search_args",
      kind: "message",
      T: _conversation_search_exec_pb_js__WEBPACK_IMPORTED_MODULE_28__.ConversationSearchArgs,
      oneof: "message"
    }, {
      no: 54,
      name: "agent_store_conflict_args",
      kind: "message",
      T: _agent_store_conflict_exec_pb_js__WEBPACK_IMPORTED_MODULE_29__.AgentStoreConflictArgs,
      oneof: "message"
    }, {
      no: 19,
      name: "span_context",
      kind: "message",
      T: SpanContext,
      opt: true
    }, {
      no: 55,
      name: "accept_hook_additional_contexts",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ExecClientMessage
     */
    const ExecClientMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecClientMessage", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 15,
      name: "exec_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 39,
      name: "local_execution_time_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 45,
      name: "hook_additional_contexts",
      kind: "message",
      T: _hook_additional_context_pb_js__WEBPACK_IMPORTED_MODULE_30__.HookAdditionalContext,
      repeated: true
    }, {
      no: 2,
      name: "shell_result",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellResult,
      oneof: "message"
    }, {
      no: 3,
      name: "write_result",
      kind: "message",
      T: _write_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteResult,
      oneof: "message"
    }, {
      no: 4,
      name: "delete_result",
      kind: "message",
      T: _delete_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__.DeleteResult,
      oneof: "message"
    }, {
      no: 5,
      name: "grep_result",
      kind: "message",
      T: _grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_4__.GrepResult,
      oneof: "message"
    }, {
      no: 7,
      name: "read_result",
      kind: "message",
      T: _read_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__.ReadResult,
      oneof: "message"
    }, {
      no: 29,
      name: "redacted_read_result",
      kind: "message",
      T: _read_exec_pb_js__WEBPACK_IMPORTED_MODULE_5__.ReadResult,
      oneof: "message"
    }, {
      no: 8,
      name: "ls_result",
      kind: "message",
      T: _ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_6__.LsResult,
      oneof: "message"
    }, {
      no: 9,
      name: "diagnostics_result",
      kind: "message",
      T: _diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_7__.DiagnosticsResult,
      oneof: "message"
    }, {
      no: 10,
      name: "request_context_result",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_8__.RequestContextResult,
      oneof: "message"
    }, {
      no: 11,
      name: "mcp_result",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.McpResult,
      oneof: "message"
    }, {
      no: 14,
      name: "shell_stream",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellStream,
      oneof: "message"
    }, {
      no: 16,
      name: "background_shell_spawn_result",
      kind: "message",
      T: _background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_10__.BackgroundShellSpawnResult,
      oneof: "message"
    }, {
      no: 17,
      name: "list_mcp_resources_exec_result",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.ListMcpResourcesExecResult,
      oneof: "message"
    }, {
      no: 18,
      name: "read_mcp_resource_exec_result",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.ReadMcpResourceExecResult,
      oneof: "message"
    }, {
      no: 36,
      name: "mcp_state_exec_result",
      kind: "message",
      T: _mcp_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.McpStateExecResult,
      oneof: "message"
    }, {
      no: 20,
      name: "fetch_result",
      kind: "message",
      T: _fetch_exec_pb_js__WEBPACK_IMPORTED_MODULE_11__.FetchResult,
      oneof: "message"
    }, {
      no: 21,
      name: "record_screen_result",
      kind: "message",
      T: _record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_12__.RecordScreenResult,
      oneof: "message"
    }, {
      no: 22,
      name: "computer_use_result",
      kind: "message",
      T: _computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.ComputerUseResult,
      oneof: "message"
    }, {
      no: 23,
      name: "write_shell_stdin_result",
      kind: "message",
      T: _background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_10__.WriteShellStdinResult,
      oneof: "message"
    }, {
      no: 27,
      name: "execute_hook_result",
      kind: "message",
      T: ExecuteHookResult,
      oneof: "message"
    }, {
      no: 28,
      name: "subagent_result",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.SubagentResult,
      oneof: "message"
    }, {
      no: 30,
      name: "force_background_shell_result",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ForceBackgroundShellResult,
      oneof: "message"
    }, {
      no: 31,
      name: "force_background_subagent_result",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.ForceBackgroundSubagentResult,
      oneof: "message"
    }, {
      no: 37,
      name: "subagent_await_result",
      kind: "message",
      T: _subagent_exec_pb_js__WEBPACK_IMPORTED_MODULE_14__.SubagentAwaitResult,
      oneof: "message"
    }, {
      no: 38,
      name: "smart_mode_classifier_result",
      kind: "message",
      T: _smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_15__.SmartModeClassifierResult,
      oneof: "message"
    }, {
      no: 40,
      name: "canvas_diagnostics_result",
      kind: "message",
      T: _canvas_diagnostics_exec_pb_js__WEBPACK_IMPORTED_MODULE_16__.CanvasDiagnosticsResult,
      oneof: "message"
    }, {
      no: 41,
      name: "shell_allowlist_precheck_result",
      kind: "message",
      T: _shell_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_17__.ShellAllowlistPrecheckResult,
      oneof: "message"
    }, {
      no: 42,
      name: "mcp_allowlist_precheck_result",
      kind: "message",
      T: _mcp_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_18__.McpAllowlistPrecheckResult,
      oneof: "message"
    }, {
      no: 43,
      name: "web_fetch_allowlist_precheck_result",
      kind: "message",
      T: _web_fetch_allowlist_precheck_exec_pb_js__WEBPACK_IMPORTED_MODULE_19__.WebFetchAllowlistPrecheckResult,
      oneof: "message"
    }, {
      no: 44,
      name: "git_diff_response",
      kind: "message",
      T: _aiserver_v1_utils_pb_js__WEBPACK_IMPORTED_MODULE_20__.GetDiffResponse,
      oneof: "message"
    }, {
      no: 46,
      name: "pi_read_result",
      kind: "message",
      T: _pi_read_exec_pb_js__WEBPACK_IMPORTED_MODULE_21__.PiReadExecResult,
      oneof: "message"
    }, {
      no: 47,
      name: "pi_bash_result",
      kind: "message",
      T: _pi_bash_exec_pb_js__WEBPACK_IMPORTED_MODULE_22__.PiBashExecResult,
      oneof: "message"
    }, {
      no: 48,
      name: "pi_edit_result",
      kind: "message",
      T: _pi_edit_exec_pb_js__WEBPACK_IMPORTED_MODULE_23__.PiEditExecResult,
      oneof: "message"
    }, {
      no: 49,
      name: "pi_write_result",
      kind: "message",
      T: _pi_write_exec_pb_js__WEBPACK_IMPORTED_MODULE_24__.PiWriteExecResult,
      oneof: "message"
    }, {
      no: 50,
      name: "pi_grep_result",
      kind: "message",
      T: _pi_grep_exec_pb_js__WEBPACK_IMPORTED_MODULE_25__.PiGrepExecResult,
      oneof: "message"
    }, {
      no: 51,
      name: "pi_find_result",
      kind: "message",
      T: _pi_find_exec_pb_js__WEBPACK_IMPORTED_MODULE_26__.PiFindExecResult,
      oneof: "message"
    }, {
      no: 52,
      name: "pi_ls_result",
      kind: "message",
      T: _pi_ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_27__.PiLsExecResult,
      oneof: "message"
    }, {
      no: 53,
      name: "conversation_search_result",
      kind: "message",
      T: _conversation_search_exec_pb_js__WEBPACK_IMPORTED_MODULE_28__.ConversationSearchResult,
      oneof: "message"
    }, {
      no: 54,
      name: "agent_store_conflict_result",
      kind: "message",
      T: _agent_store_conflict_exec_pb_js__WEBPACK_IMPORTED_MODULE_29__.AgentStoreConflictResult,
      oneof: "message"
    }, {
      no: 55,
      name: "mini_swe_agent_bash_result",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_1__.ShellResult,
      oneof: "message"
    }]);

    /**
     * Hook execution via exec stream
     *
     * @generated from message agent.v1.ExecuteHookArgs
     */
    const ExecuteHookArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecuteHookArgs", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: ExecuteHookRequest
    }]);

    /**
     * @generated from message agent.v1.ExecuteHookResult
     */
    const ExecuteHookResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecuteHookResult", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: ExecuteHookResponse
    }]);

    /**
     * Hook execution request for remote hook execution via exec stream
     *
     * @generated from message agent.v1.ExecuteHookRequest
     */
    const ExecuteHookRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecuteHookRequest", () => [{
      no: 1,
      name: "pre_compact",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PreCompactRequestQuery,
      oneof: "request"
    }, {
      no: 2,
      name: "subagent_start",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.SubagentStartRequestQuery,
      oneof: "request"
    }, {
      no: 3,
      name: "subagent_stop",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.SubagentStopRequestQuery,
      oneof: "request"
    }, {
      no: 4,
      name: "pre_tool_use",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PreToolUseRequestQuery,
      oneof: "request"
    }, {
      no: 5,
      name: "post_tool_use",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PostToolUseRequestQuery,
      oneof: "request"
    }, {
      no: 6,
      name: "post_tool_use_failure",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PostToolUseFailureRequestQuery,
      oneof: "request"
    }, {
      no: 7,
      name: "before_submit_prompt",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.BeforeSubmitPromptRequestQuery,
      oneof: "request"
    }, {
      no: 8,
      name: "after_agent_response",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.AfterAgentResponseRequestQuery,
      oneof: "request"
    }, {
      no: 9,
      name: "after_agent_thought",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.AfterAgentThoughtRequestQuery,
      oneof: "request"
    }, {
      no: 11,
      name: "stop",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.StopRequestQuery,
      oneof: "request"
    }]);

    /**
     * Hook execution response for remote hook execution via exec stream
     *
     * @generated from message agent.v1.ExecuteHookResponse
     */
    const ExecuteHookResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecuteHookResponse", () => [{
      no: 1,
      name: "pre_compact",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PreCompactRequestResponse,
      oneof: "response"
    }, {
      no: 2,
      name: "subagent_start",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.SubagentStartRequestResponse,
      oneof: "response"
    }, {
      no: 3,
      name: "subagent_stop",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.SubagentStopRequestResponse,
      oneof: "response"
    }, {
      no: 4,
      name: "pre_tool_use",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PreToolUseRequestResponse,
      oneof: "response"
    }, {
      no: 5,
      name: "post_tool_use",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PostToolUseRequestResponse,
      oneof: "response"
    }, {
      no: 6,
      name: "post_tool_use_failure",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.PostToolUseFailureRequestResponse,
      oneof: "response"
    }, {
      no: 7,
      name: "before_submit_prompt",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.BeforeSubmitPromptRequestResponse,
      oneof: "response"
    }, {
      no: 8,
      name: "after_agent_response",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.AfterAgentResponseRequestResponse,
      oneof: "response"
    }, {
      no: 9,
      name: "after_agent_thought",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.AfterAgentThoughtRequestResponse,
      oneof: "response"
    }, {
      no: 11,
      name: "stop",
      kind: "message",
      T: _hooks_pb_js__WEBPACK_IMPORTED_MODULE_31__.StopRequestResponse,
      oneof: "response"
    }]);

    /***/
  }), (/* 164 */
  /***/(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */WriteArgs: () => (/* binding */WriteArgs),
      /* harmony export */WriteError: () => (/* binding */WriteError),
      /* harmony export */WriteNoSpace: () => (/* binding */WriteNoSpace),
      /* harmony export */WritePermissionDenied: () => (/* binding */WritePermissionDenied),
      /* harmony export */WriteRejected: () => (/* binding */WriteRejected),
      /* harmony export */WriteResult: () => (/* binding */WriteResult),
      /* harmony export */WriteSuccess: () => (/* binding */WriteSuccess)
      /* harmony export */
    });
    /* harmony import */
    var _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
    // @generated by protoc-gen-es v1.10.1 with parameter "target=js+dts"
    // @generated from file agent/v1/write_exec.proto (package agent.v1, syntax proto3)
    /* eslint-disable */
    // @ts-nocheck

    /**
     * @generated from message agent.v1.WriteArgs
     */
    const WriteArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteArgs", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "return_file_content_after_write",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "file_bytes",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 6,
      name: "encoding_hint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.WriteResult
     */
    const WriteResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: WriteSuccess,
      oneof: "result"
    }, {
      no: 3,
      name: "permission_denied",
      kind: "message",
      T: WritePermissionDenied,
      oneof: "result"
    }, {
      no: 4,
      name: "no_space",
      kind: "message",
      T: WriteNoSpace,
      oneof: "result"
    }, {
      no: 5,
      name: "error",
      kind: "message",
      T: WriteError,
      oneof: "result"
    }, {
      no: 6,
      name: "rejected",
      kind: "message",
      T: WriteRejected,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.WriteSuccess
     */
    const WriteSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteSuccess", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lines_created",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "file_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "file_content_after_write",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.WritePermissionDenied
     */
    const WritePermissionDenied = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WritePermissionDenied", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "directory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "operation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_readonly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message agent.v1.WriteNoSpace
     */
    const WriteNoSpace = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteNoSpace", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.WriteError
     */
    const WriteError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteError", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.WriteRejected
     */
    const WriteRejected = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.WriteRejected", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /***/
  }