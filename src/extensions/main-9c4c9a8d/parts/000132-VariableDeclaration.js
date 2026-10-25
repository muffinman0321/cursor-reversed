const ClientSideToolV2 = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ClientSideToolV2", [{
      no: 0,
      name: "CLIENT_SIDE_TOOL_V2_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CLIENT_SIDE_TOOL_V2_READ_SEMSEARCH_FILES",
      localName: "READ_SEMSEARCH_FILES"
    }, {
      no: 3,
      name: "CLIENT_SIDE_TOOL_V2_RIPGREP_SEARCH",
      localName: "RIPGREP_SEARCH"
    }, {
      no: 5,
      name: "CLIENT_SIDE_TOOL_V2_READ_FILE",
      localName: "READ_FILE"
    }, {
      no: 6,
      name: "CLIENT_SIDE_TOOL_V2_LIST_DIR",
      localName: "LIST_DIR"
    }, {
      no: 7,
      name: "CLIENT_SIDE_TOOL_V2_EDIT_FILE",
      localName: "EDIT_FILE"
    }, {
      no: 8,
      name: "CLIENT_SIDE_TOOL_V2_FILE_SEARCH",
      localName: "FILE_SEARCH"
    }, {
      no: 9,
      name: "CLIENT_SIDE_TOOL_V2_SEMANTIC_SEARCH_FULL",
      localName: "SEMANTIC_SEARCH_FULL"
    }, {
      no: 11,
      name: "CLIENT_SIDE_TOOL_V2_DELETE_FILE",
      localName: "DELETE_FILE"
    }, {
      no: 12,
      name: "CLIENT_SIDE_TOOL_V2_REAPPLY",
      localName: "REAPPLY"
    }, {
      no: 15,
      name: "CLIENT_SIDE_TOOL_V2_RUN_TERMINAL_COMMAND_V2",
      localName: "RUN_TERMINAL_COMMAND_V2"
    }, {
      no: 16,
      name: "CLIENT_SIDE_TOOL_V2_FETCH_RULES",
      localName: "FETCH_RULES"
    }, {
      no: 18,
      name: "CLIENT_SIDE_TOOL_V2_WEB_SEARCH",
      localName: "WEB_SEARCH"
    }, {
      no: 19,
      name: "CLIENT_SIDE_TOOL_V2_MCP",
      localName: "MCP"
    }, {
      no: 23,
      name: "CLIENT_SIDE_TOOL_V2_SEARCH_SYMBOLS",
      localName: "SEARCH_SYMBOLS"
    }, {
      no: 24,
      name: "CLIENT_SIDE_TOOL_V2_BACKGROUND_COMPOSER_FOLLOWUP",
      localName: "BACKGROUND_COMPOSER_FOLLOWUP"
    }, {
      no: 25,
      name: "CLIENT_SIDE_TOOL_V2_KNOWLEDGE_BASE",
      localName: "KNOWLEDGE_BASE"
    }, {
      no: 26,
      name: "CLIENT_SIDE_TOOL_V2_FETCH_PULL_REQUEST",
      localName: "FETCH_PULL_REQUEST"
    }, {
      no: 27,
      name: "CLIENT_SIDE_TOOL_V2_DEEP_SEARCH",
      localName: "DEEP_SEARCH"
    }, {
      no: 28,
      name: "CLIENT_SIDE_TOOL_V2_CREATE_DIAGRAM",
      localName: "CREATE_DIAGRAM"
    }, {
      no: 29,
      name: "CLIENT_SIDE_TOOL_V2_FIX_LINTS",
      localName: "FIX_LINTS"
    }, {
      no: 30,
      name: "CLIENT_SIDE_TOOL_V2_READ_LINTS",
      localName: "READ_LINTS"
    }, {
      no: 31,
      name: "CLIENT_SIDE_TOOL_V2_GO_TO_DEFINITION",
      localName: "GO_TO_DEFINITION"
    }, {
      no: 32,
      name: "CLIENT_SIDE_TOOL_V2_TASK",
      localName: "TASK"
    }, {
      no: 33,
      name: "CLIENT_SIDE_TOOL_V2_AWAIT_TASK",
      localName: "AWAIT_TASK"
    }, {
      no: 34,
      name: "CLIENT_SIDE_TOOL_V2_TODO_READ",
      localName: "TODO_READ"
    }, {
      no: 35,
      name: "CLIENT_SIDE_TOOL_V2_TODO_WRITE",
      localName: "TODO_WRITE"
    }, {
      no: 38,
      name: "CLIENT_SIDE_TOOL_V2_EDIT_FILE_V2",
      localName: "EDIT_FILE_V2"
    }, {
      no: 39,
      name: "CLIENT_SIDE_TOOL_V2_LIST_DIR_V2",
      localName: "LIST_DIR_V2"
    }, {
      no: 40,
      name: "CLIENT_SIDE_TOOL_V2_READ_FILE_V2",
      localName: "READ_FILE_V2"
    }, {
      no: 41,
      name: "CLIENT_SIDE_TOOL_V2_RIPGREP_RAW_SEARCH",
      localName: "RIPGREP_RAW_SEARCH"
    }, {
      no: 42,
      name: "CLIENT_SIDE_TOOL_V2_GLOB_FILE_SEARCH",
      localName: "GLOB_FILE_SEARCH"
    }, {
      no: 43,
      name: "CLIENT_SIDE_TOOL_V2_CREATE_PLAN",
      localName: "CREATE_PLAN"
    }, {
      no: 44,
      name: "CLIENT_SIDE_TOOL_V2_LIST_MCP_RESOURCES",
      localName: "LIST_MCP_RESOURCES"
    }, {
      no: 45,
      name: "CLIENT_SIDE_TOOL_V2_READ_MCP_RESOURCE",
      localName: "READ_MCP_RESOURCE"
    }, {
      no: 46,
      name: "CLIENT_SIDE_TOOL_V2_READ_PROJECT",
      localName: "READ_PROJECT"
    }, {
      no: 47,
      name: "CLIENT_SIDE_TOOL_V2_UPDATE_PROJECT",
      localName: "UPDATE_PROJECT"
    }, {
      no: 48,
      name: "CLIENT_SIDE_TOOL_V2_TASK_V2",
      localName: "TASK_V2"
    }, {
      no: 49,
      name: "CLIENT_SIDE_TOOL_V2_CALL_MCP_TOOL",
      localName: "CALL_MCP_TOOL"
    }, {
      no: 50,
      name: "CLIENT_SIDE_TOOL_V2_APPLY_AGENT_DIFF",
      localName: "APPLY_AGENT_DIFF"
    }, {
      no: 51,
      name: "CLIENT_SIDE_TOOL_V2_ASK_QUESTION",
      localName: "ASK_QUESTION"
    }, {
      no: 52,
      name: "CLIENT_SIDE_TOOL_V2_SWITCH_MODE",
      localName: "SWITCH_MODE"
    }, {
      no: 53,
      name: "CLIENT_SIDE_TOOL_V2_GENERATE_IMAGE",
      localName: "GENERATE_IMAGE"
    }, {
      no: 54,
      name: "CLIENT_SIDE_TOOL_V2_COMPUTER_USE",
      localName: "COMPUTER_USE"
    }, {
      no: 55,
      name: "CLIENT_SIDE_TOOL_V2_WRITE_SHELL_STDIN",
      localName: "WRITE_SHELL_STDIN"
    }, {
      no: 56,
      name: "CLIENT_SIDE_TOOL_V2_RECORD_SCREEN",
      localName: "RECORD_SCREEN"
    }, {
      no: 57,
      name: "CLIENT_SIDE_TOOL_V2_WEB_FETCH",
      localName: "WEB_FETCH"
    }, {
      no: 58,
      name: "CLIENT_SIDE_TOOL_V2_REPORT_BUGFIX_RESULTS",
      localName: "REPORT_BUGFIX_RESULTS"
    }, {
      no: 59,
      name: "CLIENT_SIDE_TOOL_V2_AI_ATTRIBUTION",
      localName: "AI_ATTRIBUTION"
    }, {
      no: 60,
      name: "CLIENT_SIDE_TOOL_V2_MCP_AUTH",
      localName: "MCP_AUTH"
    }, {
      no: 61,
      name: "CLIENT_SIDE_TOOL_V2_REFLECT",
      localName: "REFLECT"
    }, {
      no: 62,
      name: "CLIENT_SIDE_TOOL_V2_AWAIT",
      localName: "AWAIT"
    }, {
      no: 63,
      name: "CLIENT_SIDE_TOOL_V2_GET_MCP_TOOLS",
      localName: "GET_MCP_TOOLS"
    }, {
      no: 65,
      name: "CLIENT_SIDE_TOOL_V2_SEND_TO_USER",
      localName: "SEND_TO_USER"
    }, {
      no: 66,
      name: "CLIENT_SIDE_TOOL_V2_CONNECT_SCM",
      localName: "CONNECT_SCM"
    }]);

    /**
     * @generated from enum aiserver.v1.ShellType
     */
    const ShellType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ShellType", [{
      no: 0,
      name: "SHELL_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SHELL_TYPE_BASH",
      localName: "BASH"
    }, {
      no: 2,
      name: "SHELL_TYPE_POWERSHELL",
      localName: "POWERSHELL"
    }]);

    /**
     * @generated from enum aiserver.v1.BuiltinTool
     */
    const BuiltinTool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BuiltinTool", [{
      no: 0,
      name: "BUILTIN_TOOL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUILTIN_TOOL_SEARCH",
      localName: "SEARCH"
    }, {
      no: 2,
      name: "BUILTIN_TOOL_READ_CHUNK",
      localName: "READ_CHUNK"
    }, {
      no: 3,
      name: "BUILTIN_TOOL_GOTODEF",
      localName: "GOTODEF"
    }, {
      no: 4,
      name: "BUILTIN_TOOL_EDIT",
      localName: "EDIT"
    }, {
      no: 5,
      name: "BUILTIN_TOOL_UNDO_EDIT",
      localName: "UNDO_EDIT"
    }, {
      no: 6,
      name: "BUILTIN_TOOL_END",
      localName: "END"
    }, {
      no: 7,
      name: "BUILTIN_TOOL_NEW_FILE",
      localName: "NEW_FILE"
    }, {
      no: 8,
      name: "BUILTIN_TOOL_ADD_TEST",
      localName: "ADD_TEST"
    }, {
      no: 9,
      name: "BUILTIN_TOOL_RUN_TEST",
      localName: "RUN_TEST"
    }, {
      no: 10,
      name: "BUILTIN_TOOL_DELETE_TEST",
      localName: "DELETE_TEST"
    }, {
      no: 11,
      name: "BUILTIN_TOOL_SAVE_FILE",
      localName: "SAVE_FILE"
    }, {
      no: 12,
      name: "BUILTIN_TOOL_GET_TESTS",
      localName: "GET_TESTS"
    }, {
      no: 13,
      name: "BUILTIN_TOOL_GET_SYMBOLS",
      localName: "GET_SYMBOLS"
    }, {
      no: 14,
      name: "BUILTIN_TOOL_SEMANTIC_SEARCH",
      localName: "SEMANTIC_SEARCH"
    }, {
      no: 15,
      name: "BUILTIN_TOOL_GET_PROJECT_STRUCTURE",
      localName: "GET_PROJECT_STRUCTURE"
    }, {
      no: 16,
      name: "BUILTIN_TOOL_CREATE_RM_FILES",
      localName: "CREATE_RM_FILES"
    }, {
      no: 17,
      name: "BUILTIN_TOOL_RUN_TERMINAL_COMMANDS",
      localName: "RUN_TERMINAL_COMMANDS"
    }, {
      no: 18,
      name: "BUILTIN_TOOL_NEW_EDIT",
      localName: "NEW_EDIT"
    }, {
      no: 19,
      name: "BUILTIN_TOOL_READ_WITH_LINTER",
      localName: "READ_WITH_LINTER"
    }]);

    /**
     * @generated from enum aiserver.v1.RunTerminalCommandEndedReason
     */
    const RunTerminalCommandEndedReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RunTerminalCommandEndedReason", [{
      no: 0,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_COMPLETED",
      localName: "EXECUTION_COMPLETED"
    }, {
      no: 2,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_ABORTED",
      localName: "EXECUTION_ABORTED"
    }, {
      no: 3,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_FAILED",
      localName: "EXECUTION_FAILED"
    }, {
      no: 4,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_ERROR_OCCURRED_CHECKING_REASON",
      localName: "ERROR_OCCURRED_CHECKING_REASON"
    }, {
      no: 5,
      name: "RUN_TERMINAL_COMMAND_ENDED_REASON_IDLE_TIMEOUT",
      localName: "IDLE_TIMEOUT"
    }]);

    /**
     * @generated from message aiserver.v1.ReapplyParams
     */
    const ReapplyParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReapplyParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ApplyAgentDiffParams
     */
    const ApplyAgentDiffParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyAgentDiffParams", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReapplyResult
     */
    const ReapplyResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReapplyResult", () => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: EditFileResult_FileDiff
    }, {
      no: 2,
      name: "is_applied",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "apply_failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }, {
      no: 5,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchRulesParams
     */
    const FetchRulesParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchRulesParams", () => [{
      no: 1,
      name: "rule_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchRulesResult
     */
    const FetchRulesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchRulesResult", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CursorRule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReapplyStream
     */
    const ReapplyStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReapplyStream", []);

    /**
     * @generated from message aiserver.v1.SemanticSearchArguments
     */
    const SemanticSearchArguments = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchArguments", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_directories",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToolResultError
     */
    const ToolResultError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResultError", () => [{
      no: 1,
      name: "client_visible_error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_visible_error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "actual_error_message_only_send_from_client_to_server_never_the_other_way_around_because_that_may_be_a_security_risk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "edit_file_error_details",
      kind: "message",
      T: ToolResultError_EditFileError,
      oneof: "error_details"
    }, {
      no: 6,
      name: "search_replace_error_details",
      kind: "message",
      T: ToolResultError_SearchReplaceError,
      oneof: "error_details"
    }]);

    /**
     * @generated from message aiserver.v1.ToolResultError.EditFileError
     */
    const ToolResultError_EditFileError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResultError.EditFileError", () => [{
      no: 1,
      name: "num_lines_in_file_before_edit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ToolResultError_EditFileError"
    });

    /**
     * @generated from message aiserver.v1.ToolResultError.SearchReplaceError
     */
    const ToolResultError_SearchReplaceError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResultError.SearchReplaceError", () => [{
      no: 1,
      name: "num_lines_in_file_before_edit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ToolResultError_SearchReplaceError"
    });

    /**
     * the call itself may take some time to compute the args!
     *
     * @generated from message aiserver.v1.ClientSideToolV2Call
     */
    const ClientSideToolV2Call = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientSideToolV2Call", () => [{
      no: 1,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ClientSideToolV2)
    }, {
      no: 2,
      name: "read_semsearch_files_params",
      kind: "message",
      T: ReadSemsearchFilesParams,
      oneof: "params"
    }, {
      no: 5,
      name: "ripgrep_search_params",
      kind: "message",
      T: RipgrepSearchParams,
      oneof: "params"
    }, {
      no: 8,
      name: "read_file_params",
      kind: "message",
      T: ReadFileParams,
      oneof: "params"
    }, {
      no: 12,
      name: "list_dir_params",
      kind: "message",
      T: ListDirParams,
      oneof: "params"
    }, {
      no: 13,
      name: "edit_file_params",
      kind: "message",
      T: EditFileParams,
      oneof: "params"
    }, {
      no: 16,
      name: "file_search_params",
      kind: "message",
      T: ToolCallFileSearchParams,
      oneof: "params"
    }, {
      no: 17,
      name: "semantic_search_full_params",
      kind: "message",
      T: SemanticSearchFullParams,
      oneof: "params"
    }, {
      no: 19,
      name: "delete_file_params",
      kind: "message",
      T: DeleteFileParams,
      oneof: "params"
    }, {
      no: 20,
      name: "reapply_params",
      kind: "message",
      T: ReapplyParams,
      oneof: "params"
    }, {
      no: 23,
      name: "run_terminal_command_v2_params",
      kind: "message",
      T: RunTerminalCommandV2Params,
      oneof: "params"
    }, {
      no: 24,
      name: "fetch_rules_params",
      kind: "message",
      T: FetchRulesParams,
      oneof: "params"
    }, {
      no: 26,
      name: "web_search_params",
      kind: "message",
      T: WebSearchParams,
      oneof: "params"
    }, {
      no: 27,
      name: "mcp_params",
      kind: "message",
      T: MCPParams,
      oneof: "params"
    }, {
      no: 31,
      name: "search_symbols_params",
      kind: "message",
      T: SearchSymbolsParams,
      oneof: "params"
    }, {
      no: 41,
      name: "gotodef_params",
      kind: "message",
      T: GotodefParams,
      oneof: "params"
    }, {
      no: 32,
      name: "background_composer_followup_params",
      kind: "message",
      T: BackgroundComposerFollowupParams,
      oneof: "params"
    }, {
      no: 33,
      name: "knowledge_base_params",
      kind: "message",
      T: KnowledgeBaseParams,
      oneof: "params"
    }, {
      no: 34,
      name: "fetch_pull_request_params",
      kind: "message",
      T: FetchPullRequestParams,
      oneof: "params"
    }, {
      no: 35,
      name: "deep_search_params",
      kind: "message",
      T: DeepSearchParams,
      oneof: "params"
    }, {
      no: 36,
      name: "create_diagram_params",
      kind: "message",
      T: CreateDiagramParams,
      oneof: "params"
    }, {
      no: 37,
      name: "fix_lints_params",
      kind: "message",
      T: FixLintsParams,
      oneof: "params"
    }, {
      no: 38,
      name: "read_lints_params",
      kind: "message",
      T: ReadLintsParams,
      oneof: "params"
    }, {
      no: 42,
      name: "task_params",
      kind: "message",
      T: TaskParams,
      oneof: "params"
    }, {
      no: 43,
      name: "await_task_params",
      kind: "message",
      T: AwaitTaskParams,
      oneof: "params"
    }, {
      no: 44,
      name: "todo_read_params",
      kind: "message",
      T: TodoReadParams,
      oneof: "params"
    }, {
      no: 45,
      name: "todo_write_params",
      kind: "message",
      T: TodoWriteParams,
      oneof: "params"
    }, {
      no: 50,
      name: "edit_file_v2_params",
      kind: "message",
      T: EditFileV2Params,
      oneof: "params"
    }, {
      no: 52,
      name: "list_dir_v2_params",
      kind: "message",
      T: ListDirV2Params,
      oneof: "params"
    }, {
      no: 53,
      name: "read_file_v2_params",
      kind: "message",
      T: ReadFileV2Params,
      oneof: "params"
    }, {
      no: 54,
      name: "ripgrep_raw_search_params",
      kind: "message",
      T: RipgrepRawSearchParams,
      oneof: "params"
    }, {
      no: 55,
      name: "glob_file_search_params",
      kind: "message",
      T: GlobFileSearchParams,
      oneof: "params"
    }, {
      no: 56,
      name: "create_plan_params",
      kind: "message",
      T: CreatePlanParams,
      oneof: "params"
    }, {
      no: 57,
      name: "list_mcp_resources_params",
      kind: "message",
      T: ListMcpResourcesParams,
      oneof: "params"
    }, {
      no: 58,
      name: "read_mcp_resource_params",
      kind: "message",
      T: ReadMcpResourceParams,
      oneof: "params"
    }, {
      no: 59,
      name: "read_project_params",
      kind: "message",
      T: ReadProjectParams,
      oneof: "params"
    }, {
      no: 60,
      name: "update_project_params",
      kind: "message",
      T: UpdateProjectParams,
      oneof: "params"
    }, {
      no: 61,
      name: "task_v2_params",
      kind: "message",
      T: TaskV2Params,
      oneof: "params"
    }, {
      no: 62,
      name: "call_mcp_tool_params",
      kind: "message",
      T: CallMcpToolParams,
      oneof: "params"
    }, {
      no: 63,
      name: "apply_agent_diff_params",
      kind: "message",
      T: ApplyAgentDiffParams,
      oneof: "params"
    }, {
      no: 64,
      name: "ask_question_params",
      kind: "message",
      T: AskQuestionParams,
      oneof: "params"
    }, {
      no: 65,
      name: "switch_mode_params",
      kind: "message",
      T: SwitchModeParams,
      oneof: "params"
    }, {
      no: 66,
      name: "computer_use_params",
      kind: "message",
      T: ComputerUseParams,
      oneof: "params"
    }, {
      no: 67,
      name: "write_shell_stdin_params",
      kind: "message",
      T: _agent_v1_background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteShellStdinArgs,
      oneof: "params"
    }, {
      no: 68,
      name: "record_screen_params",
      kind: "message",
      T: _agent_v1_record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__.RecordScreenArgs,
      oneof: "params"
    }, {
      no: 69,
      name: "web_fetch_params",
      kind: "message",
      T: WebFetchParams,
      oneof: "params"
    }, {
      no: 70,
      name: "report_bugfix_results_params",
      kind: "message",
      T: ReportBugfixResultsParams,
      oneof: "params"
    }, {
      no: 71,
      name: "mcp_auth_params",
      kind: "message",
      T: McpAuthParams,
      oneof: "params"
    }, {
      no: 72,
      name: "get_mcp_tools_params",
      kind: "message",
      T: GetMcpToolsParams,
      oneof: "params"
    }, {
      no: 73,
      name: "connect_scm_params",
      kind: "message",
      T: ConnectScmParams,
      oneof: "params"
    }, {
      no: 3,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "timeout_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 9,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "is_streaming",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "is_last_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 51,
      name: "internal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "raw_args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 48,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 49,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ClientSideToolV2Result
     */
    const ClientSideToolV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientSideToolV2Result", () => [{
      no: 1,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ClientSideToolV2)
    }, {
      no: 2,
      name: "read_semsearch_files_result",
      kind: "message",
      T: ReadSemsearchFilesResult,
      oneof: "result"
    }, {
      no: 4,
      name: "ripgrep_search_result",
      kind: "message",
      T: RipgrepSearchResult,
      oneof: "result"
    }, {
      no: 6,
      name: "read_file_result",
      kind: "message",
      T: ReadFileResult,
      oneof: "result"
    }, {
      no: 9,
      name: "list_dir_result",
      kind: "message",
      T: ListDirResult,
      oneof: "result"
    }, {
      no: 10,
      name: "edit_file_result",
      kind: "message",
      T: EditFileResult,
      oneof: "result"
    }, {
      no: 11,
      name: "file_search_result",
      kind: "message",
      T: ToolCallFileSearchResult,
      oneof: "result"
    }, {
      no: 18,
      name: "semantic_search_full_result",
      kind: "message",
      T: SemanticSearchFullResult,
      oneof: "result"
    }, {
      no: 20,
      name: "delete_file_result",
      kind: "message",
      T: DeleteFileResult,
      oneof: "result"
    }, {
      no: 21,
      name: "reapply_result",
      kind: "message",
      T: ReapplyResult,
      oneof: "result"
    }, {
      no: 24,
      name: "run_terminal_command_v2_result",
      kind: "message",
      T: RunTerminalCommandV2Result,
      oneof: "result"
    }, {
      no: 25,
      name: "fetch_rules_result",
      kind: "message",
      T: FetchRulesResult,
      oneof: "result"
    }, {
      no: 27,
      name: "web_search_result",
      kind: "message",
      T: WebSearchResult,
      oneof: "result"
    }, {
      no: 28,
      name: "mcp_result",
      kind: "message",
      T: MCPResult,
      oneof: "result"
    }, {
      no: 32,
      name: "search_symbols_result",
      kind: "message",
      T: SearchSymbolsResult,
      oneof: "result"
    }, {
      no: 33,
      name: "background_composer_followup_result",
      kind: "message",
      T: BackgroundComposerFollowupResult,
      oneof: "result"
    }, {
      no: 34,
      name: "knowledge_base_result",
      kind: "message",
      T: KnowledgeBaseResult,
      oneof: "result"
    }, {
      no: 36,
      name: "fetch_pull_request_result",
      kind: "message",
      T: FetchPullRequestResult,
      oneof: "result"
    }, {
      no: 37,
      name: "deep_search_result",
      kind: "message",
      T: DeepSearchResult,
      oneof: "result"
    }, {
      no: 38,
      name: "create_diagram_result",
      kind: "message",
      T: CreateDiagramResult,
      oneof: "result"
    }, {
      no: 39,
      name: "fix_lints_result",
      kind: "message",
      T: FixLintsResult,
      oneof: "result"
    }, {
      no: 40,
      name: "read_lints_result",
      kind: "message",
      T: ReadLintsResult,
      oneof: "result"
    }, {
      no: 41,
      name: "gotodef_result",
      kind: "message",
      T: GotodefResult,
      oneof: "result"
    }, {
      no: 42,
      name: "task_result",
      kind: "message",
      T: TaskResult,
      oneof: "result"
    }, {
      no: 43,
      name: "await_task_result",
      kind: "message",
      T: AwaitTaskResult,
      oneof: "result"
    }, {
      no: 44,
      name: "todo_read_result",
      kind: "message",
      T: TodoReadResult,
      oneof: "result"
    }, {
      no: 45,
      name: "todo_write_result",
      kind: "message",
      T: TodoWriteResult,
      oneof: "result"
    }, {
      no: 51,
      name: "edit_file_v2_result",
      kind: "message",
      T: EditFileV2Result,
      oneof: "result"
    }, {
      no: 52,
      name: "list_dir_v2_result",
      kind: "message",
      T: ListDirV2Result,
      oneof: "result"
    }, {
      no: 53,
      name: "read_file_v2_result",
      kind: "message",
      T: ReadFileV2Result,
      oneof: "result"
    }, {
      no: 54,
      name: "ripgrep_raw_search_result",
      kind: "message",
      T: RipgrepRawSearchResult,
      oneof: "result"
    }, {
      no: 55,
      name: "glob_file_search_result",
      kind: "message",
      T: GlobFileSearchResult,
      oneof: "result"
    }, {
      no: 56,
      name: "create_plan_result",
      kind: "message",
      T: CreatePlanResult,
      oneof: "result"
    }, {
      no: 57,
      name: "list_mcp_resources_result",
      kind: "message",
      T: ListMcpResourcesResult,
      oneof: "result"
    }, {
      no: 58,
      name: "read_mcp_resource_result",
      kind: "message",
      T: ReadMcpResourceResult,
      oneof: "result"
    }, {
      no: 59,
      name: "read_project_result",
      kind: "message",
      T: ReadProjectResult,
      oneof: "result"
    }, {
      no: 60,
      name: "update_project_result",
      kind: "message",
      T: UpdateProjectResult,
      oneof: "result"
    }, {
      no: 61,
      name: "task_v2_result",
      kind: "message",
      T: TaskV2Result,
      oneof: "result"
    }, {
      no: 62,
      name: "call_mcp_tool_result",
      kind: "message",
      T: CallMcpToolResult,
      oneof: "result"
    }, {
      no: 63,
      name: "apply_agent_diff_result",
      kind: "message",
      T: _agent_v1_apply_agent_diff_tool_pb_js__WEBPACK_IMPORTED_MODULE_4__.ApplyAgentDiffResult,
      oneof: "result"
    }, {
      no: 64,
      name: "ask_question_result",
      kind: "message",
      T: AskQuestionResult,
      oneof: "result"
    }, {
      no: 65,
      name: "switch_mode_result",
      kind: "message",
      T: SwitchModeResult,
      oneof: "result"
    }, {
      no: 66,
      name: "computer_use_result",
      kind: "message",
      T: ComputerUseResult,
      oneof: "result"
    }, {
      no: 67,
      name: "generate_image_result",
      kind: "message",
      T: _agent_v1_generate_image_tool_pb_js__WEBPACK_IMPORTED_MODULE_5__.GenerateImageResult,
      oneof: "result"
    }, {
      no: 68,
      name: "write_shell_stdin_result",
      kind: "message",
      T: _agent_v1_background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteShellStdinResult,
      oneof: "result"
    }, {
      no: 69,
      name: "record_screen_result",
      kind: "message",
      T: _agent_v1_record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__.RecordScreenResult,
      oneof: "result"
    }, {
      no: 70,
      name: "web_fetch_result",
      kind: "message",
      T: WebFetchResult,
      oneof: "result"
    }, {
      no: 71,
      name: "report_bugfix_results_result",
      kind: "message",
      T: ReportBugfixResultsResult,
      oneof: "result"
    }, {
      no: 72,
      name: "ai_attribution_result",
      kind: "message",
      T: _agent_v1_ai_attribution_tool_pb_js__WEBPACK_IMPORTED_MODULE_6__.AiAttributionResult,
      oneof: "result"
    }, {
      no: 73,
      name: "mcp_auth_result",
      kind: "message",
      T: McpAuthResult,
      oneof: "result"
    }, {
      no: 74,
      name: "get_mcp_tools_result",
      kind: "message",
      T: GetMcpToolsResult,
      oneof: "result"
    }, {
      no: 75,
      name: "connect_scm_result",
      kind: "message",
      T: ConnectScmResult,
      oneof: "result"
    }, {
      no: 35,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "error",
      kind: "message",
      T: ToolResultError,
      opt: true
    }, {
      no: 48,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 49,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 50,
      name: "attachments",
      kind: "message",
      T: ToolResultAttachments,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.NudgeMessage
     */
    const NudgeMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NudgeMessage", () => [{
      no: 1,
      name: "raw_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToolResultAttachments
     */
    const ToolResultAttachments = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResultAttachments", () => [{
      no: 1,
      name: "original_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 2,
      name: "updated_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 3,
      name: "nudge_messages",
      kind: "message",
      T: NudgeMessage,
      repeated: true
    }, {
      no: 4,
      name: "should_show_todo_write_reminder",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "todo_reminder_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ToolResultAttachments_TodoReminderType)
    }, {
      no: 6,
      name: "discovery_budget_reminder",
      kind: "message",
      T: ToolResultAttachments_DiscoveryBudgetReminder,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.ToolResultAttachments.TodoReminderType
     */
    const ToolResultAttachments_TodoReminderType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ToolResultAttachments.TodoReminderType", [{
      no: 0,
      name: "TODO_REMINDER_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TODO_REMINDER_TYPE_EVERY_10_TURNS",
      localName: "EVERY_10_TURNS"
    }, {
      no: 2,
      name: "TODO_REMINDER_TYPE_AFTER_EDIT",
      localName: "AFTER_EDIT"
    }]);

    /**
     * @generated from message aiserver.v1.ToolResultAttachments.DiscoveryBudgetReminder
     */
    const ToolResultAttachments_DiscoveryBudgetReminder = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResultAttachments.DiscoveryBudgetReminder", () => [{
      no: 1,
      name: "discovery_rounds_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "discovery_effort",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ToolResultAttachments_DiscoveryBudgetReminder"
    });

    /**
     * @generated from message aiserver.v1.StreamedBackPartialToolCall
     */
    const StreamedBackPartialToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamedBackPartialToolCall", () => [{
      no: 1,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ClientSideToolV2)
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 5,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);