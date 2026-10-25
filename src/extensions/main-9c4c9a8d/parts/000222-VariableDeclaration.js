const DeleteProtectedGitScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteProtectedGitScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "scope_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteProtectedGitScopeResponse
     */
    const DeleteProtectedGitScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteProtectedGitScopeResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamAdminSettingsRequest
     */
    const GetTeamAdminSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAdminSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamOriginDisabledRequest
     */
    const GetTeamOriginDisabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamOriginDisabledRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamOriginDisabledResponse
     */
    const GetTeamOriginDisabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamOriginDisabledResponse", () => [{
      no: 1,
      name: "origin_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AdminCommandDenylist
     */
    const AdminCommandDenylist = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminCommandDenylist", () => [{
      no: 1,
      name: "rules",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AutoRunControls
     */
    const AutoRunControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoRunControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "allowed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "blocked",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "disable_mcp_auto_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "delete_file_protection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "enable_run_everything",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "mcp_tool_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "sandboxing_controls",
      kind: "message",
      T: AutoRunSandboxingControls
    }, {
      no: 9,
      name: "browser_protection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "enable_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "enable_allowlist_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "admin_command_denylist",
      kind: "message",
      T: AdminCommandDenylist
    }, {
      no: 13,
      name: "admin_command_denylist_replaces_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AutoReviewInstructions
     */
    const AutoReviewInstructions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoReviewInstructions", () => [{
      no: 1,
      name: "allow_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "block_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CursorIgnoreControls
     */
    const CursorIgnoreControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorIgnoreControls", () => [{
      no: 1,
      name: "hierarchical_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "ignore_symlinks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AllowedMCPServer
     */
    const AllowedMCPServer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AllowedMCPServer", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "network_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "tool_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "network_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "tool_allowlist_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "builtin_server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "is_derived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AllowedMCPConfiguration
     */
    const AllowedMCPConfiguration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AllowedMCPConfiguration", () => [{
      no: 1,
      name: "disable_all",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "allowed_mcp_servers",
      kind: "message",
      T: AllowedMCPServer,
      repeated: true
    }, {
      no: 3,
      name: "require_mcp_servers_in_team_network_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "allow_user_override_mcp_servers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "denied_mcp_servers",
      kind: "message",
      T: AllowedMCPServer,
      repeated: true
    }, {
      no: 11,
      name: "enable_cursor_cloud_mcp",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "builtin_mcp_servers",
      kind: "message",
      T: AllowedMCPServer,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.FirstPartyPluginConfiguration
     */
    const FirstPartyPluginConfiguration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FirstPartyPluginConfiguration", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FirstPartyPluginMode)
    }, {
      no: 2,
      name: "allowed_plugin_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PullRequestPreferences
     */
    const PullRequestPreferences = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestPreferences", () => [{
      no: 1,
      name: "pr_review_open_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrReviewOpenDestinationMode)
    }]);

    /**
     * @generated from message aiserver.v1.GetRepoSourcePreferenceRequest
     */
    const GetRepoSourcePreferenceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetRepoSourcePreferenceResponse
     */
    const GetRepoSourcePreferenceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRepoSourcePreferenceResponse", () => [{
      no: 1,
      name: "user_preference",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreferredRepoSourceMode)
    }, {
      no: 2,
      name: "team_preference",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreferredRepoSourceMode)
    }, {
      no: 3,
      name: "effective_preference",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreferredRepoSourceMode)
    }, {
      no: 4,
      name: "can_configure",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "origin_repos_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserRepoSourcePreferenceRequest
     */
    const UpdateUserRepoSourcePreferenceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "preference",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreferredRepoSourceMode)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserRepoSourcePreferenceResponse
     */
    const UpdateUserRepoSourcePreferenceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamRepoSourcePreferenceRequest
     */
    const UpdateTeamRepoSourcePreferenceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "preference",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreferredRepoSourceMode)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamRepoSourcePreferenceResponse
     */
    const UpdateTeamRepoSourcePreferenceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceResponse", []);

    /**
     * @generated from message aiserver.v1.ResolvePrCreationForgeRequest
     */
    const ResolvePrCreationForgeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolvePrCreationForgeRequest", () => [{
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
     * @generated from message aiserver.v1.ResolvePrCreationForgeResponse
     */
    const ResolvePrCreationForgeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolvePrCreationForgeResponse", () => [{
      no: 1,
      name: "forge",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResolvePrCreationForgeResponse_PrCreationForge)
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "switched",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.ResolvePrCreationForgeResponse.PrCreationForge
     */
    const ResolvePrCreationForgeResponse_PrCreationForge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ResolvePrCreationForgeResponse.PrCreationForge", [{
      no: 0,
      name: "PR_CREATION_FORGE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PR_CREATION_FORGE_GITHUB",
      localName: "GITHUB"
    }, {
      no: 2,
      name: "PR_CREATION_FORGE_ORIGIN",
      localName: "ORIGIN"
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundAgentSettings
     */
    const BackgroundAgentSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundAgentSettings", () => [{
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
      name: "team_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "auto_create_pr",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AutoCreatePrMode)
    }, {
      no: 5,
      name: "pr_review_open_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrReviewOpenDestinationMode)
    }, {
      no: 6,
      name: "require_private_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "github_artifact_posting",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GithubArtifactPostingMode)
    }, {
      no: 8,
      name: "team_followup_enabled_v2",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamFollowupEnabledMode),
      opt: true
    }, {
      no: 9,
      name: "enable_long_running_agent_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "egress_protection_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentEgressProtectionMode)
    }, {
      no: 11,
      name: "lock_egress_protection_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "enable_cloud_agent_testing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "restrict_team_secrets_to_admins",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "enable_automations",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "allow_vm_sharing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "allow_private_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "public_artifact_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PublicArtifactSharingMode),
      opt: true
    }, {
      no: 18,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "data_retention",
      kind: "message",
      T: DataRetentionPolicy
    }, {
      no: 20,
      name: "restrict_team_environment_writes_to_admins",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "allow_remote_control",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "allow_private_worker_github_token_mint",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "allow_private_worker_secret_sync",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "disable_cloud_agents_in_sand",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "automation_default_visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AutomationDefaultVisibility),
      opt: true
    }, {
      no: 26,
      name: "auto_allow_project_placements",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Tagged-union retention policy. The `kind` oneof is the source of truth:
     * `indefinite` keeps data forever, `limited` deletes after `hours`. An unset
     * oneof on the wire is treated as indefinite by callers.
     *
     * @generated from message aiserver.v1.DataRetentionPolicy
     */
    const DataRetentionPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DataRetentionPolicy", () => [{
      no: 1,
      name: "indefinite",
      kind: "message",
      T: DataRetentionPolicy_Indefinite,
      oneof: "kind"
    }, {
      no: 2,
      name: "limited",
      kind: "message",
      T: DataRetentionPolicy_Limited,
      oneof: "kind"
    }]);

    /**
     * @generated from message aiserver.v1.DataRetentionPolicy.Indefinite
     */
    const DataRetentionPolicy_Indefinite = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DataRetentionPolicy.Indefinite", [], {
      localName: "DataRetentionPolicy_Indefinite"
    });

    /**
     * @generated from message aiserver.v1.DataRetentionPolicy.Limited
     */
    const DataRetentionPolicy_Limited = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DataRetentionPolicy.Limited", () => [{
      no: 1,
      name: "hours",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }], {
      localName: "DataRetentionPolicy_Limited"
    });

    /**
     * @generated from message aiserver.v1.CliSettings
     */
    const CliSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CliSettings", () => [{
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
      name: "disable_headless",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.BrowserAccessControl
     */
    const BrowserAccessControl = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserAccessControl", () => [{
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
    }]);

    /**
     * @generated from message aiserver.v1.BrowserSettings
     */
    const BrowserSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserSettings", () => [{
      no: 1,
      name: "access_control",
      kind: "message",
      T: BrowserAccessControl
    }]);

    /**
     * @generated from message aiserver.v1.MCPControls
     */
    const MCPControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "allowed_tools",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AutoRunSandboxingControls
     */
    const AutoRunSandboxingControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoRunSandboxingControls", () => [{
      no: 1,
      name: "sandboxing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandboxingMode)
    }, {
      no: 2,
      name: "sandbox_networking",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(NetworkingMode)
    }, {
      no: 3,
      name: "sandbox_git",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GitMode)
    }, {
      no: 4,
      name: "sandbox_read_boundary",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandboxReadBoundaryMode)
    }, {
      no: 5,
      name: "sandbox_read_allowlist_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "allow_user_override_sandbox_read_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PromptDeeplinkControls
     * @deprecated
     */
    const PromptDeeplinkControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PromptDeeplinkControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CommandDeeplinkControls
     * @deprecated
     */
    const CommandDeeplinkControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommandDeeplinkControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeeplinkControls
     */
    const DeeplinkControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeeplinkControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "allow_public_deeplinks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GithubIntegrationSettings
     */
    const GithubIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GithubIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GitlabIntegrationSettings
     */
    const GitlabIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GitlabIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.BitbucketIntegrationSettings
     */
    const BitbucketIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BitbucketIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SlackIntegrationSettings
     */
    const SlackIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlackIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.LinearIntegrationSettings
     */
    const LinearIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.JiraIntegrationSettings
     */
    const JiraIntegrationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JiraIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.WorkspaceTrustControls
     */
    const WorkspaceTrustControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkspaceTrustControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SharedConversationSettings
     */
    const SharedConversationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedConversationSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "allowed_visibilities",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SharedConversationVisibility),
      repeated: true
    }, {
      no: 3,
      name: "allow_public_indexing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SharedCanvasSettings
     */
    const SharedCanvasSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedCanvasSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Team admin control for member profile visibility on cursor.com/@handle.
     *
     * `policy` is the 3-way control capping how visible a team member's profile can
     * be (default TEAM when unset):
     *   - "PRIVATE":  members' profiles are owner-only (hidden from teammates and
     *                 the public web).
     *   - "TEAM": members' profiles are visible to the owner's active teammates
     *                 but not the public web (the default).
     *   - "PUBLIC":   members may make their profile public.
     *
     * `public_visibility_allowed` is the legacy boolean, retained for back-compat
     * and kept equal to (policy == "PUBLIC"). New clients should read/write
     * `policy`; if only the boolean is sent, true maps to "PUBLIC" and false to
     * "TEAM".
     *
     * @generated from message aiserver.v1.PublicProfileSettings
     */
    const PublicProfileSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileSettings", () => [{
      no: 1,
      name: "public_visibility_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "policy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Cursor Blame settings for team admin configuration
     *
     * @generated from message aiserver.v1.CursorBlameSettings
     */
    const CursorBlameSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorBlameSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Team admin control for the Projects feature. Default is enabled; an
     * explicit false hides Projects the same way glass_projects_enabled does.
     *
     * `enabled` is optional so proto3 JSON keeps an explicit false. A plain
     * bool would be omitted as the proto3 default, and clients that fail-open
     * on a missing field would keep showing Projects after an admin turned it
     * off. Unset still means on.
     *
     * @generated from message aiserver.v1.ProjectsSettings
     */
    const ProjectsSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectsSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team ceiling for private skills sync: whether members may move their
     * `~/.cursor/skills` into their Agent Store.
     *
     * A CEILING, NOT A DEFAULT. `allowed = false` hard-disables sync for every
     * member and no member may opt back in; `allowed = true` only permits members
     * to decide for themselves, and each one may still opt out.
     *
     * Deliberately a message rather than a bare `optional bool`. Message presence
     * is what distinguishes "this backend has no opinion" from "an admin set
     * this", and that distinction has to survive decoding: an `optional bool`
     * omitted by an older backend is easy to confuse with an explicit `false`
     * once it has been through a client's own state, and reading a ceiling as
     * closed when nobody closed it would turn the feature off for a whole team.
     *
     * @generated from message aiserver.v1.UserAgentStoreSkillsSyncSettings
     */
    const UserAgentStoreSkillsSyncSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserAgentStoreSkillsSyncSettings", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsRequest
     */
    const GetEffectiveUserAgentStoreSkillsSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsRequest", []);

    /**
     * The per-user answer, with the team ceiling and legacy privacy mode already
     * folded in.
     *
     * DOES NOT INCLUDE THE `private_skills_user_store` ROLLOUT GATE. That gate is
     * available to clients directly, so every caller ANDs it in itself rather than
     * waiting on this round trip. It matters: the stored column defaults to true,
     * so a user the backfill has not reached yet reports `enabled = true` here and
     * the gate is the only thing holding the feature back.
     *
     * @generated from message aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsResponse
     */
    const GetEffectiveUserAgentStoreSkillsSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "disabled_by_team_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "disabled_by_privacy_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserAgentStoreSkillsSettingsRequest
     */
    const UpdateUserAgentStoreSkillsSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsRequest", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Empty on purpose. The caller re-reads
     * `GetEffectiveUserAgentStoreSkillsSettings` afterwards, because the value it
     * has to render is the effective one and not the boolean it just sent.
     *
     * @generated from message aiserver.v1.UpdateUserAgentStoreSkillsSettingsResponse
     */
    const UpdateUserAgentStoreSkillsSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsResponse", []);

    /**
     * Extension signing settings for verifying extension signatures from OpenVSX
     *
     * @generated from message aiserver.v1.ExtensionSigningSettings
     */
    const ExtensionSigningSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExtensionSigningSettings", () => [{
      no: 1,
      name: "verification_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Marketplace install cooldown settings.
     *
     * When > 0, the IDE defers installing or updating an extension to a
     * Marketplace version until that version has been published for at
     * least this many hours. Buffers users against compromised or
     * accidentally-published versions: the cost is delayed access to
     * brand-new releases for everyone on the team, the win is a smaller
     * exposure window when a publisher account gets popped.
     *
     * @generated from message aiserver.v1.ExtensionInstallCooldownSettings
     */
    const ExtensionInstallCooldownSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExtensionInstallCooldownSettings", () => [{
      no: 1,
      name: "cooldown_hours",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Attribution settings for commit/PR attribution behavior in IDE
     *
     * @generated from message aiserver.v1.AttributionControls
     */
    const AttributionControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttributionControls", () => [{
      no: 1,
      name: "disable_attribution",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TeamAdminModelRef
     */
    const TeamAdminModelRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamAdminModelRef", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: TeamAdminModelRef_ModelParameterValue,
      repeated: true
    }]);