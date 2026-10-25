const StreamedBackToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamedBackToolCall", () => [{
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
      name: "read_semsearch_files_stream",
      kind: "message",
      T: ReadSemsearchFilesStream,
      oneof: "params"
    }, {
      no: 5,
      name: "ripgrep_search_stream",
      kind: "message",
      T: RipgrepSearchStream,
      oneof: "params"
    }, {
      no: 7,
      name: "read_file_stream",
      kind: "message",
      T: ReadFileStream,
      oneof: "params"
    }, {
      no: 12,
      name: "list_dir_stream",
      kind: "message",
      T: ListDirStream,
      oneof: "params"
    }, {
      no: 13,
      name: "edit_file_stream",
      kind: "message",
      T: EditFileStream,
      oneof: "params"
    }, {
      no: 14,
      name: "file_search_stream",
      kind: "message",
      T: ToolCallFileSearchStream,
      oneof: "params"
    }, {
      no: 19,
      name: "semantic_search_full_stream",
      kind: "message",
      T: SemanticSearchFullStream,
      oneof: "params"
    }, {
      no: 21,
      name: "delete_file_stream",
      kind: "message",
      T: DeleteFileStream,
      oneof: "params"
    }, {
      no: 22,
      name: "reapply_stream",
      kind: "message",
      T: ReapplyStream,
      oneof: "params"
    }, {
      no: 25,
      name: "run_terminal_command_v2_stream",
      kind: "message",
      T: RunTerminalCommandV2Stream,
      oneof: "params"
    }, {
      no: 26,
      name: "fetch_rules_stream",
      kind: "message",
      T: FetchRulesStream,
      oneof: "params"
    }, {
      no: 28,
      name: "web_search_stream",
      kind: "message",
      T: WebSearchStream,
      oneof: "params"
    }, {
      no: 29,
      name: "mcp_stream",
      kind: "message",
      T: MCPStream,
      oneof: "params"
    }, {
      no: 33,
      name: "search_symbols_stream",
      kind: "message",
      T: SearchSymbolsStream,
      oneof: "params"
    }, {
      no: 41,
      name: "gotodef_stream",
      kind: "message",
      T: GotodefStream,
      oneof: "params"
    }, {
      no: 34,
      name: "background_composer_followup_stream",
      kind: "message",
      T: BackgroundComposerFollowupStream,
      oneof: "params"
    }, {
      no: 35,
      name: "knowledge_base_stream",
      kind: "message",
      T: KnowledgeBaseStream,
      oneof: "params"
    }, {
      no: 36,
      name: "fetch_pull_request_stream",
      kind: "message",
      T: FetchPullRequestStream,
      oneof: "params"
    }, {
      no: 37,
      name: "deep_search_stream",
      kind: "message",
      T: DeepSearchStream,
      oneof: "params"
    }, {
      no: 38,
      name: "create_diagram_stream",
      kind: "message",
      T: CreateDiagramStream,
      oneof: "params"
    }, {
      no: 39,
      name: "fix_lints_stream",
      kind: "message",
      T: FixLintsStream,
      oneof: "params"
    }, {
      no: 40,
      name: "read_lints_stream",
      kind: "message",
      T: ReadLintsStream,
      oneof: "params"
    }, {
      no: 42,
      name: "task_stream",
      kind: "message",
      T: TaskStream,
      oneof: "params"
    }, {
      no: 43,
      name: "await_task_stream",
      kind: "message",
      T: AwaitTaskStream,
      oneof: "params"
    }, {
      no: 44,
      name: "todo_read_stream",
      kind: "message",
      T: TodoReadStream,
      oneof: "params"
    }, {
      no: 45,
      name: "todo_write_stream",
      kind: "message",
      T: TodoWriteStream,
      oneof: "params"
    }, {
      no: 52,
      name: "edit_file_v2_stream",
      kind: "message",
      T: EditFileV2Stream,
      oneof: "params"
    }, {
      no: 53,
      name: "list_dir_v2_stream",
      kind: "message",
      T: ListDirV2Stream,
      oneof: "params"
    }, {
      no: 54,
      name: "read_file_v2_stream",
      kind: "message",
      T: ReadFileV2Stream,
      oneof: "params"
    }, {
      no: 55,
      name: "ripgrep_raw_search_stream",
      kind: "message",
      T: RipgrepRawSearchStream,
      oneof: "params"
    }, {
      no: 56,
      name: "glob_file_search_stream",
      kind: "message",
      T: GlobFileSearchStream,
      oneof: "params"
    }, {
      no: 57,
      name: "create_plan_stream",
      kind: "message",
      T: CreatePlanStream,
      oneof: "params"
    }, {
      no: 58,
      name: "list_mcp_resources_stream",
      kind: "message",
      T: ListMcpResourcesStream,
      oneof: "params"
    }, {
      no: 59,
      name: "read_mcp_resource_stream",
      kind: "message",
      T: ReadMcpResourceStream,
      oneof: "params"
    }, {
      no: 60,
      name: "read_project_stream",
      kind: "message",
      T: ReadProjectStream,
      oneof: "params"
    }, {
      no: 61,
      name: "update_project_stream",
      kind: "message",
      T: UpdateProjectStream,
      oneof: "params"
    }, {
      no: 62,
      name: "task_v2_stream",
      kind: "message",
      T: TaskV2Stream,
      oneof: "params"
    }, {
      no: 63,
      name: "call_mcp_tool_stream",
      kind: "message",
      T: CallMcpToolStream,
      oneof: "params"
    }, {
      no: 64,
      name: "ask_question_stream",
      kind: "message",
      T: AskQuestionStream,
      oneof: "params"
    }, {
      no: 65,
      name: "switch_mode_stream",
      kind: "message",
      T: SwitchModeStream,
      oneof: "params"
    }, {
      no: 66,
      name: "computer_use_stream",
      kind: "message",
      T: ComputerUseStream,
      oneof: "params"
    }, {
      no: 67,
      name: "write_shell_stdin_stream",
      kind: "message",
      T: WriteShellStdinStream,
      oneof: "params"
    }, {
      no: 68,
      name: "web_fetch_stream",
      kind: "message",
      T: WebFetchStream,
      oneof: "params"
    }, {
      no: 69,
      name: "report_bugfix_results_stream",
      kind: "message",
      T: ReportBugfixResultsStream,
      oneof: "params"
    }, {
      no: 70,
      name: "mcp_auth_stream",
      kind: "message",
      T: McpAuthStream,
      oneof: "params"
    }, {
      no: 71,
      name: "connect_scm_stream",
      kind: "message",
      T: ConnectScmStream,
      oneof: "params"
    }, {
      no: 8,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "raw_args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "error",
      kind: "message",
      T: ToolResultError,
      opt: true
    }, {
      no: 50,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 51,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Similar to StreamedBackToolCall but uses regular params instead of stream params
     *
     * @generated from message aiserver.v1.StreamedBackToolCallV2
     */
    const StreamedBackToolCallV2 = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamedBackToolCallV2", () => [{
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
      no: 9,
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
      no: 48,
      name: "edit_file_v2_params",
      kind: "message",
      T: EditFileV2Params,
      oneof: "params"
    }, {
      no: 49,
      name: "list_dir_v2_params",
      kind: "message",
      T: ListDirV2Params,
      oneof: "params"
    }, {
      no: 61,
      name: "read_file_v2_params",
      kind: "message",
      T: ReadFileV2Params,
      oneof: "params"
    }, {
      no: 62,
      name: "ripgrep_raw_search_params",
      kind: "message",
      T: RipgrepRawSearchParams,
      oneof: "params"
    }, {
      no: 63,
      name: "glob_file_search_params",
      kind: "message",
      T: GlobFileSearchParams,
      oneof: "params"
    }, {
      no: 64,
      name: "create_plan_params",
      kind: "message",
      T: CreatePlanParams,
      oneof: "params"
    }, {
      no: 65,
      name: "list_mcp_resources_params",
      kind: "message",
      T: ListMcpResourcesParams,
      oneof: "params"
    }, {
      no: 66,
      name: "read_mcp_resource_params",
      kind: "message",
      T: ReadMcpResourceParams,
      oneof: "params"
    }, {
      no: 67,
      name: "read_project_params",
      kind: "message",
      T: ReadProjectParams,
      oneof: "params"
    }, {
      no: 68,
      name: "update_project_params",
      kind: "message",
      T: UpdateProjectParams,
      oneof: "params"
    }, {
      no: 69,
      name: "task_v2_params",
      kind: "message",
      T: TaskV2Params,
      oneof: "params"
    }, {
      no: 70,
      name: "call_mcp_tool_params",
      kind: "message",
      T: CallMcpToolParams,
      oneof: "params"
    }, {
      no: 71,
      name: "apply_agent_diff_params",
      kind: "message",
      T: ApplyAgentDiffParams,
      oneof: "params"
    }, {
      no: 72,
      name: "ask_question_params",
      kind: "message",
      T: AskQuestionParams,
      oneof: "params"
    }, {
      no: 73,
      name: "switch_mode_params",
      kind: "message",
      T: SwitchModeParams,
      oneof: "params"
    }, {
      no: 74,
      name: "computer_use_params",
      kind: "message",
      T: ComputerUseParams,
      oneof: "params"
    }, {
      no: 75,
      name: "write_shell_stdin_params",
      kind: "message",
      T: _agent_v1_background_shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_2__.WriteShellStdinArgs,
      oneof: "params"
    }, {
      no: 76,
      name: "record_screen_params",
      kind: "message",
      T: _agent_v1_record_screen_exec_pb_js__WEBPACK_IMPORTED_MODULE_3__.RecordScreenArgs,
      oneof: "params"
    }, {
      no: 77,
      name: "web_fetch_params",
      kind: "message",
      T: WebFetchParams,
      oneof: "params"
    }, {
      no: 78,
      name: "report_bugfix_results_params",
      kind: "message",
      T: ReportBugfixResultsParams,
      oneof: "params"
    }, {
      no: 79,
      name: "mcp_auth_params",
      kind: "message",
      T: McpAuthParams,
      oneof: "params"
    }, {
      no: 80,
      name: "get_mcp_tools_params",
      kind: "message",
      T: GetMcpToolsParams,
      oneof: "params"
    }, {
      no: 81,
      name: "connect_scm_params",
      kind: "message",
      T: ConnectScmParams,
      oneof: "params"
    }, {
      no: 8,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "raw_args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "error",
      kind: "message",
      T: ToolResultError,
      opt: true
    }, {
      no: 50,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 51,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EditFileV2Params
     */
    const EditFileV2Params = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileV2Params", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents_after_edit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "waiting_for_file_contents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "text",
      kind: "message",
      T: EditFileV2Params_StreamingEditText,
      oneof: "streaming_edit"
    }, {
      no: 5,
      name: "code",
      kind: "message",
      T: EditFileV2Params_StreamingEditCode,
      oneof: "streaming_edit"
    }, {
      no: 6,
      name: "should_send_back_linter_errors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "diff",
      kind: "message",
      T: EditFileResult_FileDiff,
      opt: true
    }, {
      no: 8,
      name: "result_for_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "streaming_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "no_codeblock",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "cloud_agent_edit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EditFileV2Params.StreamingEditText
     */
    const EditFileV2Params_StreamingEditText = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileV2Params.StreamingEditText", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "EditFileV2Params_StreamingEditText"
    });

    /**
     * @generated from message aiserver.v1.EditFileV2Params.StreamingEditCode
     */
    const EditFileV2Params_StreamingEditCode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileV2Params.StreamingEditCode", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "EditFileV2Params_StreamingEditCode"
    });

    /**
     * @generated from message aiserver.v1.EditFileV2Result
     */
    const EditFileV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileV2Result", () => [{
      no: 1,
      name: "contents_before_edit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "eol_sequence",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "detected_language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "file_was_created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "diff",
      kind: "message",
      T: EditFileResult_FileDiff,
      opt: true
    }, {
      no: 4,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }, {
      no: 6,
      name: "sent_back_linter_errors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "should_auto_fix_lints",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "human_review_v2",
      kind: "message",
      T: HumanReview,
      opt: true
    }, {
      no: 10,
      name: "result_for_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "contents_after_edit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "before_content_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "after_content_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.EditFileV2Stream
     */
    const EditFileV2Stream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileV2Stream", []);

    /**
     * @generated from message aiserver.v1.EditFileParams
     */
    const EditFileParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "blocking",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "should_edit_file_fail_for_large_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "old_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "new_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "allow_multiple_matches",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "use_whitespace_insensitive_fallback",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "use_did_you_mean_fuzzy_match",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "gracefully_handle_recoverable_errors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "line_ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LineRange,
      repeated: true
    }, {
      no: 13,
      name: "notebook_cell_idx",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 14,
      name: "is_new_cell",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "cell_language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "edit_category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "should_eagerly_process_lints",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EditFileResult
     */
    const EditFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult", () => [{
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
    }, {
      no: 6,
      name: "num_matches",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "whitespace_insensitive_fallback_found_match",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "no_match_found_in_line_ranges",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "recoverable_error",
      kind: "message",
      T: EditFileResult_RecoverableError,
      opt: true
    }, {
      no: 9,
      name: "num_lines_in_file",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "is_subagent_edit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "diff_became_no_op_due_to_on_save_fixes",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "human_review",
      kind: "message",
      T: EditFileResult_EditFileHumanReview,
      opt: true
    }, {
      no: 14,
      name: "human_feedback",
      kind: "message",
      T: EditFileResult_HumanFeedback,
      opt: true
    }, {
      no: 15,
      name: "should_eagerly_process_lints",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "human_review_v2",
      kind: "message",
      T: HumanReview,
      opt: true
    }, {
      no: 17,
      name: "were_all_new_linter_errors_resolved_by_this_edit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EditFileResult.FileDiff
     */
    const EditFileResult_FileDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult.FileDiff", () => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: EditFileResult_FileDiff_ChunkDiff,
      repeated: true
    }, {
      no: 2,
      name: "editor",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EditFileResult_FileDiff_Editor)
    }, {
      no: 3,
      name: "hit_timeout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "EditFileResult_FileDiff"
    });

    /**
     * @generated from enum aiserver.v1.EditFileResult.FileDiff.Editor
     */
    const EditFileResult_FileDiff_Editor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EditFileResult.FileDiff.Editor", [{
      no: 0,
      name: "EDITOR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EDITOR_AI",
      localName: "AI"
    }, {
      no: 2,
      name: "EDITOR_HUMAN",
      localName: "HUMAN"
    }]);

    /**
     * @generated from message aiserver.v1.EditFileResult.FileDiff.ChunkDiff
     */
    const EditFileResult_FileDiff_ChunkDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult.FileDiff.ChunkDiff", () => [{
      no: 1,
      name: "diff_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "old_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "new_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "old_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "new_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "lines_removed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "EditFileResult_FileDiff_ChunkDiff"
    });

    /**
     * @generated from message aiserver.v1.EditFileResult.RecoverableError
     */
    const EditFileResult_RecoverableError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult.RecoverableError", () => [{
      no: 1,
      name: "error_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EditFileResult_RecoverableError_RecoverableErrorType)
    }, {
      no: 2,
      name: "model_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "EditFileResult_RecoverableError"
    });

    /**
     * @generated from enum aiserver.v1.EditFileResult.RecoverableError.RecoverableErrorType
     */
    const EditFileResult_RecoverableError_RecoverableErrorType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EditFileResult.RecoverableError.RecoverableErrorType", [{
      no: 0,
      name: "RECOVERABLE_ERROR_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RECOVERABLE_ERROR_TYPE_SEARCH_STRING_NOT_FOUND",
      localName: "SEARCH_STRING_NOT_FOUND"
    }, {
      no: 2,
      name: "RECOVERABLE_ERROR_TYPE_AMBIGUOUS_SEARCH_STRING",
      localName: "AMBIGUOUS_SEARCH_STRING"
    }]);

    /**
     * Deprecated messages - CI doesn't let me delete them
     *
     * @generated from message aiserver.v1.EditFileResult.EditFileHumanReview
     */
    const EditFileResult_EditFileHumanReview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult.EditFileHumanReview", () => [{
      no: 1,
      name: "is_edit_accepted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "text_result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "stop_and_get_new_user_input",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "EditFileResult_EditFileHumanReview"
    });

    /**
     * @generated from message aiserver.v1.EditFileResult.HumanFeedback
     * @deprecated
     */
    const EditFileResult_HumanFeedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileResult.HumanFeedback", () => [{
      no: 1,
      name: "selected_option",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "feedback_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "submit_feedback_as_new_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "EditFileResult_HumanFeedback"
    });

    /**
     * @generated from message aiserver.v1.HumanReview
     */
    const HumanReview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HumanReview", () => [{
      no: 1,
      name: "selected_option",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "feedback_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "submit_feedback_as_new_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.EditFileStream
     */
    const EditFileStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditFileStream", []);

    /**
     * @generated from message aiserver.v1.ToolCallFileSearchParams
     */
    const ToolCallFileSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCallFileSearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToolCallFileSearchStream
     */
    const ToolCallFileSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCallFileSearchStream", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * There is a name clash with aiServer.proto
     *
     * @generated from message aiserver.v1.ToolCallFileSearchResult
     */
    const ToolCallFileSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCallFileSearchResult", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: ToolCallFileSearchResult_File,
      repeated: true
    }, {
      no: 2,
      name: "limit_hit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "num_results",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ToolCallFileSearchResult.File
     */
    const ToolCallFileSearchResult_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCallFileSearchResult.File", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ToolCallFileSearchResult_File"
    });

    /**
     * @generated from message aiserver.v1.ListDirParams
     */
    const ListDirParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirParams", () => [{
      no: 1,
      name: "directory_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListDirResult
     */
    const ListDirResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirResult", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: ListDirResult_File,
      repeated: true
    }, {
      no: 2,
      name: "directory_relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListDirResult.File
     */
    const ListDirResult_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirResult.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_directory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "size",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "last_modified",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 5,
      name: "num_children",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "ListDirResult_File"
    });

    /**
     * @generated from message aiserver.v1.ListDirStream
     */
    const ListDirStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirStream", []);

    /**
     * @generated from message aiserver.v1.ReadFileParams
     */
    const ReadFileParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "read_entire_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "start_line_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "end_line_one_indexed_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "file_is_allowed_to_be_read_entirely",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "max_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "max_chars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "min_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);