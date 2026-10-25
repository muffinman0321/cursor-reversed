const UnpublishPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnpublishPluginResponse", () => [{
      no: 1,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Parse a GitHub repository to extract plugin component metadata
     *
     * @generated from message aiserver.v1.ParseGitHubRepoForPluginRequest
     */
    const ParseGitHubRepoForPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParseGitHubRepoForPluginRequest", () => [{
      no: 1,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "enforce_auth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Per-plugin data when parsing a multi-plugin repository
     *
     * @generated from message aiserver.v1.ParsedPluginEntry
     */
    const ParsedPluginEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParsedPluginEntry", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "skills",
      kind: "message",
      T: SkillDescriptor,
      repeated: true
    }, {
      no: 6,
      name: "subagents",
      kind: "message",
      T: SubagentDescriptor,
      repeated: true
    }, {
      no: 7,
      name: "hooks",
      kind: "message",
      T: HookDescriptor,
      repeated: true
    }, {
      no: 8,
      name: "rules",
      kind: "message",
      T: RuleDescriptor,
      repeated: true
    }, {
      no: 9,
      name: "mcp_servers",
      kind: "message",
      T: McpDescriptor,
      repeated: true
    }, {
      no: 10,
      name: "commands",
      kind: "message",
      T: CommandDescriptor,
      repeated: true
    }, {
      no: 11,
      name: "logo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 13,
      name: "source_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "source_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "parse_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "min_client_versions",
      kind: "message",
      T: PluginMinClientVersions,
      opt: true
    }]);

    /**
     * Response with all plugins from a repository (multi-plugin support)
     *
     * @generated from message aiserver.v1.ParseGitHubRepoForPluginsResponse
     */
    const ParseGitHubRepoForPluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParseGitHubRepoForPluginsResponse", () => [{
      no: 1,
      name: "marketplace_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "marketplace_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "default_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repository_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "plugins",
      kind: "message",
      T: ParsedPluginEntry,
      repeated: true
    }, {
      no: 6,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ParsePluginPublisherRepoInternalRequest
     */
    const ParsePluginPublisherRepoInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParsePluginPublisherRepoInternalRequest", () => [{
      no: 1,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "release_asset",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ParsePluginPublisherRepoInternalResponse
     */
    const ParsePluginPublisherRepoInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParsePluginPublisherRepoInternalResponse", () => [{
      no: 1,
      name: "parsed_repo",
      kind: "message",
      T: ParseGitHubRepoForPluginsResponse
    }, {
      no: 2,
      name: "release_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "release_asset",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Per-component diff within a plugin (e.g. added/removed skills)
     *
     * @generated from message aiserver.v1.ReindexComponentDiff
     */
    const ReindexComponentDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReindexComponentDiff", () => [{
      no: 1,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "added",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "removed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Per-plugin diff entry
     *
     * @generated from message aiserver.v1.ReindexPluginDiff
     */
    const ReindexPluginDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReindexPluginDiff", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "component_changes",
      kind: "message",
      T: ReindexComponentDiff,
      repeated: true
    }, {
      no: 5,
      name: "metadata_changes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReindexSummary
     */
    const ReindexSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReindexSummary", () => [{
      no: 1,
      name: "new_plugins",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "removed_plugins",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "updated_plugins",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "unchanged_plugins",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "total_new_components",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "total_removed_components",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.PreviewReindexPluginRepoResponse
     */
    const PreviewReindexPluginRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewReindexPluginRepoResponse", () => [{
      no: 1,
      name: "publisher_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "plugin_diffs",
      kind: "message",
      T: ReindexPluginDiff,
      repeated: true
    }, {
      no: 6,
      name: "summary",
      kind: "message",
      T: ReindexSummary
    }, {
      no: 7,
      name: "new_commit_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "conflicting_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PreviewReindexPluginRepoInternalRequest
     */
    const PreviewReindexPluginRepoInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewReindexPluginRepoInternalRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ApplyReindexPluginRepoInternalRequest
     */
    const ApplyReindexPluginRepoInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyReindexPluginRepoInternalRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "deprecate_removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ApplyReindexPluginRepoResponse
     */
    const ApplyReindexPluginRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyReindexPluginRepoResponse", () => [{
      no: 1,
      name: "created_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "updated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "deprecated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "created_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "updated_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "deprecated_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Staff repair of the Origin distribution pair on a team's default marketplace.
     * Both string fields are set together: Origin resolves every marketplace mirror
     * read and member publish by origin_repo_uuid, so a URL without a uuid denies
     * the whole team.
     *
     * @generated from message aiserver.v1.UpdateTeamMarketplaceOriginDistributionInternalRequest
     */
    const UpdateTeamMarketplaceOriginDistributionInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceOriginDistributionInternalRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "distribution_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "origin_repo_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "acknowledge_distribution_risk",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamMarketplaceOriginDistributionInternalResponse
     */
    const UpdateTeamMarketplaceOriginDistributionInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceOriginDistributionInternalResponse", () => [{
      no: 1,
      name: "changed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "distribution_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "origin_repo_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiEmailEligibilityInternalRequest
     */
    const GetXaiEmailEligibilityInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiEmailEligibilityInternalRequest", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiEmailEligibilityInternalResponse
     */
    const GetXaiEmailEligibilityInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiEmailEligibilityInternalResponse", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiEmailEligibilityResultKind)
    }, {
      no: 2,
      name: "account_exists",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "should_be_suggested",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "unification_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiEmailUnificationStatus)
    }, {
      no: 6,
      name: "is_linked_to_different_email",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.PreviewMigrateReindexPluginRepoInternalRequest
     */
    const PreviewMigrateReindexPluginRepoInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewMigrateReindexPluginRepoInternalRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "from_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "to_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PreviewMigrateReindexPluginRepoResponse
     */
    const PreviewMigrateReindexPluginRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewMigrateReindexPluginRepoResponse", () => [{
      no: 1,
      name: "publisher_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "from_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "to_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "plugin_diffs",
      kind: "message",
      T: ReindexPluginDiff,
      repeated: true
    }, {
      no: 8,
      name: "summary",
      kind: "message",
      T: ReindexSummary
    }, {
      no: 9,
      name: "conflicting_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "target_repo_name_conflicts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "deprecated_source_name_conflicts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "can_apply",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ApplyMigrateReindexPluginRepoInternalRequest
     */
    const ApplyMigrateReindexPluginRepoInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyMigrateReindexPluginRepoInternalRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "from_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "to_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "deprecate_removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ApplyMigrateReindexPluginRepoResponse
     */
    const ApplyMigrateReindexPluginRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyMigrateReindexPluginRepoResponse", () => [{
      no: 1,
      name: "migrated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "created_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "updated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "deprecated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "created_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "updated_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "deprecated_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "to_git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateSupportImpersonationSessionInternalRequest
     */
    const CreateSupportImpersonationSessionInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateSupportImpersonationSessionInternalRequest", () => [{
      no: 1,
      name: "target_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateSupportImpersonationSessionInternalResponse
     */
    const CreateSupportImpersonationSessionInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateSupportImpersonationSessionInternalResponse", () => [{
      no: 1,
      name: "redemption_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target_auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "redemption_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationMemberInternalRequest
     */
    const RemoveOrganizationMemberInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalRequest", () => [{
      no: 1,
      name: "organization_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationMemberInternalResponse
     */
    const RemoveOrganizationMemberInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * Submit plugin for approval (future)
     *
     * @generated from message aiserver.v1.SubmitPluginForApprovalRequest
     */
    const SubmitPluginForApprovalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitPluginForApprovalRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.SubmitPluginForApprovalResponse
     */
    const SubmitPluginForApprovalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitPluginForApprovalResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * Approve a plugin (admin only, future)
     *
     * @generated from message aiserver.v1.ApprovePluginRequest
     */
    const ApprovePluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApprovePluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ApprovePluginResponse
     */
    const ApprovePluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApprovePluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * Reject a plugin (admin only, future)
     *
     * @generated from message aiserver.v1.RejectPluginRequest
     */
    const RejectPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RejectPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RejectPluginResponse
     */
    const RejectPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RejectPluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * List user's plugin installations
     *
     * @generated from message aiserver.v1.ListUserPluginInstallsRequest
     */
    const ListUserPluginInstallsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserPluginInstallsRequest", () => [{
      no: 1,
      name: "use_replica",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListUserPluginInstallsResponse
     */
    const ListUserPluginInstallsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserPluginInstallsResponse", () => [{
      no: 1,
      name: "installs",
      kind: "message",
      T: UserPluginInstall,
      repeated: true
    }]);

    /**
     * Install a plugin for the current user
     *
     * @generated from message aiserver.v1.InstallUserPluginRequest
     */
    const InstallUserPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InstallUserPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }]);

    /**
     * @generated from message aiserver.v1.InstallUserPluginResponse
     */
    const InstallUserPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InstallUserPluginResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: UserPluginInstall
    }]);

    /**
     * Update user's plugin installation
     *
     * @generated from message aiserver.v1.UpdateUserPluginInstallRequest
     */
    const UpdateUserPluginInstallRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserPluginInstallRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "is_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserPluginInstallResponse
     */
    const UpdateUserPluginInstallResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserPluginInstallResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: UserPluginInstall
    }]);

    /**
     * Uninstall a plugin for the current user
     *
     * @generated from message aiserver.v1.UninstallUserPluginRequest
     */
    const UninstallUserPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UninstallUserPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UninstallUserPluginResponse
     */
    const UninstallUserPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UninstallUserPluginResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TeamPluginPopularityCount
     */
    const TeamPluginPopularityCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamPluginPopularityCount", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "member_install_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPluginPopularityRequest
     */
    const GetTeamPluginPopularityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPluginPopularityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "use_replica",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPluginPopularityResponse
     */
    const GetTeamPluginPopularityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPluginPopularityResponse", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: TeamPluginPopularityCount,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPluginPrimitiveUsageRequest
     */
    const GetTeamPluginPrimitiveUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "primitive_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PluginPrimitiveType)
    }, {
      no: 3,
      name: "interval",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PluginPrimitiveUsageInterval)
    }, {
      no: 4,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "page_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamPluginPrimitiveUsageRow
     */
    const TeamPluginPrimitiveUsageRow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamPluginPrimitiveUsageRow", () => [{
      no: 1,
      name: "primitive_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "primitive_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PluginPrimitiveType)
    }, {
      no: 4,
      name: "usage_count",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 5,
      name: "human_usage_count",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 6,
      name: "agent_usage_count",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPluginPrimitiveUsageResponse
     */
    const GetTeamPluginPrimitiveUsageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: TeamPluginPrimitiveUsageRow,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "page_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamAvailableMarketplacePluginsRequest
     */
    const ListTeamAvailableMarketplacePluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "sort_by_team_popularity",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "offset",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamAvailableMarketplacePluginsResponse
     */
    const ListTeamAvailableMarketplacePluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: Plugin,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPinnedMarketplacePluginsRequest
     */
    const GetTeamPinnedMarketplacePluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPinnedMarketplacePluginsResponse
     */
    const GetTeamPinnedMarketplacePluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: Plugin,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamPinnedMarketplacePluginsRequest
     */
    const UpdateTeamPinnedMarketplacePluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "plugin_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamPinnedMarketplacePluginsResponse
     */
    const UpdateTeamPinnedMarketplacePluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: Plugin,
      repeated: true
    }]);