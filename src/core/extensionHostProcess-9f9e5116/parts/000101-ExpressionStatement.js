T();
var iTn = {
  typeName: "aiserver.v1.FileSyncService",
  methods: {
    fSUploadFile: {
      name: "FSUploadFile",
      I: iH,
      O: lH,
      kind: c.Unary
    },
    fSSyncFile: {
      name: "FSSyncFile",
      I: mH,
      O: cH,
      kind: c.Unary
    },
    fSIsEnabledForUser: {
      name: "FSIsEnabledForUser",
      I: ube,
      O: pbe,
      kind: c.Unary
    },
    fSConfig: {
      name: "FSConfig",
      I: Rbe,
      O: Sbe,
      kind: c.Unary
    },
    fSGetFileContents: {
      name: "FSGetFileContents",
      I: _be,
      O: Tbe,
      kind: c.Unary
    },
    fSGetMultiFileContents: {
      name: "FSGetMultiFileContents",
      I: kbe,
      O: hbe,
      kind: c.Unary
    },
    fSInternalSyncFile: {
      name: "FSInternalSyncFile",
      I: mH,
      O: cH,
      kind: c.Unary
    },
    fSInternalUploadFile: {
      name: "FSInternalUploadFile",
      I: iH,
      O: lH,
      kind: c.Unary
    },
    fSInternalHealthCheck: {
      name: "FSInternalHealthCheck",
      I: fbe,
      O: Ebe,
      kind: c.Unary
    }
  }
};
T();
var lTn = {
  typeName: "aiserver.v1.CppService",
  methods: {
    markCppForEval: {
      name: "MarkCppForEval",
      I: RUe,
      O: CUe,
      kind: c.Unary
    },
    streamHoldCpp: {
      name: "StreamHoldCpp",
      I: gUe,
      O: kUe,
      kind: c.ServerStreaming
    },
    availableModels: {
      name: "AvailableModels",
      I: _Ue,
      O: TUe,
      kind: c.Unary
    },
    recordCppFate: {
      name: "RecordCppFate",
      I: uUe,
      O: pUe,
      kind: c.Unary
    },
    addTabRequestToEval: {
      name: "AddTabRequestToEval",
      I: fUe,
      O: EUe,
      kind: c.Unary
    }
  }
};
T(), T(), T();
var Gm = t.makeMessageType("aiserver.v1.PotentiallyCachedContextItem", () => [{
    no: 1,
    name: "context_item",
    kind: "message",
    T: hQ,
    oneof: "item"
  }, {
    no: 2,
    name: "context_item_hash",
    kind: "scalar",
    T: 9,
    oneof: "item"
  }]),
  ky = t.makeMessageType("aiserver.v1.ContextStatusUpdate", () => [{
    no: 1,
    name: "context_item_statuses",
    kind: "message",
    T: mTn,
    repeated: !0
  }]),
  vy = t.makeMessageType("aiserver.v1.MissingContextItems", () => [{
    no: 2,
    name: "missing_context_item_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  mTn = t.makeMessageType("aiserver.v1.ContextItemStatus", () => [{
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
    T: t.getEnumType(cTn)
  }]),
  cTn = t.makeEnum("aiserver.v1.ContextItemStatus.PostGenerationEvaluation", [{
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
  hQ = t.makeMessageType("aiserver.v1.ContextItem", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: ATn
  }, {
    no: 2,
    name: "file_chunk",
    kind: "message",
    T: fQ,
    oneof: "item"
  }, {
    no: 3,
    name: "outline_chunk",
    kind: "message",
    T: pTn,
    oneof: "item"
  }, {
    no: 4,
    name: "cmd_k_selection",
    kind: "message",
    T: EQ,
    oneof: "item"
  }, {
    no: 5,
    name: "cmd_k_immediate_context",
    kind: "message",
    T: RQ,
    oneof: "item"
  }, {
    no: 6,
    name: "cmd_k_query",
    kind: "message",
    T: gw,
    oneof: "item"
  }, {
    no: 7,
    name: "cmd_k_query_history",
    kind: "message",
    T: CQ,
    oneof: "item"
  }, {
    no: 8,
    name: "custom_instructions",
    kind: "message",
    T: hTn,
    oneof: "item"
  }, {
    no: 9,
    name: "go_to_definition_result",
    kind: "message",
    T: fTn,
    oneof: "item"
  }, {
    no: 10,
    name: "documentation_chunk",
    kind: "message",
    T: ETn,
    oneof: "item"
  }, {
    no: 11,
    name: "lints",
    kind: "message",
    T: RTn,
    oneof: "item"
  }, {
    no: 12,
    name: "chat_history",
    kind: "message",
    T: IQ,
    oneof: "item"
  }, {
    no: 13,
    name: "notebook_cell_output",
    kind: "message",
    T: yTn,
    oneof: "item"
  }, {
    no: 14,
    name: "terminal_history",
    kind: "message",
    T: vTn,
    oneof: "item"
  }, {
    no: 15,
    name: "terminal_cmd_k_query",
    kind: "message",
    T: SQ,
    oneof: "item"
  }, {
    no: 16,
    name: "terminal_cmd_k_query_history",
    kind: "message",
    T: yQ,
    oneof: "item"
  }, {
    no: 17,
    name: "sparse_file_chunk",
    kind: "message",
    T: dTn,
    oneof: "item"
  }, {
    no: 18,
    name: "lsp_subgraph_chunk",
    kind: "message",
    T: CTn,
    oneof: "item"
  }, {
    no: 19,
    name: "commit_note_chunk",
    kind: "message",
    T: ITn,
    oneof: "item"
  }, {
    no: 20,
    name: "file_diff_history",
    kind: "message",
    T: _Tn,
    oneof: "item"
  }, {
    no: 21,
    name: "cmd_k_query_history_in_diff_session",
    kind: "message",
    T: gTn,
    oneof: "item"
  }, {
    no: 22,
    name: "project_rule",
    kind: "message",
    T: Ki,
    oneof: "item"
  }]),
  fQ = t.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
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
  dTn = t.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: uTn,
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
  uTn = t.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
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
  pTn = t.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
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
    T: Va
  }], {
    localName: "ContextItem_OutlineChunk"
  }),
  EQ = t.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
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
  _Tn = t.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
    no: 1,
    name: "cpp_file_diff_history",
    kind: "message",
    T: kt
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
  RQ = t.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: TTn,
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
  TTn = t.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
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
  gw = t.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CmdKQuery"
  }),
  SQ = t.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_TerminalCmdKQuery"
  }),
  yQ = t.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
    no: 1,
    name: "query",
    kind: "message",
    T: SQ
  }, {
    no: 2,
    name: "query_history",
    kind: "message",
    T: yQ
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
  CQ = t.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
    no: 1,
    name: "query",
    kind: "message",
    T: gw
  }, {
    no: 2,
    name: "immediate_context",
    kind: "message",
    T: RQ
  }, {
    no: 3,
    name: "selection",
    kind: "message",
    T: EQ
  }, {
    no: 4,
    name: "query_history",
    kind: "message",
    T: CQ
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
  gTn = t.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
    no: 1,
    name: "past_cmdk_queries",
    kind: "message",
    T: kTn,
    repeated: !0
  }, {
    no: 3,
    name: "curr_timestamp_double",
    kind: "scalar",
    T: 1
  }], {
    localName: "ContextItem_CmdKQueryHistoryInDiffSession"
  }),
  kTn = t.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
    no: 1,
    name: "query",
    kind: "message",
    T: gw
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
  IQ = t.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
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
    T: IQ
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
  vTn = t.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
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
  hTn = t.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
    no: 1,
    name: "instructions",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CustomInstructions"
  }),
  fTn = t.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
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
    T: fQ
  }], {
    localName: "ContextItem_GoToDefinitionResult"
  }),
  ETn = t.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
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
  RTn = t.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lints",
    kind: "message",
    T: IPe,
    repeated: !0
  }, {
    no: 3,
    name: "context_lines",
    kind: "message",
    T: STn,
    repeated: !0
  }], {
    localName: "ContextItem_Lints"
  }),
  STn = t.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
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
  yTn = t.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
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
  CTn = t.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
    no: 1,
    name: "lsp_subgraph_full_context",
    kind: "message",
    T: yb
  }], {
    localName: "ContextItem_LspSubgraphChunk"
  }),
  ITn = t.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
    no: 1,
    name: "note",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextItem_CommitNoteChunk"
  }),
  ATn = t.makeMessageType("aiserver.v1.ContextIntent", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType(NTn)
  }, {
    no: 15,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "message",
    T: OTn,
    oneof: "intent"
  }, {
    no: 3,
    name: "code_selection",
    kind: "message",
    T: bTn,
    oneof: "intent"
  }, {
    no: 5,
    name: "lints",
    kind: "message",
    T: UTn,
    oneof: "intent"
  }, {
    no: 6,
    name: "recent_locations",
    kind: "message",
    T: GTn,
    oneof: "intent"
  }, {
    no: 8,
    name: "cmd_k_current_file",
    kind: "message",
    T: FTn,
    oneof: "intent"
  }, {
    no: 9,
    name: "cmd_k_query_etc",
    kind: "message",
    T: qTn,
    oneof: "intent"
  }, {
    no: 14,
    name: "terminal_cmd_k_defaults",
    kind: "message",
    T: $Tn,
    oneof: "intent"
  }, {
    no: 10,
    name: "cmd_k_definitions",
    kind: "message",
    T: VTn,
    oneof: "intent"
  }, {
    no: 11,
    name: "documentation",
    kind: "message",
    T: MTn,
    oneof: "intent"
  }, {
    no: 12,
    name: "custom_instructions",
    kind: "message",
    T: HTn,
    oneof: "intent"
  }, {
    no: 13,
    name: "chat_history",
    kind: "message",
    T: WTn,
    oneof: "intent"
  }, {
    no: 16,
    name: "terminal_history",
    kind: "message",
    T: zTn,
    oneof: "intent"
  }, {
    no: 17,
    name: "visible_tabs",
    kind: "message",
    T: BTn,
    oneof: "intent"
  }, {
    no: 18,
    name: "lsp_subgraph",
    kind: "message",
    T: YTn,
    oneof: "intent"
  }, {
    no: 19,
    name: "commit_notes",
    kind: "message",
    T: DTn,
    oneof: "intent"
  }, {
    no: 20,
    name: "diff_history",
    kind: "message",
    T: KTn,
    oneof: "intent"
  }, {
    no: 21,
    name: "past_cmdk_messages_in_diff_sessions",
    kind: "message",
    T: xTn,
    oneof: "intent"
  }]),
  NTn = t.makeEnum("aiserver.v1.ContextIntent.Type", [{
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
  MTn = t.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
    no: 1,
    name: "documentation_identifier",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextIntent_Documentation"
  }),
  OTn = t.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(PTn)
  }], {
    localName: "ContextIntent_File"
  }),
  PTn = t.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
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
  bTn = t.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "potentially_out_of_date_range",
    kind: "message",
    T: Ot
  }, {
    no: 3,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "ContextIntent_CodeSelection"
  }),
  DTn = t.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
    localName: "ContextIntent_CommitNotes"
  }),
  UTn = t.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
    no: 1,
    name: "cmdk_scope",
    kind: "message",
    T: wTn,
    oneof: "scope"
  }, {
    no: 2,
    name: "file_scope",
    kind: "message",
    T: LTn,
    oneof: "scope"
  }, {
    no: 3,
    name: "filter_to_severities",
    kind: "enum",
    T: t.getEnumType(Q7),
    repeated: !0
  }], {
    localName: "ContextIntent_Lints"
  }),
  wTn = t.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
    localName: "ContextIntent_Lints_CmdKScope"
  }),
  LTn = t.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "filter_range",
    kind: "message",
    T: Va,
    opt: !0
  }], {
    localName: "ContextIntent_Lints_FileScope"
  }),
  GTn = t.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 1,
    opt: !0
  }], {
    localName: "ContextIntent_RecentLocations"
  }),
  xTn = t.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
    localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
  }),
  BTn = t.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
    localName: "ContextIntent_VisibleTabs"
  }),
  FTn = t.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
    localName: "ContextIntent_CmdKCurrentFile"
  }),
  qTn = t.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
    localName: "ContextIntent_CmdKQueryEtc"
  }),
  HTn = t.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
    localName: "ContextIntent_CustomInstructions"
  }),
  VTn = t.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
    localName: "ContextIntent_CmdKDefinitions"
  }),
  WTn = t.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
    localName: "ContextIntent_ChatHistory"
  }),
  KTn = t.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
    localName: "ContextIntent_DiffHistory"
  }),
  $Tn = t.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
    localName: "ContextIntent_TerminalCmdKDefaults"
  }),
  zTn = t.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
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
  YTn = t.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
    localName: "ContextIntent_LspSubgraph"
  }),
  jTn = t.makeMessageType("aiserver.v1.RerankCmdKContextRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 3,
    name: "legacy_context",
    kind: "message",
    T: ig
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: hy
  }]),
  XTn = t.makeMessageType("aiserver.v1.RerankCmdKContextResponse", () => [{
    no: 1,
    name: "context_status_update",
    kind: "message",
    T: ky,
    oneof: "response"
  }, {
    no: 2,
    name: "missing_context_items",
    kind: "message",
    T: vy,
    oneof: "response"
  }, {
    no: 3,
    name: "did_call",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  JTn = t.makeMessageType("aiserver.v1.RerankTerminalCmdKContextRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: AQ
  }]),
  QTn = t.makeMessageType("aiserver.v1.RerankTerminalCmdKContextResponse", () => [{
    no: 1,
    name: "context_status_update",
    kind: "message",
    T: ky,
    oneof: "response"
  }, {
    no: 2,
    name: "missing_context_items",
    kind: "message",
    T: vy,
    oneof: "response"
  }]),
  AQ = t.makeMessageType("aiserver.v1.TerminalCmdKOptions", () => [{
    no: 3,
    name: "model_details",
    kind: "message",
    T: qe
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
  hy = t.makeMessageType("aiserver.v1.CmdKOptions", () => [{
    no: 3,
    name: "model_details",
    kind: "message",
    T: qe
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
  NQ = t.makeMessageType("aiserver.v1.CmdKUpcomingEdit", () => [{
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
  fy = t.makeMessageType("aiserver.v1.CmdKPreviousEdit", () => [{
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
  ZTn = t.makeMessageType("aiserver.v1.StreamHypermodeRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: hy
  }, {
    no: 4,
    name: "cmd_k_debug_info",
    kind: "message",
    T: is
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: ig
  }, {
    no: 7,
    name: "previous_edit",
    kind: "message",
    T: fy,
    opt: !0
  }, {
    no: 8,
    name: "previous_edits",
    kind: "message",
    T: fy,
    repeated: !0
  }, {
    no: 12,
    name: "upcoming_edits",
    kind: "message",
    T: NQ,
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
    T: zs,
    repeated: !0
  }, {
    no: 11,
    name: "links",
    kind: "message",
    T: Rb,
    repeated: !0
  }, {
    no: 13,
    name: "diff_history",
    kind: "message",
    T: kt,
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
    T: MQ,
    opt: !0
  }]),
  egn = t.makeMessageType("aiserver.v1.StreamCmdKRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: hy
  }, {
    no: 4,
    name: "cmd_k_debug_info",
    kind: "message",
    T: is
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: ig
  }, {
    no: 7,
    name: "previous_edit",
    kind: "message",
    T: fy,
    opt: !0
  }, {
    no: 8,
    name: "previous_edits",
    kind: "message",
    T: fy,
    repeated: !0
  }, {
    no: 12,
    name: "upcoming_edits",
    kind: "message",
    T: NQ,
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
    T: zs,
    repeated: !0
  }, {
    no: 11,
    name: "links",
    kind: "message",
    T: Rb,
    repeated: !0
  }, {
    no: 13,
    name: "diff_history",
    kind: "message",
    T: kt,
    repeated: !0
  }, {
    no: 14,
    name: "diff_to_base_branch",
    kind: "message",
    T: ngn,
    opt: !0
  }, {
    no: 15,
    name: "timing_info",
    kind: "message",
    T: MQ,
    opt: !0
  }, {
    no: 16,
    name: "rules",
    kind: "message",
    T: Ki,
    repeated: !0
  }]),
  ngn = t.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: agn,
    repeated: !0
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: fu,
    repeated: !0
  }], {
    localName: "StreamCmdKRequest_BranchDiff"
  }),
  agn = t.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff", () => [{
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
  MQ = t.makeMessageType("aiserver.v1.TimingInfo", () => [{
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
  tgn = t.makeMessageType("aiserver.v1.StreamTerminalCmdKRequest", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: AQ
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: ig
  }]),
  ig = t.makeMessageType("aiserver.v1.CmdKLegacyContext", () => [{
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }, {
    no: 12,
    name: "prompt_code_blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }, {
    no: 10,
    name: "documentation_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  OQ = t.makeMessageType("aiserver.v1.StreamCmdKResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: kw,
    oneof: "response"
  }, {
    no: 2,
    name: "context_status_update",
    kind: "message",
    T: ky,
    oneof: "response"
  }, {
    no: 3,
    name: "missing_context_items",
    kind: "message",
    T: vy,
    oneof: "response"
  }]),
  rgn = t.makeMessageType("aiserver.v1.StreamTerminalCmdKResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: sgn,
    oneof: "response"
  }, {
    no: 2,
    name: "context_status_update",
    kind: "message",
    T: ky,
    oneof: "response"
  }, {
    no: 3,
    name: "missing_context_items",
    kind: "message",
    T: vy,
    oneof: "response"
  }]),
  sgn = t.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: ogn,
    oneof: "response"
  }, {
    no: 4,
    name: "chat",
    kind: "message",
    T: ign,
    oneof: "response"
  }, {
    no: 5,
    name: "status_update",
    kind: "message",
    T: lgn,
    oneof: "response"
  }]),
  ogn = t.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand", () => [{
    no: 1,
    name: "partial_command",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamTerminalCmdKResponse_TerminalCommand"
  }),
  ign = t.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.Chat", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamTerminalCmdKResponse_Chat"
  }),
  lgn = t.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate", () => [{
    no: 1,
    name: "messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamTerminalCmdKResponse_StatusUpdate"
  }),
  kw = t.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
    no: 1,
    name: "edit_start",
    kind: "message",
    T: mgn,
    oneof: "response"
  }, {
    no: 2,
    name: "edit_stream",
    kind: "message",
    T: cgn,
    oneof: "response"
  }, {
    no: 3,
    name: "edit_end",
    kind: "message",
    T: dgn,
    oneof: "response"
  }, {
    no: 4,
    name: "chat",
    kind: "message",
    T: ugn,
    oneof: "response"
  }, {
    no: 5,
    name: "status_update",
    kind: "message",
    T: pgn,
    oneof: "response"
  }]),
  mgn = t.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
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
  }),
  cgn = t.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edit_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCmdKResponse_EditStream"
  }),
  dgn = t.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
    no: 1,
    name: "end_line_number_exclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "edit_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCmdKResponse_EditEnd"
  }),
  ugn = t.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCmdKResponse_Chat"
  }),
  pgn = t.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
    no: 1,
    name: "messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamCmdKResponse_StatusUpdate"
  }),
  _gn = t.makeMessageType("aiserver.v1.GetRelevantChunksRequest", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: hy
  }, {
    no: 3,
    name: "context_items",
    kind: "message",
    T: Gm,
    repeated: !0
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: ig
  }]),
  Tgn = t.makeMessageType("aiserver.v1.StreamGetRelevantChunksResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: ggn,
    oneof: "response"
  }]),
  ggn = t.makeMessageType("aiserver.v1.GetRelevantChunksResponse", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: vgn,
    oneof: "response"
  }, {
    no: 2,
    name: "chain_of_thought_stream",
    kind: "message",
    T: kgn,
    oneof: "response"
  }]),
  kgn = t.makeMessageType("aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetRelevantChunksResponse_ChainOfThoughtStream"
  }),
  vgn = t.makeMessageType("aiserver.v1.GetRelevantChunksResponse.CodeBlocks", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }], {
    localName: "GetRelevantChunksResponse_CodeBlocks"
  }),
  hgn = {
    typeName: "aiserver.v1.CmdKService",
    methods: {
      streamCmdK: {
        name: "StreamCmdK",
        I: egn,
        O: OQ,
        kind: c.ServerStreaming
      },
      streamHypermode: {
        name: "StreamHypermode",
        I: ZTn,
        O: OQ,
        kind: c.ServerStreaming
      },
      rerankCmdKContext: {
        name: "RerankCmdKContext",
        I: jTn,
        O: XTn,
        kind: c.Unary
      },
      streamTerminalCmdK: {
        name: "StreamTerminalCmdK",
        I: tgn,
        O: rgn,
        kind: c.ServerStreaming
      },
      rerankTerminalCmdKContext: {
        name: "RerankTerminalCmdKContext",
        I: JTn,
        O: QTn,
        kind: c.Unary
      },
      getRelevantChunks: {
        name: "GetRelevantChunks",
        I: _gn,
        O: Tgn,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();