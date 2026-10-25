Qg = ws.makeMessageType("aiserver.v1.MCPParams.Tool", () => [{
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
        T: Zg,
        opt: !0
      }], {
        localName: "MCPParams_Tool"
      }),
      Zg = ws.makeMessageType("aiserver.v1.MCPParams.TranscriptDisplay", () => [{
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
      ek = ws.makeMessageType("aiserver.v1.MCPResult", () => [{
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
      ak = ws.makeMessageType("aiserver.v1.MCPStream", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: Qg,
        repeated: !0
      }]),
      nk = ws.makeMessageType("aiserver.v1.ListMcpResourcesParams", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      tk = ws.makeMessageType("aiserver.v1.ListMcpResourcesResult", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: sk,
        repeated: !0
      }]),
      sk = ws.makeMessageType("aiserver.v1.ListMcpResourcesResult.MCPResource", () => [{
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
      ok = ws.makeMessageType("aiserver.v1.ReadMcpResourceParams", () => [{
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
      rk = ws.makeMessageType("aiserver.v1.ReadMcpResourceResult", () => [{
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
      ik = ws.makeMessageType("aiserver.v1.CallMcpToolParams", () => [{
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
        T: gr
      }]),
      mk = ws.makeMessageType("aiserver.v1.CallMcpToolResult", () => [{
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
        T: gr
      }]),
      dk = ws.makeMessageType("aiserver.v1.GetMcpToolsParams", () => [{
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
      lk = ws.makeMessageType("aiserver.v1.GetMcpToolsResult", () => [{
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
      pk = ws.makeMessageType("aiserver.v1.SearchSymbolsParams", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }]),
      ck = ws.makeMessageType("aiserver.v1.SearchSymbolsResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: uk,
        repeated: !0
      }, {
        no: 2,
        name: "rejected",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      uk = ws.makeMessageType("aiserver.v1.SearchSymbolsResult.SymbolMatch", () => [{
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
        T: j_
      }, {
        no: 4,
        name: "secondary_text",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "label_matches",
        kind: "message",
        T: Y_,
        repeated: !0
      }, {
        no: 6,
        name: "description_matches",
        kind: "message",
        T: Y_,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "SearchSymbolsResult_SymbolMatch"
      }),
      Tk = ws.makeMessageType("aiserver.v1.SearchSymbolsStream", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }]),
      _k = ws.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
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
      gk = ws.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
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
      kk = ws.makeMessageType("aiserver.v1.BackgroundComposerFollowupStream", []),
      hk = ws.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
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
      fk = ws.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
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
      vk = ws.makeMessageType("aiserver.v1.KnowledgeBaseStream", []),
      Ek = ws.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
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
      yk = ws.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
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
        T: Sk,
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
      Sk = ws.makeMessageType("aiserver.v1.IssueComment", () => [{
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
      Rk = ws.makeMessageType("aiserver.v1.FetchPullRequestStream", []),
      Nk = ws.makeMessageType("aiserver.v1.PullRequestReference", () => [{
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
      Ck = ws.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }]),
      Ik = ws.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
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
      bk = ws.makeMessageType("aiserver.v1.DeepSearchStream", []),
      wk = ws.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      Ak = ws.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Ok = ws.makeMessageType("aiserver.v1.CreateDiagramStream", []),
      Mk = ws.makeMessageType("aiserver.v1.FixLintsParams", []),
      Pk = ws.makeMessageType("aiserver.v1.FixLintsResult", () => [{
        no: 1,
        name: "file_results",
        kind: "message",
        T: Dk,
        repeated: !0
      }]),
      Dk = ws.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "message",
        T: vT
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
        T: Hi,
        repeated: !0
      }], {
        localName: "FixLintsResult_FileResult"
      }),
      Uk = ws.makeMessageType("aiserver.v1.FixLintsStream", []),
      Fk = ws.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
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
      Lk = ws.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "linter_errors",
        kind: "message",
        T: Hi,
        repeated: !0
      }, {
        no: 3,
        name: "linter_errors_by_file",
        kind: "message",
        T: $i,
        repeated: !0
      }]),
      xk = ws.makeMessageType("aiserver.v1.ReadLintsStream", []),
      Gk = ws.makeMessageType("aiserver.v1.GotodefStream", []),
      Bk = ws.makeMessageType("aiserver.v1.TaskParams", () => [{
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
      qk = ws.makeMessageType("aiserver.v1.TaskResult", () => [{
        no: 1,
        name: "completed_task_result",
        kind: "message",
        T: Vk,
        oneof: "result"
      }, {
        no: 2,
        name: "async_task_result",
        kind: "message",
        T: Wk,
        oneof: "result"
      }]),
      Vk = ws.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_results",
        kind: "message",
        T: Dk,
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
      Wk = ws.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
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
      Hk = ws.makeMessageType("aiserver.v1.TaskStream", []),
      $k = ws.makeMessageType("aiserver.v1.TaskV2Params", () => [{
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
        T: ws.getEnumType(jc)
      }]),
      Kk = ws.makeMessageType("aiserver.v1.TaskV2Result", () => [{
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
      jk = ws.makeMessageType("aiserver.v1.TaskV2Stream", []),
      Yk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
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
      Jk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Xk,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: zk,
        oneof: "result"
      }]),
      zk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Xk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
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
          T: Qk
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: Qk,
        opt: !0
      }]),
      Qk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: Zk,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: ah,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: th,
        oneof: "result"
      }]),
      Zk = ws.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: eh,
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
      eh = ws.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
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
      ah = ws.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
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
        T: nh,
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
      nh = ws.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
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
      th = ws.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: sh,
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
      sh = ws.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: oh,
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
      oh = ws.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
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
      rh = ws.makeMessageType("aiserver.v1.RipgrepRawSearchStream", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }]),
      ih = ws.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
        no: 1,
        name: "ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      mh = ws.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
        no: 1,
        name: "task_results",
        kind: "message",
        T: dh,
        repeated: !0
      }, {
        no: 2,
        name: "missing_task_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      dh = ws.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
        no: 1,
        name: "task_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Vk
      }], {
        localName: "AwaitTaskResult_TaskResultItem"
      }),
      lh = ws.makeMessageType("aiserver.v1.AwaitTaskStream", []),
      ph = ws.makeMessageType("aiserver.v1.TodoReadParams", () => [{
        no: 1,
        name: "read",
        kind: "scalar",
        T: 8
      }]),
      ch = ws.makeMessageType("aiserver.v1.TodoItem", () => [{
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
      uh = ws.makeMessageType("aiserver.v1.TodoReadResult", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: ch,
        repeated: !0
      }]),
      Th = ws.makeMessageType("aiserver.v1.TodoReadStream", []),
      _h = ws.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: ch,
        repeated: !0
      }, {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
      }]),
      gh = ws.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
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
        T: ch,
        repeated: !0
      }, {
        no: 5,
        name: "initial_todos",
        kind: "message",
        T: ch,
        repeated: !0
      }, {
        no: 6,
        name: "was_merge",
        kind: "scalar",
        T: 8
      }]),
      kh = ws.makeMessageType("aiserver.v1.TodoWriteStream", []),
      hh = ws.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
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
      fh = ws.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: vh
      }]),
      vh = ws.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: vh,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: Eh,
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
      Eh = ws.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: gu,
        opt: !0
      }], {
        localName: "ListDirV2Result_DirectoryTreeNode_File"
      }),
      yh = ws.makeMessageType("aiserver.v1.ListDirV2Stream", []),
      Sh = ws.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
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
      Rh = ws.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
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
        T: ji,
        repeated: !0
      }, {
        no: 6,
        name: "images",
        kind: "message",
        T: km,
        repeated: !0
      }]),
      Nh = ws.makeMessageType("aiserver.v1.ReadFileV2Stream", () => [{
        no: 1,
        name: "params",
        kind: "message",
        T: Sh,
        opt: !0
      }]),
      Ch = ws.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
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
      Ih = ws.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
        no: 1,
        name: "directories",
        kind: "message",
        T: wh,
        repeated: !0
      }]),
      bh = ws.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "GlobFileSearchResult_File"
      }),
      wh = ws.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: bh,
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
      Ah = ws.makeMessageType("aiserver.v1.GlobFileSearchStream", []),
      Oh = ws.makeMessageType("aiserver.v1.ListMcpResourcesStream", []),
      Mh = ws.makeMessageType("aiserver.v1.CallMcpToolStream", []),
      Ph = ws.makeMessageType("aiserver.v1.ReadMcpResourceStream", []),
      Dh = ws.makeMessageType("aiserver.v1.Step", () => [{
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
      Uh = ws.makeMessageType("aiserver.v1.PlanPhase", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: ch,
        repeated: !0
      }]),
      Fh = ws.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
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
        T: Dh,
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
        T: ch,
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
        T: Uh,
        repeated: !0
      }]),
      Lh = ws.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
        no: 1,
        name: "accepted",
        kind: "message",
        T: xh,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Gh,
        oneof: "result"
      }, {
        no: 3,
        name: "modified",
        kind: "message",
        T: Bh,
        oneof: "result"
      }, {
        no: 4,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]),
      xh = ws.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
        no: 1,
        name: "final_todos",
        kind: "message",
        T: ch,
        repeated: !0
      }], {
        localName: "CreatePlanResult_Accepted"
      }),
      Gh = ws.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
        localName: "CreatePlanResult_Rejected"
      }),
      Bh = ws.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
        no: 1,
        name: "new_plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "final_todos",
        kind: "message",
        T: ch,
        repeated: !0
      }], {
        localName: "CreatePlanResult_Modified"
      }),
      qh = ws.makeMessageType("aiserver.v1.CreatePlanStream", [])