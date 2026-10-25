Sc = pa.makeMessageType("aiserver.v1.BackgroundComposerFollowupParams", () => [{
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
    vc = pa.makeMessageType("aiserver.v1.BackgroundComposerFollowupResult", () => [{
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
    Ic = pa.makeMessageType("aiserver.v1.KnowledgeBaseParams", () => [{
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
    wc = pa.makeMessageType("aiserver.v1.KnowledgeBaseResult", () => [{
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
    Oc = pa.makeMessageType("aiserver.v1.FetchPullRequestParams", () => [{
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
    bc = pa.makeMessageType("aiserver.v1.FetchPullRequestResult", () => [{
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
      T: Rc,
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
    Rc = pa.makeMessageType("aiserver.v1.IssueComment", () => [{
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
    Pc = pa.makeMessageType("aiserver.v1.PullRequestReference", () => [{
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
    Dc = pa.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    Fc = pa.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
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
    Mc = pa.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }]),
    Ac = pa.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Lc = pa.makeMessageType("aiserver.v1.FixLintsParams", []),
    Cc = pa.makeMessageType("aiserver.v1.FixLintsResult", () => [{
      no: 1,
      name: "file_results",
      kind: "message",
      T: Uc,
      repeated: !0
    }]),
    Uc = pa.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: qi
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
      T: cs,
      repeated: !0
    }], {
      localName: "FixLintsResult_FileResult"
    }),
    Jc = pa.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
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
    xc = pa.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: cs,
      repeated: !0
    }, {
      no: 3,
      name: "linter_errors_by_file",
      kind: "message",
      T: ms,
      repeated: !0
    }]),
    Bc = pa.makeMessageType("aiserver.v1.TaskParams", () => [{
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
    Vc = pa.makeMessageType("aiserver.v1.TaskResult", () => [{
      no: 1,
      name: "completed_task_result",
      kind: "message",
      T: jc,
      oneof: "result"
    }, {
      no: 2,
      name: "async_task_result",
      kind: "message",
      T: Gc,
      oneof: "result"
    }]),
    jc = pa.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_results",
      kind: "message",
      T: Uc,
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
    Gc = pa.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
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
    Yc = pa.makeMessageType("aiserver.v1.TaskV2Params", () => [{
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
      T: pa.getEnumType(zs)
    }]),
    qc = pa.makeMessageType("aiserver.v1.TaskV2Result", () => [{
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
    $c = pa.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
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
    Wc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Kc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Xc,
      oneof: "result"
    }]),
    Xc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Kc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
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
        T: Hc
      }
    }, {
      no: 5,
      name: "active_editor_result",
      kind: "message",
      T: Hc,
      opt: !0
    }]),
    Hc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
      no: 1,
      name: "count",
      kind: "message",
      T: zc,
      oneof: "result"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: Zc,
      oneof: "result"
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: nm,
      oneof: "result"
    }]),
    zc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: Qc,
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
    Qc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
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
    Zc = pa.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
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
      T: em,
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
    em = pa.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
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
    nm = pa.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: tm,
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
    tm = pa.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "matches",
      kind: "message",
      T: am,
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
    am = pa.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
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
    rm = pa.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
      no: 1,
      name: "ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    om = pa.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
      no: 1,
      name: "task_results",
      kind: "message",
      T: sm,
      repeated: !0
    }, {
      no: 2,
      name: "missing_task_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    sm = pa.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: jc
    }], {
      localName: "AwaitTaskResult_TaskResultItem"
    }),
    im = pa.makeMessageType("aiserver.v1.TodoReadParams", () => [{
      no: 1,
      name: "read",
      kind: "scalar",
      T: 8
    }]),
    lm = pa.makeMessageType("aiserver.v1.TodoItem", () => [{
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
    cm = pa.makeMessageType("aiserver.v1.TodoReadResult", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: lm,
      repeated: !0
    }]),
    mm = pa.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: lm,
      repeated: !0
    }, {
      no: 2,
      name: "merge",
      kind: "scalar",
      T: 8
    }]),
    um = pa.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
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
      T: lm,
      repeated: !0
    }, {
      no: 5,
      name: "initial_todos",
      kind: "message",
      T: lm,
      repeated: !0
    }, {
      no: 6,
      name: "was_merge",
      kind: "scalar",
      T: 8
    }]),
    dm = pa.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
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
    pm = pa.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: fm
    }]),
    fm = pa.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "children_dirs",
      kind: "message",
      T: fm,
      repeated: !0
    }, {
      no: 3,
      name: "children_files",
      kind: "message",
      T: Tm,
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
    Tm = pa.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "terminal_metadata",
      kind: "message",
      T: Qs,
      opt: !0
    }], {
      localName: "ListDirV2Result_DirectoryTreeNode_File"
    }),
    gm = pa.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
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
    _m = pa.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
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
      T: us,
      repeated: !0
    }, {
      no: 6,
      name: "images",
      kind: "message",
      T: fs,
      repeated: !0
    }]),
    ym = pa.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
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
    hm = pa.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: km,
      repeated: !0
    }]),
    Em = pa.makeMessageType("aiserver.v1.GlobFileSearchResult.File", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "GlobFileSearchResult_File"
    }),
    km = pa.makeMessageType("aiserver.v1.GlobFileSearchResult.Directory", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: Em,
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
    Nm = pa.makeMessageType("aiserver.v1.Step", () => [{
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
    Sm = pa.makeMessageType("aiserver.v1.PlanPhase", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "todos",
      kind: "message",
      T: lm,
      repeated: !0
    }]),
    vm = pa.makeMessageType("aiserver.v1.CreatePlanParams", () => [{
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
      T: Nm,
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
      T: lm,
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
      T: Sm,
      repeated: !0
    }]),
    Im = pa.makeMessageType("aiserver.v1.CreatePlanResult", () => [{
      no: 1,
      name: "accepted",
      kind: "message",
      T: wm,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Om,
      oneof: "result"
    }, {
      no: 3,
      name: "modified",
      kind: "message",
      T: bm,
      oneof: "result"
    }, {
      no: 4,
      name: "plan_uri",
      kind: "scalar",
      T: 9
    }]),
    wm = pa.makeMessageType("aiserver.v1.CreatePlanResult.Accepted", () => [{
      no: 1,
      name: "final_todos",
      kind: "message",
      T: lm,
      repeated: !0
    }], {
      localName: "CreatePlanResult_Accepted"
    }),
    Om = pa.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
      localName: "CreatePlanResult_Rejected"
    }),
    bm = pa.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
      no: 1,
      name: "new_plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "final_todos",
      kind: "message",
      T: lm,
      repeated: !0
    }], {
      localName: "CreatePlanResult_Modified"
    }),
    Rm = pa.makeMessageType("aiserver.v1.ReadProjectParams", []),
    Pm = pa.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }]),
    Dm = pa.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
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
    Fm = pa.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
      no: 1,
      name: "string_replacements",
      kind: "message",
      T: Dm,
      repeated: !0
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    Mm = pa.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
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
    Am = pa.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "questions",
      kind: "message",
      T: Lm,
      repeated: !0
    }, {
      no: 3,
      name: "run_async",
      kind: "scalar",
      T: 8
    }]),
    Lm = pa.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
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
      T: Cm,
      repeated: !0
    }, {
      no: 4,
      name: "allow_multiple",
      kind: "scalar",
      T: 8
    }], {
      localName: "AskQuestionParams_Question"
    }),
    Cm = pa.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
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
    Um = pa.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: Jm,
      repeated: !0
    }, {
      no: 2,
      name: "is_async",
      kind: "scalar",
      T: 8
    }]),
    Jm = pa.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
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
    xm = pa.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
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
    Bm = pa.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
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
    Vm = pa.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
      no: 1,
      name: "actions",
      kind: "message",
      T: oi,
      repeated: !0
    }]),
    jm = pa.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: _i,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: yi,
      oneof: "result"
    }]),
    Gm = pa.makeMessageType("aiserver.v1.WebFetchParams", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }]),
    Ym = pa.makeMessageType("aiserver.v1.WebFetchResult", () => [{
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
    qm = pa.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: Ei,
      repeated: !0
    }]),
    $m = pa.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ki,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ni,
      oneof: "result"
    }]),
    Wm = pa.makeMessageType("aiserver.v1.McpAuthParams", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }]),
    Xm = pa.makeMessageType("aiserver.v1.McpAuthResult", () => [{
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
    Km = pa.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
      no: 1,
      name: "github",
      kind: "message",
      T: Hm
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
    Hm = pa.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: zm
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    zm = pa.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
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
    Qm = pa.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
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
    Zm = pa.makeMessageType("aiserver.v1.SwTrackModelRequest", () => [{
      no: 1,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }]),
    eu = pa.makeMessageType("aiserver.v1.SwTrackModelResponse", []),
    nu = pa.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorRequest", () => [{
      no: 1,
      name: "diagnostics_args",
      kind: "message",
      T: jo
    }]),
    tu = pa.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorResponse", () => [{
      no: 1,
      name: "diagnostics_result",
      kind: "message",
      T: Go
    }]),
    au = pa.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsRequest", () => [{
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
    ru = pa.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsResponse", () => [{
      no: 1,
      name: "new_linter_errors",
      kind: "message",
      T: cs,
      repeated: !0
    }]),
    ou = pa.makeMessageType("aiserver.v1.SwGetExplicitContextRequest", []),
    su = pa.makeMessageType("aiserver.v1.SwGetExplicitContextResponse", () => [{
      no: 1,
      name: "explicit_context",
      kind: "message",
      T: ds
    }]),
    iu = pa.makeMessageType("aiserver.v1.SwGetEnvironmentInfoRequest", []),
    lu = pa.makeMessageType("aiserver.v1.SwGetEnvironmentInfoResponse", () => [{
      no: 1,
      name: "environment_info",
      kind: "message",
      T: Qo
    }]),
    cu = pa.makeMessageType("aiserver.v1.SwGetLinterErrorsRequest", () => [{
      no: 1,
      name: "absolute_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    mu = pa.makeMessageType("aiserver.v1.SwGetLinterErrorsResponse", () => [{
      no: 1,
      name: "linter_errors",
      kind: "message",
      T: ms,
      repeated: !0
    }]),
    uu = pa.makeMessageType("aiserver.v1.SwGetMcpToolsRequest", () => [{
      no: 1,
      name: "browser_integration_preference",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    du = pa.makeMessageType("aiserver.v1.SwGetMcpToolsResponse", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: lc,
      repeated: !0
    }]),
    pu = pa.makeMessageType("aiserver.v1.SwCallClientSideV2ToolRequest", () => [{
      no: 1,
      name: "tool_call",
      kind: "message",
      T: Mi
    }, {
      no: 2,
      name: "composer_id",
      kind: "scalar",
      T: 9
    }]),
    fu = pa.makeMessageType("aiserver.v1.SwCallClientSideV2ToolResponse", () => [{
      no: 1,
      name: "tool_result",
      kind: "message",
      T: Ai
    }]),
    Tu = pa.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest", () => [{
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
      T: Hs
    }]),
    gu = pa.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse", () => [{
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
    _u = pa.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenRequest", () => [{
      no: 1,
      name: "access_token",
      kind: "scalar",
      T: 9
    }]),
    yu = pa.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenResponse", []),
    hu = pa.makeMessageType("aiserver.v1.ShadowHealthCheckRequest", []),
    Eu = pa.makeMessageType("aiserver.v1.ShadowHealthCheckResponse", []),
    ku = pa.makeMessageType("aiserver.v1.SwSyncIndexRequest", () => [{
      no: 1,
      name: "repository_info",
      kind: "message",
      T: Hs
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
    Nu = pa.makeMessageType("aiserver.v1.SwSyncIndexResponse", [])