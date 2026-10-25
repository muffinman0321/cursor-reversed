const SCMPullRequestMergeabilityBlocker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestMergeabilityBlocker", () => [{
      no: 1,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pull_request_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "required_checks_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "required_approval_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "approved_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "conflict_inherited_from_downstack",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "invalid_stack_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One entry per unique reviewer on a PR. Free-form strings (login, name)
     * come from the upstream provider and must be treated as untrusted.
     *
     * @generated from message aiserver.v1.SCMPullRequestReviewer
     */
    const SCMPullRequestReviewer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestReviewer", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One outstanding review request — collapsed view of GitHub's
     * `User | Team | Mannequin` union with a `kind` discriminator so the
     * client can pick the right glyph / placeholder. Free-form strings
     * (login, name) come from the upstream provider and must be treated as
     * untrusted.
     *
     * @generated from message aiserver.v1.SCMPullRequestRequestedReviewer
     */
    const SCMPullRequestRequestedReviewer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestRequestedReviewer", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestDiffRequest
     */
    const GetPullRequestDiffRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestDiffRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestFileContentsRequest
     */
    const GetPullRequestFileContentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestFileContentsRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "max_bytes",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestFileContentsResponse
     */
    const GetPullRequestFileContentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestFileContentsResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PullRequestFileContentsStatus)
    }, {
      no: 2,
      name: "content_base64",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "size_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestChecksRequest
     */
    const GetPullRequestChecksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestChecksRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestChecksResponse
     */
    const GetPullRequestChecksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestChecksResponse", () => [{
      no: 1,
      name: "check_status",
      kind: "message",
      T: PRCheckStatus,
      opt: true
    }]);

    /**
     * CI check status for a pull request. Returned by SCMService.GetPullRequestChecks
     * and embedded in BackgroundComposerService responses (GetDetailedPullRequestStatusResponse,
     * GetPullRequestDiscussionsResponse) so both services share one shape.
     *
     * @generated from message aiserver.v1.PRCheckStatus
     */
    const PRCheckStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRCheckStatus", () => [{
      no: 1,
      name: "overall_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "success_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "failure_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "pending_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "neutral_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "skipped_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "checks",
      kind: "message",
      T: PRCheck,
      repeated: true
    }, {
      no: 9,
      name: "required_failure_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "required_pending_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "action_required_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Line-level finding from a GitHub Check Run (Checks API / GraphQL CheckAnnotation).
     * All string fields may contain arbitrary upstream text; treat as untrusted in prompts/UI.
     *
     * @generated from message aiserver.v1.PRCheckAnnotation
     */
    const PRCheckAnnotation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRCheckAnnotation", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "annotation_level",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Individual CI check run.
     *
     * @generated from message aiserver.v1.PRCheck
     */
    const PRCheck = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRCheck", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "details_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "started_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "completed_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "provider_check_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "can_rerun",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "rerun_disabled_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "annotations",
      kind: "message",
      T: PRCheckAnnotation,
      repeated: true
    }, {
      no: 12,
      name: "annotations_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSCMPullRequestCommitsRequest
     */
    const GetSCMPullRequestCommitsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSCMPullRequestCommitsRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "after_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSCMPullRequestCommitsResponse
     */
    const GetSCMPullRequestCommitsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSCMPullRequestCommitsResponse", () => [{
      no: 1,
      name: "commits",
      kind: "message",
      T: SCMPullRequestCommit,
      repeated: true
    }, {
      no: 2,
      name: "has_next_page",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "end_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Single commit in a pull request. Free-form strings (message, author info)
     * come from the upstream provider and must be treated as untrusted in
     * prompts/UI.
     *
     * @generated from message aiserver.v1.SCMPullRequestCommit
     */
    const SCMPullRequestCommit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestCommit", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "committed_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "additions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "deletions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "changed_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "author",
      kind: "message",
      T: SCMPullRequestCommitUser,
      opt: true
    }, {
      no: 8,
      name: "committer",
      kind: "message",
      T: SCMPullRequestCommitUser,
      opt: true
    }, {
      no: 9,
      name: "authors",
      kind: "message",
      T: SCMPullRequestCommitUser,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMPullRequestCommitUser
     */
    const SCMPullRequestCommitUser = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestCommitUser", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSCMPullRequestTimelineEventsRequest
     */
    const GetSCMPullRequestTimelineEventsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSCMPullRequestTimelineEventsRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSCMPullRequestTimelineEventsResponse
     */
    const GetSCMPullRequestTimelineEventsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSCMPullRequestTimelineEventsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: SCMPullRequestTimelineEvent,
      repeated: true
    }, {
      no: 2,
      name: "has_next_page",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "next_page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Single timeline event on a pull request. All free-form strings (label,
     * body, actor info) come from the upstream provider and must be treated as
     * untrusted in prompts/UI.
     *
     * @generated from message aiserver.v1.SCMPullRequestTimelineEvent
     */
    const SCMPullRequestTimelineEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestTimelineEvent", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "event_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "actor",
      kind: "message",
      T: SCMPullRequestTimelineActor,
      opt: true
    }, {
      no: 5,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "system_actor",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SCMPullRequestTimelineActor
     */
    const SCMPullRequestTimelineActor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestTimelineActor", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestDiffResponse
     */
    const GetPullRequestDiffResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestDiffResponse", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: SCMPullRequestDiffFile,
      repeated: true
    }, {
      no: 2,
      name: "base_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_ref_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "head_ref_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One event of a StreamPullRequestDiff stream. A stream is `start`, any number
     * of `files` and `patch_append` events, then `end`. The
     * GetPullRequestDiffResponse for the same request is the latest `start`'s
     * fields plus every file received after it, in order, with each
     * `patch_append` appended to the patch of the file received just before it.
     * A later `start` replaces everything received before it. A stream that ends
     * without `end`, whose `end.file_count` differs from the files received since
     * the latest `start`, or that sends `patch_append` before any file since the
     * latest `start`, is incomplete.
     *
     * @generated from message aiserver.v1.StreamPullRequestDiffResponse
     */
    const StreamPullRequestDiffResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestDiffResponse", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: StreamPullRequestDiffStart,
      oneof: "event"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: StreamPullRequestDiffFiles,
      oneof: "event"
    }, {
      no: 3,
      name: "end",
      kind: "message",
      T: StreamPullRequestDiffEnd,
      oneof: "event"
    }, {
      no: 4,
      name: "patch_append",
      kind: "message",
      T: StreamPullRequestDiffPatchAppend,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.StreamPullRequestDiffStart
     */
    const StreamPullRequestDiffStart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestDiffStart", () => [{
      no: 1,
      name: "base_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "base_ref_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "head_ref_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamPullRequestDiffFiles
     */
    const StreamPullRequestDiffFiles = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestDiffFiles", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: SCMPullRequestDiffFile,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamPullRequestDiffEnd
     */
    const StreamPullRequestDiffEnd = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestDiffEnd", () => [{
      no: 1,
      name: "file_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * More patch text for the last file received. A file too large for one
     * message arrives with the first part of its patch, and the rest follows in
     * these events before any other file.
     *
     * @generated from message aiserver.v1.StreamPullRequestDiffPatchAppend
     */
    const StreamPullRequestDiffPatchAppend = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestDiffPatchAppend", () => [{
      no: 1,
      name: "patch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBranchComparisonRequest
     */
    const GetBranchComparisonRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBranchComparisonRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBranchComparisonResponse
     */
    const GetBranchComparisonResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBranchComparisonResponse", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: SCMPullRequestDiffFile,
      repeated: true
    }, {
      no: 2,
      name: "base_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMGetPullRequestForBranchRequest
     */
    const SCMGetPullRequestForBranchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMGetPullRequestForBranchRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMGetPullRequestForBranchResponse
     */
    const SCMGetPullRequestForBranchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMGetPullRequestForBranchResponse", () => [{
      no: 1,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMBranchRef
     */
    const SCMBranchRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMBranchRef", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMBatchGetPullRequestForBranchRequest
     */
    const SCMBatchGetPullRequestForBranchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMBatchGetPullRequestForBranchRequest", () => [{
      no: 1,
      name: "branches",
      kind: "message",
      T: SCMBranchRef,
      repeated: true
    }, {
      no: 2,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMBranchPullRequests
     */
    const SCMBranchPullRequests = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMBranchPullRequests", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMBatchGetPullRequestForBranchResponse
     */
    const SCMBatchGetPullRequestForBranchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMBatchGetPullRequestForBranchResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: SCMBranchPullRequests,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMPullRequestDiffFile
     */
    const SCMPullRequestDiffFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMPullRequestDiffFile", () => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "previous_filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SCMPullRequestDiffFileStatus)
    }, {
      no: 4,
      name: "original_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "modified_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "patch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "is_generated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMMergePullRequestRequest
     */
    const SCMMergePullRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMMergePullRequestRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "merge_method",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SCMMergeMethod)
    }, {
      no: 3,
      name: "use_merge_queue",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SCMMergePullRequestResponse
     */
    const SCMMergePullRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMMergePullRequestResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pr_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "was_enqueued",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "merge_queue",
      kind: "message",
      T: SCMMergeQueueStatus,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMUpdatePullRequestTitleRequest
     */
    const SCMUpdatePullRequestTitleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMUpdatePullRequestTitleRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMUpdatePullRequestTitleResponse
     */
    const SCMUpdatePullRequestTitleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMUpdatePullRequestTitleResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMMakePullRequestReadyRequest
     */
    const SCMMakePullRequestReadyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMMakePullRequestReadyRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMMakePullRequestReadyResponse
     */
    const SCMMakePullRequestReadyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMMakePullRequestReadyResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMClosePullRequestRequest
     */
    const SCMClosePullRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMClosePullRequestRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMClosePullRequestResponse
     */
    const SCMClosePullRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMClosePullRequestResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMReopenPullRequestRequest
     */
    const SCMReopenPullRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMReopenPullRequestRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMReopenPullRequestResponse
     */
    const SCMReopenPullRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMReopenPullRequestResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMEnablePullRequestAutoMergeRequest
     */
    const SCMEnablePullRequestAutoMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMEnablePullRequestAutoMergeRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "merge_method",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SCMMergeMethod)
    }]);

    /**
     * @generated from message aiserver.v1.SCMEnablePullRequestAutoMergeResponse
     */
    const SCMEnablePullRequestAutoMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMEnablePullRequestAutoMergeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pr_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMDisablePullRequestAutoMergeRequest
     */
    const SCMDisablePullRequestAutoMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMDisablePullRequestAutoMergeRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMDisablePullRequestAutoMergeResponse
     */
    const SCMDisablePullRequestAutoMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMDisablePullRequestAutoMergeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pr_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SCMRemovePullRequestFromMergeQueueRequest
     */
    const SCMRemovePullRequestFromMergeQueueRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMRemovePullRequestFromMergeQueueRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SCMRemovePullRequestFromMergeQueueResponse
     */
    const SCMRemovePullRequestFromMergeQueueResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SCMRemovePullRequestFromMergeQueueResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "merge_queue",
      kind: "message",
      T: SCMMergeQueueStatus,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestCheckLogExcerptRequest
     */
    const GetPullRequestCheckLogExcerptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCheckLogExcerptRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "provider_check_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "max_bytes",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestCodeownersRequest
     */
    const GetPullRequestCodeownersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCodeownersRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);