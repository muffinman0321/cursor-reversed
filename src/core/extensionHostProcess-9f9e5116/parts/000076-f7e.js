f7e = t.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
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
  E7e = t.makeMessageType("aiserver.v1.BackgroundComposerFollowupStream", []),
  Kz = t.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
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
  R7e = t.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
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
  S7e = t.makeMessageType("aiserver.v1.KnowledgeBaseStream", []),
  $z = t.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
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
  y7e = t.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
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
    T: C7e,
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
  C7e = t.makeMessageType("aiserver.v1.IssueComment", () => [{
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
  I7e = t.makeMessageType("aiserver.v1.FetchPullRequestStream", []),
  zz = t.makeMessageType("aiserver.v1.PullRequestReference", () => [{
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
  Yz = t.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  A7e = t.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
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
  N7e = t.makeMessageType("aiserver.v1.DeepSearchStream", []),
  jz = t.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  M7e = t.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  O7e = t.makeMessageType("aiserver.v1.CreateDiagramStream", []),
  Xz = t.makeMessageType("aiserver.v1.FixLintsParams", []),
  P7e = t.makeMessageType("aiserver.v1.FixLintsResult", () => [{
    no: 1,
    name: "file_results",
    kind: "message",
    T: Jz,
    repeated: !0
  }]),
  Jz = t.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: du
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
    T: Or,
    repeated: !0
  }], {
    localName: "FixLintsResult_FileResult"
  }),
  b7e = t.makeMessageType("aiserver.v1.FixLintsStream", []),
  Qz = t.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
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
  D7e = t.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "linter_errors",
    kind: "message",
    T: Or,
    repeated: !0
  }, {
    no: 3,
    name: "linter_errors_by_file",
    kind: "message",
    T: Wa,
    repeated: !0
  }]),
  U7e = t.makeMessageType("aiserver.v1.ReadLintsStream", []),
  w7e = t.makeMessageType("aiserver.v1.GotodefStream", []),
  Zz = t.makeMessageType("aiserver.v1.TaskParams", () => [{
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
  L7e = t.makeMessageType("aiserver.v1.TaskResult", () => [{
    no: 1,
    name: "completed_task_result",
    kind: "message",
    T: eY,
    oneof: "result"
  }, {
    no: 2,
    name: "async_task_result",
    kind: "message",
    T: G7e,
    oneof: "result"
  }]),
  eY = t.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_results",
    kind: "message",
    T: Jz,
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
  G7e = t.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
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
  x7e = t.makeMessageType("aiserver.v1.TaskStream", []),
  nY = t.makeMessageType("aiserver.v1.TaskV2Params", () => [{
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
    T: t.getEnumType(sU)
  }]),
  B7e = t.makeMessageType("aiserver.v1.TaskV2Result", () => [{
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
  F7e = t.makeMessageType("aiserver.v1.TaskV2Stream", []),
  aY = t.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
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
  q7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: V7e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: H7e,
    oneof: "result"
  }]),
  H7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  V7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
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
      T: tY
    }
  }, {
    no: 5,
    name: "active_editor_result",
    kind: "message",
    T: tY,
    opt: !0
  }]),
  tY = t.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
    no: 1,
    name: "count",
    kind: "message",
    T: W7e,
    oneof: "result"
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: $7e,
    oneof: "result"
  }, {
    no: 3,
    name: "content",
    kind: "message",
    T: Y7e,
    oneof: "result"
  }]),
  W7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: K7e,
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
  K7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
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
  $7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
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
    T: z7e,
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
  z7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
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
  Y7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: j7e,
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
  j7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "matches",
    kind: "message",
    T: X7e,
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
  X7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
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
  J7e = t.makeMessageType("aiserver.v1.RipgrepRawSearchStream", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }]),
  rY = t.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
    no: 1,
    name: "ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Q7e = t.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
    no: 1,
    name: "task_results",
    kind: "message",
    T: Z7e,
    repeated: !0
  }, {
    no: 2,
    name: "missing_task_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Z7e = t.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
    no: 1,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: eY
  }], {
    localName: "AwaitTaskResult_TaskResultItem"
  }),
  eHe = t.makeMessageType("aiserver.v1.AwaitTaskStream", []),
  sY = t.makeMessageType("aiserver.v1.TodoReadParams", () => [{
    no: 1,
    name: "read",
    kind: "scalar",
    T: 8
  }]),
  Ts = t.makeMessageType("aiserver.v1.TodoItem", () => [{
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
  nHe = t.makeMessageType("aiserver.v1.TodoReadResult", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }]),
  aHe = t.makeMessageType("aiserver.v1.TodoReadStream", []),
  oY = t.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }, {
    no: 2,
    name: "merge",
    kind: "scalar",
    T: 8
  }]),
  tHe = t.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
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
    T: Ts,
    repeated: !0
  }, {
    no: 5,
    name: "initial_todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }, {
    no: 6,
    name: "was_merge",
    kind: "scalar",
    T: 8
  }]),
  rHe = t.makeMessageType("aiserver.v1.TodoWriteStream", []),
  iY = t.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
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
  lY = t.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: mY
  }]),
  mY = t.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "children_dirs",
    kind: "message",
    T: mY,
    repeated: !0
  }, {
    no: 3,
    name: "children_files",
    kind: "message",
    T: sHe,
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
  sHe = t.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "terminal_metadata",
    kind: "message",
    T: ez,
    opt: !0
  }], {
    localName: "ListDirV2Result_DirectoryTreeNode_File"
  }),
  oHe = t.makeMessageType("aiserver.v1.ListDirV2Stream", []),
  uU = t.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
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
  iHe = t.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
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
    T: Ki,
    repeated: !0
  }, {
    no: 6,
    name: "images",
    kind: "message",
    T: zs,
    repeated: !0
  }]),
  lHe = t.makeMessageType("aiserver.v1.ReadFileV2Stream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: uU,
    opt: !0
  }]),
  cY = t.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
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
  mHe = t.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: dHe,
    repeated: !0
  }]),
  cHe = t.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "GlobFileSearchResult_File"
  }),
  dHe = t.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: cHe,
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
  uHe = t.makeMessageType("aiserver.v1.GlobFileSearchStream", []),
  pHe = t.makeMessageType("aiserver.v1.ListMcpResourcesStream", []),
  _He = t.makeMessageType("aiserver.v1.CallMcpToolStream", []),
  THe = t.makeMessageType("aiserver.v1.ReadMcpResourceStream", []),
  gHe = t.makeMessageType("aiserver.v1.Step", () => [{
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
  kHe = t.makeMessageType("aiserver.v1.PlanPhase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }]),
  dY = t.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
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
    T: gHe,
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
    T: Ts,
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
    T: kHe,
    repeated: !0
  }]),
  vHe = t.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
    no: 1,
    name: "accepted",
    kind: "message",
    T: hHe,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: fHe,
    oneof: "result"
  }, {
    no: 3,
    name: "modified",
    kind: "message",
    T: EHe,
    oneof: "result"
  }, {
    no: 4,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  hHe = t.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
    no: 1,
    name: "final_todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }], {
    localName: "CreatePlanResult_Accepted"
  }),
  fHe = t.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
    localName: "CreatePlanResult_Rejected"
  }),
  EHe = t.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
    no: 1,
    name: "new_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "final_todos",
    kind: "message",
    T: Ts,
    repeated: !0
  }], {
    localName: "CreatePlanResult_Modified"
  }),
  RHe = t.makeMessageType("aiserver.v1.CreatePlanStream", []),
  uY = t.makeMessageType("aiserver.v1.ReadProjectParams", []),
  SHe = t.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }]),
  yHe = t.makeMessageType("aiserver.v1.ReadProjectStream", []),
  CHe = t.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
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
  pY = t.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
    no: 1,
    name: "string_replacements",
    kind: "message",
    T: CHe,
    repeated: !0
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  IHe = t.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "updated_plan",
    kind: "scalar",
    T: 9
  }]),
  AHe = t.makeMessageType("aiserver.v1.UpdateProjectStream", []),
  pU = t.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: NHe,
    repeated: !0
  }, {
    no: 3,
    name: "run_async",
    kind: "scalar",
    T: 8
  }]),
  NHe = t.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: MHe,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionParams_Question"
  }),
  MHe = t.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "AskQuestionParams_Option"
  }),
  OHe = t.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: PHe,
    repeated: !0
  }, {
    no: 2,
    name: "is_async",
    kind: "scalar",
    T: 8
  }]),
  PHe = t.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
    no: 1,
    name: "question_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "selected_option_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "freeform_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "AskQuestionResult_Answer"
  }),
  bHe = t.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: pU
  }]),
  _U = t.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
    no: 1,
    name: "from_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DHe = t.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
    no: 1,
    name: "from_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "auto_approved",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "user_approved",
    kind: "scalar",
    T: 8
  }]),
  UHe = t.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: _U
  }]),
  TU = t.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: rz,
    repeated: !0
  }]),
  wHe = t.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: oz,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: iz,
    oneof: "result"
  }]),
  LHe = t.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: TU
  }]),
  GHe = t.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: zT
  }]),
  gU = t.makeMessageType("aiserver.v1.WebFetchParams", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  xHe = t.makeMessageType("aiserver.v1.WebFetchResult", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "markdown",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BHe = t.makeMessageType("aiserver.v1.WebFetchStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: gU
  }]),
  kU = t.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "results",
    kind: "message",
    T: oU,
    repeated: !0
  }]),
  FHe = t.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: lz,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: mz,
    oneof: "result"
  }]),
  qHe = t.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: kU
  }]),
  _Y = t.makeMessageType("aiserver.v1.McpAuthParams", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  HHe = t.makeMessageType("aiserver.v1.McpAuthResult", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  VHe = t.makeMessageType("aiserver.v1.McpAuthStream", []),
  TY = t.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
    no: 1,
    name: "github",
    kind: "message",
    T: WHe
  }, {
    no: 2,
    name: "provider",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "provider_instance",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "reconnect",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "instance_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WHe = t.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: KHe
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KHe = t.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  $He = t.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  zHe = t.makeMessageType("aiserver.v1.ConnectScmStream", []),
  YHe = t.makeMessageType("aiserver.v1.SwTrackModelRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  jHe = t.makeMessageType("aiserver.v1.SwTrackModelResponse", []),
  XHe = t.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "diagnostics_args",
    kind: "message",
    T: J9
  }]),
  JHe = t.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: Q9
  }]),
  QHe = t.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_contents",
    kind: "scalar",
    T: 9
  }]),
  ZHe = t.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: Or,
    repeated: !0
  }]),
  eVe = t.makeMessageType("aiserver.v1.SwGetExplicitContextRequest", []),
  nVe = t.makeMessageType("aiserver.v1.SwGetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }]),
  aVe = t.makeMessageType("aiserver.v1.SwGetEnvironmentInfoRequest", []),
  tVe = t.makeMessageType("aiserver.v1.SwGetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: _b
  }]),
  rVe = t.makeMessageType("aiserver.v1.SwGetLinterErrorsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  sVe = t.makeMessageType("aiserver.v1.SwGetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: Wa,
    repeated: !0
  }]),
  oVe = t.makeMessageType("aiserver.v1.SwGetMcpToolsRequest", () => [{
    no: 1,
    name: "browser_integration_preference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  iVe = t.makeMessageType("aiserver.v1.SwGetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: JT,
    repeated: !0
  }]),
  lVe = t.makeMessageType("aiserver.v1.SwCallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: XT
  }, {
    no: 2,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }]),
  mVe = t.makeMessageType("aiserver.v1.SwCallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: cu
  }]),
  gY = t.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest", () => [{
    no: 1,
    name: "include_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "exclude_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "path_encryption_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repository_info",
    kind: "message",
    T: En
  }]),
  kY = t.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse", () => [{
    no: 1,
    name: "glob_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "not_glob_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cVe = t.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  dVe = t.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenResponse", []),
  uVe = t.makeMessageType("aiserver.v1.ShadowHealthCheckRequest", []),
  pVe = t.makeMessageType("aiserver.v1.ShadowHealthCheckResponse", []),
  _Ve = t.makeMessageType("aiserver.v1.SwSyncIndexRequest", () => [{
    no: 1,
    name: "repository_info",
    kind: "message",
    T: En
  }, {
    no: 2,
    name: "path_encryption_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "indexing_progress_threshold",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  TVe = t.makeMessageType("aiserver.v1.SwSyncIndexResponse", []),
  gVe = t.makeMessageType("aiserver.v1.GetLintsForChangeRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: kVe,
    repeated: !0
  }, {
    no: 2,
    name: "include_quick_fixes",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "do_not_use_in_prod_new_files_should_be_temporarily_created_for_increased_accuracy",
    kind: "scalar",
    T: 8
  }]),
  kVe = t.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "initial_content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "final_content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "get_all_lints_not_just_delta_lints_for_ranges_in_final_model",
    kind: "message",
    T: vVe,
    opt: !0
  }], {
    localName: "GetLintsForChangeRequest_File"
  }),
  vVe = t.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.RangeCollection", () => [{
    no: 1,
    name: "ranges",
    kind: "message",
    T: hVe,
    repeated: !0
  }], {
    localName: "GetLintsForChangeRequest_File_RangeCollection"
  })