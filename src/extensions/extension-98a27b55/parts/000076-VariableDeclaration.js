const Qx = Uu.makeMessageType("aiserver.v1.ContextItem", () => [{
        no: 1,
        name: "intent",
        kind: "message",
        T: NU
      }, {
        no: 2,
        name: "file_chunk",
        kind: "message",
        T: eU,
        oneof: "item"
      }, {
        no: 3,
        name: "outline_chunk",
        kind: "message",
        T: tU,
        oneof: "item"
      }, {
        no: 4,
        name: "cmd_k_selection",
        kind: "message",
        T: sU,
        oneof: "item"
      }, {
        no: 5,
        name: "cmd_k_immediate_context",
        kind: "message",
        T: rU,
        oneof: "item"
      }, {
        no: 6,
        name: "cmd_k_query",
        kind: "message",
        T: mU,
        oneof: "item"
      }, {
        no: 7,
        name: "cmd_k_query_history",
        kind: "message",
        T: dU,
        oneof: "item"
      }, {
        no: 8,
        name: "custom_instructions",
        kind: "message",
        T: gU,
        oneof: "item"
      }, {
        no: 9,
        name: "go_to_definition_result",
        kind: "message",
        T: kU,
        oneof: "item"
      }, {
        no: 10,
        name: "documentation_chunk",
        kind: "message",
        T: fU,
        oneof: "item"
      }, {
        no: 11,
        name: "lints",
        kind: "message",
        T: hU,
        oneof: "item"
      }, {
        no: 12,
        name: "chat_history",
        kind: "message",
        T: TU,
        oneof: "item"
      }, {
        no: 13,
        name: "notebook_cell_output",
        kind: "message",
        T: yU,
        oneof: "item"
      }, {
        no: 14,
        name: "terminal_history",
        kind: "message",
        T: _U,
        oneof: "item"
      }, {
        no: 15,
        name: "terminal_cmd_k_query",
        kind: "message",
        T: lU,
        oneof: "item"
      }, {
        no: 16,
        name: "terminal_cmd_k_query_history",
        kind: "message",
        T: cU,
        oneof: "item"
      }, {
        no: 17,
        name: "sparse_file_chunk",
        kind: "message",
        T: nU,
        oneof: "item"
      }, {
        no: 18,
        name: "lsp_subgraph_chunk",
        kind: "message",
        T: EU,
        oneof: "item"
      }, {
        no: 19,
        name: "commit_note_chunk",
        kind: "message",
        T: SU,
        oneof: "item"
      }, {
        no: 20,
        name: "file_diff_history",
        kind: "message",
        T: oU,
        oneof: "item"
      }, {
        no: 21,
        name: "cmd_k_query_history_in_diff_session",
        kind: "message",
        T: uU,
        oneof: "item"
      }, {
        no: 22,
        name: "project_rule",
        kind: "message",
        T: Z_,
        oneof: "item"
      }]),
      eU = Uu.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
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
      nU = Uu.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines",
        kind: "message",
        T: aU,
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
      aU = Uu.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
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
      tU = Uu.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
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
        T: w_
      }], {
        localName: "ContextItem_OutlineChunk"
      }),
      sU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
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
      oU = Uu.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
        no: 1,
        name: "cpp_file_diff_history",
        kind: "message",
        T: PA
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
      rU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines",
        kind: "message",
        T: iU,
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
      iU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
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
      mU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CmdKQuery"
      }),
      lU = Uu.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_TerminalCmdKQuery"
      }),
      cU = Uu.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: lU
      }, {
        no: 2,
        name: "query_history",
        kind: "message",
        T: cU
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
      dU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: mU
      }, {
        no: 2,
        name: "immediate_context",
        kind: "message",
        T: rU
      }, {
        no: 3,
        name: "selection",
        kind: "message",
        T: sU
      }, {
        no: 4,
        name: "query_history",
        kind: "message",
        T: dU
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
      uU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
        no: 1,
        name: "past_cmdk_queries",
        kind: "message",
        T: pU,
        repeated: !0
      }, {
        no: 3,
        name: "curr_timestamp_double",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContextItem_CmdKQueryHistoryInDiffSession"
      }),
      pU = Uu.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: mU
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
      TU = Uu.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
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
        T: TU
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
      _U = Uu.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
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
      gU = Uu.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
        no: 1,
        name: "instructions",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CustomInstructions"
      }),
      kU = Uu.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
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
        T: eU
      }], {
        localName: "ContextItem_GoToDefinitionResult"
      }),
      fU = Uu.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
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
      hU = Uu.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lints",
        kind: "message",
        T: L_,
        repeated: !0
      }, {
        no: 3,
        name: "context_lines",
        kind: "message",
        T: vU,
        repeated: !0
      }], {
        localName: "ContextItem_Lints"
      }),
      vU = Uu.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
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
      yU = Uu.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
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
      EU = Uu.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
        no: 1,
        name: "lsp_subgraph_full_context",
        kind: "message",
        T: oA
      }], {
        localName: "ContextItem_LspSubgraphChunk"
      }),
      SU = Uu.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
        no: 1,
        name: "note",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CommitNoteChunk"
      }),
      NU = Uu.makeMessageType("aiserver.v1.ContextIntent", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: Uu.getEnumType(IU)
      }, {
        no: 15,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: wU,
        oneof: "intent"
      }, {
        no: 3,
        name: "code_selection",
        kind: "message",
        T: CU,
        oneof: "intent"
      }, {
        no: 5,
        name: "lints",
        kind: "message",
        T: MU,
        oneof: "intent"
      }, {
        no: 6,
        name: "recent_locations",
        kind: "message",
        T: DU,
        oneof: "intent"
      }, {
        no: 8,
        name: "cmd_k_current_file",
        kind: "message",
        T: FU,
        oneof: "intent"
      }, {
        no: 9,
        name: "cmd_k_query_etc",
        kind: "message",
        T: LU,
        oneof: "intent"
      }, {
        no: 14,
        name: "terminal_cmd_k_defaults",
        kind: "message",
        T: $U,
        oneof: "intent"
      }, {
        no: 10,
        name: "cmd_k_definitions",
        kind: "message",
        T: GU,
        oneof: "intent"
      }, {
        no: 11,
        name: "documentation",
        kind: "message",
        T: RU,
        oneof: "intent"
      }, {
        no: 12,
        name: "custom_instructions",
        kind: "message",
        T: BU,
        oneof: "intent"
      }, {
        no: 13,
        name: "chat_history",
        kind: "message",
        T: qU,
        oneof: "intent"
      }, {
        no: 16,
        name: "terminal_history",
        kind: "message",
        T: YU,
        oneof: "intent"
      }, {
        no: 17,
        name: "visible_tabs",
        kind: "message",
        T: UU,
        oneof: "intent"
      }, {
        no: 18,
        name: "lsp_subgraph",
        kind: "message",
        T: VU,
        oneof: "intent"
      }, {
        no: 19,
        name: "commit_notes",
        kind: "message",
        T: OU,
        oneof: "intent"
      }, {
        no: 20,
        name: "diff_history",
        kind: "message",
        T: jU,
        oneof: "intent"
      }, {
        no: 21,
        name: "past_cmdk_messages_in_diff_sessions",
        kind: "message",
        T: xU,
        oneof: "intent"
      }]),
      IU = Uu.makeEnum("aiserver.v1.ContextIntent.Type", [{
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
      RU = Uu.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
        no: 1,
        name: "documentation_identifier",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextIntent_Documentation"
      }),
      wU = Uu.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: Uu.getEnumType(bU)
      }], {
        localName: "ContextIntent_File"
      }),
      bU = Uu.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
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
      CU = Uu.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "potentially_out_of_date_range",
        kind: "message",
        T: y_
      }, {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextIntent_CodeSelection"
      }),
      OU = Uu.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
        localName: "ContextIntent_CommitNotes"
      }),
      MU = Uu.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
        no: 1,
        name: "cmdk_scope",
        kind: "message",
        T: PU,
        oneof: "scope"
      }, {
        no: 2,
        name: "file_scope",
        kind: "message",
        T: AU,
        oneof: "scope"
      }, {
        no: 3,
        name: "filter_to_severities",
        kind: "enum",
        T: Uu.getEnumType(i_),
        repeated: !0
      }], {
        localName: "ContextIntent_Lints"
      }),
      PU = Uu.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
        localName: "ContextIntent_Lints_CmdKScope"
      }),
      AU = Uu.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "filter_range",
        kind: "message",
        T: w_,
        opt: !0
      }], {
        localName: "ContextIntent_Lints_FileScope"
      }),
      DU = Uu.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 1,
        opt: !0
      }], {
        localName: "ContextIntent_RecentLocations"
      }),
      xU = Uu.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
        localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
      }),
      UU = Uu.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
        localName: "ContextIntent_VisibleTabs"
      }),
      FU = Uu.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
        localName: "ContextIntent_CmdKCurrentFile"
      }),
      LU = Uu.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
        localName: "ContextIntent_CmdKQueryEtc"
      }),
      BU = Uu.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
        localName: "ContextIntent_CustomInstructions"
      }),
      GU = Uu.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
        localName: "ContextIntent_CmdKDefinitions"
      }),
      qU = Uu.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
        localName: "ContextIntent_ChatHistory"
      }),
      jU = Uu.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
        localName: "ContextIntent_DiffHistory"
      }),
      $U = Uu.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
        localName: "ContextIntent_TerminalCmdKDefaults"
      }),
      YU = Uu.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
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
      VU = Uu.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
        localName: "ContextIntent_LspSubgraph"
      });
    const JU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
        no: 1,
        name: "edit_start",
        kind: "message",
        T: KU,
        oneof: "response"
      }, {
        no: 2,
        name: "edit_stream",
        kind: "message",
        T: WU,
        oneof: "response"
      }, {
        no: 3,
        name: "edit_end",
        kind: "message",
        T: HU,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: zU,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: ZU,
        oneof: "response"
      }]),
      KU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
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
      WU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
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
      HU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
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
      zU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamCmdKResponse_Chat"
      }),
      ZU = Uu.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamCmdKResponse_StatusUpdate"
      }),
      XU = Uu.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
        no: 1,
        name: "personal",
        kind: "message",
        T: QU,
        oneof: "scope"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "scope"
      }]),
      QU = Uu.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
    const eF = Uu.makeEnum("aiserver.v1.FastApplySource", [{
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
    const nF = Uu.makeEnum("aiserver.v1.LintDiscriminator", [{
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
      aF = Uu.makeEnum("aiserver.v1.LintGenerator", [{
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
      tF = Uu.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
        no: 1,
        name: "discriminator",
        kind: "enum",
        T: Uu.getEnumType(nF)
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
      sF = Uu.makeMessageType("aiserver.v1.AiLintBug", () => [{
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
        T: y_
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
        T: y_
      }, {
        no: 7,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "generator",
        kind: "enum",
        T: Uu.getEnumType(aF)
      }, {
        no: 10,
        name: "discriminator_results",
        kind: "message",
        T: tF,
        repeated: !0
      }, {
        no: 11,
        name: "logprobs_payload",
        kind: "message",
        T: oF
      }]),
      oF = Uu.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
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
      rF = Uu.makeMessageType("aiserver.v1.AiLintRule", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      iF = Uu.makeMessageType("aiserver.v1.ContextAST", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: mF,
        repeated: !0
      }]),
      mF = Uu.makeMessageType("aiserver.v1.ContainerTree", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "nodes",
        kind: "message",
        T: lF,
        repeated: !0
      }]),
      lF = Uu.makeMessageType("aiserver.v1.ContainerTreeNode", () => [{
        no: 1,
        name: "container",
        kind: "message",
        T: dF,
        oneof: "node"
      }, {
        no: 2,
        name: "blob",
        kind: "message",
        T: uF,
        oneof: "node"
      }, {
        no: 3,
        name: "symbol",
        kind: "message",
        T: cF,
        oneof: "node"
      }]),
      cF = Uu.makeMessageType("aiserver.v1.ContainerTreeNode.Symbol", () => [{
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
        T: pF,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Symbol"
      }),
      dF = Uu.makeMessageType("aiserver.v1.ContainerTreeNode.Container", () => [{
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
        T: lF,
        repeated: !0
      }, {
        no: 6,
        name: "references",
        kind: "message",
        T: pF,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Container"
      }),
      uF = Uu.makeMessageType("aiserver.v1.ContainerTreeNode.Blob", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ContainerTreeNode_Blob"
      }),
      pF = Uu.makeMessageType("aiserver.v1.ContainerTreeNode.Reference", () => [{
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