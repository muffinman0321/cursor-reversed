iO = Uu.makeMessageType("aiserver.v1.ConversationMessage.IdeEditorsState", () => [{
        no: 1,
        name: "is_pill_displayed",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "visible_file_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "recently_viewed_file_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "visible_files",
        kind: "message",
        T: mO,
        repeated: !0
      }, {
        no: 5,
        name: "recently_viewed_files",
        kind: "message",
        T: mO,
        repeated: !0
      }], {
        localName: "ConversationMessage_IdeEditorsState"
      }),
      mO = Uu.makeMessageType("aiserver.v1.ConversationMessage.IdeEditorsState.File", () => [{
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_currently_focused",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "current_line_number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "current_line_text",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "line_count",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "absolute_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConversationMessage_IdeEditorsState_File"
      }),
      lO = Uu.makeMessageType("aiserver.v1.ConversationMessage.PlanUpdate", () => [{
        no: 1,
        name: "current_plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_first_time_seen",
        kind: "scalar",
        T: 8
      }], {
        localName: "ConversationMessage_PlanUpdate"
      }),
      cO = Uu.makeMessageType("aiserver.v1.ConversationMessage.SimulatedMessageMetadata", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "task_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "fsd_finding_action",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "subscription_source",
        kind: "enum",
        T: Uu.getEnumType(Wb),
        opt: !0
      }, {
        no: 6,
        name: "subscription_event_display",
        kind: "message",
        T: Zb,
        opt: !0
      }, {
        no: 7,
        name: "interaction_response",
        kind: "message",
        T: zb,
        opt: !0
      }], {
        localName: "ConversationMessage_SimulatedMessageMetadata"
      }),
      dO = Uu.makeMessageType("aiserver.v1.ConversationMessage.McpDescriptor", () => [{
        no: 1,
        name: "folder_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "server_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "tools",
        kind: "message",
        T: uO,
        repeated: !0
      }, {
        no: 4,
        name: "server_use_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConversationMessage_McpDescriptor"
      }),
      uO = Uu.makeMessageType("aiserver.v1.ConversationMessage.McpDescriptor.Tool", () => [{
        no: 1,
        name: "tool_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConversationMessage_McpDescriptor_Tool"
      }),
      pO = Uu.makeMessageType("aiserver.v1.CurrentFileLocationData", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      TO = Uu.makeMessageType("aiserver.v1.FolderInfo", () => [{
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: _O,
        repeated: !0
      }]),
      _O = Uu.makeMessageType("aiserver.v1.FolderFileInfo", () => [{
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      gO = Uu.makeMessageType("aiserver.v1.InterpreterResult", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      kO = Uu.makeMessageType("aiserver.v1.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunks",
        kind: "message",
        T: fO,
        repeated: !0
      }]),
      fO = Uu.makeMessageType("aiserver.v1.SimpleFileDiff.Chunk", () => [{
        no: 1,
        name: "old_lines",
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
        name: "old_range",
        kind: "message",
        T: w_
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: w_
      }], {
        localName: "SimpleFileDiff_Chunk"
      }),
      hO = Uu.makeMessageType("aiserver.v1.Commit", () => [{
        no: 1,
        name: "sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "diff",
        kind: "message",
        T: h_,
        repeated: !0
      }, {
        no: 5,
        name: "author",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "date",
        kind: "scalar",
        T: 9
      }]),
      vO = Uu.makeMessageType("aiserver.v1.PullRequest", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "body",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "diff",
        kind: "message",
        T: h_,
        repeated: !0
      }, {
        no: 4,
        name: "id",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "number",
        kind: "scalar",
        T: 3
      }]),
      yO = Uu.makeMessageType("aiserver.v1.SuggestedCodeBlock", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }]),
      EO = Uu.makeMessageType("aiserver.v1.UserResponseToSuggestedCodeBlock", () => [{
        no: 1,
        name: "user_response_type",
        kind: "enum",
        T: Uu.getEnumType(SO)
      }, {
        no: 2,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "user_modifications_to_suggested_code_blocks",
        kind: "message",
        T: h_,
        opt: !0
      }]),
      SO = Uu.makeEnum("aiserver.v1.UserResponseToSuggestedCodeBlock.UserResponseType", [{
        no: 0,
        name: "USER_RESPONSE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "USER_RESPONSE_TYPE_ACCEPT",
        localName: "ACCEPT"
      }, {
        no: 2,
        name: "USER_RESPONSE_TYPE_REJECT",
        localName: "REJECT"
      }, {
        no: 3,
        name: "USER_RESPONSE_TYPE_MODIFY",
        localName: "MODIFY"
      }]),
      NO = Uu.makeMessageType("aiserver.v1.ContextRerankingCandidateFile", () => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_content",
        kind: "scalar",
        T: 9
      }]),
      IO = Uu.makeMessageType("aiserver.v1.ComposerFileDiff", () => [{
        no: 1,
        name: "chunks",
        kind: "message",
        T: wO,
        repeated: !0
      }, {
        no: 2,
        name: "editor",
        kind: "enum",
        T: Uu.getEnumType(RO)
      }, {
        no: 3,
        name: "hit_timeout",
        kind: "scalar",
        T: 8
      }]),
      RO = Uu.makeEnum("aiserver.v1.ComposerFileDiff.Editor", [{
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
      }]),
      wO = Uu.makeMessageType("aiserver.v1.ComposerFileDiff.ChunkDiff", () => [{
        no: 1,
        name: "diff_string",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "old_start",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "new_start",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "old_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "new_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "lines_removed",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "lines_added",
        kind: "scalar",
        T: 5
      }], {
        localName: "ComposerFileDiff_ChunkDiff"
      }),
      bO = Uu.makeMessageType("aiserver.v1.DiffHistoryData", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: IO,
        repeated: !0
      }, {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 1
      }, {
        no: 4,
        name: "unique_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "start_to_end_diff",
        kind: "message",
        T: IO
      }]),
      CO = Uu.makeMessageType("aiserver.v1.SubagentReturnCall", () => [{
        no: 1,
        name: "subagent_type",
        kind: "enum",
        T: Uu.getEnumType(cC)
      }, {
        no: 2,
        name: "deep_search_return_value",
        kind: "message",
        T: OO,
        oneof: "return_value"
      }, {
        no: 3,
        name: "fix_lints_return_value",
        kind: "message",
        T: PO,
        oneof: "return_value"
      }, {
        no: 4,
        name: "task_return_value",
        kind: "message",
        T: AO,
        oneof: "return_value"
      }, {
        no: 5,
        name: "spec_return_value",
        kind: "message",
        T: DO,
        oneof: "return_value"
      }]),
      OO = Uu.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: MO,
        repeated: !0
      }]),
      MO = Uu.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue.ContextItem", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "line_range",
        kind: "message",
        T: w_,
        opt: !0
      }, {
        no: 3,
        name: "explanation",
        kind: "scalar",
        T: 9
      }], {
        localName: "DeepSearchSubagentReturnValue_ContextItem"
      }),
      PO = Uu.makeMessageType("aiserver.v1.FixLintsSubagentReturnValue", []),
      AO = Uu.makeMessageType("aiserver.v1.TaskSubagentReturnValue", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }]),
      DO = Uu.makeMessageType("aiserver.v1.SpecSubagentReturnValue", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "string_replacements",
        kind: "message",
        T: xO,
        repeated: !0
      }]),
      xO = Uu.makeMessageType("aiserver.v1.StringReplacement", () => [{
        no: 1,
        name: "old_string",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_string",
        kind: "scalar",
        T: 9
      }]),
      UO = Uu.makeMessageType("aiserver.v1.ProjectLayout", () => [{
        no: 1,
        name: "root_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "message",
        T: FO
      }, {
        no: 3,
        name: "list_dir_v2_result",
        kind: "message",
        T: RS,
        opt: !0
      }]),
      FO = Uu.makeMessageType("aiserver.v1.ProjectLayoutDirectoryContent", () => [{
        no: 1,
        name: "directories",
        kind: "message",
        T: LO,
        repeated: !0
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: BO,
        repeated: !0
      }, {
        no: 3,
        name: "total_files",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "total_subfolders",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "hidden_files",
        kind: "message",
        T: BO,
        repeated: !0
      }]),
      LO = Uu.makeMessageType("aiserver.v1.ProjectLayoutDirectory", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "message",
        T: FO
      }]),
      BO = Uu.makeMessageType("aiserver.v1.ProjectLayoutFile", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }])