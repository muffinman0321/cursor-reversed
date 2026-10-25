const GetInstallationGithubUsersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetInstallationGithubUsersRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GithubUser
     */
    const GithubUser = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GithubUser", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GithubPermissionInfo
     */
    const GithubPermissionInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GithubPermissionInfo", () => [{
      no: 1,
      name: "has_permission",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "permission_settings_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetInstallationGithubUsersResponse
     */
    const GetInstallationGithubUsersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetInstallationGithubUsersResponse", () => [{
      no: 1,
      name: "github_users",
      kind: "message",
      T: GithubUser,
      repeated: true
    }, {
      no: 2,
      name: "permission_info",
      kind: "message",
      T: GithubPermissionInfo,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserAdminOrganizationsRequest
     */
    const GetUserAdminOrganizationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserAdminOrganizationsRequest", () => [{
      no: 1,
      name: "ghe_application_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserAdminOrganizationsResponse
     */
    const GetUserAdminOrganizationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserAdminOrganizationsResponse", () => [{
      no: 1,
      name: "organizations",
      kind: "message",
      T: GetUserAdminOrganizationsResponse_Organization,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserAdminOrganizationsResponse.Organization
     */
    const GetUserAdminOrganizationsResponse_Organization = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserAdminOrganizationsResponse.Organization", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetUserAdminOrganizationsResponse_Organization"
    });

    /**
     * @generated from message aiserver.v1.GetTeamGithubUsersRequest
     */
    const GetTeamGithubUsersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGithubUsersRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGithubUsersResponse
     */
    const GetTeamGithubUsersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGithubUsersResponse", () => [{
      no: 1,
      name: "users",
      kind: "message",
      T: GithubUser,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddGithubUsersToTeamRequest
     */
    const AddGithubUsersToTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddGithubUsersToTeamRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "github_users",
      kind: "message",
      T: GithubUser,
      repeated: true
    }, {
      no: 4,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AddGithubUsersToTeamResponse
     */
    const AddGithubUsersToTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddGithubUsersToTeamResponse", () => [{
      no: 1,
      name: "added_user_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ResolveGithubIdentitiesRequest
     */
    const ResolveGithubIdentitiesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "scope"
    }, {
      no: 2,
      name: "org_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "scope"
    }, {
      no: 3,
      name: "identities",
      kind: "message",
      T: ResolveGithubIdentitiesRequest_Identity,
      repeated: true
    }, {
      no: 4,
      name: "resolve_logins_via_github",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "export",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * One GitHub identity to resolve. Node id is preferred (stable, never
     * reused); the database id is equally stable; a login is a mutable,
     * recyclable convenience resolved per `resolve_logins_via_github`.
     *
     * @generated from message aiserver.v1.ResolveGithubIdentitiesRequest.Identity
     */
    const ResolveGithubIdentitiesRequest_Identity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesRequest.Identity", () => [{
      no: 1,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "identity"
    }, {
      no: 2,
      name: "github_user_database_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "identity"
    }, {
      no: 3,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "identity"
    }], {
      localName: "ResolveGithubIdentitiesRequest_Identity"
    });

    /**
     * @generated from message aiserver.v1.ResolveGithubIdentitiesResponse
     */
    const ResolveGithubIdentitiesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: ResolveGithubIdentitiesResponse_Result,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ResolveGithubIdentitiesResponse.Team
     */
    const ResolveGithubIdentitiesResponse_Team = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesResponse.Team", () => [{
      no: 1,
      name: "team_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ResolveGithubIdentitiesResponse_Team"
    });

    /**
     * @generated from message aiserver.v1.ResolveGithubIdentitiesResponse.Match
     */
    const ResolveGithubIdentitiesResponse_Match = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesResponse.Match", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "profile_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "teams",
      kind: "message",
      T: ResolveGithubIdentitiesResponse_Team,
      repeated: true
    }], {
      localName: "ResolveGithubIdentitiesResponse_Match"
    });

    /**
     * @generated from message aiserver.v1.ResolveGithubIdentitiesResponse.Result
     */
    const ResolveGithubIdentitiesResponse_Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveGithubIdentitiesResponse.Result", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: ResolveGithubIdentitiesRequest_Identity
    }, {
      no: 2,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "matches",
      kind: "message",
      T: ResolveGithubIdentitiesResponse_Match,
      repeated: true
    }, {
      no: 4,
      name: "resolved_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }], {
      localName: "ResolveGithubIdentitiesResponse_Result"
    });

    /**
     * @generated from message aiserver.v1.GetUserPullRequestsRequest
     */
    const GetUserPullRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPullRequestsRequest", () => [{
      no: 1,
      name: "repository_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "git_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "author_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "state_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "pr_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserPullRequestsResponse
     */
    const GetUserPullRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPullRequestsResponse", () => [{
      no: 1,
      name: "pull_requests",
      kind: "message",
      T: UserPullRequest,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "has_git_connection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "current_user_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PullRequestLabel
     */
    const PullRequestLabel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestLabel", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "is_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UserPullRequest
     */
    const UserPullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserPullRequest", () => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repository",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "labels",
      kind: "message",
      T: PullRequestLabel,
      repeated: true
    }, {
      no: 12,
      name: "head_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "base_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "comments",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 15,
      name: "review_comments",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 16,
      name: "merged_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "closed_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "description_raw",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 19,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetUserReviewRequestsRequest
     */
    const GetUserReviewRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserReviewRequestsRequest", () => [{
      no: 1,
      name: "repository_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "git_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "state_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserReviewRequestsResponse
     */
    const GetUserReviewRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserReviewRequestsResponse", () => [{
      no: 1,
      name: "pull_requests",
      kind: "message",
      T: UserPullRequest,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "has_git_connection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "current_user_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotUserSettingsRequest
     */
    const GetBugbotUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotUserSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotUserSettingsResponse
     */
    const GetBugbotUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotUserSettingsResponse", () => [{
      no: 1,
      name: "manual_trigger_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "run_only_once",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "suppress_no_bugs_comments",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "enable_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "is_pr_summary_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "bugbot_autofix_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotAutofixMode)
    }, {
      no: 7,
      name: "enable_vm_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "fail_github_action_on_bugbot_findings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "bugbot_autofix_severity_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "installation_default_enable_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "installation_default_is_pr_summary_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "installation_default_bugbot_autofix_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotAutofixMode)
    }, {
      no: 13,
      name: "installation_default_bugbot_autofix_severity_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "is_incremental_review_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "team_default_is_incremental_review_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "is_pr_risk_score_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "installation_default_is_pr_risk_score_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugbotUserSettingsRequest
     */
    const UpdateBugbotUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugbotUserSettingsRequest", () => [{
      no: 1,
      name: "manual_trigger_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "run_only_once",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "suppress_no_bugs_comments",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "enable_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "is_pr_summary_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "bugbot_autofix_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotAutofixMode)
    }, {
      no: 7,
      name: "enable_vm_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "fail_github_action_on_bugbot_findings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "bugbot_autofix_severity_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "is_incremental_review_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "is_pr_risk_score_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugbotUserSettingsResponse
     */
    const UpdateBugbotUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugbotUserSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetFullSelfDrivingUserSettingsRequest
     */
    const GetFullSelfDrivingUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingUserSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.GetFullSelfDrivingUserSettingsResponse
     */
    const GetFullSelfDrivingUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingUserSettingsResponse", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode)
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingUserSettingsRequest
     */
    const UpdateFullSelfDrivingUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingUserSettingsRequest", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode),
      opt: true
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingUserSettingsResponse
     */
    const UpdateFullSelfDrivingUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingUserSettingsResponse", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode)
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FullSelfDrivingRepoSetting
     */
    const FullSelfDrivingRepoSetting = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullSelfDrivingRepoSetting", () => [{
      no: 1,
      name: "scm_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProtectedGitProvider)
    }, {
      no: 2,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingRepoSettingsRequest
     */
    const ListFullSelfDrivingRepoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingRepoSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingRepoSettingsResponse
     */
    const ListFullSelfDrivingRepoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingRepoSettingsResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: FullSelfDrivingRepoSetting,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetFullSelfDrivingRepoEnabledRequest
     */
    const SetFullSelfDrivingRepoEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingRepoEnabledRequest", () => [{
      no: 1,
      name: "scm_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProtectedGitProvider)
    }, {
      no: 2,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetFullSelfDrivingRepoEnabledResponse
     */
    const SetFullSelfDrivingRepoEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingRepoEnabledResponse", () => [{
      no: 1,
      name: "repo",
      kind: "message",
      T: FullSelfDrivingRepoSetting
    }]);

    /**
     * @generated from message aiserver.v1.FullSelfDrivingTeamSettings
     */
    const FullSelfDrivingTeamSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullSelfDrivingTeamSettings", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "default_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode)
    }, {
      no: 3,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetFullSelfDrivingTeamSettingsRequest
     */
    const GetFullSelfDrivingTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetFullSelfDrivingTeamSettingsResponse
     */
    const GetFullSelfDrivingTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFullSelfDrivingTeamSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: FullSelfDrivingTeamSettings
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingTeamSettingsRequest
     */
    const UpdateFullSelfDrivingTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "default_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode),
      opt: true
    }, {
      no: 3,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingTeamSettingsResponse
     */
    const UpdateFullSelfDrivingTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingTeamSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: FullSelfDrivingTeamSettings
    }]);

    /**
     * @generated from message aiserver.v1.FullSelfDrivingTeamRepoSetting
     */
    const FullSelfDrivingTeamRepoSetting = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullSelfDrivingTeamRepoSetting", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "scm_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProtectedGitProvider)
    }, {
      no: 3,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingTeamRepoSettingsRequest
     */
    const ListFullSelfDrivingTeamRepoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamRepoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingTeamRepoSettingsResponse
     */
    const ListFullSelfDrivingTeamRepoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamRepoSettingsResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: FullSelfDrivingTeamRepoSetting,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetFullSelfDrivingTeamRepoEnabledRequest
     */
    const SetFullSelfDrivingTeamRepoEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingTeamRepoEnabledRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "scm_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProtectedGitProvider)
    }, {
      no: 3,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetFullSelfDrivingTeamRepoEnabledResponse
     */
    const SetFullSelfDrivingTeamRepoEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetFullSelfDrivingTeamRepoEnabledResponse", () => [{
      no: 1,
      name: "repo",
      kind: "message",
      T: FullSelfDrivingTeamRepoSetting
    }]);