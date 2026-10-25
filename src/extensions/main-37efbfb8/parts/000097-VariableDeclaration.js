const SB = ws.makeMessageType("aiserver.v1.ContextItem", () => [{
        no: 1,
        name: "intent",
        kind: "message",
        T: YB
      }, {
        no: 2,
        name: "file_chunk",
        kind: "message",
        T: RB,
        oneof: "item"
      }, {
        no: 3,
        name: "outline_chunk",
        kind: "message",
        T: IB,
        oneof: "item"
      }, {
        no: 4,
        name: "cmd_k_selection",
        kind: "message",
        T: bB,
        oneof: "item"
      }, {
        no: 5,
        name: "cmd_k_immediate_context",
        kind: "message",
        T: AB,
        oneof: "item"
      }, {
        no: 6,
        name: "cmd_k_query",
        kind: "message",
        T: MB,
        oneof: "item"
      }, {
        no: 7,
        name: "cmd_k_query_history",
        kind: "message",
        T: UB,
        oneof: "item"
      }, {
        no: 8,
        name: "custom_instructions",
        kind: "message",
        T: BB,
        oneof: "item"
      }, {
        no: 9,
        name: "go_to_definition_result",
        kind: "message",
        T: qB,
        oneof: "item"
      }, {
        no: 10,
        name: "documentation_chunk",
        kind: "message",
        T: VB,
        oneof: "item"
      }, {
        no: 11,
        name: "lints",
        kind: "message",
        T: WB,
        oneof: "item"
      }, {
        no: 12,
        name: "chat_history",
        kind: "message",
        T: xB,
        oneof: "item"
      }, {
        no: 13,
        name: "notebook_cell_output",
        kind: "message",
        T: $B,
        oneof: "item"
      }, {
        no: 14,
        name: "terminal_history",
        kind: "message",
        T: GB,
        oneof: "item"
      }, {
        no: 15,
        name: "terminal_cmd_k_query",
        kind: "message",
        T: PB,
        oneof: "item"
      }, {
        no: 16,
        name: "terminal_cmd_k_query_history",
        kind: "message",
        T: DB,
        oneof: "item"
      }, {
        no: 17,
        name: "sparse_file_chunk",
        kind: "message",
        T: NB,
        oneof: "item"
      }, {
        no: 18,
        name: "lsp_subgraph_chunk",
        kind: "message",
        T: KB,
        oneof: "item"
      }, {
        no: 19,
        name: "commit_note_chunk",
        kind: "message",
        T: jB,
        oneof: "item"
      }, {
        no: 20,
        name: "file_diff_history",
        kind: "message",
        T: wB,
        oneof: "item"
      }, {
        no: 21,
        name: "cmd_k_query_history_in_diff_session",
        kind: "message",
        T: FB,
        oneof: "item"
      }, {
        no: 22,
        name: "project_rule",
        kind: "message",
        T: ji,
        oneof: "item"
      }]),
      RB = ws.makeMessageType("aiserver.v1.ContextItem.FileChunk", () => [{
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
      NB = ws.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines",
        kind: "message",
        T: CB,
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
      CB = ws.makeMessageType("aiserver.v1.ContextItem.SparseFileChunk.Line", () => [{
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
      IB = ws.makeMessageType("aiserver.v1.ContextItem.OutlineChunk", () => [{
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
        T: Ei
      }], {
        localName: "ContextItem_OutlineChunk"
      }),
      bB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKSelection", () => [{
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
      wB = ws.makeMessageType("aiserver.v1.ContextItem.FileDiffHistory", () => [{
        no: 1,
        name: "cpp_file_diff_history",
        kind: "message",
        T: nx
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
      AB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines",
        kind: "message",
        T: OB,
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
      OB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKImmediateContext.Line", () => [{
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
      MB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKQuery", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CmdKQuery"
      }),
      PB = ws.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQuery", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_TerminalCmdKQuery"
      }),
      DB = ws.makeMessageType("aiserver.v1.ContextItem.TerminalCmdKQueryHistory", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: PB
      }, {
        no: 2,
        name: "query_history",
        kind: "message",
        T: DB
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
      UB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistory", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: MB
      }, {
        no: 2,
        name: "immediate_context",
        kind: "message",
        T: AB
      }, {
        no: 3,
        name: "selection",
        kind: "message",
        T: bB
      }, {
        no: 4,
        name: "query_history",
        kind: "message",
        T: UB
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
      FB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession", () => [{
        no: 1,
        name: "past_cmdk_queries",
        kind: "message",
        T: LB,
        repeated: !0
      }, {
        no: 3,
        name: "curr_timestamp_double",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContextItem_CmdKQueryHistoryInDiffSession"
      }),
      LB = ws.makeMessageType("aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession", () => [{
        no: 1,
        name: "query",
        kind: "message",
        T: MB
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
      xB = ws.makeMessageType("aiserver.v1.ContextItem.ChatHistory", () => [{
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
        T: xB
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
      GB = ws.makeMessageType("aiserver.v1.ContextItem.TerminalHistory", () => [{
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
      BB = ws.makeMessageType("aiserver.v1.ContextItem.CustomInstructions", () => [{
        no: 1,
        name: "instructions",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CustomInstructions"
      }),
      qB = ws.makeMessageType("aiserver.v1.ContextItem.GoToDefinitionResult", () => [{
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
        T: RB
      }], {
        localName: "ContextItem_GoToDefinitionResult"
      }),
      VB = ws.makeMessageType("aiserver.v1.ContextItem.DocumentationChunk", () => [{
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
      WB = ws.makeMessageType("aiserver.v1.ContextItem.Lints", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lints",
        kind: "message",
        T: Mi,
        repeated: !0
      }, {
        no: 3,
        name: "context_lines",
        kind: "message",
        T: HB,
        repeated: !0
      }], {
        localName: "ContextItem_Lints"
      }),
      HB = ws.makeMessageType("aiserver.v1.ContextItem.Lints.Line", () => [{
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
      $B = ws.makeMessageType("aiserver.v1.ContextItem.NotebookCellOutput", () => [{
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
      KB = ws.makeMessageType("aiserver.v1.ContextItem.LspSubgraphChunk", () => [{
        no: 1,
        name: "lsp_subgraph_full_context",
        kind: "message",
        T: wL
      }], {
        localName: "ContextItem_LspSubgraphChunk"
      }),
      jB = ws.makeMessageType("aiserver.v1.ContextItem.CommitNoteChunk", () => [{
        no: 1,
        name: "note",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextItem_CommitNoteChunk"
      }),
      YB = ws.makeMessageType("aiserver.v1.ContextIntent", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(JB)
      }, {
        no: 15,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: XB,
        oneof: "intent"
      }, {
        no: 3,
        name: "code_selection",
        kind: "message",
        T: ZB,
        oneof: "intent"
      }, {
        no: 5,
        name: "lints",
        kind: "message",
        T: aq,
        oneof: "intent"
      }, {
        no: 6,
        name: "recent_locations",
        kind: "message",
        T: sq,
        oneof: "intent"
      }, {
        no: 8,
        name: "cmd_k_current_file",
        kind: "message",
        T: iq,
        oneof: "intent"
      }, {
        no: 9,
        name: "cmd_k_query_etc",
        kind: "message",
        T: mq,
        oneof: "intent"
      }, {
        no: 14,
        name: "terminal_cmd_k_defaults",
        kind: "message",
        T: uq,
        oneof: "intent"
      }, {
        no: 10,
        name: "cmd_k_definitions",
        kind: "message",
        T: lq,
        oneof: "intent"
      }, {
        no: 11,
        name: "documentation",
        kind: "message",
        T: zB,
        oneof: "intent"
      }, {
        no: 12,
        name: "custom_instructions",
        kind: "message",
        T: dq,
        oneof: "intent"
      }, {
        no: 13,
        name: "chat_history",
        kind: "message",
        T: pq,
        oneof: "intent"
      }, {
        no: 16,
        name: "terminal_history",
        kind: "message",
        T: Tq,
        oneof: "intent"
      }, {
        no: 17,
        name: "visible_tabs",
        kind: "message",
        T: rq,
        oneof: "intent"
      }, {
        no: 18,
        name: "lsp_subgraph",
        kind: "message",
        T: _q,
        oneof: "intent"
      }, {
        no: 19,
        name: "commit_notes",
        kind: "message",
        T: eq,
        oneof: "intent"
      }, {
        no: 20,
        name: "diff_history",
        kind: "message",
        T: cq,
        oneof: "intent"
      }, {
        no: 21,
        name: "past_cmdk_messages_in_diff_sessions",
        kind: "message",
        T: oq,
        oneof: "intent"
      }]),
      JB = ws.makeEnum("aiserver.v1.ContextIntent.Type", [{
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
      zB = ws.makeMessageType("aiserver.v1.ContextIntent.Documentation", () => [{
        no: 1,
        name: "documentation_identifier",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextIntent_Documentation"
      }),
      XB = ws.makeMessageType("aiserver.v1.ContextIntent.File", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: ws.getEnumType(QB)
      }], {
        localName: "ContextIntent_File"
      }),
      QB = ws.makeEnum("aiserver.v1.ContextIntent.File.Mode", [{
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
      ZB = ws.makeMessageType("aiserver.v1.ContextIntent.CodeSelection", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "potentially_out_of_date_range",
        kind: "message",
        T: _i
      }, {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextIntent_CodeSelection"
      }),
      eq = ws.makeMessageType("aiserver.v1.ContextIntent.CommitNotes", [], {
        localName: "ContextIntent_CommitNotes"
      }),
      aq = ws.makeMessageType("aiserver.v1.ContextIntent.Lints", () => [{
        no: 1,
        name: "cmdk_scope",
        kind: "message",
        T: nq,
        oneof: "scope"
      }, {
        no: 2,
        name: "file_scope",
        kind: "message",
        T: tq,
        oneof: "scope"
      }, {
        no: 3,
        name: "filter_to_severities",
        kind: "enum",
        T: ws.getEnumType(ai),
        repeated: !0
      }], {
        localName: "ContextIntent_Lints"
      }),
      nq = ws.makeMessageType("aiserver.v1.ContextIntent.Lints.CmdKScope", [], {
        localName: "ContextIntent_Lints_CmdKScope"
      }),
      tq = ws.makeMessageType("aiserver.v1.ContextIntent.Lints.FileScope", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "filter_range",
        kind: "message",
        T: Ei,
        opt: !0
      }], {
        localName: "ContextIntent_Lints_FileScope"
      }),
      sq = ws.makeMessageType("aiserver.v1.ContextIntent.RecentLocations", () => [{
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 1,
        opt: !0
      }], {
        localName: "ContextIntent_RecentLocations"
      }),
      oq = ws.makeMessageType("aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions", [], {
        localName: "ContextIntent_PastCmdkConversationsInDiffSessions"
      }),
      rq = ws.makeMessageType("aiserver.v1.ContextIntent.VisibleTabs", [], {
        localName: "ContextIntent_VisibleTabs"
      }),
      iq = ws.makeMessageType("aiserver.v1.ContextIntent.CmdKCurrentFile", [], {
        localName: "ContextIntent_CmdKCurrentFile"
      }),
      mq = ws.makeMessageType("aiserver.v1.ContextIntent.CmdKQueryEtc", [], {
        localName: "ContextIntent_CmdKQueryEtc"
      }),
      dq = ws.makeMessageType("aiserver.v1.ContextIntent.CustomInstructions", [], {
        localName: "ContextIntent_CustomInstructions"
      }),
      lq = ws.makeMessageType("aiserver.v1.ContextIntent.CmdKDefinitions", [], {
        localName: "ContextIntent_CmdKDefinitions"
      }),
      pq = ws.makeMessageType("aiserver.v1.ContextIntent.ChatHistory", [], {
        localName: "ContextIntent_ChatHistory"
      }),
      cq = ws.makeMessageType("aiserver.v1.ContextIntent.DiffHistory", [], {
        localName: "ContextIntent_DiffHistory"
      }),
      uq = ws.makeMessageType("aiserver.v1.ContextIntent.TerminalCmdKDefaults", [], {
        localName: "ContextIntent_TerminalCmdKDefaults"
      }),
      Tq = ws.makeMessageType("aiserver.v1.ContextIntent.TerminalHistory", () => [{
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
      _q = ws.makeMessageType("aiserver.v1.ContextIntent.LspSubgraph", [], {
        localName: "ContextIntent_LspSubgraph"
      });
    const gq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
        no: 1,
        name: "edit_start",
        kind: "message",
        T: kq,
        oneof: "response"
      }, {
        no: 2,
        name: "edit_stream",
        kind: "message",
        T: hq,
        oneof: "response"
      }, {
        no: 3,
        name: "edit_end",
        kind: "message",
        T: fq,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: vq,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: Eq,
        oneof: "response"
      }]),
      kq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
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
      hq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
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
      fq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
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
      vq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamCmdKResponse_Chat"
      }),
      Eq = ws.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamCmdKResponse_StatusUpdate"
      }),
      yq = ws.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
        no: 1,
        name: "personal",
        kind: "message",
        T: Sq,
        oneof: "scope"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "scope"
      }]),
      Sq = ws.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
    const Rq = ws.makeEnum("aiserver.v1.FastApplySource", [{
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
    const Nq = ws.makeEnum("aiserver.v1.LintDiscriminator", [{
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
      Cq = ws.makeEnum("aiserver.v1.LintGenerator", [{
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
      Iq = ws.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
        no: 1,
        name: "discriminator",
        kind: "enum",
        T: ws.getEnumType(Nq)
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
      bq = ws.makeMessageType("aiserver.v1.AiLintBug", () => [{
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
        T: _i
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
        T: _i
      }, {
        no: 7,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "generator",
        kind: "enum",
        T: ws.getEnumType(Cq)
      }, {
        no: 10,
        name: "discriminator_results",
        kind: "message",
        T: Iq,
        repeated: !0
      }, {
        no: 11,
        name: "logprobs_payload",
        kind: "message",
        T: wq
      }]),
      wq = ws.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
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
      Aq = ws.makeMessageType("aiserver.v1.AiLintRule", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      Oq = ws.makeMessageType("aiserver.v1.ContextAST", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: Mq,
        repeated: !0
      }]),
      Mq = ws.makeMessageType("aiserver.v1.ContainerTree", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "nodes",
        kind: "message",
        T: Pq,
        repeated: !0
      }]),
      Pq = ws.makeMessageType("aiserver.v1.ContainerTreeNode", () => [{
        no: 1,
        name: "container",
        kind: "message",
        T: Uq,
        oneof: "node"
      }, {
        no: 2,
        name: "blob",
        kind: "message",
        T: Fq,
        oneof: "node"
      }, {
        no: 3,
        name: "symbol",
        kind: "message",
        T: Dq,
        oneof: "node"
      }]),
      Dq = ws.makeMessageType("aiserver.v1.ContainerTreeNode.Symbol", () => [{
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
        T: Lq,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Symbol"
      }),
      Uq = ws.makeMessageType("aiserver.v1.ContainerTreeNode.Container", () => [{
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
        T: Pq,
        repeated: !0
      }, {
        no: 6,
        name: "references",
        kind: "message",
        T: Lq,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Container"
      }),
      Fq = ws.makeMessageType("aiserver.v1.ContainerTreeNode.Blob", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ContainerTreeNode_Blob"
      }),
      Lq = ws.makeMessageType("aiserver.v1.ContainerTreeNode.Reference", () => [{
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