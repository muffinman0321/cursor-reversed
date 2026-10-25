lI = $e.makeMessageType("aiserver.v1.RunTerminalCommandV2Result", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "exit_code",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "rejected",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "popped_out_into_background",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "is_running_in_background",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "not_interrupted",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "resulting_working_directory",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "did_user_change",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "ended_reason",
      kind: "enum",
      T: $e.getEnumType(vS)
    }, {
      no: 10,
      name: "exit_code_v2",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 11,
      name: "updated_command",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "output_raw",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "human_review_v2",
      kind: "message",
      T: XS,
      opt: !0
    }, {
      no: 14,
      name: "effective_sandbox_policy",
      kind: "message",
      T: kt,
      opt: !0
    }, {
      no: 15,
      name: "terminal_instance_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 16,
      name: "output_location",
      kind: "message",
      T: mI,
      opt: !0
    }, {
      no: 17,
      name: "terminal_instance_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 18,
      name: "background_shell_id",
      kind: "scalar",
      T: 13,
      opt: !0
    }]),
    dI = $e.makeMessageType("aiserver.v1.RunTerminalCommandV2Stream", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_background",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "parsing_result",
      kind: "message",
      T: nI,
      opt: !0
    }, {
      no: 8,
      name: "idle_timeout_seconds",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "requested_sandbox_policy",
      kind: "message",
      T: kt,
      opt: !0
    }]),
    cI = $e.makeMessageType("aiserver.v1.FetchRulesStream", () => [{
      no: 1,
      name: "rule_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    TI = $e.makeMessageType("aiserver.v1.WebSearchParams", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9
    }]),
    pI = $e.makeMessageType("aiserver.v1.WebSearchResult", () => [{
      no: 1,
      name: "references",
      kind: "message",
      T: _I,
      repeated: !0
    }, {
      no: 2,
      name: "is_final",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "rejected",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    _I = $e.makeMessageType("aiserver.v1.WebSearchResult.WebReference", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chunk",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebSearchResult_WebReference"
    }),
    kI = $e.makeMessageType("aiserver.v1.WebSearchStream", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9
    }]),
    uI = $e.makeMessageType("aiserver.v1.MCPParams", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: gI,
      repeated: !0
    }, {
      no: 2,
      name: "file_output_threshold_bytes",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    gI = $e.makeMessageType("aiserver.v1.MCPParams.Tool", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "parameters",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "server_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "transcript_display",
      kind: "message",
      T: EI,
      opt: !0
    }], {
      localName: "MCPParams_Tool"
    }),
    EI = $e.makeMessageType("aiserver.v1.MCPParams.TranscriptDisplay", () => [{
      no: 1,
      name: "loading",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "success",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9
    }], {
      localName: "MCPParams_TranscriptDisplay"
    }),
    vI = $e.makeMessageType("aiserver.v1.MCPResult", () => [{
      no: 1,
      name: "selected_tool",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9
    }]),
    yI = $e.makeMessageType("aiserver.v1.MCPStream", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: gI,
      repeated: !0
    }]),
    SI = $e.makeMessageType("aiserver.v1.ListMcpResourcesParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    RI = $e.makeMessageType("aiserver.v1.ListMcpResourcesResult", () => [{
      no: 1,
      name: "resources",
      kind: "message",
      T: II,
      repeated: !0
    }]),
    II = $e.makeMessageType("aiserver.v1.ListMcpResourcesResult.MCPResource", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "mime_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "server",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "annotations",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }], {
      localName: "ListMcpResourcesResult_MCPResource"
    }),
    NI = $e.makeMessageType("aiserver.v1.ReadMcpResourceParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "download_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fI = $e.makeMessageType("aiserver.v1.ReadMcpResourceResult", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "mime_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "text",
      kind: "scalar",
      T: 9,
      oneof: "content"
    }, {
      no: 6,
      name: "blob",
      kind: "scalar",
      T: 12,
      oneof: "content"
    }, {
      no: 7,
      name: "annotations",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]),
    OI = $e.makeMessageType("aiserver.v1.CallMcpToolParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "tool_args",
      kind: "message",
      T: Fn
    }]),
    hI = $e.makeMessageType("aiserver.v1.CallMcpToolResult", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "result",
      kind: "message",
      T: Fn
    }]),
    AI = $e.makeMessageType("aiserver.v1.GetMcpToolsParams", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "pattern",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    MI = $e.makeMessageType("aiserver.v1.GetMcpToolsResult", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_file_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    CI = $e.makeMessageType("aiserver.v1.SearchSymbolsParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    bI = $e.makeMessageType("aiserver.v1.SearchSymbolsResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: UI,
      repeated: !0
    }, {
      no: 2,
      name: "rejected",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    UI = $e.makeMessageType("aiserver.v1.SearchSymbolsResult.SymbolMatch", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: $R
    }, {
      no: 4,
      name: "secondary_text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "label_matches",
      kind: "message",
      T: QR,
      repeated: !0
    }, {
      no: 6,
      name: "description_matches",
      kind: "message",
      T: QR,
      repeated: !0
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1
    }], {
      localName: "SearchSymbolsResult_SymbolMatch"
    }),
    PI = $e.makeMessageType("aiserver.v1.SearchSymbolsStream", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    DI = $e.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
      no: 1,
      name: "proposed_followup",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    LI = $e.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
      no: 1,
      name: "proposed_followup",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_sent",
      kind: "scalar",
      T: 8
    }]),
    GI = $e.makeMessageType("aiserver.v1.BackgroundComposerFollowupStream", []),
    wI = $e.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
      no: 1,
      name: "knowledge_to_store",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "existing_knowledge_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "action",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    FI = $e.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "confirmation_message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 9
    }]),
    BI = $e.makeMessageType("aiserver.v1.KnowledgeBaseStream", []),
    qI = $e.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
      no: 1,
      name: "pull_number_or_commit_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "is_github",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    xI = $e.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "pr_number",
      kind: "scalar",
      T: 13
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "body",
      kind: "scalar",
      T: 9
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
    }, {
      no: 7,
      name: "diff",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "sha",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "external_link",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "comments",
      kind: "message",
      T: VI,
      repeated: !0
    }, {
      no: 12,
      name: "labels",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 13,
      name: "assignees",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 14,
      name: "is_issue",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 15,
      name: "state",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 16,
      name: "prompt_connect_github",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    VI = $e.makeMessageType("aiserver.v1.IssueComment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "author",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "author_association",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    KI = $e.makeMessageType("aiserver.v1.FetchPullRequestStream", []),
    YI = $e.makeMessageType("aiserver.v1.PullRequestReference", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "pr_number",
      kind: "scalar",
      T: 13,
      opt: !0
    }, {
      no: 6,
      name: "author",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "date",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "changed_files",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    jI = $e.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    WI = $e.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9
    }]),
    HI = $e.makeMessageType("aiserver.v1.DeepSearchStream", []),
    JI = $e.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }]),
    zI = $e.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    XI = $e.makeMessageType("aiserver.v1.CreateDiagramStream", []),
    $I = $e.makeMessageType("aiserver.v1.FixLintsParams", []),
    QI = $e.makeMessageType("aiserver.v1.FixLintsResult", () => [{
      no: 1,
      name: "file_results",
      kind: "message",
      T: ZI,
      repeated: !0
    }]),
    ZI = $e.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: KS
    }, {
      no: 3,
      name: "is_applied",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "apply_failed",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: Ws,
      repeated: !0
    }], {
      localName: "FixLintsResult_FileResult"
    }),
    eN = $e.makeMessageType("aiserver.v1.FixLintsStream", []),
    aN = $e.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    nN = $e.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: Ws,
      repeated: !0
    }, {
      no: 3,
      name: "linter_errors_by_file",
      kind: "message",
      T: Hs,
      repeated: !0
    }]),
    sN = $e.makeMessageType("aiserver.v1.ReadLintsStream", []),
    oN = $e.makeMessageType("aiserver.v1.GotodefStream", []),
    rN = $e.makeMessageType("aiserver.v1.TaskParams", () => [{
      no: 1,
      name: "task_description",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "task_title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "async",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "allowed_write_directories",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "model_override",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "max_mode_override",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "default_expanded_while_running",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    tN = $e.makeMessageType("aiserver.v1.TaskResult", () => [{
      no: 1,
      name: "completed_task_result",
      kind: "message",
      T: iN,
      oneof: "result"
    }, {
      no: 2,
      name: "async_task_result",
      kind: "message",
      T: mN,
      oneof: "result"
    }]),
    iN = $e.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_results",
      kind: "message",
      T: ZI,
      repeated: !0
    }, {
      no: 3,
      name: "user_aborted",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "subagent_errored",
      kind: "scalar",
      T: 8
    }], {
      localName: "TaskResult_CompletedTaskResult"
    }),
    mN = $e.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_aborted",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "subagent_errored",
      kind: "scalar",
      T: 8
    }], {
      localName: "TaskResult_AsyncTaskResult"
    }),
    lN = $e.makeMessageType("aiserver.v1.TaskStream", []),
    dN = $e.makeMessageType("aiserver.v1.TaskV2Params", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "subagent_type",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType($r)
    }]),
    cN = $e.makeMessageType("aiserver.v1.TaskV2Result", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "is_background",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "cloud_agent_bc_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    TN = $e.makeMessageType("aiserver.v1.TaskV2Stream", []),
    pN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "glob",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "output_mode",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "context_before",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "context_after",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "context",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "case_insensitive",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "head_limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 11,
      name: "multiline",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "sort",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 13,
      name: "sort_ascending",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 14,
      name: "ignore_globs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 15,
      name: "offset",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    _N = $e.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: uN,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: kN,
      oneof: "result"
    }]),
    kN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    uN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "output_mode",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "workspace_results",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: gN
      }
    }, {
      no: 5,
      name: "active_editor_result",
      kind: "message",
      T: gN,
      opt: !0
    }]),
    gN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
      no: 1,
      name: "count",
      kind: "message",
      T: EN,
      oneof: "result"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: yN,
      oneof: "result"
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: RN,
      oneof: "result"
    }]),
    EN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: vN,
      repeated: !0
    }, {
      no: 2,
      name: "total_files",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_matches",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "client_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8
    }]),
    vN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "is_dirty",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "absolute_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
      no: 1,
      name: "files",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "total_files",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "client_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "files_with_meta",
      kind: "message",
      T: SN,
      repeated: !0
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    SN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_dirty",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "absolute_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "RipgrepRawSearchFilesResult_FileEntry"
    }),
    RN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: IN,
      repeated: !0
    }, {
      no: 2,
      name: "total_lines",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_matched_lines",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "client_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    IN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "matches",
      kind: "message",
      T: NN,
      repeated: !0
    }, {
      no: 3,
      name: "is_dirty",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "absolute_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    NN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
      no: 1,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content_truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "is_context_line",
      kind: "scalar",
      T: 8
    }]),
    fN = $e.makeMessageType("aiserver.v1.RipgrepRawSearchStream", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9
    }]),
    ON = $e.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
      no: 1,
      name: "ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    hN = $e.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
      no: 1,
      name: "task_results",
      kind: "message",
      T: AN,
      repeated: !0
    }, {
      no: 2,
      name: "missing_task_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    AN = $e.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: iN
    }], {
      localName: "AwaitTaskResult_TaskResultItem"
    }),
    MN = $e.makeMessageType("aiserver.v1.AwaitTaskStream", []),
    CN = $e.makeMessageType("aiserver.v1.TodoReadParams", () => [{
      no: 1,
      name: "read",
      kind: "scalar",
      T: 8
    }]),
    bN = $e.makeMessageType("aiserver.v1.TodoItem", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "dependencies",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    UN = $e.makeMessageType("aiserver.v1.TodoReadResult", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: bN,
      repeated: !0
    }]),
    PN = $e.makeMessageType("aiserver.v1.TodoReadStream", []),
    DN = $e.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: bN,
      repeated: !0
    }, {
      no: 2,
      name: "merge",
      kind: "scalar",
      T: 8
    }]),
    LN = $e.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "ready_task_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "needs_in_progress_todos",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "final_todos",
      kind: "message",
      T: bN,
      repeated: !0
    }, {
      no: 5,
      name: "initial_todos",
      kind: "message",
      T: bN,
      repeated: !0
    }, {
      no: 6,
      name: "was_merge",
      kind: "scalar",
      T: 8
    }]),
    GN = $e.makeMessageType("aiserver.v1.TodoWriteStream", []),
    wN = $e.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
      no: 1,
      name: "target_directory",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ignore_globs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "should_enrich_terminal_metadata",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    FN = $e.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: BN
    }]),
    BN = $e.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "children_dirs",
      kind: "message",
      T: BN,
      repeated: !0
    }, {
      no: 3,
      name: "children_files",
      kind: "message",
      T: qN,
      repeated: !0
    }, {
      no: 4,
      name: "children_were_processed",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "full_subtree_extension_counts",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 5
      }
    }, {
      no: 6,
      name: "num_files",
      kind: "scalar",
      T: 5
    }], {
      localName: "ListDirV2Result_DirectoryTreeNode"
    }),
    qN = $e.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "terminal_metadata",
      kind: "message",
      T: um,
      opt: !0
    }], {
      localName: "ListDirV2Result_DirectoryTreeNode_File"
    }),
    xN = $e.makeMessageType("aiserver.v1.ListDirV2Stream", []),
    VN = $e.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
      no: 1,
      name: "target_file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "offset",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "chars_limit",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "effective_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "enable_line_numbers",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    KN = $e.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "num_characters_in_requested_range",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "offset_is_bigger_than_number_of_lines_in_file",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "total_lines_in_file",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "matching_cursor_rules",
      kind: "message",
      T: zs,
      repeated: !0
    }, {
      no: 6,
      name: "images",
      kind: "message",
      T: To,
      repeated: !0
    }]),
    YN = $e.makeMessageType("aiserver.v1.ReadFileV2Stream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: VN,
      opt: !0
    }]),
    jN = $e.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
      no: 1,
      name: "target_directory",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "glob_pattern",
      kind: "scalar",
      T: 9
    }]),
    WN = $e.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: JN,
      repeated: !0
    }]),
    HN = $e.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "GlobFileSearchResult_File"
    }),
    JN = $e.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: HN,
      repeated: !0
    }, {
      no: 3,
      name: "total_files",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8
    }], {
      localName: "GlobFileSearchResult_Directory"
    }),
    zN = $e.makeMessageType("aiserver.v1.GlobFileSearchStream", []),
    XN = $e.makeMessageType("aiserver.v1.ListMcpResourcesStream", []),
    $N = $e.makeMessageType("aiserver.v1.CallMcpToolStream", []),
    QN = $e.makeMessageType("aiserver.v1.ReadMcpResourceStream", []),
    ZN = $e.makeMessageType("aiserver.v1.Step", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "instructions",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "prerequisites",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "sub_composer_id",
      kind: "scalar",
      T: 9
    }]),
    ef = $e.makeMessageType("aiserver.v1.PlanPhase", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "todos",
      kind: "message",
      T: bN,
      repeated: !0
    }]),
    af = $e.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "steps",
      kind: "message",
      T: ZN,
      repeated: !0
    }, {
      no: 5,
      name: "old_str",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "new_str",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "todos",
      kind: "message",
      T: bN,
      repeated: !0
    }, {
      no: 9,
      name: "overview",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "is_spec",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "is_project",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "phases",
      kind: "message",
      T: ef,
      repeated: !0
    }]),
    nf = $e.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
      no: 1,
      name: "accepted",
      kind: "message",
      T: sf,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: of,
      oneof: "result"
    }, {
      no: 3,
      name: "modified",
      kind: "message",
      T: rf,
      oneof: "result"
    }, {
      no: 4,
      name: "plan_uri",
      kind: "scalar",
      T: 9
    }]),
    sf = $e.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
      no: 1,
      name: "final_todos",
      kind: "message",
      T: bN,
      repeated: !0
    }], {
      localName: "CreatePlanResult_Accepted"
    })