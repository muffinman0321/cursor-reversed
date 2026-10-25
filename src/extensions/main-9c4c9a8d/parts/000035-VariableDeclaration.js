const GetBackgroundComposerUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerUserSettingsResponse", () => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "slack_notifications_for_web_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "browser_use_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "auto_create_pr_setting",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AutoCreatePrSetting),
      opt: true
    }, {
      no: 6,
      name: "pr_review_open_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.PrReviewOpenDestinationMode),
      opt: true
    }, {
      no: 7,
      name: "github_artifact_posting",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.GithubArtifactPostingMode),
      opt: true
    }, {
      no: 8,
      name: "egress_protection_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.CloudAgentEgressProtectionMode),
      opt: true
    }, {
      no: 9,
      name: "egress_policy",
      kind: "message",
      T: BackgroundComposerUserEgressPolicy,
      opt: true
    }, {
      no: 10,
      name: "branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "quick_action_settings",
      kind: "message",
      T: BackgroundComposerQuickActionSettings,
      opt: true
    }, {
      no: 12,
      name: "allow_private_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "default_environment_settings",
      kind: "message",
      T: BackgroundComposerDefaultEnvironmentSetting,
      repeated: true
    }, {
      no: 15,
      name: "remote_control_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "pr_review_open_surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.PrReviewOpenSurfaceMode),
      opt: true
    }, {
      no: 17,
      name: "sidebar_named_agent_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 18,
      name: "default_model_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CloudAgentModelSelection,
      opt: true
    }, {
      no: 19,
      name: "ask_question_auto_answer_timeout_minutes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 22,
      name: "max_multi_repo_environment_repos",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetRepositoryBranchesRequest
     */
    const GetRepositoryBranchesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepositoryBranchesRequest", () => [{
      no: 1,
      name: "repo_url",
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
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "only_user_branches",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetRepositoryBranchesResponse
     */
    const GetRepositoryBranchesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepositoryBranchesResponse", () => [{
      no: 1,
      name: "branches",
      kind: "message",
      T: GetRepositoryBranchesResponse_Branch,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "is_empty_repo",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "bootstrap_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetRepositoryBranchesResponse.Branch
     */
    const GetRepositoryBranchesResponse_Branch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepositoryBranchesResponse.Branch", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GetRepositoryBranchesResponse_Branch"
    });

    /**
     * @generated from message aiserver.v1.GetRepositoryDefaultBranchRequest
     */
    const GetRepositoryDefaultBranchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepositoryDefaultBranchRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetRepositoryDefaultBranchResponse
     */
    const GetRepositoryDefaultBranchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepositoryDefaultBranchResponse", () => [{
      no: 1,
      name: "default_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_empty_repo",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Get pull request merge status for a given pull request URL
     *
     * @generated from message aiserver.v1.GetPullRequestMergeStatusRequest
     */
    const GetPullRequestMergeStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestMergeStatusRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "include_behind_count",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestMergeStatusResponse
     */
    const GetPullRequestMergeStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestMergeStatusResponse", () => [{
      no: 1,
      name: "is_merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "is_closed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "mergeable_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "behind_by",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "can_update_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "is_auto_merge_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "viewer_can_enable_auto_merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Get detailed pull request status for a given pull request URL
     *
     * @generated from message aiserver.v1.GetDetailedPullRequestStatusRequest
     */
    const GetDetailedPullRequestStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDetailedPullRequestStatusRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cache_expiration_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PRDeploymentPreviewStatus
     */
    const PRDeploymentPreviewStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRDeploymentPreviewStatus", () => [{
      no: 1,
      name: "environment_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "log_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PRDeploymentStatusState)
    }]);

    /**
     * @generated from message aiserver.v1.PRDeploymentPreview
     */
    const PRDeploymentPreview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRDeploymentPreview", () => [{
      no: 1,
      name: "environment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PRDeploymentState)
    }, {
      no: 3,
      name: "latest_status",
      kind: "message",
      T: PRDeploymentPreviewStatus
    }]);

    /**
     * @generated from message aiserver.v1.GetDetailedPullRequestStatusResponse
     */
    const GetDetailedPullRequestStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDetailedPullRequestStatusResponse", () => [{
      no: 1,
      name: "is_merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "is_closed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "mergeable_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "behind_by",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "can_update_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "check_status",
      kind: "message",
      T: _scm_pb_js__WEBPACK_IMPORTED_MODULE_25__.PRCheckStatus,
      opt: true
    }, {
      no: 11,
      name: "review_decision",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "is_auto_merge_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "base_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "viewer_can_enable_auto_merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "deployment_previews",
      kind: "message",
      T: PRDeploymentPreview,
      repeated: true
    }, {
      no: 17,
      name: "additions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 18,
      name: "deletions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 19,
      name: "commit_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 20,
      name: "review_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 21,
      name: "reviewers",
      kind: "message",
      T: PRReviewSummary,
      repeated: true
    }, {
      no: 22,
      name: "requested_reviewers",
      kind: "message",
      T: PRRequestedReviewer,
      repeated: true
    }, {
      no: 23,
      name: "requires_merge_queue",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "is_in_merge_queue",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "mergeability_verdict",
      kind: "message",
      T: _scm_pb_js__WEBPACK_IMPORTED_MODULE_25__.SCMPullRequestMergeabilityVerdict,
      opt: true
    }, {
      no: 27,
      name: "merge_queue",
      kind: "message",
      T: _scm_pb_js__WEBPACK_IMPORTED_MODULE_25__.SCMMergeQueueStatus,
      opt: true
    }]);

    /**
     * One entry per unique reviewer on a PR. The `state` is the latest non-pending
     * state for that reviewer (e.g. APPROVED, CHANGES_REQUESTED, COMMENTED,
     * DISMISSED).
     *
     * @generated from message aiserver.v1.PRReviewSummary
     */
    const PRReviewSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRReviewSummary", () => [{
      no: 1,
      name: "author_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "author_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "author_avatar_url",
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
     * One outstanding review request on a PR. Comes from
     * `pullRequest.reviewRequests.nodes.requestedReviewer` on GitHub, which is a
     * union of `User`, `Team`, and `Mannequin`. We collapse those into a single
     * shape with a `kind` discriminator so the client can show team vs. user
     * styling without re-walking the GraphQL union.
     *
     * @generated from message aiserver.v1.PRRequestedReviewer
     */
    const PRRequestedReviewer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRRequestedReviewer", () => [{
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
     * Check if a pull request can be merged
     *
     * @generated from message aiserver.v1.CheckPullRequestMergeabilityRequest
     */
    const CheckPullRequestMergeabilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckPullRequestMergeabilityRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckPullRequestMergeabilityResponse
     */
    const CheckPullRequestMergeabilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckPullRequestMergeabilityResponse", () => [{
      no: 1,
      name: "can_merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "mergeable_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Review comment on a PR thread
     *
     * @generated from message aiserver.v1.PRReviewComment
     */
    const PRReviewComment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRReviewComment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "author_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "diff_hunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "body_html",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "author_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Review thread on a PR diff
     *
     * @generated from message aiserver.v1.PRReviewThread
     */
    const PRReviewThread = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRReviewThread", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "original_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "original_start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "diff_side",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "is_resolved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "is_outdated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "comments",
      kind: "message",
      T: PRReviewComment,
      repeated: true
    }, {
      no: 11,
      name: "pull_request_review_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Top-level comment on a PR (not attached to a file)
     *
     * @generated from message aiserver.v1.PRTopLevelComment
     */
    const PRTopLevelComment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRTopLevelComment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "author_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "body_html",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "author_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * PR commit author/committer info
     *
     * @generated from message aiserver.v1.PRCommitUser
     */
    const PRCommitUser = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRCommitUser", () => [{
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
     * Commit in a pull request
     *
     * @generated from message aiserver.v1.PRCommit
     */
    const PRCommit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRCommit", () => [{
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
      T: 9 /* ScalarType.STRING */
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
      T: PRCommitUser
    }, {
      no: 8,
      name: "committer",
      kind: "message",
      T: PRCommitUser
    }, {
      no: 9,
      name: "authors",
      kind: "message",
      T: PRCommitUser,
      repeated: true
    }]);

    /**
     * Fetch PR discussions (threads + top-level comments)
     *
     * @generated from message aiserver.v1.GetPullRequestDiscussionsRequest
     */
    const GetPullRequestDiscussionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestDiscussionsRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestDiscussionsResponse
     */
    const GetPullRequestDiscussionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestDiscussionsResponse", () => [{
      no: 1,
      name: "threads",
      kind: "message",
      T: PRReviewThread,
      repeated: true
    }, {
      no: 2,
      name: "top_level_comments",
      kind: "message",
      T: PRTopLevelComment,
      repeated: true
    }, {
      no: 3,
      name: "check_status",
      kind: "message",
      T: _scm_pb_js__WEBPACK_IMPORTED_MODULE_25__.PRCheckStatus,
      opt: true
    }]);

    /**
     * Fetch PR commits (paged)
     *
     * @generated from message aiserver.v1.GetPullRequestCommitsRequest
     */
    const GetPullRequestCommitsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCommitsRequest", () => [{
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
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestCommitsResponse
     */
    const GetPullRequestCommitsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCommitsResponse", () => [{
      no: 1,
      name: "commits",
      kind: "message",
      T: PRCommit,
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
     * Fetch PR timeline events (labels, reviews, assignments, etc.)
     *
     * @generated from message aiserver.v1.GetPullRequestTimelineEventsRequest
     */
    const GetPullRequestTimelineEventsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestTimelineEventsRequest", () => [{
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
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestTimelineEventsResponse
     */
    const GetPullRequestTimelineEventsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestTimelineEventsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: PRTimelineEvent,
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
     * A single timeline event on a pull request.
     *
     * @generated from message aiserver.v1.PRTimelineEvent
     */
    const PRTimelineEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRTimelineEvent", () => [{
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
      T: PRTimelineActor,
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
    }]);

    /**
     * @generated from message aiserver.v1.PRTimelineActor
     */
    const PRTimelineActor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRTimelineActor", () => [{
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
     * Reply to a PR review thread
     *
     * @generated from message aiserver.v1.ReplyToReviewThreadRequest
     */
    const ReplyToReviewThreadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReplyToReviewThreadRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "thread_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReplyToReviewThreadResponse
     */
    const ReplyToReviewThreadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReplyToReviewThreadResponse", () => [{
      no: 1,
      name: "thread",
      kind: "message",
      T: PRReviewThread,
      opt: true
    }]);

    /**
     * Resolve a PR review thread
     *
     * @generated from message aiserver.v1.ResolveReviewThreadRequest
     */
    const ResolveReviewThreadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveReviewThreadRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "thread_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ResolveReviewThreadResponse
     */
    const ResolveReviewThreadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveReviewThreadResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UnresolveReviewThreadRequest
     */
    const UnresolveReviewThreadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnresolveReviewThreadRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "thread_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UnresolveReviewThreadResponse
     */
    const UnresolveReviewThreadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnresolveReviewThreadResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeletePullRequestReviewCommentRequest
     */
    const DeletePullRequestReviewCommentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePullRequestReviewCommentRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "comment_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "comment_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeletePullRequestReviewCommentResponse
     */
    const DeletePullRequestReviewCommentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePullRequestReviewCommentResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Add a new PR review comment to create a thread
     *
     * @generated from message aiserver.v1.AddPullRequestReviewCommentRequest
     */
    const AddPullRequestReviewCommentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddPullRequestReviewCommentRequest", () => [{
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
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "diff_side",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "commit_oid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AddPullRequestReviewCommentResponse
     */
    const AddPullRequestReviewCommentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddPullRequestReviewCommentResponse", () => [{
      no: 1,
      name: "thread",
      kind: "message",
      T: PRReviewThread,
      opt: true
    }]);

    /**
     * Merge a pull request
     *
     * @generated from message aiserver.v1.MergePullRequestRequest
     */
    const MergePullRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergePullRequestRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "merge_method",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "use_merge_queue",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.MergePullRequestResponse
     */
    const MergePullRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergePullRequestResponse", () => [{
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
      T: _scm_pb_js__WEBPACK_IMPORTED_MODULE_25__.SCMMergeQueueStatus,
      opt: true
    }]);

    /**
     * Enable auto-merge on a pull request
     *
     * @generated from message aiserver.v1.EnablePullRequestAutoMergeRequest
     */
    const EnablePullRequestAutoMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnablePullRequestAutoMergeRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "merge_method",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnablePullRequestAutoMergeResponse
     */
    const EnablePullRequestAutoMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnablePullRequestAutoMergeResponse", () => [{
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
     * Disable auto-merge on a pull request
     *
     * @generated from message aiserver.v1.DisablePullRequestAutoMergeRequest
     */
    const DisablePullRequestAutoMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisablePullRequestAutoMergeRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);