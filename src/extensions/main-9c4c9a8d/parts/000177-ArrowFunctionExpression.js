(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */ContextIntent: () => (/* binding */ContextIntent),
      /* harmony export */ContextIntent_ChatHistory: () => (/* binding */ContextIntent_ChatHistory),
      /* harmony export */ContextIntent_CmdKCurrentFile: () => (/* binding */ContextIntent_CmdKCurrentFile),
      /* harmony export */ContextIntent_CmdKDefinitions: () => (/* binding */ContextIntent_CmdKDefinitions),
      /* harmony export */ContextIntent_CmdKQueryEtc: () => (/* binding */ContextIntent_CmdKQueryEtc),
      /* harmony export */ContextIntent_CodeSelection: () => (/* binding */ContextIntent_CodeSelection),
      /* harmony export */ContextIntent_CodebaseChunks: () => (/* binding */ContextIntent_CodebaseChunks),
      /* harmony export */ContextIntent_CommitNotes: () => (/* binding */ContextIntent_CommitNotes),
      /* harmony export */ContextIntent_CustomInstructions: () => (/* binding */ContextIntent_CustomInstructions),
      /* harmony export */ContextIntent_DiffHistory: () => (/* binding */ContextIntent_DiffHistory),
      /* harmony export */ContextIntent_Documentation: () => (/* binding */ContextIntent_Documentation),
      /* harmony export */ContextIntent_File: () => (/* binding */ContextIntent_File),
      /* harmony export */ContextIntent_File_Mode: () => (/* binding */ContextIntent_File_Mode),
      /* harmony export */ContextIntent_Lints: () => (/* binding */ContextIntent_Lints),
      /* harmony export */ContextIntent_Lints_CmdKScope: () => (/* binding */ContextIntent_Lints_CmdKScope),
      /* harmony export */ContextIntent_Lints_FileScope: () => (/* binding */ContextIntent_Lints_FileScope),
      /* harmony export */ContextIntent_LspSubgraph: () => (/* binding */ContextIntent_LspSubgraph),
      /* harmony export */ContextIntent_PastCmdkConversationsInDiffSessions: () => (/* binding */ContextIntent_PastCmdkConversationsInDiffSessions),
      /* harmony export */ContextIntent_RecentLocations: () => (/* binding */ContextIntent_RecentLocations),
      /* harmony export */ContextIntent_Symbol: () => (/* binding */ContextIntent_Symbol),
      /* harmony export */ContextIntent_TerminalCmdKDefaults: () => (/* binding */ContextIntent_TerminalCmdKDefaults),
      /* harmony export */ContextIntent_TerminalHistory: () => (/* binding */ContextIntent_TerminalHistory),
      /* harmony export */ContextIntent_Type: () => (/* binding */ContextIntent_Type),
      /* harmony export */ContextIntent_VisibleTabs: () => (/* binding */ContextIntent_VisibleTabs),
      /* harmony export */ContextItem: () => (/* binding */ContextItem),
      /* harmony export */ContextItemStatus: () => (/* binding */ContextItemStatus),
      /* harmony export */ContextItemStatus_PostGenerationEvaluation: () => (/* binding */ContextItemStatus_PostGenerationEvaluation),
      /* harmony export */ContextItem_ChatHistory: () => (/* binding */ContextItem_ChatHistory),
      /* harmony export */ContextItem_CmdKImmediateContext: () => (/* binding */ContextItem_CmdKImmediateContext),
      /* harmony export */ContextItem_CmdKImmediateContext_Line: () => (/* binding */ContextItem_CmdKImmediateContext_Line),
      /* harmony export */ContextItem_CmdKQuery: () => (/* binding */ContextItem_CmdKQuery),
      /* harmony export */ContextItem_CmdKQueryHistory: () => (/* binding */ContextItem_CmdKQueryHistory),
      /* harmony export */ContextItem_CmdKQueryHistoryInDiffSession: () => (/* binding */ContextItem_CmdKQueryHistoryInDiffSession),
      /* harmony export */ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession: () => (/* binding */ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession),
      /* harmony export */ContextItem_CmdKSelection: () => (/* binding */ContextItem_CmdKSelection),
      /* harmony export */ContextItem_CommitNoteChunk: () => (/* binding */ContextItem_CommitNoteChunk),
      /* harmony export */ContextItem_CustomInstructions: () => (/* binding */ContextItem_CustomInstructions),
      /* harmony export */ContextItem_DocumentationChunk: () => (/* binding */ContextItem_DocumentationChunk),
      /* harmony export */ContextItem_FileChunk: () => (/* binding */ContextItem_FileChunk),
      /* harmony export */ContextItem_FileDiffHistory: () => (/* binding */ContextItem_FileDiffHistory),
      /* harmony export */ContextItem_GoToDefinitionResult: () => (/* binding */ContextItem_GoToDefinitionResult),
      /* harmony export */ContextItem_Lints: () => (/* binding */ContextItem_Lints),
      /* harmony export */ContextItem_Lints_Line: () => (/* binding */ContextItem_Lints_Line),
      /* harmony export */ContextItem_LspSubgraphChunk: () => (/* binding */ContextItem_LspSubgraphChunk),
      /* harmony export */ContextItem_NotebookCellOutput: () => (/* binding */ContextItem_NotebookCellOutput),
      /* harmony export */ContextItem_OutlineChunk: () => (/* binding */ContextItem_OutlineChunk),
      /* harmony export */ContextItem_SparseFileChunk: () => (/* binding */ContextItem_SparseFileChunk),
      /* harmony export */ContextItem_SparseFileChunk_Line: () => (/* binding */ContextItem_SparseFileChunk_Line),
      /* harmony export */ContextItem_TerminalCmdKQuery: () => (/* binding */ContextItem_TerminalCmdKQuery),
      /* harmony export */ContextItem_TerminalCmdKQueryHistory: () => (/* binding */ContextItem_TerminalCmdKQueryHistory),
      /* harmony export */ContextItem_TerminalHistory: () => (/* binding */ContextItem_TerminalHistory),
      /* harmony export */ContextStatusUpdate: () => (/* binding */ContextStatusUpdate),
      /* harmony export */MissingContextItems: () => (/* binding */MissingContextItems),
      /* harmony export */PotentiallyCachedContextItem: () => (/* binding */PotentiallyCachedContextItem)
      /* harmony export */
    });
    /* harmony import */
    var _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
    /* harmony import */
    var _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(58);
    /* harmony import */
    var _cpp_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(181);
    /* harmony import */
    var _lsp_subgraph_pb_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(182);
    // @generated by protoc-gen-es v1.10.1 with parameter "target=js+dts"
    // @generated from file aiserver/v1/context.proto (package aiserver.v1, syntax proto3)
    /* eslint-disable */
    // @ts-nocheck

    /**
     * @generated from message aiserver.v1.PotentiallyCachedContextItem
     */
    const PotentiallyCachedContextItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentiallyCachedContextItem", () => [{
      no: 1,
      name: "context_item",
      kind: "message",
      T: ContextItem,
      oneof: "item"
    }, {
      no: 2,
      name: "context_item_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "item"
    }]);

    /**
     * @generated from message aiserver.v1.ContextStatusUpdate
     */
    const ContextStatusUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextStatusUpdate", () => [{
      no: 1,
      name: "context_item_statuses",
      kind: "message",
      T: ContextItemStatus,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MissingContextItems
     */
    const MissingContextItems = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MissingContextItems", () => [{
      no: 2,
      name: "missing_context_item_hashes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ContextItemStatus
     */
    const ContextItemStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItemStatus", () => [{
      no: 1,
      name: "context_item_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "shown_to_the_model",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 4,
      name: "percentage_of_available_space",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 5,
      name: "post_generation_evaluation",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ContextItemStatus_PostGenerationEvaluation)
    }]);

    /**
     * @generated from enum aiserver.v1.ContextItemStatus.PostGenerationEvaluation
     */
    const ContextItemStatus_PostGenerationEvaluation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ContextItemStatus.PostGenerationEvaluation", [{
      no: 0,
      name: "POST_GENERATION_EVALUATION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "POST_GENERATION_EVALUATION_USEFUL",
      localName: "USEFUL"
    }, {
      no: 2,
      name: "POST_GENERATION_EVALUATION_USELESS",
      localName: "USELESS"
    }]);

    /**
     * the context item is the unit of context
     * it cannot be split up
     * each one should be independently renderable and not depend on anything else — not actually obvious to me!
     * if T is the rendered length of the context item, the space used by the serialized context item must be O(T)
     *
     * @generated from message aiserver.v1.ContextItem
     */
    const ContextItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ContextIntent
    }, {
      no: 2,
      name: "file_chunk",
      kind: "message",
      T: ContextItem_FileChunk,
      oneof: "item"
    }, {
      no: 3,
      name: "outline_chunk",
      kind: "message",
      T: ContextItem_OutlineChunk,
      oneof: "item"
    }, {
      no: 4,
      name: "cmd_k_selection",
      kind: "message",
      T: ContextItem_CmdKSelection,
      oneof: "item"
    }, {
      no: 5,
      name: "cmd_k_immediate_context",
      kind: "message",
      T: ContextItem_CmdKImmediateContext,
      oneof: "item"
    }, {
      no: 6,
      name: "cmd_k_query",
      kind: "message",
      T: ContextItem_CmdKQuery,
      oneof: "item"
    }, {
      no: 7,
      name: "cmd_k_query_history",
      kind: "message",
      T: ContextItem_CmdKQueryHistory,
      oneof: "item"
    }, {
      no: 8,
      name: "custom_instructions",
      kind: "message",
      T: ContextItem_CustomInstructions,
      oneof: "item"
    }, {
      no: 9,
      name: "go_to_definition_result",
      kind: "message",
      T: ContextItem_GoToDefinitionResult,
      oneof: "item"
    }, {
      no: 10,
      name: "documentation_chunk",
      kind: "message",
      T: ContextItem_DocumentationChunk,
      oneof: "item"
    }, {
      no: 11,
      name: "lints",
      kind: "message",
      T: ContextItem_Lints,
      oneof: "item"
    }, {
      no: 12,
      name: "chat_history",
      kind: "message",
      T: ContextItem_ChatHistory,
      oneof: "item"
    }, {
      no: 13,
      name: "notebook_cell_output",
      kind: "message",
      T: ContextItem_NotebookCellOutput,
      oneof: "item"
    }, {
      no: 14,
      name: "terminal_history",
      kind: "message",
      T: ContextItem_TerminalHistory,
      oneof: "item"
    }, {
      no: 15,
      name: "terminal_cmd_k_query",
      kind: "message",
      T: ContextItem_TerminalCmdKQuery,
      oneof: "item"
    }, {
      no: 16,
      name: "terminal_cmd_k_query_history",
      kind: "message",
      T: ContextItem_TerminalCmdKQueryHistory,
      oneof: "item"
    }, {
      no: 17,
      name: "sparse_file_chunk",
      kind: "message",
      T: ContextItem_SparseFileChunk,
      oneof: "item"
    }, {
      no: 18,
      name: "lsp_subgraph_chunk",
      kind: "message",
      T: ContextItem_LspSubgraphChunk,
      oneof: "item"
    }, {
      no: 19,
      name: "commit_note_chunk",
      kind: "message",
      T: ContextItem_CommitNoteChunk,
      oneof: "item"
    }, {
      no: 20,
      name: "file_diff_history",
      kind: "message",
      T: ContextItem_FileDiffHistory,
      oneof: "item"
    }, {
      no: 21,
      name: "cmd_k_query_history_in_diff_session",
      kind: "message",
      T: ContextItem_CmdKQueryHistoryInDiffSession,
      oneof: "item"
    }, {
      no: 22,
      name: "project_rule",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CursorRule,
      oneof: "item"
    }]);

    /**
     * file chunk is just a plain simple chunk taken directly from a file
     * processed chunks are either OutlineChunks or something else!
     *
     * @generated from message aiserver.v1.ContextItem.FileChunk
     */
    const ContextItem_FileChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "chunk_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_FileChunk"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.SparseFileChunk
     */
    const ContextItem_SparseFileChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: ContextItem_SparseFileChunk_Line,
      repeated: true
    }, {
      no: 3,
      name: "total_number_of_lines_in_file",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "cell_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "ContextItem_SparseFileChunk"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.SparseFileChunk.Line
     */
    const ContextItem_SparseFileChunk_Line = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_SparseFileChunk_Line"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.OutlineChunk
     */
    const ContextItem_OutlineChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "full_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LineRange
    }], {
      localName: "ContextItem_OutlineChunk"
    });

    /**
     * generates also have a cmd-k selection!
     * for generates, we always add an empty line to generate within
     * so the selection will be whitespace only! but it always is included!
     *
     * @generated from message aiserver.v1.ContextItem.CmdKSelection
     */
    const ContextItem_CmdKSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_CmdKSelection"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.FileDiffHistory
     */
    const ContextItem_FileDiffHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
      no: 1,
      name: "cpp_file_diff_history",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_2__.CppFileDiffHistory
    }, {
      no: 2,
      name: "how_many_diffs_ago",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "is_very_recent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ContextItem_FileDiffHistory"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CmdKImmediateContext
     */
    const ContextItem_CmdKImmediateContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: ContextItem_CmdKImmediateContext_Line,
      repeated: true
    }, {
      no: 3,
      name: "total_number_of_lines_in_file",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "cell_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "ContextItem_CmdKImmediateContext"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CmdKImmediateContext.Line
     */
    const ContextItem_CmdKImmediateContext_Line = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_CmdKImmediateContext_Line"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CmdKQuery
     */
    const ContextItem_CmdKQuery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextItem_CmdKQuery"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.TerminalCmdKQuery
     */
    const ContextItem_TerminalCmdKQuery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextItem_TerminalCmdKQuery"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.TerminalCmdKQueryHistory
     */
    const ContextItem_TerminalCmdKQueryHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: ContextItem_TerminalCmdKQuery
    }, {
      no: 2,
      name: "query_history",
      kind: "message",
      T: ContextItem_TerminalCmdKQueryHistory
    }, {
      no: 5,
      name: "context_item_hashes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "suggested_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextItem_TerminalCmdKQueryHistory"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CmdKQueryHistory
     */
    const ContextItem_CmdKQueryHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: ContextItem_CmdKQuery
    }, {
      no: 2,
      name: "immediate_context",
      kind: "message",
      T: ContextItem_CmdKImmediateContext
    }, {
      no: 3,
      name: "selection",
      kind: "message",
      T: ContextItem_CmdKSelection
    }, {
      no: 4,
      name: "query_history",
      kind: "message",
      T: ContextItem_CmdKQueryHistory
    }, {
      no: 5,
      name: "context_item_hashes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "timestamp",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "timestamp_double",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "ContextItem_CmdKQueryHistory"
    });

    /**
     * this lets ppl do multiple cmdks in the same session
     * kinda worried it'll make the model confused though - what if the ppl get angry and tell it to do X in file Y, but then it thinks it should do X in file Z?
     * that's surprising to user
     *
     * @generated from message aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession
     */
    const ContextItem_CmdKQueryHistoryInDiffSession = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
      no: 1,
      name: "past_cmdk_queries",
      kind: "message",
      T: ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession,
      repeated: true
    }, {
      no: 3,
      name: "curr_timestamp_double",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }], {
      localName: "ContextItem_CmdKQueryHistoryInDiffSession"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession
     */
    const ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: ContextItem_CmdKQuery
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "cmdk_was_accepted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "timestamp_double",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "timestamp_for_diff_interleaving",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 8,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.ChatHistory
     */
    const ContextItem_ChatHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
      no: 1,
      name: "user_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "assistant_response",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "chat_history",
      kind: "message",
      T: ContextItem_ChatHistory
    }, {
      no: 4,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "timestamp",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "timestamp_double",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "ContextItem_ChatHistory"
    });

    /**
     * TODO: should this be split into multiple context items? how should we use context items that clearly need to be seen in context with each other, but may be really big and need to be chosen how big they should be?
     *
     * @generated from message aiserver.v1.ContextItem.TerminalHistory
     */
    const ContextItem_TerminalHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
      no: 1,
      name: "history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "cwd_full",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "cwd_relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "timestamp",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "timestamp_double",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "ContextItem_TerminalHistory"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CustomInstructions
     */
    const ContextItem_CustomInstructions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
      no: 1,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextItem_CustomInstructions"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.GoToDefinitionResult
     */
    const ContextItem_GoToDefinitionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "column_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "definition_chunk",
      kind: "message",
      T: ContextItem_FileChunk
    }], {
      localName: "ContextItem_GoToDefinitionResult"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.DocumentationChunk
     */
    const ContextItem_DocumentationChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
      no: 1,
      name: "doc_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "documentation_chunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }], {
      localName: "ContextItem_DocumentationChunk"
    });

    /**
     * we currently keep many lints in the same context item
     * the reason is that many of them build on each other, and it is probably easier to see all of them together
     * they are also all generally small enough that they don't need to be reranked separately
     * if we ever want to rerank separately, just introduce a new message here, called SingleLint or something like that
     *
     * @generated from message aiserver.v1.ContextItem.Lints
     */
    const ContextItem_Lints = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lints",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.Lint,
      repeated: true
    }, {
      no: 3,
      name: "context_lines",
      kind: "message",
      T: ContextItem_Lints_Line,
      repeated: true
    }], {
      localName: "ContextItem_Lints"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.Lints.Line
     */
    const ContextItem_Lints_Line = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_Lints_Line"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.NotebookCellOutput
     */
    const ContextItem_NotebookCellOutput = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cell_output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "cell_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ContextItem_NotebookCellOutput"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.LspSubgraphChunk
     */
    const ContextItem_LspSubgraphChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
      no: 1,
      name: "lsp_subgraph_full_context",
      kind: "message",
      T: _lsp_subgraph_pb_js__WEBPACK_IMPORTED_MODULE_3__.LspSubgraphFullContext
    }], {
      localName: "ContextItem_LspSubgraphChunk"
    });

    /**
     * @generated from message aiserver.v1.ContextItem.CommitNoteChunk
     */
    const ContextItem_CommitNoteChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
      no: 1,
      name: "note",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextItem_CommitNoteChunk"
    });

    /**
     * hmm why should the context intent be a proto type?
     * does the server ever need the context intent?
     * oh yeah it needs to know the context intent for each context item i think
     *
     * @generated from message aiserver.v1.ContextIntent
     */
    const ContextIntent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ContextIntent_Type)
    }, {
      no: 15,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: ContextIntent_File,
      oneof: "intent"
    }, {
      no: 3,
      name: "code_selection",
      kind: "message",
      T: ContextIntent_CodeSelection,
      oneof: "intent"
    }, {
      no: 5,
      name: "lints",
      kind: "message",
      T: ContextIntent_Lints,
      oneof: "intent"
    }, {
      no: 6,
      name: "recent_locations",
      kind: "message",
      T: ContextIntent_RecentLocations,
      oneof: "intent"
    }, {
      no: 8,
      name: "cmd_k_current_file",
      kind: "message",
      T: ContextIntent_CmdKCurrentFile,
      oneof: "intent"
    }, {
      no: 9,
      name: "cmd_k_query_etc",
      kind: "message",
      T: ContextIntent_CmdKQueryEtc,
      oneof: "intent"
    }, {
      no: 14,
      name: "terminal_cmd_k_defaults",
      kind: "message",
      T: ContextIntent_TerminalCmdKDefaults,
      oneof: "intent"
    }, {
      no: 10,
      name: "cmd_k_definitions",
      kind: "message",
      T: ContextIntent_CmdKDefinitions,
      oneof: "intent"
    }, {
      no: 11,
      name: "documentation",
      kind: "message",
      T: ContextIntent_Documentation,
      oneof: "intent"
    }, {
      no: 12,
      name: "custom_instructions",
      kind: "message",
      T: ContextIntent_CustomInstructions,
      oneof: "intent"
    }, {
      no: 13,
      name: "chat_history",
      kind: "message",
      T: ContextIntent_ChatHistory,
      oneof: "intent"
    }, {
      no: 16,
      name: "terminal_history",
      kind: "message",
      T: ContextIntent_TerminalHistory,
      oneof: "intent"
    }, {
      no: 17,
      name: "visible_tabs",
      kind: "message",
      T: ContextIntent_VisibleTabs,
      oneof: "intent"
    }, {
      no: 18,
      name: "lsp_subgraph",
      kind: "message",
      T: ContextIntent_LspSubgraph,
      oneof: "intent"
    }, {
      no: 19,
      name: "commit_notes",
      kind: "message",
      T: ContextIntent_CommitNotes,
      oneof: "intent"
    }, {
      no: 20,
      name: "diff_history",
      kind: "message",
      T: ContextIntent_DiffHistory,
      oneof: "intent"
    }, {
      no: 21,
      name: "past_cmdk_messages_in_diff_sessions",
      kind: "message",
      T: ContextIntent_PastCmdkConversationsInDiffSessions,
      oneof: "intent"
    }]);

    /**
     * @generated from enum aiserver.v1.ContextIntent.Type
     */
    const ContextIntent_Type = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ContextIntent.Type", [{
      no: 0,
      name: "TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TYPE_USER_ADDED",
      localName: "USER_ADDED"
    }, {
      no: 2,
      name: "TYPE_AUTOMATIC",
      localName: "AUTOMATIC"
    }]);

    /**
     * @generated from message aiserver.v1.ContextIntent.Documentation
     */
    const ContextIntent_Documentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
      no: 1,
      name: "documentation_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextIntent_Documentation"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.File
     */
    const ContextIntent_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ContextIntent_File_Mode)
    }], {
      localName: "ContextIntent_File"
    });

    /**
     * @generated from enum aiserver.v1.ContextIntent.File.Mode
     */
    const ContextIntent_File_Mode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
      no: 0,
      name: "MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MODE_FULL",
      localName: "FULL"
    }, {
      no: 2,
      name: "MODE_OUTLINE",
      localName: "OUTLINE"
    }, {
      no: 3,
      name: "MODE_CHUNKS",
      localName: "CHUNKS"
    }]);

    /**
     * ARVIDTODO: how to deal with the code selections? they are special because often they are "part of the prompt" and not explicitly referred to with an @ symbol. the user just kind of assumes that there is knowledge of it
     * maybe we always insert @ symbols for each code selection? that would solve this problem, i think
     *
     * @generated from message aiserver.v1.ContextIntent.CodeSelection
     */
    const ContextIntent_CodeSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "potentially_out_of_date_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SimpleRange
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextIntent_CodeSelection"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.Symbol
     */
    const ContextIntent_Symbol = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.Symbol", () => [{
      no: 1,
      name: "symbol",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocumentSymbol
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextIntent_Symbol"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.CommitNotes
     */
    const ContextIntent_CommitNotes = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
      localName: "ContextIntent_CommitNotes"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.Lints
     */
    const ContextIntent_Lints = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
      no: 1,
      name: "cmdk_scope",
      kind: "message",
      T: ContextIntent_Lints_CmdKScope,
      oneof: "scope"
    }, {
      no: 2,
      name: "file_scope",
      kind: "message",
      T: ContextIntent_Lints_FileScope,
      oneof: "scope"
    }, {
      no: 3,
      name: "filter_to_severities",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LintSeverity),
      repeated: true
    }], {
      localName: "ContextIntent_Lints"
    });

    /**
     * we use the current file and the given range.
     * in the future, we may want to add an option here for a "plus-minus" on the range, or the ability to use all linter errors in the entire file
     *
     * @generated from message aiserver.v1.ContextIntent.Lints.CmdKScope
     */
    const ContextIntent_Lints_CmdKScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
      localName: "ContextIntent_Lints_CmdKScope"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.Lints.FileScope
     */
    const ContextIntent_Lints_FileScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "filter_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LineRange,
      opt: true
    }], {
      localName: "ContextIntent_Lints_FileScope"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.RecentLocations
     */
    const ContextIntent_RecentLocations = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "ContextIntent_RecentLocations"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions
     */
    const ContextIntent_PastCmdkConversationsInDiffSessions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
      localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
    });

    /**
     * from Andrew: not sure what this is for, but no options here either :)
     *
     * @generated from message aiserver.v1.ContextIntent.VisibleTabs
     */
    const ContextIntent_VisibleTabs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
      localName: "ContextIntent_VisibleTabs"
    });

    /**
     * we currently don't have any options here
     * it is possible that we want to add in the advanced context building options here!
     *
     * @generated from message aiserver.v1.ContextIntent.CodebaseChunks
     */
    const ContextIntent_CodebaseChunks = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CodebaseChunks", [], {
      localName: "ContextIntent_CodebaseChunks"
    });

    /**
     * not really any options here either
     * this one is always required to be included? maybe there's some option for only restricted to the really needed part
     *
     * @generated from message aiserver.v1.ContextIntent.CmdKCurrentFile
     */
    const ContextIntent_CmdKCurrentFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
      localName: "ContextIntent_CmdKCurrentFile"
    });

    /**
     * always included! includes both the query and the history
     *
     * @generated from message aiserver.v1.ContextIntent.CmdKQueryEtc
     */
    const ContextIntent_CmdKQueryEtc = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
      localName: "ContextIntent_CmdKQueryEtc"
    });

    /**
     * currently this only works for the global custom instructions (also known as explicit context)
     * it is possible that this should work with e.g. README.ai.md files too!
     *
     * @generated from message aiserver.v1.ContextIntent.CustomInstructions
     */
    const ContextIntent_CustomInstructions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
      localName: "ContextIntent_CustomInstructions"
    });

    /**
     * if we bring it in manually, perhaps we want to give people the option of specifying how many types to include and whether to recurse or not?
     * also the range!
     *
     * @generated from message aiserver.v1.ContextIntent.CmdKDefinitions
     */
    const ContextIntent_CmdKDefinitions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
      localName: "ContextIntent_CmdKDefinitions"
    });

    /**
     * currently chat history can only take the main chat
     * in the future it may be interesting to be able to @ a specific chat history? e.g. using the chat ID
     * yep! and then the intent can either be "current" to always use the current chat (which tbh we probably never want) or a specific chat ID to use that
     *
     * @generated from message aiserver.v1.ContextIntent.ChatHistory
     */
    const ContextIntent_ChatHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
      localName: "ContextIntent_ChatHistory"
    });

    /**
     * Navid's diffs taken from telem data. Will need to change to make it work at inference-time.
     *
     * @generated from message aiserver.v1.ContextIntent.DiffHistory
     */
    const ContextIntent_DiffHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
      localName: "ContextIntent_DiffHistory"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.TerminalCmdKDefaults
     */
    const ContextIntent_TerminalCmdKDefaults = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
      localName: "ContextIntent_TerminalCmdKDefaults"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.TerminalHistory
     */
    const ContextIntent_TerminalHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "use_active_instance_as_fallback",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "ContextIntent_TerminalHistory"
    });

    /**
     * @generated from message aiserver.v1.ContextIntent.LspSubgraph
     */
    const ContextIntent_LspSubgraph = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
      localName: "ContextIntent_LspSubgraph"
    });

    /***/
  }