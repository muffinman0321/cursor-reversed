const GetScmConnectionStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusRequest", () => [{
      no: 1,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "user_scoped",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetScmConnectionStatusResponse
     */
    const GetScmConnectionStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusResponse", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "granted_installation_owners",
      kind: "message",
      T: GetScmConnectionStatusResponse_GrantedInstallationOwner,
      repeated: true
    }, {
      no: 3,
      name: "connected_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetScmConnectionStatusResponse.GrantedInstallationOwner
     */
    const GetScmConnectionStatusResponse_GrantedInstallationOwner = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusResponse.GrantedInstallationOwner", () => [{
      no: 1,
      name: "owner_team_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "owner_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetScmConnectionStatusResponse_GrantedInstallationOwner"
    });

    /**
     * @generated from message aiserver.v1.GetScmConnectionStatusesRequest
     */
    const GetScmConnectionStatusesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusesRequest", () => [{
      no: 1,
      name: "ghe_applications",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetScmConnectionStatusesResponse
     */
    const GetScmConnectionStatusesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusesResponse", () => [{
      no: 1,
      name: "statuses",
      kind: "message",
      T: GetScmConnectionStatusesResponse_Status,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetScmConnectionStatusesResponse.Status
     */
    const GetScmConnectionStatusesResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScmConnectionStatusesResponse.Status", () => [{
      no: 1,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "connected_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GetScmConnectionStatusesResponse_Status"
    });

    /**
     * Whether the caller's GitHub connection can reach one github.com repository:
     * the same verdict a cloud-agent launch on it would reach (the App covers the
     * repo and the user's token can see it).
     *
     * @generated from message aiserver.v1.GetGithubRepoAccessStatusRequest
     */
    const GetGithubRepoAccessStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubRepoAccessStatusRequest", () => [{
      no: 1,
      name: "repo_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubRepoAccessStatusResponse
     */
    const GetGithubRepoAccessStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubRepoAccessStatusResponse", () => [{
      no: 1,
      name: "granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Which Bugbot Autofix delivery shapes actually work for an installation's SCM
     * provider. Mirrors the backend matrix in
     * `bugbot/github/autofixProviderCapabilities.ts`, which is also what enforces
     * them at review time; sending it keeps the dashboard from offering a mode
     * whose fix would never reach the PR author.
     *
     * @generated from message aiserver.v1.BugbotAutofixCapabilities
     */
    const BugbotAutofixCapabilities = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotAutofixCapabilities", () => [{
      no: 1,
      name: "direct_push",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "side_branch_delivery",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Which shared Bugbot settings the review path actually reads for an
     * installation's SCM provider. Mirrors the backend matrix in
     * `bugbot/github/bugbotSettingsCapabilities.ts`. A false cell means the
     * dashboard should omit that control, because toggling it would change
     * nothing.
     *
     * @generated from message aiserver.v1.BugbotSettingsCapabilities
     */
    const BugbotSettingsCapabilities = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotSettingsCapabilities", () => [{
      no: 1,
      name: "auto_enable_new_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "learned_rules",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * A link the customer's administrator can open to perform the required setup
     * step. Absent when no safe link exists; the description stands alone.
     *
     * @generated from message aiserver.v1.BugbotSetupAction
     */
    const BugbotSetupAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotSetupAction", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A persisted setup step an administrator must finish before Bugbot can
     * deliver for this installation's organization. Presence is the signal:
     * unset means no known action (older server, other provider, healthy
     * organization, or a failed read). The server renders all copy, so the list
     * badge, the detail banner, and the enable-refusal toast cannot drift.
     *
     * @generated from message aiserver.v1.BugbotSetupActionRequired
     */
    const BugbotSetupActionRequired = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotSetupActionRequired", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "action",
      kind: "message",
      T: BugbotSetupAction,
      opt: true
    }, {
      no: 4,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubInstallationsResponse
     */
    const GetGithubInstallationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationsResponse", () => [{
      no: 1,
      name: "installations",
      kind: "message",
      T: GetGithubInstallationsResponse_Installation,
      repeated: true
    }, {
      no: 2,
      name: "github_connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "team_has_bugbot_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "github_usernames",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "ghe_hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "ghe_app_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "sso_required_orgs",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }, {
      no: 8,
      name: "sso_required_org_display_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "github_app_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "repo_picker_search_debounce_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "reconnect_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "ghe_app_html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubInstallationsResponse.Repository
     */
    const GetGithubInstallationsResponse_Repository = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationsResponse.Repository", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "settings",
      kind: "message",
      T: RepoSettings
    }, {
      no: 7,
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "bugbot_enabled_by_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetGithubInstallationsResponse_Repository"
    });

    /**
     * @generated from message aiserver.v1.GetGithubInstallationsResponse.Installation
     */
    const GetGithubInstallationsResponse_Installation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationsResponse.Installation", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repos",
      kind: "message",
      T: GetGithubInstallationsResponse_Repository,
      repeated: true
    }, {
      no: 3,
      name: "settings",
      kind: "message",
      T: InstallationSettings
    }, {
      no: 4,
      name: "can_modify",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "has_more_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "access_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "needs_team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "can_modify_installation_settings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "account_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "autofix_capabilities",
      kind: "message",
      T: BugbotAutofixCapabilities,
      opt: true
    }, {
      no: 13,
      name: "team_owned",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "settings_capabilities",
      kind: "message",
      T: BugbotSettingsCapabilities,
      opt: true
    }, {
      no: 15,
      name: "azure_devops_managed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "setup_action_required",
      kind: "message",
      T: BugbotSetupActionRequired,
      opt: true
    }, {
      no: 17,
      name: "can_share_with_other_teams",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "owner_team_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 19,
      name: "owner_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetGithubInstallationsResponse_Installation"
    });

    /**
     * @generated from message aiserver.v1.GetGithubInstallationTenantGrantsRequest
     */
    const GetGithubInstallationTenantGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationTenantGrantsRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubInstallationTenantGrantsResponse
     */
    const GetGithubInstallationTenantGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationTenantGrantsResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: GetGithubInstallationTenantGrantsResponse_Team,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubInstallationTenantGrantsResponse.Team
     */
    const GetGithubInstallationTenantGrantsResponse_Team = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationTenantGrantsResponse.Team", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "stale",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GetGithubInstallationTenantGrantsResponse_Team"
    });

    /**
     * @generated from message aiserver.v1.GrantGithubInstallationTenantRequest
     */
    const GrantGithubInstallationTenantRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrantGithubInstallationTenantRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "target_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GrantGithubInstallationTenantResponse
     */
    const GrantGithubInstallationTenantResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrantGithubInstallationTenantResponse", []);

    /**
     * @generated from message aiserver.v1.RevokeGithubInstallationTenantRequest
     */
    const RevokeGithubInstallationTenantRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeGithubInstallationTenantRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "target_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeGithubInstallationTenantResponse
     */
    const RevokeGithubInstallationTenantResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeGithubInstallationTenantResponse", () => [{
      no: 1,
      name: "revoked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotSuggestedReposRequest
     */
    const GetBugbotSuggestedReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotSuggestedReposRequest", () => [{
      no: 1,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotSuggestedReposResponse
     */
    const GetBugbotSuggestedReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotSuggestedReposResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: GetBugbotSuggestedReposResponse_SuggestedRepo,
      repeated: true
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotSuggestedReposResponse.SuggestedRepo
     */
    const GetBugbotSuggestedReposResponse_SuggestedRepo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotSuggestedReposResponse.SuggestedRepo", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "pr_count_last_week",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "GetBugbotSuggestedReposResponse_SuggestedRepo"
    });

    /**
     * @generated from message aiserver.v1.InstallationSettings
     */
    const InstallationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InstallationSettings", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "allowlist_config",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AllowlistConfig)
    }, {
      no: 3,
      name: "run_only_once",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "suppress_no_bugs_comments",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "disable_inline_reviews",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "auto_enable_new_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "is_pr_summary_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "pr_summary_use_comment",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "is_learning_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "bugbot_autofix_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotAutofixMode)
    }, {
      no: 11,
      name: "enable_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "fail_github_action_on_bugbot_findings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "bugbot_autofix_severity_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "is_pr_risk_score_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RepoSettings
     */
    const RepoSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoSettings", () => [{
      no: 1,
      name: "bug_bot_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "bug_bot_manual_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "bug_bot_learning_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "bug_bot_learning_inherit_installation_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Identify a repo via installation + node id.
     *
     * @generated from message aiserver.v1.RepoIdentifier
     */
    const RepoIdentifier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoIdentifier", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGithubRepoSettingsRequest
     */
    const UpdateGithubRepoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubRepoSettingsRequest", () => [{
      no: 1,
      name: "repo",
      kind: "message",
      T: RepoIdentifier
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: RepoSettings
    }, {
      no: 3,
      name: "skip_write_access_check",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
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
     * @generated from message aiserver.v1.UpdateGithubRepoSettingsResponse
     */
    const UpdateGithubRepoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubRepoSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateGithubInstallationSettingsRequest
     */
    const UpdateGithubInstallationSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubInstallationSettingsRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "settings",
      kind: "message",
      T: InstallationSettings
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
     * @generated from message aiserver.v1.UpdateGithubInstallationSettingsResponse
     */
    const UpdateGithubInstallationSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubInstallationSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateGithubInstallationTeamScopeRequest
     */
    const UpdateGithubInstallationTeamScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubInstallationTeamScopeRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGithubInstallationTeamScopeResponse
     */
    const UpdateGithubInstallationTeamScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGithubInstallationTeamScopeResponse", []);

    /**
     * @generated from message aiserver.v1.StartBugbotBackfillLearningRequest
     */
    const StartBugbotBackfillLearningRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBugbotBackfillLearningRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "skip_write_access_check",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartBugbotBackfillLearningResponse
     */
    const StartBugbotBackfillLearningResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBugbotBackfillLearningResponse", []);

    /**
     * @generated from message aiserver.v1.GetBugbotBackfillStatusRequest
     */
    const GetBugbotBackfillStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotBackfillStatusRequest", () => [{
      no: 1,
      name: "workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotBackfillStatusResponse
     */
    const GetBugbotBackfillStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotBackfillStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotBackfillStatus)
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "rules_generated",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateAllGithubRepoSettingsRequest
     */
    const UpdateAllGithubRepoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateAllGithubRepoSettingsRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "bug_bot_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "include_all_team_owned_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateAllGithubRepoSettingsFailure
     */
    const UpdateAllGithubRepoSettingsFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateAllGithubRepoSettingsFailure", () => [{
      no: 1,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UpdateAllGithubRepoSettingsFailure_Reason)
    }]);

    /**
     * @generated from enum aiserver.v1.UpdateAllGithubRepoSettingsFailure.Reason
     */
    const UpdateAllGithubRepoSettingsFailure_Reason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UpdateAllGithubRepoSettingsFailure.Reason", [{
      no: 0,
      name: "REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REASON_INTERNAL",
      localName: "INTERNAL"
    }, {
      no: 2,
      name: "REASON_BITBUCKET_WORKSPACE_UNLINKED",
      localName: "BITBUCKET_WORKSPACE_UNLINKED"
    }, {
      no: 3,
      name: "REASON_BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM",
      localName: "BITBUCKET_WORKSPACE_LINKED_TO_OTHER_TEAM"
    }, {
      no: 4,
      name: "REASON_BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE",
      localName: "BITBUCKET_WORKSPACE_CONNECTION_UNVERIFIABLE"
    }, {
      no: 5,
      name: "REASON_BUGBOT_ENABLED_BY_OTHER_TEAM",
      localName: "BUGBOT_ENABLED_BY_OTHER_TEAM"
    }]);

    /**
     * @generated from message aiserver.v1.UpdateAllGithubRepoSettingsResponse
     */
    const UpdateAllGithubRepoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateAllGithubRepoSettingsResponse", () => [{
      no: 1,
      name: "updated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "async_operation_started",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "async_operation_already_in_progress",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "failed_repo_node_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "failures",
      kind: "message",
      T: UpdateAllGithubRepoSettingsFailure,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSelfGithubAllowlistRequest
     */
    const UpdateSelfGithubAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSelfGithubAllowlistRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "operation",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UpdateSelfGithubAllowlistRequest_Operation)
    }, {
      no: 4,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.UpdateSelfGithubAllowlistRequest.Operation
     */
    const UpdateSelfGithubAllowlistRequest_Operation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UpdateSelfGithubAllowlistRequest.Operation", [{
      no: 0,
      name: "OPERATION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OPERATION_ADD",
      localName: "ADD"
    }, {
      no: 2,
      name: "OPERATION_REMOVE",
      localName: "REMOVE"
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSelfGithubAllowlistResponse
     */
    const UpdateSelfGithubAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSelfGithubAllowlistResponse", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetInstallationReposRequest
     */
    const GetInstallationReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetInstallationReposRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "start_page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "include_all_team_owned_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetInstallationReposResponse
     */
    const GetInstallationReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetInstallationReposResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: GetGithubInstallationsResponse_Repository,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "access_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchAllInstallationReposRequest
     */
    const FetchAllInstallationReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchAllInstallationReposRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "include_all_team_owned_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchAllInstallationReposResponse
     */
    const FetchAllInstallationReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchAllInstallationReposResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: GetGithubInstallationsResponse_Repository,
      repeated: true
    }, {
      no: 2,
      name: "access_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "has_more_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);