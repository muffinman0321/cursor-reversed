var i1b = x.makeEnum("origin.v1.CommentSide", [{
    no: 0,
    name: "COMMENT_SIDE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMENT_SIDE_LEFT",
    localName: "LEFT"
  }, {
    no: 2,
    name: "COMMENT_SIDE_RIGHT",
    localName: "RIGHT"
  }]),
  CBE = x.makeEnum("origin.v1.CommentThreadPortingStatus", [{
    no: 0,
    name: "COMMENT_THREAD_PORTING_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMENT_THREAD_PORTING_STATUS_PORTED",
    localName: "PORTED"
  }, {
    no: 2,
    name: "COMMENT_THREAD_PORTING_STATUS_ORPHANED",
    localName: "ORPHANED"
  }]),
  $zi = x.makeMessageType("origin.v1.CommentThread", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "change_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "version_number",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "review_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "resolved_at",
    kind: "message",
    T: Fs
  }, {
    no: 8,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "side",
    kind: "enum",
    T: x.getEnumType(i1b)
  }, {
    no: 10,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 11,
    name: "end_line",
    kind: "scalar",
    T: 13
  }, {
    no: 12,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 14,
    name: "updated_at",
    kind: "message",
    T: Fs
  }, {
    no: 15,
    name: "comments",
    kind: "message",
    T: s3n,
    repeated: !0
  }, {
    no: 19,
    name: "resolved_by",
    kind: "message",
    T: d7
  }, {
    no: 20,
    name: "ported_to_version_number",
    kind: "scalar",
    T: 4
  }, {
    no: 21,
    name: "porting_status",
    kind: "enum",
    T: x.getEnumType(CBE)
  }, {
    no: 22,
    name: "ported_path",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "ported_start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 24,
    name: "ported_end_line",
    kind: "scalar",
    T: 13
  }, {
    no: 25,
    name: "version_head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 26,
    name: "version_base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 27,
    name: "version_created_at",
    kind: "message",
    T: Fs
  }]),
  TBE = x.makeMessageType("origin.v1.CreateCommentThreadRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version_number",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "side",
    kind: "enum",
    T: x.getEnumType(i1b)
  }, {
    no: 6,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "end_line",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "review_id",
    kind: "scalar",
    T: 9
  }]),
  EBE = x.makeMessageType("origin.v1.CreateCommentThreadResponse", () => [{
    no: 1,
    name: "thread",
    kind: "message",
    T: $zi
  }]),
  IBE = x.makeMessageType("origin.v1.ListCommentThreadsRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "version_number",
    kind: "scalar",
    T: 4
  }]),
  xBE = x.makeMessageType("origin.v1.ListCommentThreadsResponse", () => [{
    no: 1,
    name: "threads",
    kind: "message",
    T: $zi,
    repeated: !0
  }]),
  ABE = x.makeMessageType("origin.v1.AddCommentToThreadRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "review_id",
    kind: "scalar",
    T: 9
  }]),
  RBE = x.makeMessageType("origin.v1.AddCommentToThreadResponse", () => [{
    no: 1,
    name: "comment",
    kind: "message",
    T: s3n
  }]),
  PBE = x.makeMessageType("origin.v1.ResolveCommentThreadRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }]),
  MBE = x.makeMessageType("origin.v1.ResolveCommentThreadResponse", () => [{
    no: 1,
    name: "thread",
    kind: "message",
    T: $zi
  }]),
  DBE = x.makeMessageType("origin.v1.ReopenCommentThreadRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }]),
  NBE = x.makeMessageType("origin.v1.ReopenCommentThreadResponse", () => [{
    no: 1,
    name: "thread",
    kind: "message",
    T: $zi
  }]),
  LBE = x.makeMessageType("origin.v1.UpdateCommentRequest", () => [{
    no: 1,
    name: "comment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  OBE = x.makeMessageType("origin.v1.UpdateCommentResponse", () => [{
    no: 1,
    name: "comment",
    kind: "message",
    T: s3n
  }]),
  FBE = x.makeMessageType("origin.v1.DeleteCommentRequest", () => [{
    no: 1,
    name: "comment_id",
    kind: "scalar",
    T: 9
  }]),
  BBE = x.makeMessageType("origin.v1.DeleteCommentResponse", []),
  UBE = x.makeMessageType("origin.v1.SetCommentReactionRequest", () => [{
    no: 1,
    name: "comment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "emoji",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "active",
    kind: "scalar",
    T: 8
  }]),
  jBE = x.makeMessageType("origin.v1.SetCommentReactionResponse", []),
  $BE = x.makeMessageType("origin.v1.ListCommentReactionsRequest", () => [{
    no: 1,
    name: "comment_id",
    kind: "scalar",
    T: 9
  }]),
  HBE = x.makeMessageType("origin.v1.ListCommentReactionsResponse", () => [{
    no: 1,
    name: "reactions",
    kind: "message",
    T: EIg,
    repeated: !0
  }]);
E(), hr(), yye();
var WBE = x.makeMessageType("origin.v1.MarkFileAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  GBE = x.makeMessageType("origin.v1.MarkFileAsViewedResponse", []),
  qBE = x.makeMessageType("origin.v1.UnmarkFileAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9
  }]),
  zBE = x.makeMessageType("origin.v1.UnmarkFileAsViewedResponse", []),
  VBE = x.makeMessageType("origin.v1.MarkDirectoryAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "directory_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "version_id",
    kind: "scalar",
    T: 9
  }]),
  KBE = x.makeMessageType("origin.v1.MarkDirectoryAsViewedResponse", []),
  YBE = x.makeMessageType("origin.v1.MarkAllFilesAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "version_id",
    kind: "scalar",
    T: 9
  }]),
  XBE = x.makeMessageType("origin.v1.MarkAllFilesAsViewedResponse", []),
  QBE = x.makeMessageType("origin.v1.UnmarkAllFilesAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }]),
  ZBE = x.makeMessageType("origin.v1.UnmarkAllFilesAsViewedResponse", []),
  JBE = x.makeMessageType("origin.v1.ListFileViewedStatesRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }]),
  e7E = x.makeMessageType("origin.v1.ListFileViewedStatesResponse", () => [{
    no: 1,
    name: "file_viewed_states",
    kind: "message",
    T: t7E,
    repeated: !0
  }, {
    no: 2,
    name: "head_version_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  t7E = x.makeMessageType("origin.v1.FileViewedState", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stale",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
E(), hr(), yye();
var n7E = x.makeEnum("origin.v1.PullRequestViewedCursor", [{
    no: 0,
    name: "PULL_REQUEST_VIEWED_CURSOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PULL_REQUEST_VIEWED_CURSOR_OPENED",
    localName: "OPENED"
  }, {
    no: 2,
    name: "PULL_REQUEST_VIEWED_CURSOR_TIMELINE",
    localName: "TIMELINE"
  }]),
  i7E = x.makeMessageType("origin.v1.MarkPullRequestAsViewedRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "viewed_at",
    kind: "message",
    T: Fs
  }, {
    no: 3,
    name: "cursor",
    kind: "enum",
    T: x.getEnumType(n7E)
  }]),
  r7E = x.makeMessageType("origin.v1.MarkPullRequestAsViewedResponse", () => [{
    no: 1,
    name: "viewed_at",
    kind: "message",
    T: Fs
  }, {
    no: 2,
    name: "timeline_viewed_at",
    kind: "message",
    T: Fs,
    opt: !0
  }]);
E(), hr(), yye();
var s7E = x.makeMessageType("origin.v1.GeneratedCodeTourStackMember", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }]),
  r1b = x.makeMessageType("origin.v1.GeneratedCodeTour", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "storage_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "result",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "agentic_markdown",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "agentic_error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "format_version",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 7,
    name: "prompt_revision",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 8,
    name: "machine_generated",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "stack_id",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "stack_members",
    kind: "message",
    T: s7E,
    repeated: !0
  }, {
    no: 12,
    name: "edited_by_bc_id",
    kind: "scalar",
    T: 9
  }]),
  o7E = x.makeMessageType("origin.v1.GetGeneratedCodeTourRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "storage_key",
    kind: "scalar",
    T: 9
  }]),
  a7E = x.makeMessageType("origin.v1.GetGeneratedCodeTourResponse", () => [{
    no: 1,
    name: "tour",
    kind: "message",
    T: r1b,
    opt: !0
  }]),
  l7E = x.makeMessageType("origin.v1.UpsertGeneratedCodeTourRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "storage_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "result",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "agentic_markdown",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "agentic_error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "feature_configuration_json",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "expected_agentic_markdown_sha256",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  c7E = x.makeMessageType("origin.v1.UpsertGeneratedCodeTourResponse", () => [{
    no: 1,
    name: "tour",
    kind: "message",
    T: r1b
  }]);
