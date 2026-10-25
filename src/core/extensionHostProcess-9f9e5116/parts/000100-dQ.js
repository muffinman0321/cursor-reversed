dQ = t.makeMessageType("aiserver.v1.PullRequest", () => [{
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
    T: ES,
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
  O_n = t.makeMessageType("aiserver.v1.SuggestedCodeBlock", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }]),
  P_n = t.makeMessageType("aiserver.v1.UserResponseToSuggestedCodeBlock", () => [{
    no: 1,
    name: "user_response_type",
    kind: "enum",
    T: t.getEnumType(b_n)
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "user_modifications_to_suggested_code_blocks",
    kind: "message",
    T: ES,
    opt: !0
  }]),
  b_n = t.makeEnum("aiserver.v1.UserResponseToSuggestedCodeBlock.UserResponseType", [{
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
  D_n = t.makeMessageType("aiserver.v1.ContextRerankingCandidateFile", () => [{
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
  uQ = t.makeMessageType("aiserver.v1.ComposerFileDiff", () => [{
    no: 1,
    name: "chunks",
    kind: "message",
    T: w_n,
    repeated: !0
  }, {
    no: 2,
    name: "editor",
    kind: "enum",
    T: t.getEnumType(U_n)
  }, {
    no: 3,
    name: "hit_timeout",
    kind: "scalar",
    T: 8
  }]),
  U_n = t.makeEnum("aiserver.v1.ComposerFileDiff.Editor", [{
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
  w_n = t.makeMessageType("aiserver.v1.ComposerFileDiff.ChunkDiff", () => [{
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
  L_n = t.makeMessageType("aiserver.v1.DiffHistoryData", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diffs",
    kind: "message",
    T: uQ,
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
    T: uQ
  }]),
  pQ = t.makeMessageType("aiserver.v1.WarmStreamUnifiedChatWithToolsResponse", []),
  G_n = t.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfoV2", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "intent",
    kind: "enum",
    T: t.getEnumType(x_n)
  }, {
    no: 10,
    name: "inclusion_type",
    kind: "enum",
    T: t.getEnumType(B_n)
  }, {
    no: 6,
    name: "tooltip_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "pill_is_dashed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "pill_sub_codicon_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "detail_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "codicon_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  x_n = t.makeEnum("aiserver.v1.CodeChunkContextInclusionInfoV2.Intent", [{
    no: 0,
    name: "INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INTENT_FILE",
    localName: "FILE"
  }, {
    no: 2,
    name: "INTENT_SELECTION",
    localName: "SELECTION"
  }]),
  B_n = t.makeEnum("aiserver.v1.CodeChunkContextInclusionInfoV2.InclusionType", [{
    no: 0,
    name: "INCLUSION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INCLUSION_TYPE_FULL",
    localName: "FULL"
  }, {
    no: 2,
    name: "INCLUSION_TYPE_OUTLINE",
    localName: "OUTLINE"
  }, {
    no: 3,
    name: "INCLUSION_TYPE_FILENAME",
    localName: "FILENAME"
  }]),
  F_n = t.makeMessageType("aiserver.v1.GetPromptDryRunResponse", () => [{
    no: 1,
    name: "code_chunks",
    kind: "message",
    T: q_n,
    repeated: !0
  }, {
    no: 3,
    name: "user_message_token_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "user_message_token_count",
    kind: "message",
    T: _Q
  }, {
    no: 5,
    name: "full_conversation_token_count",
    kind: "message",
    T: _Q
  }, {
    no: 6,
    name: "code_chunks_v2",
    kind: "message",
    T: G_n,
    repeated: !0
  }, {
    no: 2,
    name: "folder_exclusion_tooltip",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "bar_fraction",
    kind: "scalar",
    T: 2
  }, {
    no: 8,
    name: "did_bar_overflow",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "should_show_new_chat_hint",
    kind: "scalar",
    T: 8
  }]),
  _Q = t.makeMessageType("aiserver.v1.GetPromptDryRunResponse.TokenCount", () => [{
    no: 1,
    name: "is_over_token_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "num_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "GetPromptDryRunResponse_TokenCount"
  }),
  q_n = t.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfo", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "inclusion_type",
    kind: "enum",
    T: t.getEnumType(H_n)
  }, {
    no: 5,
    name: "full_file_token_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "prompt_token_count",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "full_file_tokens_count",
    kind: "message",
    T: W_n
  }, {
    no: 7,
    name: "exclusion_tooltip",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "intent",
    kind: "enum",
    T: t.getEnumType(V_n)
  }, {
    no: 9,
    name: "chunk_is_from_last_user_message",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "is_compressed",
    kind: "scalar",
    T: 8
  }]),
  H_n = t.makeEnum("aiserver.v1.CodeChunkContextInclusionInfo.InclusionType", [{
    no: 0,
    name: "INCLUSION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INCLUSION_TYPE_FULL",
    localName: "FULL"
  }, {
    no: 2,
    name: "INCLUSION_TYPE_OUTLINE",
    localName: "OUTLINE"
  }, {
    no: 3,
    name: "INCLUSION_TYPE_FILENAME",
    localName: "FILENAME"
  }]),
  V_n = t.makeEnum("aiserver.v1.CodeChunkContextInclusionInfo.Intent", [{
    no: 0,
    name: "INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INTENT_FILE",
    localName: "FILE"
  }, {
    no: 2,
    name: "INTENT_SELECTION",
    localName: "SELECTION"
  }]),
  W_n = t.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfo.TokenCount", () => [{
    no: 1,
    name: "is_too_large_to_count",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "num_tokens",
    kind: "scalar",
    T: 5
  }], {
    localName: "CodeChunkContextInclusionInfo_TokenCount"
  }),
  TQ = t.makeMessageType("aiserver.v1.SubagentReturnCall", () => [{
    no: 1,
    name: "subagent_type",
    kind: "enum",
    T: t.getEnumType(jJ)
  }, {
    no: 2,
    name: "deep_search_return_value",
    kind: "message",
    T: z_n,
    oneof: "return_value"
  }, {
    no: 3,
    name: "fix_lints_return_value",
    kind: "message",
    T: X_n,
    oneof: "return_value"
  }, {
    no: 4,
    name: "task_return_value",
    kind: "message",
    T: Q_n,
    oneof: "return_value"
  }, {
    no: 5,
    name: "spec_return_value",
    kind: "message",
    T: eTn,
    oneof: "return_value"
  }]),
  K_n = t.makeMessageType("aiserver.v1.SubagentInfo", () => [{
    no: 1,
    name: "subagent_type",
    kind: "enum",
    T: t.getEnumType(jJ)
  }, {
    no: 2,
    name: "subagent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "deep_search_params",
    kind: "message",
    T: $_n,
    oneof: "params"
  }, {
    no: 4,
    name: "fix_lints_params",
    kind: "message",
    T: j_n,
    oneof: "params"
  }, {
    no: 6,
    name: "task_params",
    kind: "message",
    T: J_n,
    oneof: "params"
  }, {
    no: 7,
    name: "spec_params",
    kind: "message",
    T: Z_n,
    oneof: "params"
  }, {
    no: 5,
    name: "parent_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $_n = t.makeMessageType("aiserver.v1.DeepSearchSubagentParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  z_n = t.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue", () => [{
    no: 1,
    name: "context_items",
    kind: "message",
    T: Y_n,
    repeated: !0
  }]),
  Y_n = t.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue.ContextItem", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_range",
    kind: "message",
    T: Va,
    opt: !0
  }, {
    no: 3,
    name: "explanation",
    kind: "scalar",
    T: 9
  }], {
    localName: "DeepSearchSubagentReturnValue_ContextItem"
  }),
  j_n = t.makeMessageType("aiserver.v1.FixLintsSubagentParams", []),
  X_n = t.makeMessageType("aiserver.v1.FixLintsSubagentReturnValue", []),
  J_n = t.makeMessageType("aiserver.v1.TaskSubagentParams", () => [{
    no: 1,
    name: "task_description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "allowed_write_directories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Q_n = t.makeMessageType("aiserver.v1.TaskSubagentReturnValue", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  Z_n = t.makeMessageType("aiserver.v1.SpecSubagentParams", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }]),
  eTn = t.makeMessageType("aiserver.v1.SpecSubagentReturnValue", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "string_replacements",
    kind: "message",
    T: nTn,
    repeated: !0
  }]),
  nTn = t.makeMessageType("aiserver.v1.StringReplacement", () => [{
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
  gQ = t.makeMessageType("aiserver.v1.ProjectLayout", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "message",
    T: kQ
  }, {
    no: 3,
    name: "list_dir_v2_result",
    kind: "message",
    T: lY,
    opt: !0
  }]),
  kQ = t.makeMessageType("aiserver.v1.ProjectLayoutDirectoryContent", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: aTn,
    repeated: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: vQ,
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
    T: vQ,
    repeated: !0
  }]),
  aTn = t.makeMessageType("aiserver.v1.ProjectLayoutDirectory", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "message",
    T: kQ
  }]),
  vQ = t.makeMessageType("aiserver.v1.ProjectLayoutFile", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  tTn = t.makeMessageType("aiserver.v1.ConvertOALToNALRequest", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: Ko
  }, {
    no: 2,
    name: "file_states",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Uen
    }
  }]),
  rTn = t.makeMessageType("aiserver.v1.ConvertOALToNALResponse", () => [{
    no: 1,
    name: "conversation_state",
    kind: "message",
    T: sr
  }, {
    no: 2,
    name: "blobs",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 12
    }
  }, {
    no: 3,
    name: "bubble_checkpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: sr
    }
  }]),
  sTn = {
    typeName: "aiserver.v1.ChatService",
    methods: {
      streamUnifiedChat: {
        name: "StreamUnifiedChat",
        I: Ko,
        O: sQ,
        kind: c.ServerStreaming
      },
      streamUnifiedChatWithTools: {
        name: "StreamUnifiedChatWithTools",
        I: XJ,
        O: sg,
        kind: c.BiDiStreaming
      },
      streamUnifiedChatWithToolsSSE: {
        name: "StreamUnifiedChatWithToolsSSE",
        I: ks,
        O: sg,
        kind: c.ServerStreaming
      },
      streamUnifiedChatWithToolsPoll: {
        name: "StreamUnifiedChatWithToolsPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotent: {
        name: "StreamUnifiedChatWithToolsIdempotent",
        I: Ipn,
        O: JJ,
        kind: c.BiDiStreaming
      },
      streamUnifiedChatWithToolsIdempotentSSE: {
        name: "StreamUnifiedChatWithToolsIdempotentSSE",
        I: ks,
        O: JJ,
        kind: c.ServerStreaming
      },
      streamUnifiedChatWithToolsIdempotentPoll: {
        name: "StreamUnifiedChatWithToolsIdempotentPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      getConversationSummary: {
        name: "GetConversationSummary",
        I: Ko,
        O: Wo,
        kind: c.Unary
      },
      streamSpeculativeSummaries: {
        name: "StreamSpeculativeSummaries",
        I: Ko,
        O: Wo,
        kind: c.ServerStreaming
      },
      warmStreamUnifiedChatWithTools: {
        name: "WarmStreamUnifiedChatWithTools",
        I: Ko,
        O: pQ,
        kind: c.Unary
      },
      getPromptDryRun: {
        name: "GetPromptDryRun",
        I: Ko,
        O: F_n,
        kind: c.Unary
      },
      streamFullFileCmdK: {
        name: "StreamFullFileCmdK",
        I: Ko,
        O: sg,
        kind: c.ServerStreaming
      },
      warmFullFileCmdK: {
        name: "WarmFullFileCmdK",
        I: Ko,
        O: pQ,
        kind: c.Unary
      },
      convertOALToNAL: {
        name: "ConvertOALToNAL",
        I: tTn,
        O: rTn,
        kind: c.Unary
      }
    }
  },
  oTn = {
    typeName: "aiserver.v1.ReplayChatService",
    methods: {
      streamReplayChat: {
        name: "StreamReplayChat",
        I: Rpn,
        O: sg,
        kind: c.ServerStreaming
      }
    }
  }