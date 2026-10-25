ReadLintsParams = proto3.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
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
  ReadLintsResult = proto3.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "linter_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }, {
    no: 3,
    name: "linter_errors_by_file",
    kind: "message",
    T: LinterErrors,
    repeated: !0
  }]),
  ReadLintsStream = proto3.makeMessageType("aiserver.v1.ReadLintsStream", []),
  GotodefStream = proto3.makeMessageType("aiserver.v1.GotodefStream", []),
  TaskParams = proto3.makeMessageType("aiserver.v1.TaskParams", () => [{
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
  TaskResult = proto3.makeMessageType("aiserver.v1.TaskResult", () => [{
    no: 1,
    name: "completed_task_result",
    kind: "message",
    T: TaskResult_CompletedTaskResult,
    oneof: "result"
  }, {
    no: 2,
    name: "async_task_result",
    kind: "message",
    T: TaskResult_AsyncTaskResult,
    oneof: "result"
  }]),
  TaskResult_CompletedTaskResult = proto3.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_results",
    kind: "message",
    T: FixLintsResult_FileResult,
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
  TaskResult_AsyncTaskResult = proto3.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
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
  TaskStream = proto3.makeMessageType("aiserver.v1.TaskStream", []),
  TaskV2Params = proto3.makeMessageType("aiserver.v1.TaskV2Params", () => [{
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
    T: proto3.getEnumType(TaskMode)
  }]),
  TaskV2Result = proto3.makeMessageType("aiserver.v1.TaskV2Result", () => [{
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
  TaskV2Stream = proto3.makeMessageType("aiserver.v1.TaskV2Stream", []),
  RipgrepRawSearchParams = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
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
  RipgrepRawSearchResult = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: RipgrepRawSearchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: RipgrepRawSearchError,
    oneof: "result"
  }]),
  RipgrepRawSearchError = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  RipgrepRawSearchSuccess = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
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
      T: RipgrepRawSearchUnionResult
    }
  }, {
    no: 5,
    name: "active_editor_result",
    kind: "message",
    T: RipgrepRawSearchUnionResult,
    opt: !0
  }]),
  RipgrepRawSearchUnionResult = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
    no: 1,
    name: "count",
    kind: "message",
    T: RipgrepRawSearchCountResult,
    oneof: "result"
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: RipgrepRawSearchFilesResult,
    oneof: "result"
  }, {
    no: 3,
    name: "content",
    kind: "message",
    T: RipgrepRawSearchContentResult,
    oneof: "result"
  }]),
  RipgrepRawSearchCountResult = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: RipgrepRawSearchFileCount,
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
  RipgrepRawSearchFileCount = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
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
  RipgrepRawSearchFilesResult = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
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
    T: RipgrepRawSearchFilesResult_FileEntry,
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
  RipgrepRawSearchFilesResult_FileEntry = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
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
  RipgrepRawSearchContentResult = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: RipgrepRawSearchFileMatch,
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
  RipgrepRawSearchFileMatch = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "matches",
    kind: "message",
    T: RipgrepRawSearchContentMatch,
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
  RipgrepRawSearchContentMatch = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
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
  RipgrepRawSearchStream = proto3.makeMessageType("aiserver.v1.RipgrepRawSearchStream", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }]),
  AwaitTaskParams = proto3.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
    no: 1,
    name: "ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AwaitTaskResult = proto3.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
    no: 1,
    name: "task_results",
    kind: "message",
    T: AwaitTaskResult_TaskResultItem,
    repeated: !0
  }, {
    no: 2,
    name: "missing_task_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AwaitTaskResult_TaskResultItem = proto3.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
    no: 1,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: TaskResult_CompletedTaskResult
  }], {
    localName: "AwaitTaskResult_TaskResultItem"
  }),
  AwaitTaskStream = proto3.makeMessageType("aiserver.v1.AwaitTaskStream", []),
  TodoReadParams = proto3.makeMessageType("aiserver.v1.TodoReadParams", () => [{
    no: 1,
    name: "read",
    kind: "scalar",
    T: 8
  }]),
  TodoItem = proto3.makeMessageType("aiserver.v1.TodoItem", () => [{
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
  TodoReadResult = proto3.makeMessageType("aiserver.v1.TodoReadResult", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }]),
  TodoReadStream = proto3.makeMessageType("aiserver.v1.TodoReadStream", []),
  TodoWriteParams = proto3.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }, {
    no: 2,
    name: "merge",
    kind: "scalar",
    T: 8
  }]),
  TodoWriteResult = proto3.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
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
    T: TodoItem,
    repeated: !0
  }, {
    no: 5,
    name: "initial_todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }, {
    no: 6,
    name: "was_merge",
    kind: "scalar",
    T: 8
  }]),
  TodoWriteStream = proto3.makeMessageType("aiserver.v1.TodoWriteStream", []),
  ListDirV2Params = proto3.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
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
  ListDirV2Result = proto3.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: ListDirV2Result_DirectoryTreeNode
  }]),
  ListDirV2Result_DirectoryTreeNode = proto3.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "children_dirs",
    kind: "message",
    T: ListDirV2Result_DirectoryTreeNode,
    repeated: !0
  }, {
    no: 3,
    name: "children_files",
    kind: "message",
    T: ListDirV2Result_DirectoryTreeNode_File,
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
  ListDirV2Result_DirectoryTreeNode_File = proto3.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "terminal_metadata",
    kind: "message",
    T: TerminalMetadata,
    opt: !0
  }], {
    localName: "ListDirV2Result_DirectoryTreeNode_File"
  }),
  ListDirV2Stream = proto3.makeMessageType("aiserver.v1.ListDirV2Stream", []),
  ReadFileV2Params = proto3.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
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
  ReadFileV2Result = proto3.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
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
    T: CursorRule,
    repeated: !0
  }, {
    no: 6,
    name: "images",
    kind: "message",
    T: ImageProto,
    repeated: !0
  }]),
  ReadFileV2Stream = proto3.makeMessageType("aiserver.v1.ReadFileV2Stream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: ReadFileV2Params,
    opt: !0
  }]),
  GlobFileSearchParams = proto3.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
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
  GlobFileSearchResult = proto3.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: GlobFileSearchResult_Directory,
    repeated: !0
  }]),
  GlobFileSearchResult_File = proto3.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "GlobFileSearchResult_File"
  }),
  GlobFileSearchResult_Directory = proto3.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: GlobFileSearchResult_File,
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
  GlobFileSearchStream = proto3.makeMessageType("aiserver.v1.GlobFileSearchStream", []),
  ListMcpResourcesStream = proto3.makeMessageType("aiserver.v1.ListMcpResourcesStream", []),
  CallMcpToolStream = proto3.makeMessageType("aiserver.v1.CallMcpToolStream", []),
  ReadMcpResourceStream = proto3.makeMessageType("aiserver.v1.ReadMcpResourceStream", []),
  Step = proto3.makeMessageType("aiserver.v1.Step", () => [{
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
  PlanPhase = proto3.makeMessageType("aiserver.v1.PlanPhase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }]),
  CreatePlanParams = proto3.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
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
    T: Step,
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
    T: TodoItem,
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
    T: PlanPhase,
    repeated: !0
  }]),
  CreatePlanResult = proto3.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
    no: 1,
    name: "accepted",
    kind: "message",
    T: CreatePlanResult_Accepted,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: CreatePlanResult_Rejected,
    oneof: "result"
  }, {
    no: 3,
    name: "modified",
    kind: "message",
    T: CreatePlanResult_Modified,
    oneof: "result"
  }, {
    no: 4,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanResult_Accepted = proto3.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
    no: 1,
    name: "final_todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }], {
    localName: "CreatePlanResult_Accepted"
  }),
  CreatePlanResult_Rejected = proto3.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
    localName: "CreatePlanResult_Rejected"
  }),
  CreatePlanResult_Modified = proto3.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
    no: 1,
    name: "new_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "final_todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }], {
    localName: "CreatePlanResult_Modified"
  }),
  CreatePlanStream = proto3.makeMessageType("aiserver.v1.CreatePlanStream", []),
  ReadProjectParams = proto3.makeMessageType("aiserver.v1.ReadProjectParams", []),
  ReadProjectResult = proto3.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }]),
  ReadProjectStream = proto3.makeMessageType("aiserver.v1.ReadProjectStream", []),
  UpdateProjectStringReplacement = proto3.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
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
  UpdateProjectParams = proto3.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
    no: 1,
    name: "string_replacements",
    kind: "message",
    T: UpdateProjectStringReplacement,
    repeated: !0
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  UpdateProjectResult = proto3.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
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
  UpdateProjectStream = proto3.makeMessageType("aiserver.v1.UpdateProjectStream", []),
  AskQuestionParams = proto3.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: AskQuestionParams_Question,
    repeated: !0
  }, {
    no: 3,
    name: "run_async",
    kind: "scalar",
    T: 8
  }]),
  AskQuestionParams_Question = proto3.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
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
    T: AskQuestionParams_Option,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionParams_Question"
  }),
  AskQuestionParams_Option = proto3.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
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
  AskQuestionResult = proto3.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: AskQuestionResult_Answer,
    repeated: !0
  }, {
    no: 2,
    name: "is_async",
    kind: "scalar",
    T: 8
  }]),
  AskQuestionResult_Answer = proto3.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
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
  AskQuestionStream = proto3.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: AskQuestionParams
  }]),
  SwitchModeParams = proto3.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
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
  SwitchModeResult = proto3.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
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
  SwitchModeStream = proto3.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: SwitchModeParams
  }]),
  ComputerUseParams = proto3.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: ComputerUseAction,
    repeated: !0
  }]),
  ComputerUseResult2 = proto3.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ComputerUseSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ComputerUseError,
    oneof: "result"
  }]),
  ComputerUseStream = proto3.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: ComputerUseParams
  }]),
  WriteShellStdinStream = proto3.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: WriteShellStdinArgs
  }]),
  WebFetchParams = proto3.makeMessageType("aiserver.v1.WebFetchParams", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  WebFetchResult = proto3.makeMessageType("aiserver.v1.WebFetchResult", () => [{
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
  WebFetchStream = proto3.makeMessageType("aiserver.v1.WebFetchStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: WebFetchParams
  }]),
  ReportBugfixResultsParams = proto3.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "results",
    kind: "message",
    T: BugfixResultItem,
    repeated: !0
  }]),
  ReportBugfixResultsResult2 = proto3.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReportBugfixResultsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReportBugfixResultsError,
    oneof: "result"
  }]),
  ReportBugfixResultsStream = proto3.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
    no: 1,
    name: "params",
    kind: "message",
    T: ReportBugfixResultsParams
  }]),
  McpAuthParams = proto3.makeMessageType("aiserver.v1.McpAuthParams", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  McpAuthResult = proto3.makeMessageType("aiserver.v1.McpAuthResult", () => [{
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
  McpAuthStream = proto3.makeMessageType("aiserver.v1.McpAuthStream", []),
  ConnectScmParams = proto3.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
    no: 1,
    name: "github",
    kind: "message",
    T: ConnectScmGithub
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
  ConnectScmGithub = proto3.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ConnectScmGithubRepository
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConnectScmGithubRepository = proto3.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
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
  ConnectScmResult = proto3.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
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
  ConnectScmStream = proto3.makeMessageType("aiserver.v1.ConnectScmStream", []),
  SwTrackModelRequest = proto3.makeMessageType("aiserver.v1.SwTrackModelRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  SwTrackModelResponse = proto3.makeMessageType("aiserver.v1.SwTrackModelResponse", []),
  SwCallDiagnosticsExecutorRequest = proto3.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "diagnostics_args",
    kind: "message",
    T: DiagnosticsArgs
  }]),
  SwCallDiagnosticsExecutorResponse = proto3.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: DiagnosticsResult
  }]),
  SwWriteTextFileWithLintsRequest = proto3.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsRequest", () => [{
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
  SwWriteTextFileWithLintsResponse = proto3.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }]),
  SwGetExplicitContextRequest = proto3.makeMessageType("aiserver.v1.SwGetExplicitContextRequest", []),
  SwGetExplicitContextResponse = proto3.makeMessageType("aiserver.v1.SwGetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }]),
  SwGetEnvironmentInfoRequest = proto3.makeMessageType("aiserver.v1.SwGetEnvironmentInfoRequest", []),
  SwGetEnvironmentInfoResponse = proto3.makeMessageType("aiserver.v1.SwGetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: EnvironmentInfo
  }]),
  SwGetLinterErrorsRequest = proto3.makeMessageType("aiserver.v1.SwGetLinterErrorsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SwGetLinterErrorsResponse = proto3.makeMessageType("aiserver.v1.SwGetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: LinterErrors,
    repeated: !0
  }]),
  SwGetMcpToolsRequest = proto3.makeMessageType("aiserver.v1.SwGetMcpToolsRequest", () => [{
    no: 1,
    name: "browser_integration_preference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SwGetMcpToolsResponse = proto3.makeMessageType("aiserver.v1.SwGetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: MCPParams_Tool,
    repeated: !0
  }]),
  SwCallClientSideV2ToolRequest = proto3.makeMessageType("aiserver.v1.SwCallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: ClientSideToolV2Call
  }, {
    no: 2,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }]),
  SwCallClientSideV2ToolResponse = proto3.makeMessageType("aiserver.v1.SwCallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: ClientSideToolV2Result
  }]),
  SwCompileRepoIncludeExcludePatternsRequest = proto3.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest", () => [{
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
    T: RepositoryInfo
  }]),
  SwCompileRepoIncludeExcludePatternsResponse = proto3.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse", () => [{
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
  SwProvideTemporaryAccessTokenRequest = proto3.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  SwProvideTemporaryAccessTokenResponse = proto3.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenResponse", []),
  ShadowHealthCheckRequest = proto3.makeMessageType("aiserver.v1.ShadowHealthCheckRequest", []),
  ShadowHealthCheckResponse = proto3.makeMessageType("aiserver.v1.ShadowHealthCheckResponse", []),
  SwSyncIndexRequest = proto3.makeMessageType("aiserver.v1.SwSyncIndexRequest", () => [{
    no: 1,
    name: "repository_info",
    kind: "message",
    T: RepositoryInfo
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
  SwSyncIndexResponse = proto3.makeMessageType("aiserver.v1.SwSyncIndexResponse", []),
  GetLintsForChangeRequest = proto3.makeMessageType("aiserver.v1.GetLintsForChangeRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: GetLintsForChangeRequest_File,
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
  GetLintsForChangeRequest_File = proto3.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File", () => [{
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
    T: GetLintsForChangeRequest_File_RangeCollection,
    opt: !0
  }], {
    localName: "GetLintsForChangeRequest_File"
  }),
  GetLintsForChangeRequest_File_RangeCollection = proto3.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.RangeCollection", () => [{
    no: 1,
    name: "ranges",
    kind: "message",
    T: GetLintsForChangeRequest_File_IRange,
    repeated: !0
  }], {
    localName: "GetLintsForChangeRequest_File_RangeCollection"
  }),
  GetLintsForChangeRequest_File_IRange = proto3.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.IRange", () => [{
    no: 1,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_column",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_column",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetLintsForChangeRequest_File_IRange"
  }),
  GetLintsForChangeResponse = proto3.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
    no: 1,
    name: "lints",
    kind: "message",
    T: GetLintsForChangeResponse_Lint,
    repeated: !0
  }]),
  GetLintsForChangeResponse_Lint = proto3.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "start_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "start_column_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "end_line_number_inclusive_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "end_column_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "quick_fixes",
    kind: "message",
    T: GetLintsForChangeResponse_Lint_QuickFix,
    repeated: !0
  }], {
    localName: "GetLintsForChangeResponse_Lint"
  })