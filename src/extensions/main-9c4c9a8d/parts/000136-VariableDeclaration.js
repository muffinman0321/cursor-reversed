const AddTestResult_Feedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTestResult.Feedback", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "related_information",
      kind: "message",
      T: AddTestResult_RelatedInformation,
      repeated: true
    }], {
      localName: "AddTestResult_Feedback"
    });

    /**
     * TODO: it is possible we need some kind of "project" logic
     * it is also possible running tests should be completely unstructured and the AI just gets full terminal access
     * idk...
     * maybe this structured format is not playing to the LLM's strengths enough
     *
     * @generated from message aiserver.v1.RunTestParams
     */
    const RunTestParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTestParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "test_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunTestResult
     */
    const RunTestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTestResult", () => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTestsParams
     */
    const GetTestsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTestsParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTestsResult
     */
    const GetTestsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTestsResult", () => [{
      no: 1,
      name: "tests",
      kind: "message",
      T: GetTestsResult_Test,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTestsResult.Test
     */
    const GetTestsResult_Test = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTestsResult.Test", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "GetTestsResult_Test"
    });

    /**
     * @generated from message aiserver.v1.DeleteTestParams
     */
    const DeleteTestParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTestParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "test_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTestResult
     */
    const DeleteTestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTestResult", []);

    /**
     * @generated from message aiserver.v1.SaveFileParams
     */
    const SaveFileParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SaveFileParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SaveFileResult
     */
    const SaveFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SaveFileResult", []);

    /**
     * @generated from message aiserver.v1.GetSymbolsParams
     */
    const GetSymbolsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSymbolsParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_range",
      kind: "message",
      T: GetSymbolsParams_LineRange,
      opt: true
    }, {
      no: 3,
      name: "include_children",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSymbolsParams.LineRange
     */
    const GetSymbolsParams_LineRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSymbolsParams.LineRange", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "GetSymbolsParams_LineRange"
    });

    /**
     * @generated from message aiserver.v1.GetSymbolsResult
     */
    const GetSymbolsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSymbolsResult", () => [{
      no: 1,
      name: "symbols",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocumentSymbol,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ShellCommandParsingResult
     */
    const ShellCommandParsingResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult", () => [{
      no: 1,
      name: "parsing_failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "executable_commands",
      kind: "message",
      T: ShellCommandParsingResult_ExecutableCommand,
      repeated: true
    }, {
      no: 3,
      name: "has_redirects",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "has_command_substitution",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "all_redirects_are_dev_null",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "redirects",
      kind: "message",
      T: ShellCommandParsingResult_Redirect,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ShellCommandParsingResult.ExecutableCommandArg
     */
    const ShellCommandParsingResult_ExecutableCommandArg = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommandArg", () => [{
      no: 1,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ShellCommandParsingResult_ExecutableCommandArg"
    });

    /**
     * @generated from message aiserver.v1.ShellCommandParsingResult.ExecutableCommand
     */
    const ShellCommandParsingResult_ExecutableCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.ExecutableCommand", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "args",
      kind: "message",
      T: ShellCommandParsingResult_ExecutableCommandArg,
      repeated: true
    }, {
      no: 3,
      name: "full_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ShellCommandParsingResult_ExecutableCommand"
    });

    /**
     * @generated from message aiserver.v1.ShellCommandParsingResult.Redirect
     */
    const ShellCommandParsingResult_Redirect = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShellCommandParsingResult.Redirect", () => [{
      no: 1,
      name: "operator",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "destination_fds",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 3,
      name: "target_node_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "target_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ShellCommandParsingResult_Redirect"
    });

    /**
     * @generated from message aiserver.v1.RunTerminalCommandV2Params
     */
    const RunTerminalCommandV2Params = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Params", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cwd",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "new_session",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: RunTerminalCommandV2Params_ExecutionOptions,
      opt: true
    }, {
      no: 5,
      name: "is_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "require_user_approval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "parsing_result",
      kind: "message",
      T: ShellCommandParsingResult,
      opt: true
    }, {
      no: 8,
      name: "idle_timeout_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "requested_sandbox_policy",
      kind: "message",
      T: _agent_v1_sandbox_pb_js__WEBPACK_IMPORTED_MODULE_8__.SandboxPolicy,
      opt: true
    }, {
      no: 10,
      name: "file_output_threshold_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 11,
      name: "command_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "classifier_result",
      kind: "message",
      T: _agent_v1_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_9__.CommandClassifierResult,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunTerminalCommandV2Params.ExecutionOptions
     */
    const RunTerminalCommandV2Params_ExecutionOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Params.ExecutionOptions", () => [{
      no: 1,
      name: "timeout",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "skip_ai_check",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "command_run_timeout_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "command_change_check_interval_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "ai_finish_check_max_attempts",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "ai_finish_check_interval_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "delayer_interval_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "ai_check_for_hangs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "RunTerminalCommandV2Params_ExecutionOptions"
    });

    /**
     * @generated from message aiserver.v1.OutputLocation
     */
    const OutputLocation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OutputLocation", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "line_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.RunTerminalCommandV2Result
     */
    const RunTerminalCommandV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Result", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "popped_out_into_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "is_running_in_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "not_interrupted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "resulting_working_directory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "did_user_change",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "ended_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RunTerminalCommandEndedReason)
    }, {
      no: 10,
      name: "exit_code_v2",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "updated_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "output_raw",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "human_review_v2",
      kind: "message",
      T: HumanReview,
      opt: true
    }, {
      no: 14,
      name: "effective_sandbox_policy",
      kind: "message",
      T: _agent_v1_sandbox_pb_js__WEBPACK_IMPORTED_MODULE_8__.SandboxPolicy,
      opt: true
    }, {
      no: 15,
      name: "terminal_instance_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 16,
      name: "output_location",
      kind: "message",
      T: OutputLocation,
      opt: true
    }, {
      no: 17,
      name: "terminal_instance_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "background_shell_id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunTerminalCommandV2Stream
     */
    const RunTerminalCommandV2Stream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandV2Stream", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "parsing_result",
      kind: "message",
      T: ShellCommandParsingResult,
      opt: true
    }, {
      no: 8,
      name: "idle_timeout_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "requested_sandbox_policy",
      kind: "message",
      T: _agent_v1_sandbox_pb_js__WEBPACK_IMPORTED_MODULE_8__.SandboxPolicy,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchRulesStream
     */
    const FetchRulesStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchRulesStream", () => [{
      no: 1,
      name: "rule_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.WebSearchParams
     */
    const WebSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebSearchParams", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.WebSearchResult
     */
    const WebSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebSearchResult", () => [{
      no: 1,
      name: "references",
      kind: "message",
      T: WebSearchResult_WebReference,
      repeated: true
    }, {
      no: 2,
      name: "is_final",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WebSearchResult.WebReference
     */
    const WebSearchResult_WebReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebSearchResult.WebReference", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "chunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "WebSearchResult_WebReference"
    });

    /**
     * @generated from message aiserver.v1.WebSearchStream
     */
    const WebSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebSearchStream", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MCPParams
     */
    const MCPParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPParams", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: MCPParams_Tool,
      repeated: true
    }, {
      no: 2,
      name: "file_output_threshold_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MCPParams.Tool
     */
    const MCPParams_Tool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPParams.Tool", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "parameters",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "server_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "transcript_display",
      kind: "message",
      T: MCPParams_TranscriptDisplay,
      opt: true
    }], {
      localName: "MCPParams_Tool"
    });

    /**
     * Display strings keyed by tool-call phase.
     *
     * @generated from message aiserver.v1.MCPParams.TranscriptDisplay
     */
    const MCPParams_TranscriptDisplay = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPParams.TranscriptDisplay", () => [{
      no: 1,
      name: "loading",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "success",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "MCPParams_TranscriptDisplay"
    });

    /**
     * @generated from message aiserver.v1.MCPResult
     */
    const MCPResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPResult", () => [{
      no: 1,
      name: "selected_tool",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MCPStream
     */
    const MCPStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPStream", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: MCPParams_Tool,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListMcpResourcesParams
     */
    const ListMcpResourcesParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMcpResourcesParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListMcpResourcesResult
     */
    const ListMcpResourcesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMcpResourcesResult", () => [{
      no: 1,
      name: "resources",
      kind: "message",
      T: ListMcpResourcesResult_MCPResource,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListMcpResourcesResult.MCPResource
     */
    const ListMcpResourcesResult_MCPResource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMcpResourcesResult.MCPResource", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "annotations",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }], {
      localName: "ListMcpResourcesResult_MCPResource"
    });

    /**
     * @generated from message aiserver.v1.ReadMcpResourceParams
     */
    const ReadMcpResourceParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadMcpResourceParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "download_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadMcpResourceResult
     */
    const ReadMcpResourceResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadMcpResourceResult", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "content"
    }, {
      no: 6,
      name: "blob",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "content"
    }, {
      no: 7,
      name: "annotations",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.CallMcpToolParams
     */
    const CallMcpToolParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CallMcpToolParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool_args",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }]);

    /**
     * @generated from message aiserver.v1.CallMcpToolResult
     */
    const CallMcpToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CallMcpToolResult", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "result",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }]);

    /**
     * GetMcpTools - discover available MCP tools
     *
     * @generated from message aiserver.v1.GetMcpToolsParams
     */
    const GetMcpToolsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpToolsParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpToolsResult
     */
    const GetMcpToolsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpToolsResult", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "output_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchSymbolsParams
     */
    const SearchSymbolsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchSymbolsParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SearchSymbolsResult
     */
    const SearchSymbolsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchSymbolsResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: SearchSymbolsResult_SymbolMatch,
      repeated: true
    }, {
      no: 2,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchSymbolsResult.SymbolMatch
     */
    const SearchSymbolsResult_SymbolMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchSymbolsResult.SymbolMatch", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: Range
    }, {
      no: 4,
      name: "secondary_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "label_matches",
      kind: "message",
      T: MatchRange,
      repeated: true
    }, {
      no: 6,
      name: "description_matches",
      kind: "message",
      T: MatchRange,
      repeated: true
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }], {
      localName: "SearchSymbolsResult_SymbolMatch"
    });

    /**
     * @generated from message aiserver.v1.SearchSymbolsStream
     */
    const SearchSymbolsStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchSymbolsStream", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerFollowupParams
     */
    const BackgroundComposerFollowupParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
      no: 1,
      name: "proposed_followup",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerFollowupResult
     */
    const BackgroundComposerFollowupResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
      no: 1,
      name: "proposed_followup",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_sent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerFollowupStream
     */
    const BackgroundComposerFollowupStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupStream", []);

    /**
     * @generated from message aiserver.v1.SummarizeCodeParams
     */
    const SummarizeCodeParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeCodeParams", () => [{
      no: 1,
      name: "target_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "focus_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SummarizeCodeResult
     */
    const SummarizeCodeResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeCodeResult", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SummarizeCodeStream
     */
    const SummarizeCodeStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SummarizeCodeStream", []);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseParams
     */
    const KnowledgeBaseParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
      no: 1,
      name: "knowledge_to_store",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "existing_knowledge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseResult
     */
    const KnowledgeBaseResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "confirmation_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseStream
     */
    const KnowledgeBaseStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseStream", []);

    /**
     * @generated from message aiserver.v1.FetchPullRequestParams
     */
    const FetchPullRequestParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
      no: 1,
      name: "pull_number_or_commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "is_github",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchPullRequestResult
     */
    const FetchPullRequestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pr_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "external_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "comments",
      kind: "message",
      T: IssueComment,
      repeated: true
    }, {
      no: 12,
      name: "labels",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "assignees",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "is_issue",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "prompt_connect_github",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);