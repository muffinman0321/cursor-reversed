var RL = t.makeEnum("aiserver.v1.SCMPullRequestState", [{
    no: 0,
    name: "SCM_PULL_REQUEST_STATE_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_PULL_REQUEST_STATE_OPEN"
  }, {
    no: 2,
    name: "SCM_PULL_REQUEST_STATE_CLOSED"
  }, {
    no: 3,
    name: "SCM_PULL_REQUEST_STATE_MERGED"
  }]),
  ima = t.makeEnum("aiserver.v1.SCMMergeability", [{
    no: 0,
    name: "SCM_MERGEABILITY_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_MERGEABILITY_UNKNOWN"
  }, {
    no: 2,
    name: "SCM_MERGEABILITY_MERGEABLE"
  }, {
    no: 3,
    name: "SCM_MERGEABILITY_CONFLICTING"
  }]),
  lma = t.makeEnum("aiserver.v1.SCMCiStatus", [{
    no: 0,
    name: "SCM_CI_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_CI_STATUS_UNKNOWN"
  }, {
    no: 2,
    name: "SCM_CI_STATUS_SUCCESS"
  }, {
    no: 3,
    name: "SCM_CI_STATUS_FAILURE"
  }, {
    no: 4,
    name: "SCM_CI_STATUS_PENDING"
  }]),
  mma = t.makeEnum("aiserver.v1.SCMPullRequestDiffFileStatus", [{
    no: 0,
    name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED"
  }, {
    no: 2,
    name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED"
  }, {
    no: 3,
    name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED"
  }, {
    no: 4,
    name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED"
  }]),
  SL = t.makeEnum("aiserver.v1.SCMMergeMethod", [{
    no: 0,
    name: "SCM_MERGE_METHOD_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_MERGE_METHOD_MERGE"
  }, {
    no: 2,
    name: "SCM_MERGE_METHOD_SQUASH"
  }, {
    no: 3,
    name: "SCM_MERGE_METHOD_REBASE"
  }]),
  cma = t.makeEnum("aiserver.v1.PrAgentForge", [{
    no: 0,
    name: "PR_AGENT_FORGE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PR_AGENT_FORGE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 2,
    name: "PR_AGENT_FORGE_ORIGIN",
    localName: "ORIGIN"
  }]),
  dma = t.makeEnum("aiserver.v1.PrAgentLaunchUnavailableReason", [{
    no: 0,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_CLOSED",
    localName: "CLOSED"
  }, {
    no: 2,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_MERGED",
    localName: "MERGED"
  }, {
    no: 3,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_MISSING_HEAD",
    localName: "MISSING_HEAD"
  }, {
    no: 4,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_WRITE_ACCESS_REQUIRED",
    localName: "WRITE_ACCESS_REQUIRED"
  }, {
    no: 5,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_PERMISSION_UNAVAILABLE",
    localName: "PERMISSION_UNAVAILABLE"
  }, {
    no: 6,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_FORK_TARGET_UNSUPPORTED",
    localName: "FORK_TARGET_UNSUPPORTED"
  }, {
    no: 7,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_MIRROR_TARGET_UNSUPPORTED",
    localName: "MIRROR_TARGET_UNSUPPORTED"
  }, {
    no: 8,
    name: "PR_AGENT_LAUNCH_UNAVAILABLE_REASON_STATE_UNAVAILABLE",
    localName: "STATE_UNAVAILABLE"
  }]),
  Dte = t.makeEnum("aiserver.v1.SCMPullRequestStackSource", [{
    no: 0,
    name: "SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED"
  }, {
    no: 1,
    name: "SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN"
  }, {
    no: 2,
    name: "SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE"
  }, {
    no: 3,
    name: "SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE"
  }]),
  uma = t.makeEnum("aiserver.v1.PullRequestFileContentsStatus", [{
    no: 0,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 3,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 4,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_NOT_SUPPORTED",
    localName: "NOT_SUPPORTED"
  }, {
    no: 5,
    name: "PULL_REQUEST_FILE_CONTENTS_STATUS_ERROR",
    localName: "ERROR"
  }]),
  pma = t.makeEnum("aiserver.v1.CheckLogExcerptStatus", [{
    no: 0,
    name: "CHECK_LOG_EXCERPT_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHECK_LOG_EXCERPT_STATUS_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "CHECK_LOG_EXCERPT_STATUS_NOT_SUPPORTED",
    localName: "NOT_SUPPORTED"
  }, {
    no: 3,
    name: "CHECK_LOG_EXCERPT_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 4,
    name: "CHECK_LOG_EXCERPT_STATUS_INSUFFICIENT_PERMISSIONS",
    localName: "INSUFFICIENT_PERMISSIONS"
  }, {
    no: 5,
    name: "CHECK_LOG_EXCERPT_STATUS_AUTH_REQUIRED",
    localName: "AUTH_REQUIRED"
  }, {
    no: 6,
    name: "CHECK_LOG_EXCERPT_STATUS_ERROR",
    localName: "ERROR"
  }]),
  Ute = t.makeMessageType("aiserver.v1.GetPullRequestRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  wte = t.makeMessageType("aiserver.v1.GetPullRequestResponse", () => [{
    no: 1,
    name: "pull_request",
    kind: "message",
    T: yL
  }]),
  _ma = t.makeMessageType("aiserver.v1.GetPrAgentContextRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_scope",
    kind: "message",
    T: ya,
    opt: !0
  }]),
  Tma = t.makeMessageType("aiserver.v1.PrAgentRepository", () => [{
    no: 1,
    name: "host",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "clone_url",
    kind: "scalar",
    T: 9
  }]),
  Lte = t.makeMessageType("aiserver.v1.PrAgentRef", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Tma
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  gma = t.makeMessageType("aiserver.v1.PrAgentAuthor", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "login",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  kma = t.makeMessageType("aiserver.v1.PrAgentContext", () => [{
    no: 1,
    name: "forge",
    kind: "enum",
    T: t.getEnumType(cma)
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "author",
    kind: "message",
    T: gma
  }, {
    no: 8,
    name: "state",
    kind: "enum",
    T: t.getEnumType(RL)
  }, {
    no: 9,
    name: "is_draft",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "base",
    kind: "message",
    T: Lte
  }, {
    no: 11,
    name: "head",
    kind: "message",
    T: Lte
  }, {
    no: 12,
    name: "viewer_can_write_head",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "launch_unavailable_reason",
    kind: "enum",
    T: t.getEnumType(dma)
  }, {
    no: 14,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "head_branch_missing",
    kind: "scalar",
    T: 8
  }]),
  vma = t.makeMessageType("aiserver.v1.GetPrAgentContextResponse", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: kma
  }]),
  hma = t.makeMessageType("aiserver.v1.GetPullRequestStackRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  fma = t.makeMessageType("aiserver.v1.GetPullRequestStackResponse", () => [{
    no: 1,
    name: "stack",
    kind: "message",
    T: Ema,
    opt: !0
  }]),
  Ema = t.makeMessageType("aiserver.v1.SCMPullRequestStack", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: t.getEnumType(Dte)
  }, {
    no: 2,
    name: "members",
    kind: "message",
    T: Rma,
    repeated: !0
  }, {
    no: 3,
    name: "edges",
    kind: "message",
    T: Sma,
    repeated: !0
  }, {
    no: 4,
    name: "base_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Rma = t.makeMessageType("aiserver.v1.SCMPullRequestStackMember", () => [{
    no: 1,
    name: "pull_request",
    kind: "message",
    T: yL
  }, {
    no: 2,
    name: "position",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Sma = t.makeMessageType("aiserver.v1.SCMPullRequestStackEdge", () => [{
    no: 1,
    name: "parent_pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "child_pr_url",
    kind: "scalar",
    T: 9
  }]),
  yma = t.makeMessageType("aiserver.v1.BatchGetPullRequestsRequest", () => [{
    no: 1,
    name: "pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  Cma = t.makeMessageType("aiserver.v1.BatchGetPullRequestsResponse", () => [{
    no: 1,
    name: "pull_requests",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: yL
    }
  }, {
    no: 2,
    name: "failed_pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Ima = t.makeMessageType("aiserver.v1.BatchGetPullRequestStatusRequest", () => [{
    no: 1,
    name: "pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  Ama = t.makeMessageType("aiserver.v1.BatchGetPullRequestStatusResponse", () => [{
    no: 1,
    name: "statuses",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Nma
    }
  }, {
    no: 2,
    name: "failed_pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Nma = t.makeMessageType("aiserver.v1.SCMPullRequestStatus", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: t.getEnumType(RL)
  }, {
    no: 3,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_draft",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "degraded_by_rate_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "updated_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yL = t.makeMessageType("aiserver.v1.SCMPullRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "state",
    kind: "enum",
    T: t.getEnumType(RL)
  }, {
    no: 6,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_draft",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "repository",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "head_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "base_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "mergeable",
    kind: "enum",
    T: t.getEnumType(ima)
  }, {
    no: 12,
    name: "merge_state_status",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "review_decision",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "ci_status",
    kind: "enum",
    T: t.getEnumType(lma)
  }, {
    no: 15,
    name: "author_login",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "created_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "updated_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "merged_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "closed_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 20,
    name: "is_auto_merge_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 21,
    name: "viewer_can_enable_auto_merge",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 22,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 23,
    name: "commit_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 24,
    name: "review_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 25,
    name: "reviewers",
    kind: "message",
    T: Oma,
    repeated: !0
  }, {
    no: 26,
    name: "requested_reviewers",
    kind: "message",
    T: Pma,
    repeated: !0
  }, {
    no: 27,
    name: "merge_status_degraded_by_rate_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 28,
    name: "requires_merge_queue",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 29,
    name: "is_in_merge_queue",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 30,
    name: "author_avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 31,
    name: "stack_parent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 32,
    name: "stack_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 33,
    name: "stack_source",
    kind: "enum",
    T: t.getEnumType(Dte)
  }, {
    no: 34,
    name: "stack_position",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 35,
    name: "ci_failures_await_action",
    kind: "scalar",
    T: 8
  }, {
    no: 37,
    name: "mergeability_verdict",
    kind: "message",
    T: Gte,
    opt: !0
  }, {
    no: 38,
    name: "additions",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 39,
    name: "deletions",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 40,
    name: "changed_files",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 41,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 42,
    name: "merge_queue",
    kind: "message",
    T: yg,
    opt: !0
  }]),
  yg = t.makeMessageType("aiserver.v1.SCMMergeQueueStatus", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "position",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "blocking_pr_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "stack_pr_numbers",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  Gte = t.makeMessageType("aiserver.v1.SCMPullRequestMergeabilityVerdict", () => [{
    no: 1,
    name: "verdict",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "blockers",
    kind: "message",
    T: Mma,
    repeated: !0
  }, {
    no: 3,
    name: "landed_pull_request_numbers",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 4,
    name: "default_merge_method",
    kind: "enum",
    T: t.getEnumType(SL),
    opt: !0
  }, {
    no: 5,
    name: "evaluated_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Mma = t.makeMessageType("aiserver.v1.SCMPullRequestMergeabilityBlocker", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pull_request_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "required_checks_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "required_approval_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "approved_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "conflict_inherited_from_downstack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "invalid_stack_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Oma = t.makeMessageType("aiserver.v1.SCMPullRequestReviewer", () => [{
    no: 1,
    name: "login",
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
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Pma = t.makeMessageType("aiserver.v1.SCMPullRequestRequestedReviewer", () => [{
    no: 1,
    name: "login",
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
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CL = t.makeMessageType("aiserver.v1.GetPullRequestDiffRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  bma = t.makeMessageType("aiserver.v1.GetPullRequestFileContentsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ref",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_bytes",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  Dma = t.makeMessageType("aiserver.v1.GetPullRequestFileContentsResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(uma)
  }, {
    no: 2,
    name: "content_base64",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }]),
  xte = t.makeMessageType("aiserver.v1.GetPullRequestChecksRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  Bte = t.makeMessageType("aiserver.v1.GetPullRequestChecksResponse", () => [{
    no: 1,
    name: "check_status",
    kind: "message",
    T: IL,
    opt: !0
  }]),
  IL = t.makeMessageType("aiserver.v1.PRCheckStatus", () => [{
    no: 1,
    name: "overall_state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "success_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "failure_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "pending_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "neutral_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "skipped_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "checks",
    kind: "message",
    T: wma,
    repeated: !0
  }, {
    no: 9,
    name: "required_failure_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "required_pending_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "action_required_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Uma = t.makeMessageType("aiserver.v1.PRCheckAnnotation", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "annotation_level",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  wma = t.makeMessageType("aiserver.v1.PRCheck", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "details_url",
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
    name: "started_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "completed_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "provider",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "provider_check_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "can_rerun",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "rerun_disabled_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "annotations",
    kind: "message",
    T: Uma,
    repeated: !0
  }, {
    no: 12,
    name: "annotations_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "is_required",
    kind: "scalar",
    T: 8
  }]),
  Fte = t.makeMessageType("aiserver.v1.GetSCMPullRequestCommitsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "after_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  qte = t.makeMessageType("aiserver.v1.GetSCMPullRequestCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Lma,
    repeated: !0
  }, {
    no: 2,
    name: "has_next_page",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "end_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Lma = t.makeMessageType("aiserver.v1.SCMPullRequestCommit", () => [{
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
    name: "committed_date",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "changed_files",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "author",
    kind: "message",
    T: AL,
    opt: !0
  }, {
    no: 8,
    name: "committer",
    kind: "message",
    T: AL,
    opt: !0
  }, {
    no: 9,
    name: "authors",
    kind: "message",
    T: AL,
    repeated: !0
  }]),
  AL = t.makeMessageType("aiserver.v1.SCMPullRequestCommitUser", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Gma = t.makeMessageType("aiserver.v1.GetSCMPullRequestTimelineEventsRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  xma = t.makeMessageType("aiserver.v1.GetSCMPullRequestTimelineEventsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: Bma,
    repeated: !0
  }, {
    no: 2,
    name: "has_next_page",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "next_page",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Bma = t.makeMessageType("aiserver.v1.SCMPullRequestTimelineEvent", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "actor",
    kind: "message",
    T: Fma,
    opt: !0
  }, {
    no: 5,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "system_actor",
    kind: "scalar",
    T: 8
  }]),
  Fma = t.makeMessageType("aiserver.v1.SCMPullRequestTimelineActor", () => [{
    no: 1,
    name: "login",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hte = t.makeMessageType("aiserver.v1.GetPullRequestDiffResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: NL,
    repeated: !0
  }, {
    no: 2,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "head_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  qma = t.makeMessageType("aiserver.v1.StreamPullRequestDiffResponse", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Hma,
    oneof: "event"
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: Vma,
    oneof: "event"
  }, {
    no: 3,
    name: "end",
    kind: "message",
    T: Wma,
    oneof: "event"
  }, {
    no: 4,
    name: "patch_append",
    kind: "message",
    T: Kma,
    oneof: "event"
  }]),
  Hma = t.makeMessageType("aiserver.v1.StreamPullRequestDiffStart", () => [{
    no: 1,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "head_ref_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Vma = t.makeMessageType("aiserver.v1.StreamPullRequestDiffFiles", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: NL,
    repeated: !0
  }]),
  Wma = t.makeMessageType("aiserver.v1.StreamPullRequestDiffEnd", () => [{
    no: 1,
    name: "file_count",
    kind: "scalar",
    T: 13
  }]),
  Kma = t.makeMessageType("aiserver.v1.StreamPullRequestDiffPatchAppend", () => [{
    no: 1,
    name: "patch",
    kind: "scalar",
    T: 9
  }]),
  $ma = t.makeMessageType("aiserver.v1.GetBranchComparisonRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zma = t.makeMessageType("aiserver.v1.GetBranchComparisonResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: NL,
    repeated: !0
  }, {
    no: 2,
    name: "base_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9
  }]),
  Yma = t.makeMessageType("aiserver.v1.SCMGetPullRequestForBranchRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "skip_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  jma = t.makeMessageType("aiserver.v1.SCMGetPullRequestForBranchResponse", () => [{
    no: 1,
    name: "pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Xma = t.makeMessageType("aiserver.v1.SCMBranchRef", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  Jma = t.makeMessageType("aiserver.v1.SCMBatchGetPullRequestForBranchRequest", () => [{
    no: 1,
    name: "branches",
    kind: "message",
    T: Xma,
    repeated: !0
  }, {
    no: 2,
    name: "skip_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Qma = t.makeMessageType("aiserver.v1.SCMBranchPullRequests", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Zma = t.makeMessageType("aiserver.v1.SCMBatchGetPullRequestForBranchResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Qma,
    repeated: !0
  }]),
  NL = t.makeMessageType("aiserver.v1.SCMPullRequestDiffFile", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "previous_filename",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: t.getEnumType(mma)
  }, {
    no: 4,
    name: "original_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "modified_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "patch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "is_generated",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  eca = t.makeMessageType("aiserver.v1.SCMMergePullRequestRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "merge_method",
    kind: "enum",
    T: t.getEnumType(SL)
  }, {
    no: 3,
    name: "use_merge_queue",
    kind: "scalar",
    T: 8
  }]),
  nca = t.makeMessageType("aiserver.v1.SCMMergePullRequestResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "was_enqueued",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "merge_queue",
    kind: "message",
    T: yg,
    opt: !0
  }]),
  aca = t.makeMessageType("aiserver.v1.SCMUpdatePullRequestTitleRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  tca = t.makeMessageType("aiserver.v1.SCMUpdatePullRequestTitleResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  rca = t.makeMessageType("aiserver.v1.SCMMakePullRequestReadyRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  sca = t.makeMessageType("aiserver.v1.SCMMakePullRequestReadyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  oca = t.makeMessageType("aiserver.v1.SCMClosePullRequestRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  ica = t.makeMessageType("aiserver.v1.SCMClosePullRequestResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  lca = t.makeMessageType("aiserver.v1.SCMReopenPullRequestRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  mca = t.makeMessageType("aiserver.v1.SCMReopenPullRequestResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  cca = t.makeMessageType("aiserver.v1.SCMEnablePullRequestAutoMergeRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "merge_method",
    kind: "enum",
    T: t.getEnumType(SL)
  }]),
  dca = t.makeMessageType("aiserver.v1.SCMEnablePullRequestAutoMergeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uca = t.makeMessageType("aiserver.v1.SCMDisablePullRequestAutoMergeRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  pca = t.makeMessageType("aiserver.v1.SCMDisablePullRequestAutoMergeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pr_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _ca = t.makeMessageType("aiserver.v1.SCMRemovePullRequestFromMergeQueueRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }]),
  Tca = t.makeMessageType("aiserver.v1.SCMRemovePullRequestFromMergeQueueResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "merge_queue",
    kind: "message",
    T: yg,
    opt: !0
  }]),
  gca = t.makeMessageType("aiserver.v1.GetPullRequestCheckLogExcerptRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "provider_check_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_bytes",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  kca = t.makeMessageType("aiserver.v1.GetPullRequestCodeownersRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "skip_cache",
    kind: "scalar",
    T: 8
  }]),
  vca = t.makeMessageType("aiserver.v1.PullRequestPathCodeowners", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owners",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  hca = t.makeMessageType("aiserver.v1.GetPullRequestCodeownersResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: vca,
    repeated: !0
  }]),
  fca = t.makeMessageType("aiserver.v1.StreamPullRequestUpdatesRequest", () => [{
    no: 1,
    name: "pr_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Eca = t.makeMessageType("aiserver.v1.PullRequestUpdatedNotification", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata_changed",
    kind: "scalar",
    T: 8
  }]),
  Rca = t.makeMessageType("aiserver.v1.PullRequestUpdatesHeartbeat", []),
  Sca = t.makeMessageType("aiserver.v1.PullRequestUpdatedEvent", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: Eca,
    oneof: "event"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: Rca,
    oneof: "event"
  }]),
  yca = t.makeMessageType("aiserver.v1.GetPullRequestCheckLogExcerptResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(pma)
  }, {
    no: 2,
    name: "excerpt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Cca = {
    typeName: "aiserver.v1.SCMService",
    methods: {
      getPullRequest: {
        name: "GetPullRequest",
        I: Ute,
        O: wte,
        kind: c.Unary
      },
      getPrAgentContext: {
        name: "GetPrAgentContext",
        I: _ma,
        O: vma,
        kind: c.Unary
      },
      getPullRequestStack: {
        name: "GetPullRequestStack",
        I: hma,
        O: fma,
        kind: c.Unary
      },
      batchGetPullRequests: {
        name: "BatchGetPullRequests",
        I: yma,
        O: Cma,
        kind: c.Unary
      },
      batchGetPullRequestStatus: {
        name: "BatchGetPullRequestStatus",
        I: Ima,
        O: Ama,
        kind: c.Unary
      },
      getPullRequestDiff: {
        name: "GetPullRequestDiff",
        I: CL,
        O: Hte,
        kind: c.Unary
      },
      streamPullRequestDiff: {
        name: "StreamPullRequestDiff",
        I: CL,
        O: qma,
        kind: c.ServerStreaming
      },
      getPullRequestFileContents: {
        name: "GetPullRequestFileContents",
        I: bma,
        O: Dma,
        kind: c.Unary
      },
      getPullRequestChecks: {
        name: "GetPullRequestChecks",
        I: xte,
        O: Bte,
        kind: c.Unary
      },
      getSCMPullRequestCommits: {
        name: "GetSCMPullRequestCommits",
        I: Fte,
        O: qte,
        kind: c.Unary
      },
      getSCMPullRequestTimelineEvents: {
        name: "GetSCMPullRequestTimelineEvents",
        I: Gma,
        O: xma,
        kind: c.Unary
      },
      internalGetPullRequest: {
        name: "InternalGetPullRequest",
        I: Ute,
        O: wte,
        kind: c.Unary
      },
      internalGetPullRequestDiff: {
        name: "InternalGetPullRequestDiff",
        I: CL,
        O: Hte,
        kind: c.Unary
      },
      internalGetPullRequestChecks: {
        name: "InternalGetPullRequestChecks",
        I: xte,
        O: Bte,
        kind: c.Unary
      },
      internalGetSCMPullRequestCommits: {
        name: "InternalGetSCMPullRequestCommits",
        I: Fte,
        O: qte,
        kind: c.Unary
      },
      getPullRequestCheckLogExcerpt: {
        name: "GetPullRequestCheckLogExcerpt",
        I: gca,
        O: yca,
        kind: c.Unary
      },
      getBranchComparison: {
        name: "GetBranchComparison",
        I: $ma,
        O: zma,
        kind: c.Unary
      },
      getPullRequestForBranch: {
        name: "GetPullRequestForBranch",
        I: Yma,
        O: jma,
        kind: c.Unary
      },
      batchGetPullRequestForBranch: {
        name: "BatchGetPullRequestForBranch",
        I: Jma,
        O: Zma,
        kind: c.Unary
      },
      mergePullRequest: {
        name: "MergePullRequest",
        I: eca,
        O: nca,
        kind: c.Unary
      },
      updatePullRequestTitle: {
        name: "UpdatePullRequestTitle",
        I: aca,
        O: tca,
        kind: c.Unary
      },
      makePullRequestReady: {
        name: "MakePullRequestReady",
        I: rca,
        O: sca,
        kind: c.Unary
      },
      closePullRequest: {
        name: "ClosePullRequest",
        I: oca,
        O: ica,
        kind: c.Unary
      },
      reopenPullRequest: {
        name: "ReopenPullRequest",
        I: lca,
        O: mca,
        kind: c.Unary
      },
      enablePullRequestAutoMerge: {
        name: "EnablePullRequestAutoMerge",
        I: cca,
        O: dca,
        kind: c.Unary
      },
      disablePullRequestAutoMerge: {
        name: "DisablePullRequestAutoMerge",
        I: uca,
        O: pca,
        kind: c.Unary
      },
      removePullRequestFromMergeQueue: {
        name: "RemovePullRequestFromMergeQueue",
        I: _ca,
        O: Tca,
        kind: c.Unary
      },
      getPullRequestCodeowners: {
        name: "GetPullRequestCodeowners",
        I: kca,
        O: hca,
        kind: c.Unary
      },
      streamPullRequestUpdates: {
        name: "StreamPullRequestUpdates",
        I: fca,
        O: Sca,
        kind: c.ServerStreaming
      }
    }
  };