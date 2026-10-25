const XI = Da.makeMessageType("aiserver.v1.ContextItem", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: vR
    }, {
      no: 2,
      name: "file_chunk",
      kind: "message",
      T: $I,
      oneof: "item"
    }, {
      no: 3,
      name: "outline_chunk",
      kind: "message",
      T: ZI,
      oneof: "item"
    }, {
      no: 4,
      name: "cmd_k_selection",
      kind: "message",
      T: eR,
      oneof: "item"
    }, {
      no: 5,
      name: "cmd_k_immediate_context",
      kind: "message",
      T: aR,
      oneof: "item"
    }, {
      no: 6,
      name: "cmd_k_query",
      kind: "message",
      T: oR,
      oneof: "item"
    }, {
      no: 7,
      name: "cmd_k_query_history",
      kind: "message",
      T: iR,
      oneof: "item"
    }, {
      no: 8,
      name: "custom_instructions",
      kind: "message",
      T: TR,
      oneof: "item"
    }, {
      no: 9,
      name: "go_to_definition_result",
      kind: "message",
      T: pR,
      oneof: "item"
    }, {
      no: 10,
      name: "documentation_chunk",
      kind: "message",
      T: uR,
      oneof: "item"
    }, {
      no: 11,
      name: "lints",
      kind: "message",
      T: _R,
      oneof: "item"
    }, {
      no: 12,
      name: "chat_history",
      kind: "message",
      T: dR,
      oneof: "item"
    }, {
      no: 13,
      name: "notebook_cell_output",
      kind: "message",
      T: gR,
      oneof: "item"
    }, {
      no: 14,
      name: "terminal_history",
      kind: "message",
      T: cR,
      oneof: "item"
    }, {
      no: 15,
      name: "terminal_cmd_k_query",
      kind: "message",
      T: tR,
      oneof: "item"
    }, {
      no: 16,
      name: "terminal_cmd_k_query_history",
      kind: "message",
      T: rR,
      oneof: "item"
    }, {
      no: 17,
      name: "sparse_file_chunk",
      kind: "message",
      T: zI,
      oneof: "item"
    }, {
      no: 18,
      name: "lsp_subgraph_chunk",
      kind: "message",
      T: fR,
      oneof: "item"
    }, {
      no: 19,
      name: "commit_note_chunk",
      kind: "message",
      T: ER,
      oneof: "item"
    }, {
      no: 20,
      name: "file_diff_history",
      kind: "message",
      T: nR,
      oneof: "item"
    }, {
      no: 21,
      name: "cmd_k_query_history_in_diff_session",
      kind: "message",
      T: mR,
      oneof: "item"
    }, {
      no: 22,
      name: "project_rule",
      kind: "message",
      T: Ht,
      oneof: "item"
    }]),
    $I = Da.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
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
    zI = Da.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: QI,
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
    QI = Da.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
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
    ZI = Da.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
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
      T: Nt
    }], {
      localName: "ContextItem_OutlineChunk"
    }),
    eR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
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
    nR = Da.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
      no: 1,
      name: "cpp_file_diff_history",
      kind: "message",
      T: ON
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
    aR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: sR,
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
    sR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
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
    oR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextItem_CmdKQuery"
    }),
    tR = Da.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextItem_TerminalCmdKQuery"
    }),
    rR = Da.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: tR
    }, {
      no: 2,
      name: "query_history",
      kind: "message",
      T: rR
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
    iR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: oR
    }, {
      no: 2,
      name: "immediate_context",
      kind: "message",
      T: aR
    }, {
      no: 3,
      name: "selection",
      kind: "message",
      T: eR
    }, {
      no: 4,
      name: "query_history",
      kind: "message",
      T: iR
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
    mR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
      no: 1,
      name: "past_cmdk_queries",
      kind: "message",
      T: lR,
      repeated: !0
    }, {
      no: 3,
      name: "curr_timestamp_double",
      kind: "scalar",
      T: 1
    }], {
      localName: "ContextItem_CmdKQueryHistoryInDiffSession"
    }),
    lR = Da.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: oR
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
    dR = Da.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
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
      T: dR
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
    cR = Da.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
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
    TR = Da.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
      no: 1,
      name: "instructions",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextItem_CustomInstructions"
    }),
    pR = Da.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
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
      T: $I
    }], {
      localName: "ContextItem_GoToDefinitionResult"
    }),
    uR = Da.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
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
    _R = Da.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lints",
      kind: "message",
      T: wt,
      repeated: !0
    }, {
      no: 3,
      name: "context_lines",
      kind: "message",
      T: kR,
      repeated: !0
    }], {
      localName: "ContextItem_Lints"
    }),
    kR = Da.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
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
    gR = Da.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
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
    fR = Da.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
      no: 1,
      name: "lsp_subgraph_full_context",
      kind: "message",
      T: nN
    }], {
      localName: "ContextItem_LspSubgraphChunk"
    }),
    ER = Da.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
      no: 1,
      name: "note",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextItem_CommitNoteChunk"
    }),
    vR = Da.makeMessageType("aiserver.v1.ContextIntent", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: Da.getEnumType(hR)
    }, {
      no: 15,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: NR,
      oneof: "intent"
    }, {
      no: 3,
      name: "code_selection",
      kind: "message",
      T: IR,
      oneof: "intent"
    }, {
      no: 5,
      name: "lints",
      kind: "message",
      T: CR,
      oneof: "intent"
    }, {
      no: 6,
      name: "recent_locations",
      kind: "message",
      T: bR,
      oneof: "intent"
    }, {
      no: 8,
      name: "cmd_k_current_file",
      kind: "message",
      T: AR,
      oneof: "intent"
    }, {
      no: 9,
      name: "cmd_k_query_etc",
      kind: "message",
      T: wR,
      oneof: "intent"
    }, {
      no: 14,
      name: "terminal_cmd_k_defaults",
      kind: "message",
      T: BR,
      oneof: "intent"
    }, {
      no: 10,
      name: "cmd_k_definitions",
      kind: "message",
      T: LR,
      oneof: "intent"
    }, {
      no: 11,
      name: "documentation",
      kind: "message",
      T: yR,
      oneof: "intent"
    }, {
      no: 12,
      name: "custom_instructions",
      kind: "message",
      T: FR,
      oneof: "intent"
    }, {
      no: 13,
      name: "chat_history",
      kind: "message",
      T: UR,
      oneof: "intent"
    }, {
      no: 16,
      name: "terminal_history",
      kind: "message",
      T: GR,
      oneof: "intent"
    }, {
      no: 17,
      name: "visible_tabs",
      kind: "message",
      T: PR,
      oneof: "intent"
    }, {
      no: 18,
      name: "lsp_subgraph",
      kind: "message",
      T: qR,
      oneof: "intent"
    }, {
      no: 19,
      name: "commit_notes",
      kind: "message",
      T: RR,
      oneof: "intent"
    }, {
      no: 20,
      name: "diff_history",
      kind: "message",
      T: xR,
      oneof: "intent"
    }, {
      no: 21,
      name: "past_cmdk_messages_in_diff_sessions",
      kind: "message",
      T: DR,
      oneof: "intent"
    }]),
    hR = Da.makeEnum("aiserver.v1.ContextIntent.Type", [{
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
    yR = Da.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
      no: 1,
      name: "documentation_identifier",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextIntent_Documentation"
    }),
    NR = Da.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: Da.getEnumType(SR)
    }], {
      localName: "ContextIntent_File"
    }),
    SR = Da.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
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
    IR = Da.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "potentially_out_of_date_range",
      kind: "message",
      T: gt
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextIntent_CodeSelection"
    }),
    RR = Da.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
      localName: "ContextIntent_CommitNotes"
    }),
    CR = Da.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
      no: 1,
      name: "cmdk_scope",
      kind: "message",
      T: OR,
      oneof: "scope"
    }, {
      no: 2,
      name: "file_scope",
      kind: "message",
      T: MR,
      oneof: "scope"
    }, {
      no: 3,
      name: "filter_to_severities",
      kind: "enum",
      T: Da.getEnumType(st),
      repeated: !0
    }], {
      localName: "ContextIntent_Lints"
    }),
    OR = Da.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
      localName: "ContextIntent_Lints_CmdKScope"
    }),
    MR = Da.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "filter_range",
      kind: "message",
      T: Nt,
      opt: !0
    }], {
      localName: "ContextIntent_Lints_FileScope"
    }),
    bR = Da.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 1,
      opt: !0
    }], {
      localName: "ContextIntent_RecentLocations"
    }),
    DR = Da.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
      localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
    }),
    PR = Da.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
      localName: "ContextIntent_VisibleTabs"
    }),
    AR = Da.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
      localName: "ContextIntent_CmdKCurrentFile"
    }),
    wR = Da.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
      localName: "ContextIntent_CmdKQueryEtc"
    }),
    FR = Da.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
      localName: "ContextIntent_CustomInstructions"
    }),
    LR = Da.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
      localName: "ContextIntent_CmdKDefinitions"
    }),
    UR = Da.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
      localName: "ContextIntent_ChatHistory"
    }),
    xR = Da.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
      localName: "ContextIntent_DiffHistory"
    }),
    BR = Da.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
      localName: "ContextIntent_TerminalCmdKDefaults"
    }),
    GR = Da.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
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
    qR = Da.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
      localName: "ContextIntent_LspSubgraph"
    });
  const YR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
      no: 1,
      name: "edit_start",
      kind: "message",
      T: VR,
      oneof: "response"
    }, {
      no: 2,
      name: "edit_stream",
      kind: "message",
      T: JR,
      oneof: "response"
    }, {
      no: 3,
      name: "edit_end",
      kind: "message",
      T: KR,
      oneof: "response"
    }, {
      no: 4,
      name: "chat",
      kind: "message",
      T: jR,
      oneof: "response"
    }, {
      no: 5,
      name: "status_update",
      kind: "message",
      T: HR,
      oneof: "response"
    }]),
    VR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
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
    JR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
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
    KR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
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
    jR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }], {
      localName: "StreamCmdKResponse_Chat"
    }),
    HR = Da.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
      no: 1,
      name: "messages",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "StreamCmdKResponse_StatusUpdate"
    }),
    WR = Da.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
      no: 1,
      name: "personal",
      kind: "message",
      T: XR,
      oneof: "scope"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "scope"
    }]),
    XR = Da.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
  const $R = Da.makeEnum("aiserver.v1.FastApplySource", [{
    no: 0,
    name: "FAST_APPLY_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FAST_APPLY_SOURCE_COMPOSER",
    localName: "COMPOSER"
  }, {
    no: 2,
    name: "FAST_APPLY_SOURCE_CLICKED_APPLY",
    localName: "CLICKED_APPLY"
  }, {
    no: 3,
    name: "FAST_APPLY_SOURCE_CACHED_APPLY",
    localName: "CACHED_APPLY"
  }, {
    no: 4,
    name: "FAST_APPLY_SOURCE_COMPOSER_AGENT",
    localName: "COMPOSER_AGENT"
  }]);
  const zR = Da.makeEnum("aiserver.v1.LintDiscriminator", [{
      no: 0,
      name: "LINT_DISCRIMINATOR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LINT_DISCRIMINATOR_SPECIFIC_RULES",
      localName: "SPECIFIC_RULES"
    }, {
      no: 2,
      name: "LINT_DISCRIMINATOR_COMPILE_ERRORS",
      localName: "COMPILE_ERRORS"
    }, {
      no: 3,
      name: "LINT_DISCRIMINATOR_CHANGE_BEHAVIOR",
      localName: "CHANGE_BEHAVIOR"
    }, {
      no: 5,
      name: "LINT_DISCRIMINATOR_RELEVANCE",
      localName: "RELEVANCE"
    }, {
      no: 6,
      name: "LINT_DISCRIMINATOR_USER_AWARENESS",
      localName: "USER_AWARENESS"
    }, {
      no: 7,
      name: "LINT_DISCRIMINATOR_CORRECTNESS",
      localName: "CORRECTNESS"
    }, {
      no: 8,
      name: "LINT_DISCRIMINATOR_CHUNKING",
      localName: "CHUNKING"
    }, {
      no: 9,
      name: "LINT_DISCRIMINATOR_TYPO",
      localName: "TYPO"
    }, {
      no: 10,
      name: "LINT_DISCRIMINATOR_CONFIDENCE",
      localName: "CONFIDENCE"
    }, {
      no: 11,
      name: "LINT_DISCRIMINATOR_DISMISSED_BUGS",
      localName: "DISMISSED_BUGS"
    }]),
    QR = Da.makeEnum("aiserver.v1.LintGenerator", [{
      no: 0,
      name: "LINT_GENERATOR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LINT_GENERATOR_NAIVE",
      localName: "NAIVE"
    }, {
      no: 2,
      name: "LINT_GENERATOR_COMMENT_PIPELINE",
      localName: "COMMENT_PIPELINE"
    }, {
      no: 3,
      name: "LINT_GENERATOR_SIMPLE_BUG",
      localName: "SIMPLE_BUG"
    }, {
      no: 4,
      name: "LINT_GENERATOR_SIMPLE_LINT_RULES",
      localName: "SIMPLE_LINT_RULES"
    }]),
    ZR = Da.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
      no: 1,
      name: "discriminator",
      kind: "enum",
      T: Da.getEnumType(zR)
    }, {
      no: 2,
      name: "allow",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "reasoning",
      kind: "scalar",
      T: 9
    }]),
    eC = Da.makeMessageType("aiserver.v1.AiLintBug", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "replace_range",
      kind: "message",
      T: gt
    }, {
      no: 4,
      name: "replace_text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "replace_initial_text",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "reevaluate_range",
      kind: "message",
      T: gt
    }, {
      no: 7,
      name: "reevaluate_initial_text",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "generator",
      kind: "enum",
      T: Da.getEnumType(QR)
    }, {
      no: 10,
      name: "discriminator_results",
      kind: "message",
      T: ZR,
      repeated: !0
    }, {
      no: 11,
      name: "logprobs_payload",
      kind: "message",
      T: nC
    }]),
    nC = Da.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "problematic_line",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_col",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "end_col",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "most_likely_replace",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "line_chunk_index_zero_based",
      kind: "scalar",
      T: 5
    }]),
    aC = Da.makeMessageType("aiserver.v1.AiLintRule", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    sC = Da.makeMessageType("aiserver.v1.ContextAST", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: oC,
      repeated: !0
    }]),
    oC = Da.makeMessageType("aiserver.v1.ContainerTree", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "nodes",
      kind: "message",
      T: tC,
      repeated: !0
    }]),
    tC = Da.makeMessageType("aiserver.v1.ContainerTreeNode", () => [{
      no: 1,
      name: "container",
      kind: "message",
      T: iC,
      oneof: "node"
    }, {
      no: 2,
      name: "blob",
      kind: "message",
      T: mC,
      oneof: "node"
    }, {
      no: 3,
      name: "symbol",
      kind: "message",
      T: rC,
      oneof: "node"
    }]),
    rC = Da.makeMessageType("aiserver.v1.ContainerTreeNode.Symbol", () => [{
      no: 1,
      name: "doc_string",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "references",
      kind: "message",
      T: lC,
      repeated: !0
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1
    }], {
      localName: "ContainerTreeNode_Symbol"
    }),
    iC = Da.makeMessageType("aiserver.v1.ContainerTreeNode.Container", () => [{
      no: 1,
      name: "doc_string",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "header",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "trailer",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "children",
      kind: "message",
      T: tC,
      repeated: !0
    }, {
      no: 6,
      name: "references",
      kind: "message",
      T: lC,
      repeated: !0
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1
    }], {
      localName: "ContainerTreeNode_Container"
    }),
    mC = Da.makeMessageType("aiserver.v1.ContainerTreeNode.Blob", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ContainerTreeNode_Blob"
    }),
    lC = Da.makeMessageType("aiserver.v1.ContainerTreeNode.Reference", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContainerTreeNode_Reference"
    });