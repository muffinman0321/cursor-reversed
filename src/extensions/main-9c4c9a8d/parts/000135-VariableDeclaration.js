const DeleteFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteFileResult", () => [{
      no: 1,
      name: "rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "file_non_existent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "file_deleted_successfully",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteFileStream
     */
    const DeleteFileStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteFileStream", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BuiltinToolCall
     */
    const BuiltinToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BuiltinToolCall", () => [{
      no: 1,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BuiltinTool)
    }, {
      no: 2,
      name: "search_params",
      kind: "message",
      T: SearchParams,
      oneof: "params"
    }, {
      no: 3,
      name: "read_chunk_params",
      kind: "message",
      T: ReadChunkParams,
      oneof: "params"
    }, {
      no: 4,
      name: "gotodef_params",
      kind: "message",
      T: GotodefParams,
      oneof: "params"
    }, {
      no: 5,
      name: "edit_params",
      kind: "message",
      T: EditParams,
      oneof: "params"
    }, {
      no: 6,
      name: "undo_edit_params",
      kind: "message",
      T: UndoEditParams,
      oneof: "params"
    }, {
      no: 7,
      name: "end_params",
      kind: "message",
      T: EndParams,
      oneof: "params"
    }, {
      no: 8,
      name: "new_file_params",
      kind: "message",
      T: NewFileParams,
      oneof: "params"
    }, {
      no: 9,
      name: "add_test_params",
      kind: "message",
      T: AddTestParams,
      oneof: "params"
    }, {
      no: 10,
      name: "run_test_params",
      kind: "message",
      T: RunTestParams,
      oneof: "params"
    }, {
      no: 11,
      name: "delete_test_params",
      kind: "message",
      T: DeleteTestParams,
      oneof: "params"
    }, {
      no: 12,
      name: "save_file_params",
      kind: "message",
      T: SaveFileParams,
      oneof: "params"
    }, {
      no: 13,
      name: "get_tests_params",
      kind: "message",
      T: GetTestsParams,
      oneof: "params"
    }, {
      no: 14,
      name: "get_symbols_params",
      kind: "message",
      T: GetSymbolsParams,
      oneof: "params"
    }, {
      no: 15,
      name: "semantic_search_params",
      kind: "message",
      T: SemanticSearchParams,
      oneof: "params"
    }, {
      no: 16,
      name: "get_project_structure_params",
      kind: "message",
      T: GetProjectStructureParams,
      oneof: "params"
    }, {
      no: 17,
      name: "create_rm_files_params",
      kind: "message",
      T: CreateRmFilesParams,
      oneof: "params"
    }, {
      no: 18,
      name: "run_terminal_commands_params",
      kind: "message",
      T: RunTerminalCommandsParams,
      oneof: "params"
    }, {
      no: 19,
      name: "new_edit_params",
      kind: "message",
      T: NewEditParams,
      oneof: "params"
    }, {
      no: 20,
      name: "read_with_linter_params",
      kind: "message",
      T: ReadWithLinterParams,
      oneof: "params"
    }, {
      no: 21,
      name: "add_ui_step_params",
      kind: "message",
      T: AddUiStepParams,
      oneof: "params"
    }, {
      no: 23,
      name: "read_semsearch_files_params",
      kind: "message",
      T: ReadSemsearchFilesParams,
      oneof: "params"
    }, {
      no: 26,
      name: "delete_file_params",
      kind: "message",
      T: DeleteFileParams,
      oneof: "params"
    }, {
      no: 22,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BuiltinToolResult
     */
    const BuiltinToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BuiltinToolResult", () => [{
      no: 1,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BuiltinTool)
    }, {
      no: 2,
      name: "search_result",
      kind: "message",
      T: SearchResult,
      oneof: "result"
    }, {
      no: 3,
      name: "read_chunk_result",
      kind: "message",
      T: ReadChunkResult,
      oneof: "result"
    }, {
      no: 4,
      name: "gotodef_result",
      kind: "message",
      T: GotodefResult,
      oneof: "result"
    }, {
      no: 5,
      name: "edit_result",
      kind: "message",
      T: EditResult,
      oneof: "result"
    }, {
      no: 6,
      name: "undo_edit_result",
      kind: "message",
      T: UndoEditResult,
      oneof: "result"
    }, {
      no: 7,
      name: "end_result",
      kind: "message",
      T: EndResult,
      oneof: "result"
    }, {
      no: 8,
      name: "new_file_result",
      kind: "message",
      T: NewFileResult,
      oneof: "result"
    }, {
      no: 9,
      name: "add_test_result",
      kind: "message",
      T: AddTestResult,
      oneof: "result"
    }, {
      no: 10,
      name: "run_test_result",
      kind: "message",
      T: RunTestResult,
      oneof: "result"
    }, {
      no: 11,
      name: "delete_test_result",
      kind: "message",
      T: DeleteTestResult,
      oneof: "result"
    }, {
      no: 12,
      name: "save_file_result",
      kind: "message",
      T: SaveFileResult,
      oneof: "result"
    }, {
      no: 13,
      name: "get_tests_result",
      kind: "message",
      T: GetTestsResult,
      oneof: "result"
    }, {
      no: 14,
      name: "get_symbols_result",
      kind: "message",
      T: GetSymbolsResult,
      oneof: "result"
    }, {
      no: 15,
      name: "semantic_search_result",
      kind: "message",
      T: SemanticSearchResult,
      oneof: "result"
    }, {
      no: 16,
      name: "get_project_structure_result",
      kind: "message",
      T: GetProjectStructureResult,
      oneof: "result"
    }, {
      no: 17,
      name: "create_rm_files_result",
      kind: "message",
      T: CreateRmFilesResult,
      oneof: "result"
    }, {
      no: 18,
      name: "run_terminal_commands_result",
      kind: "message",
      T: RunTerminalCommandsResult,
      oneof: "result"
    }, {
      no: 19,
      name: "new_edit_result",
      kind: "message",
      T: NewEditResult,
      oneof: "result"
    }, {
      no: 20,
      name: "read_with_linter_result",
      kind: "message",
      T: ReadWithLinterResult,
      oneof: "result"
    }, {
      no: 21,
      name: "add_ui_step_result",
      kind: "message",
      T: AddUiStepResult,
      oneof: "result"
    }, {
      no: 22,
      name: "read_semsearch_files_result",
      kind: "message",
      T: ReadSemsearchFilesResult,
      oneof: "result"
    }, {
      no: 24,
      name: "delete_file_result",
      kind: "message",
      T: DeleteFileResult,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.AddUiStepParams
     */
    const AddUiStepParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddUiStepParams", () => [{
      no: 1,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "search_results",
      kind: "message",
      T: AddUiStepParams_SearchResults,
      oneof: "step"
    }]);

    /**
     * maybe add a message id
     * string message_id = 2;
     *
     * @generated from message aiserver.v1.AddUiStepParams.SearchResult
     */
    const AddUiStepParams_SearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddUiStepParams.SearchResult", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AddUiStepParams_SearchResult"
    });

    /**
     * @generated from message aiserver.v1.AddUiStepParams.SearchResults
     */
    const AddUiStepParams_SearchResults = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddUiStepParams.SearchResults", () => [{
      no: 1,
      name: "search_results",
      kind: "message",
      T: AddUiStepParams_SearchResult,
      repeated: true
    }], {
      localName: "AddUiStepParams_SearchResults"
    });

    /**
     * @generated from message aiserver.v1.AddUiStepResult
     */
    const AddUiStepResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddUiStepResult", []);

    /**
     * TODO: Handle server side tool results
     *
     * @generated from message aiserver.v1.ServerSideToolResult
     */
    const ServerSideToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServerSideToolResult", []);

    /**
     * @generated from message aiserver.v1.ToolCall
     */
    const ToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCall", () => [{
      no: 1,
      name: "builtin_tool_call",
      kind: "message",
      T: BuiltinToolCall,
      oneof: "tool_call"
    }, {
      no: 2,
      name: "custom_tool_call",
      kind: "message",
      T: CustomToolCall,
      oneof: "tool_call"
    }]);

    /**
     * @generated from message aiserver.v1.ToolResult
     */
    const ToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolResult", () => [{
      no: 1,
      name: "builtin_tool_result",
      kind: "message",
      T: BuiltinToolResult,
      oneof: "tool_result"
    }, {
      no: 2,
      name: "custom_tool_result",
      kind: "message",
      T: CustomToolResult,
      oneof: "tool_result"
    }, {
      no: 3,
      name: "error_tool_result",
      kind: "message",
      T: ErrorToolResult,
      oneof: "tool_result"
    }]);

    /**
     * @generated from message aiserver.v1.ReadWithLinterParams
     */
    const ReadWithLinterParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadWithLinterParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReadWithLinterResult
     */
    const ReadWithLinterResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadWithLinterResult", () => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.Diagnostic,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RunTerminalCommandsParams
     */
    const RunTerminalCommandsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandsParams", () => [{
      no: 1,
      name: "commands",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "commands_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunTerminalCommandsResult
     */
    const RunTerminalCommandsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunTerminalCommandsResult", () => [{
      no: 1,
      name: "outputs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateRmFilesParams
     */
    const CreateRmFilesParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateRmFilesParams", () => [{
      no: 1,
      name: "removed_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "created_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "created_directory_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateRmFilesResult
     */
    const CreateRmFilesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateRmFilesResult", () => [{
      no: 1,
      name: "created_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "removed_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetProjectStructureParams
     */
    const GetProjectStructureParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProjectStructureParams", []);

    /**
     * @generated from message aiserver.v1.GetProjectStructureResult
     */
    const GetProjectStructureResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProjectStructureResult", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: GetProjectStructureResult_File,
      repeated: true
    }, {
      no: 2,
      name: "root_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * message Folder {
     *   string relative_workspace_path = 1;
     *   repeated Folder folders = 2;
     *   repeated File files = 3;
     * }
     *
     * @generated from message aiserver.v1.GetProjectStructureResult.File
     */
    const GetProjectStructureResult_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProjectStructureResult.File", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "outline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetProjectStructureResult_File"
    });

    /**
     * @generated from message aiserver.v1.NewFileParams
     */
    const NewFileParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NewFileParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchParams
     */
    const SemanticSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "include_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "exclude_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "top_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "grab_whole_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.Range
     */
    const Range = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Range", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_character",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_character",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.MatchRange
     */
    const MatchRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MatchRange", () => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchResult
     */
    const SemanticSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: SemanticSearchResult_Item,
      repeated: true
    }, {
      no: 2,
      name: "files",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchResult.Item
     */
    const SemanticSearchResult_Item = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchResult.Item", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SimpleRange
    }, {
      no: 5,
      name: "original_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "detailed_lines",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.DetailedLine,
      repeated: true
    }], {
      localName: "SemanticSearchResult_Item"
    });

    /**
     * @generated from message aiserver.v1.SearchParams
     */
    const SearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "regex",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "include_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "exclude_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "filename_search",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SearchToolFileSearchResult
     */
    const SearchToolFileSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchToolFileSearchResult", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "num_matches",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "potentially_relevant_lines",
      kind: "message",
      T: SearchToolFileSearchResult_Line,
      repeated: true
    }, {
      no: 4,
      name: "cropped",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SearchToolFileSearchResult.Line
     */
    const SearchToolFileSearchResult_Line = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchToolFileSearchResult.Line", () => [{
      no: 1,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "SearchToolFileSearchResult_Line"
    });

    /**
     * @generated from message aiserver.v1.SearchResult
     */
    const SearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchResult", () => [{
      no: 1,
      name: "file_results",
      kind: "message",
      T: SearchToolFileSearchResult,
      repeated: true
    }, {
      no: 2,
      name: "num_total_matches",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "num_total_matched_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "num_total_may_be_incomplete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "files_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ReadChunkParams
     */
    const ReadChunkParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadChunkParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadChunkResult
     */
    const ReadChunkResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadChunkResult", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "total_num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "cropped",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * for now, no arguments here. we just undo the latest edit
     *
     * @generated from message aiserver.v1.UndoEditParams
     */
    const UndoEditParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UndoEditParams", []);

    /**
     * @generated from message aiserver.v1.EndParams
     */
    const EndParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EndParams", []);

    /**
     * @generated from message aiserver.v1.NewFileResult
     */
    const NewFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NewFileResult", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UndoEditResult
     */
    const UndoEditResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UndoEditResult", () => [{
      no: 1,
      name: "feedback",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "context_start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "context_total_num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "file_total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.EndResult
     */
    const EndResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EndResult", []);

    /**
     * @generated from message aiserver.v1.CustomToolCall
     */
    const CustomToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CustomToolCall", () => [{
      no: 1,
      name: "tool_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "params",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ScratchpadResult
     */
    const ScratchpadResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScratchpadResult", []);

    /**
     * @generated from message aiserver.v1.CustomToolResult
     */
    const CustomToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CustomToolResult", () => [{
      no: 1,
      name: "tool_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GotodefParams
     */
    const GotodefParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GotodefParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "symbol",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Detailed information about a definition location
     *
     * @generated from message aiserver.v1.GotodefDefinition
     */
    const GotodefDefinition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GotodefDefinition", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "fully_qualified_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "symbol_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "code_context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GotodefResult
     */
    const GotodefResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GotodefResult", () => [{
      no: 1,
      name: "definitions",
      kind: "message",
      T: GotodefDefinition,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ErrorToolResult
     */
    const ErrorToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ErrorToolResult", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.NewEditParams
     */
    const NewEditParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NewEditParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "edit_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "first_edit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Nothing needed for now
     *
     * @generated from message aiserver.v1.NewEditResult
     */
    const NewEditResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NewEditResult", []);

    /**
     * @generated from message aiserver.v1.EditParams
     */
    const EditParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "replace_num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "new_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "replace_whole_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "edit_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "frontend_edit_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EditParams_FrontendEditType)
    }, {
      no: 8,
      name: "auto_fix_all_linter_errors_in_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * what kind of edit version to use on the frontend
     * this is useful for experimentation
     *
     * @generated from enum aiserver.v1.EditParams.FrontendEditType
     */
    const EditParams_FrontendEditType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EditParams.FrontendEditType", [{
      no: 0,
      name: "FRONTEND_EDIT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FRONTEND_EDIT_TYPE_INLINE_DIFFS",
      localName: "INLINE_DIFFS"
    }, {
      no: 2,
      name: "FRONTEND_EDIT_TYPE_SIMPLE",
      localName: "SIMPLE"
    }]);

    /**
     * @generated from message aiserver.v1.EditResult
     */
    const EditResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditResult", () => [{
      no: 1,
      name: "feedback",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "context_start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "file_total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "structured_feedback",
      kind: "message",
      T: EditResult_Feedback,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EditResult.RelatedInformation
     */
    const EditResult_RelatedInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditResult.RelatedInformation", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "EditResult_RelatedInformation"
    });

    /**
     * @generated from message aiserver.v1.EditResult.Feedback
     */
    const EditResult_Feedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditResult.Feedback", () => [{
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
      T: EditResult_RelatedInformation,
      repeated: true
    }], {
      localName: "EditResult_Feedback"
    });

    /**
     * TODO: it is possible that this is not the right format for adding tests... but that's ok
     * for now we're just making something that works. we can fix things later
     * if a test with the same name already exists, it is replaced
     *
     * @generated from message aiserver.v1.AddTestParams
     */
    const AddTestParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTestParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "test_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "test_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AddTestResult
     */
    const AddTestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTestResult", () => [{
      no: 1,
      name: "feedback",
      kind: "message",
      T: AddTestResult_Feedback,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddTestResult.RelatedInformation
     */
    const AddTestResult_RelatedInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTestResult.RelatedInformation", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AddTestResult_RelatedInformation"
    });