E(), hr(), sNi(), pQt(), yye();
var s1b = x.makeMessageType("origin.v1.ChangeMergeWhenReady", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "change_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "trunk_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "lock_expires_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 10,
    name: "consecutive_failed_attempts",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "dev",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "repo_org",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "repo_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "enabled_by",
    kind: "message",
    T: d7
  }, {
    no: 15,
    name: "merge_mode",
    kind: "enum",
    T: x.getEnumType(cQt)
  }, {
    no: 16,
    name: "commit_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "commit_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "disabled_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 19,
    name: "disabled_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  u7E = x.makeMessageType("origin.v1.EnableChangeMergeWhenReadyRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "trunk_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "dev",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "merge_mode",
    kind: "enum",
    T: x.getEnumType(cQt)
  }, {
    no: 6,
    name: "commit_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "commit_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  d7E = x.makeMessageType("origin.v1.EnableChangeMergeWhenReadyResponse", () => [{
    no: 1,
    name: "record",
    kind: "message",
    T: s1b
  }]),
  h7E = x.makeMessageType("origin.v1.GetChangeMergeWhenReadyRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  p7E = x.makeMessageType("origin.v1.GetChangeMergeWhenReadyResponse", () => [{
    no: 1,
    name: "record",
    kind: "message",
    T: s1b,
    opt: !0
  }]),
  m7E = x.makeMessageType("origin.v1.DisableChangeMergeWhenReadyRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }]),
  f7E = x.makeMessageType("origin.v1.DisableChangeMergeWhenReadyResponse", []);
E(), hr(), yye(), j$(), E(), hr(), j$(), E(), hr();
var hUc = x.makeEnum("origin.v1.CheckRunLifecycleStatus", [{
    no: 0,
    name: "CHECK_RUN_LIFECYCLE_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "queued"
  }, {
    no: 2,
    name: "in_progress"
  }, {
    no: 3,
    name: "completed"
  }, {
    no: 4,
    name: "rerequested"
  }, {
    no: 5,
    name: "failing"
  }]),
  EKs = x.makeEnum("origin.v1.CheckRunConclusion", [{
    no: 0,
    name: "CHECK_RUN_CONCLUSION_UNSPECIFIED"
  }, {
    no: 1,
    name: "success"
  }, {
    no: 2,
    name: "failure"
  }, {
    no: 3,
    name: "neutral"
  }, {
    no: 4,
    name: "cancelled"
  }, {
    no: 5,
    name: "skipped"
  }, {
    no: 6,
    name: "timed_out"
  }, {
    no: 7,
    name: "action_required"
  }, {
    no: 8,
    name: "stale"
  }]);
yye(), pQt();