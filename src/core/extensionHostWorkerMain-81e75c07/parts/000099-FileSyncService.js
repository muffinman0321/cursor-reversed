FileSyncService = {
    typeName: "aiserver.v1.FileSyncService",
    methods: {
      fSUploadFile: {
        name: "FSUploadFile",
        I: FSUploadFileRequest,
        O: FSUploadFileResponse,
        kind: MethodKind.Unary
      },
      fSSyncFile: {
        name: "FSSyncFile",
        I: FSSyncFileRequest,
        O: FSSyncFileResponse,
        kind: MethodKind.Unary
      },
      fSIsEnabledForUser: {
        name: "FSIsEnabledForUser",
        I: FSIsEnabledForUserRequest,
        O: FSIsEnabledForUserResponse,
        kind: MethodKind.Unary
      },
      fSConfig: {
        name: "FSConfig",
        I: FSConfigRequest,
        O: FSConfigResponse,
        kind: MethodKind.Unary
      },
      fSGetFileContents: {
        name: "FSGetFileContents",
        I: FSGetFileContentsRequest,
        O: FSGetFileContentsResponse,
        kind: MethodKind.Unary
      },
      fSGetMultiFileContents: {
        name: "FSGetMultiFileContents",
        I: FSGetMultiFileContentsRequest,
        O: FSGetMultiFileContentsResponse,
        kind: MethodKind.Unary
      },
      fSInternalSyncFile: {
        name: "FSInternalSyncFile",
        I: FSSyncFileRequest,
        O: FSSyncFileResponse,
        kind: MethodKind.Unary
      },
      fSInternalUploadFile: {
        name: "FSInternalUploadFile",
        I: FSUploadFileRequest,
        O: FSUploadFileResponse,
        kind: MethodKind.Unary
      },
      fSInternalHealthCheck: {
        name: "FSInternalHealthCheck",
        I: FSInternalHealthCheckRequest,
        O: FSInternalHealthCheckResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CppService = {
    typeName: "aiserver.v1.CppService",
    methods: {
      markCppForEval: {
        name: "MarkCppForEval",
        I: MarkCppRequest,
        O: MarkCppResponse,
        kind: MethodKind.Unary
      },
      streamHoldCpp: {
        name: "StreamHoldCpp",
        I: StreamHoldCppRequest,
        O: StreamHoldCppResponse,
        kind: MethodKind.ServerStreaming
      },
      availableModels: {
        name: "AvailableModels",
        I: AvailableCppModelsRequest,
        O: AvailableCppModelsResponse,
        kind: MethodKind.Unary
      },
      recordCppFate: {
        name: "RecordCppFate",
        I: RecordCppFateRequest,
        O: RecordCppFateResponse,
        kind: MethodKind.Unary
      },
      addTabRequestToEval: {
        name: "AddTabRequestToEval",
        I: AddTabRequestToEvalRequest,
        O: AddTabRequestToEvalResponse,
        kind: MethodKind.Unary
      }
    }
  },
  PotentiallyCachedContextItem = proto3.makeMessageType("aiserver.v1.PotentiallyCachedContextItem", () => [{
    no: 1,
    name: "context_item",
    kind: "message",
    T: ContextItem,
    oneof: "item"
  }, {
    no: 2,
    name: "context_item_hash",
    kind: "scalar",
    T: 9,
    oneof: "item"
  }]),
  ContextStatusUpdate = proto3.makeMessageType("aiserver.v1.ContextStatusUpdate", () => [{
    no: 1,
    name: "context_item_statuses",
    kind: "message",
    T: ContextItemStatus,
    repeated: !0
  }]),
  MissingContextItems = proto3.makeMessageType("aiserver.v1.MissingContextItems", () => [{
    no: 2,
    name: "missing_context_item_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ContextItemStatus = proto3.makeMessageType("aiserver.v1.ContextItemStatus", () => [{
    no: 1,
    name: "context_item_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "shown_to_the_model",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 4,
    name: "percentage_of_available_space",
    kind: "scalar",
    T: 2
  }, {
    no: 5,
    name: "post_generation_evaluation",
    kind: "enum",
    T: proto3.getEnumType(ContextItemStatus_PostGenerationEvaluation)
  }]),
  ContextItemStatus_PostGenerationEvaluation = proto3.makeEnum("aiserver.v1.ContextItemStatus.PostGenerationEvaluation", [{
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
  }]),
  ContextItem = proto3.makeMessageType("aiserver.v1.ContextItem", () => [{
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
    T: CursorRule,
    oneof: "item"
  }]),
  ContextItem_FileChunk = proto3.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_FileChunk"
  }),
  ContextItem_SparseFileChunk = proto3.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: ContextItem_SparseFileChunk_Line,
    repeated: !0
  }, {
    no: 3,
    name: "total_number_of_lines_in_file",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "cell_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "ContextItem_SparseFileChunk"
  }),
  ContextItem_SparseFileChunk_Line = proto3.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_SparseFileChunk_Line"
  }),
  ContextItem_OutlineChunk = proto3.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "full_range",
    kind: "message",
    T: LineRange
  }], {
    localName: "ContextItem_OutlineChunk"
  }),
  ContextItem_CmdKSelection = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
    no: 1,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_CmdKSelection"
  }),
  ContextItem_FileDiffHistory = proto3.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
    no: 1,
    name: "cpp_file_diff_history",
    kind: "message",
    T: CppFileDiffHistory
  }, {
    no: 2,
    name: "how_many_diffs_ago",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "is_very_recent",
    kind: "scalar",
    T: 8
  }], {
    localName: "ContextItem_FileDiffHistory"
  }),
  ContextItem_CmdKImmediateContext = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: ContextItem_CmdKImmediateContext_Line,
    repeated: !0
  }, {
    no: 3,
    name: "total_number_of_lines_in_file",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "cell_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "ContextItem_CmdKImmediateContext"
  }),
  ContextItem_CmdKImmediateContext_Line = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_CmdKImmediateContext_Line"
  }),
  ContextItem_CmdKQuery = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CmdKQuery"
  }),
  ContextItem_TerminalCmdKQuery = proto3.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_TerminalCmdKQuery"
  }),
  ContextItem_TerminalCmdKQueryHistory = proto3.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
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
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "suggested_command",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_TerminalCmdKQueryHistory"
  }),
  ContextItem_CmdKQueryHistory = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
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
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "timestamp",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "timestamp_double",
    kind: "scalar",
    T: 1,
    opt: !0
  }], {
    localName: "ContextItem_CmdKQueryHistory"
  }),
  ContextItem_CmdKQueryHistoryInDiffSession = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
    no: 1,
    name: "past_cmdk_queries",
    kind: "message",
    T: ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession,
    repeated: !0
  }, {
    no: 3,
    name: "curr_timestamp_double",
    kind: "scalar",
    T: 1
  }], {
    localName: "ContextItem_CmdKQueryHistoryInDiffSession"
  }),
  ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession = proto3.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
    no: 1,
    name: "query",
    kind: "message",
    T: ContextItem_CmdKQuery
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "cmdk_was_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "timestamp_double",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "timestamp_for_diff_interleaving",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 8,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession"
  }),
  ContextItem_ChatHistory = proto3.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
    no: 1,
    name: "user_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "assistant_response",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chat_history",
    kind: "message",
    T: ContextItem_ChatHistory
  }, {
    no: 4,
    name: "active_for_cmd_k",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "timestamp",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "timestamp_double",
    kind: "scalar",
    T: 1,
    opt: !0
  }], {
    localName: "ContextItem_ChatHistory"
  }),
  ContextItem_TerminalHistory = proto3.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
    no: 1,
    name: "history",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "cwd_full",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "cwd_relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "active_for_cmd_k",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "timestamp",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "timestamp_double",
    kind: "scalar",
    T: 1,
    opt: !0
  }], {
    localName: "ContextItem_TerminalHistory"
  }),
  ContextItem_CustomInstructions = proto3.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
    no: 1,
    name: "instructions",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CustomInstructions"
  }),
  ContextItem_GoToDefinitionResult = proto3.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "column_number",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "definition_chunk",
    kind: "message",
    T: ContextItem_FileChunk
  }], {
    localName: "ContextItem_GoToDefinitionResult"
  }),
  ContextItem_DocumentationChunk = proto3.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
    no: 1,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "documentation_chunk",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "score",
    kind: "scalar",
    T: 2
  }], {
    localName: "ContextItem_DocumentationChunk"
  }),
  ContextItem_Lints = proto3.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lints",
    kind: "message",
    T: Lint,
    repeated: !0
  }, {
    no: 3,
    name: "context_lines",
    kind: "message",
    T: ContextItem_Lints_Line,
    repeated: !0
  }], {
    localName: "ContextItem_Lints"
  }),
  ContextItem_Lints_Line = proto3.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_Lints_Line"
  }),
  ContextItem_NotebookCellOutput = proto3.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cell_output",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cell_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "ContextItem_NotebookCellOutput"
  }),
  ContextItem_LspSubgraphChunk = proto3.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
    no: 1,
    name: "lsp_subgraph_full_context",
    kind: "message",
    T: LspSubgraphFullContext
  }], {
    localName: "ContextItem_LspSubgraphChunk"
  }),
  ContextItem_CommitNoteChunk = proto3.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
    no: 1,
    name: "note",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CommitNoteChunk"
  }),
  ContextIntent = proto3.makeMessageType("aiserver.v1.ContextIntent", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(ContextIntent_Type)
  }, {
    no: 15,
    name: "uuid",
    kind: "scalar",
    T: 9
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
  }]),
  ContextIntent_Type = proto3.makeEnum("aiserver.v1.ContextIntent.Type", [{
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
  }]),
  ContextIntent_Documentation = proto3.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
    no: 1,
    name: "documentation_identifier",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextIntent_Documentation"
  }),
  ContextIntent_File = proto3.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(ContextIntent_File_Mode)
  }], {
    localName: "ContextIntent_File"
  }),
  ContextIntent_File_Mode = proto3.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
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
  }]),
  ContextIntent_CodeSelection = proto3.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "potentially_out_of_date_range",
    kind: "message",
    T: SimpleRange
  }, {
    no: 3,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextIntent_CodeSelection"
  }),
  ContextIntent_CommitNotes = proto3.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
    localName: "ContextIntent_CommitNotes"
  }),
  ContextIntent_Lints = proto3.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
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
    T: proto3.getEnumType(LintSeverity),
    repeated: !0
  }], {
    localName: "ContextIntent_Lints"
  }),
  ContextIntent_Lints_CmdKScope = proto3.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
    localName: "ContextIntent_Lints_CmdKScope"
  }),
  ContextIntent_Lints_FileScope = proto3.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "filter_range",
    kind: "message",
    T: LineRange,
    opt: !0
  }], {
    localName: "ContextIntent_Lints_FileScope"
  }),
  ContextIntent_RecentLocations = proto3.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 1,
    opt: !0
  }], {
    localName: "ContextIntent_RecentLocations"
  }),
  ContextIntent_PastCmdkConversationsInDiffSessions = proto3.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
    localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
  }),
  ContextIntent_VisibleTabs = proto3.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
    localName: "ContextIntent_VisibleTabs"
  }),
  ContextIntent_CmdKCurrentFile = proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
    localName: "ContextIntent_CmdKCurrentFile"
  }),
  ContextIntent_CmdKQueryEtc = proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
    localName: "ContextIntent_CmdKQueryEtc"
  }),
  ContextIntent_CustomInstructions = proto3.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
    localName: "ContextIntent_CustomInstructions"
  }),
  ContextIntent_CmdKDefinitions = proto3.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
    localName: "ContextIntent_CmdKDefinitions"
  }),
  ContextIntent_ChatHistory = proto3.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
    localName: "ContextIntent_ChatHistory"
  }),
  ContextIntent_DiffHistory = proto3.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
    localName: "ContextIntent_DiffHistory"
  }),
  ContextIntent_TerminalCmdKDefaults = proto3.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
    localName: "ContextIntent_TerminalCmdKDefaults"
  }),
  ContextIntent_TerminalHistory = proto3.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "active_for_cmd_k",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "use_active_instance_as_fallback",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "ContextIntent_TerminalHistory"
  }),
  ContextIntent_LspSubgraph = proto3.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
    localName: "ContextIntent_LspSubgraph"
  }),
  RerankCmdKContextRequest = proto3.makeMessageType("aiserver.v1.RerankCmdKContextRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 3,
    name: "legacy_context",
    kind: "message",
    T: CmdKLegacyContext
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: CmdKOptions
  }]),
  RerankCmdKContextResponse = proto3.makeMessageType("aiserver.v1.RerankCmdKContextResponse", () => [{
    no: 1,
    name: "context_status_update",
    kind: "message",
    T: ContextStatusUpdate,
    oneof: "response"
  }, {
    no: 2,
    name: "missing_context_items",
    kind: "message",
    T: MissingContextItems,
    oneof: "response"
  }, {
    no: 3,
    name: "did_call",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RerankTerminalCmdKContextRequest = proto3.makeMessageType("aiserver.v1.RerankTerminalCmdKContextRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: TerminalCmdKOptions
  }]),
  RerankTerminalCmdKContextResponse = proto3.makeMessageType("aiserver.v1.RerankTerminalCmdKContextResponse", () => [{
    no: 1,
    name: "context_status_update",
    kind: "message",
    T: ContextStatusUpdate,
    oneof: "response"
  }, {
    no: 2,
    name: "missing_context_items",
    kind: "message",
    T: MissingContextItems,
    oneof: "response"
  }]),
  TerminalCmdKOptions = proto3.makeMessageType("aiserver.v1.TerminalCmdKOptions", () => [{
    no: 3,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 1,
    name: "chat_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ada_cmd_k_context",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "use_web",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CmdKOptions = proto3.makeMessageType("aiserver.v1.CmdKOptions", () => [{
    no: 3,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 1,
    name: "chat_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ada_cmd_k_context",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "use_reranker",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "use_web",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "request_is_for_caching",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CmdKUpcomingEdit = proto3.makeMessageType("aiserver.v1.CmdKUpcomingEdit", () => [{
    no: 1,
    name: "original_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "extra_context_above",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "extra_context_below",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CmdKPreviousEdit = proto3.makeMessageType("aiserver.v1.CmdKPreviousEdit", () => [{
    no: 1,
    name: "original_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "new_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "extra_context_above",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "extra_context_below",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  StreamHypermodeRequest = proto3.makeMessageType("aiserver.v1.StreamHypermodeRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: CmdKOptions
  }, {
    no: 4,
    name: "cmd_k_debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: CmdKLegacyContext
  }, {
    no: 7,
    name: "previous_edit",
    kind: "message",
    T: CmdKPreviousEdit,
    opt: !0
  }, {
    no: 8,
    name: "previous_edits",
    kind: "message",
    T: CmdKPreviousEdit,
    repeated: !0
  }, {
    no: 12,
    name: "upcoming_edits",
    kind: "message",
    T: CmdKUpcomingEdit,
    repeated: !0
  }, {
    no: 9,
    name: "use_big_cmdk_for_multi_file_edit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "images",
    kind: "message",
    T: ImageProto,
    repeated: !0
  }, {
    no: 11,
    name: "links",
    kind: "message",
    T: CmdKExternalLink,
    repeated: !0
  }, {
    no: 13,
    name: "diff_history",
    kind: "message",
    T: CppFileDiffHistory,
    repeated: !0
  }, {
    no: 14,
    name: "hyper_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "timing_info",
    kind: "message",
    T: TimingInfo,
    opt: !0
  }]),
  StreamCmdKRequest = proto3.makeMessageType("aiserver.v1.StreamCmdKRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: CmdKOptions
  }, {
    no: 4,
    name: "cmd_k_debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: CmdKLegacyContext
  }, {
    no: 7,
    name: "previous_edit",
    kind: "message",
    T: CmdKPreviousEdit,
    opt: !0
  }, {
    no: 8,
    name: "previous_edits",
    kind: "message",
    T: CmdKPreviousEdit,
    repeated: !0
  }, {
    no: 12,
    name: "upcoming_edits",
    kind: "message",
    T: CmdKUpcomingEdit,
    repeated: !0
  }, {
    no: 9,
    name: "use_big_cmdk_for_multi_file_edit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "images",
    kind: "message",
    T: ImageProto,
    repeated: !0
  }, {
    no: 11,
    name: "links",
    kind: "message",
    T: CmdKExternalLink,
    repeated: !0
  }, {
    no: 13,
    name: "diff_history",
    kind: "message",
    T: CppFileDiffHistory,
    repeated: !0
  }, {
    no: 14,
    name: "diff_to_base_branch",
    kind: "message",
    T: StreamCmdKRequest_BranchDiff,
    opt: !0
  }, {
    no: 15,
    name: "timing_info",
    kind: "message",
    T: TimingInfo,
    opt: !0
  }, {
    no: 16,
    name: "rules",
    kind: "message",
    T: CursorRule,
    repeated: !0
  }]),
  StreamCmdKRequest_BranchDiff = proto3.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: StreamCmdKRequest_BranchDiff_FileDiff,
    repeated: !0
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: Commit,
    repeated: !0
  }], {
    localName: "StreamCmdKRequest_BranchDiff"
  }),
  StreamCmdKRequest_BranchDiff_FileDiff = proto3.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff", () => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "too_big",
    kind: "scalar",
    T: 8
  }], {
    localName: "StreamCmdKRequest_BranchDiff_FileDiff"
  }),
  TimingInfo = proto3.makeMessageType("aiserver.v1.TimingInfo", () => [{
    no: 1,
    name: "user_input_time",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "stream_cmdk_time",
    kind: "scalar",
    T: 1
  }]),
  StreamTerminalCmdKRequest = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: TerminalCmdKOptions
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: CmdKLegacyContext
  }]),
  CmdKLegacyContext = proto3.makeMessageType("aiserver.v1.CmdKLegacyContext", () => [{
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }, {
    no: 12,
    name: "prompt_code_blocks",
    kind: "message",
    T: CodeBlock,
    repeated: !0
  }, {
    no: 10,
    name: "documentation_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  StreamCmdKResponseContextWrapped = proto3.makeMessageType("aiserver.v1.StreamCmdKResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: StreamCmdKResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "context_status_update",
    kind: "message",
    T: ContextStatusUpdate,
    oneof: "response"
  }, {
    no: 3,
    name: "missing_context_items",
    kind: "message",
    T: MissingContextItems,
    oneof: "response"
  }]),
  StreamTerminalCmdKResponseContextWrapped = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: StreamTerminalCmdKResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "context_status_update",
    kind: "message",
    T: ContextStatusUpdate,
    oneof: "response"
  }, {
    no: 3,
    name: "missing_context_items",
    kind: "message",
    T: MissingContextItems,
    oneof: "response"
  }]),
  StreamTerminalCmdKResponse = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: StreamTerminalCmdKResponse_TerminalCommand,
    oneof: "response"
  }, {
    no: 4,
    name: "chat",
    kind: "message",
    T: StreamTerminalCmdKResponse_Chat,
    oneof: "response"
  }, {
    no: 5,
    name: "status_update",
    kind: "message",
    T: StreamTerminalCmdKResponse_StatusUpdate,
    oneof: "response"
  }]),
  StreamTerminalCmdKResponse_TerminalCommand = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand", () => [{
    no: 1,
    name: "partial_command",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamTerminalCmdKResponse_TerminalCommand"
  }),
  StreamTerminalCmdKResponse_Chat = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.Chat", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamTerminalCmdKResponse_Chat"
  }),
  StreamTerminalCmdKResponse_StatusUpdate = proto3.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate", () => [{
    no: 1,
    name: "messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamTerminalCmdKResponse_StatusUpdate"
  }),
  StreamCmdKResponse = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
    no: 1,
    name: "edit_start",
    kind: "message",
    T: StreamCmdKResponse_EditStart,
    oneof: "response"
  }, {
    no: 2,
    name: "edit_stream",
    kind: "message",
    T: StreamCmdKResponse_EditStream,
    oneof: "response"
  }, {
    no: 3,
    name: "edit_end",
    kind: "message",
    T: StreamCmdKResponse_EditEnd,
    oneof: "response"
  }, {
    no: 4,
    name: "chat",
    kind: "message",
    T: StreamCmdKResponse_Chat,
    oneof: "response"
  }, {
    no: 5,
    name: "status_update",
    kind: "message",
    T: StreamCmdKResponse_StatusUpdate,
    oneof: "response"
  }]),
  StreamCmdKResponse_EditStart = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
    no: 1,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "edit_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "max_end_line_number_exclusive",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCmdKResponse_EditStart"
  })