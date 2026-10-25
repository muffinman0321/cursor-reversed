const InstallTeamPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InstallTeamPluginRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One team MCP row owned by a plugin. `type` is the same discriminant as
     * GetAvailableMcpServersResponse.McpServerInfo.type ("HTTP" or "STDIO").
     *
     * @generated from message aiserver.v1.TeamPluginMcpServer
     */
    const TeamPluginMcpServer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamPluginMcpServer", () => [{
      no: 1,
      name: "server_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.InstallTeamPluginResponse
     */
    const InstallTeamPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InstallTeamPluginResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: TeamPluginInstall
    }, {
      no: 2,
      name: "mcp_servers",
      kind: "message",
      T: TeamPluginMcpServer,
      repeated: true
    }]);

    /**
     * Update team's plugin installation
     *
     * @generated from message aiserver.v1.UpdateTeamPluginInstallRequest
     */
    const UpdateTeamPluginInstallRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPluginInstallRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamPluginInstallResponse
     */
    const UpdateTeamPluginInstallResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPluginInstallResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: TeamPluginInstall
    }]);

    /**
     * Uninstall a plugin from the team
     *
     * @generated from message aiserver.v1.UninstallTeamPluginRequest
     */
    const UninstallTeamPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UninstallTeamPluginRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UninstallTeamPluginResponse
     */
    const UninstallTeamPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UninstallTeamPluginResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Get effective plugins for current user (combines user + team-required)
     *
     * @generated from message aiserver.v1.GetEffectiveUserPluginsRequest
     */
    const GetEffectiveUserPluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveUserPluginsRequest", () => [{
      no: 1,
      name: "use_replica",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "exclude_configured_variables",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.EffectivePlugin
     */
    const EffectivePlugin = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EffectivePlugin", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }, {
      no: 3,
      name: "is_team_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "configured_variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 8,
      name: "has_team_configured_variables",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "inline_content_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "install_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EffectivePluginInstallMode)
    }, {
      no: 11,
      name: "configured_variable_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "served_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpServedBy)
    }, {
      no: 13,
      name: "viewer_can_unpublish",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetEffectiveUserPluginsResponse
     */
    const GetEffectiveUserPluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveUserPluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: EffectivePlugin,
      repeated: true
    }, {
      no: 2,
      name: "marketplaces",
      kind: "message",
      T: Marketplace,
      repeated: true
    }]);

    /**
     * Resolve plugins by name reference (for project-level plugin settings)
     * Accepts plugin name (public) or marketplace_name + plugin name (private)
     *
     * @generated from message aiserver.v1.PluginRef
     */
    const PluginRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PluginRef", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "marketplace_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ResolvePluginsByRefRequest
     */
    const ResolvePluginsByRefRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolvePluginsByRefRequest", () => [{
      no: 1,
      name: "refs",
      kind: "message",
      T: PluginRef,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ResolvePluginsByRefResponse
     */
    const ResolvePluginsByRefResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolvePluginsByRefResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: Plugin,
      repeated: true
    }]);

    /**
     * List user's and team's private marketplaces
     *
     * Empty - returns all marketplaces accessible to the authenticated user
     *
     * @generated from message aiserver.v1.ListMarketplacesRequest
     */
    const ListMarketplacesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMarketplacesRequest", []);

    /**
     * @generated from message aiserver.v1.ListMarketplacesResponse
     */
    const ListMarketplacesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMarketplacesResponse", () => [{
      no: 1,
      name: "marketplaces",
      kind: "message",
      T: Marketplace,
      repeated: true
    }]);

    /**
     * Add a new private marketplace
     *
     * @generated from message aiserver.v1.AddMarketplaceRequest
     */
    const AddMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddMarketplaceRequest", () => [{
      no: 1,
      name: "name",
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
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "auto_reindex",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AddMarketplaceResponse
     */
    const AddMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Marketplace
    }]);

    /**
     * Get-or-create the single repo-less default marketplace for a team.
     * Returns the existing marketplace's id if one already exists for the team,
     * otherwise creates one and returns the new id. Team-admin only.
     *
     * @generated from message aiserver.v1.GetOrCreateDefaultTeamMarketplaceRequest
     */
    const GetOrCreateDefaultTeamMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrCreateDefaultTeamMarketplaceResponse
     */
    const GetOrCreateDefaultTeamMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Update a private marketplace's settings (all fields except marketplace_id are optional)
     *
     * @generated from message aiserver.v1.UpdateMarketplaceRequest
     */
    const UpdateMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "auto_reindex",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "allow_user_publish",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateMarketplaceResponse
     */
    const UpdateMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Marketplace
    }]);

    /**
     * Remove a private marketplace
     *
     * @generated from message aiserver.v1.RemoveMarketplaceRequest
     */
    const RemoveMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveMarketplaceResponse
     */
    const RemoveMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Refresh a private marketplace (re-index plugins from git)
     *
     * @generated from message aiserver.v1.RefreshMarketplaceRequest
     */
    const RefreshMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RefreshMarketplaceResponse
     */
    const RefreshMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Marketplace
    }, {
      no: 2,
      name: "plugins_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "plugins_updated",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "plugins_deprecated",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "deprecated_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "errors",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReindexAndApplyTeamMarketplaceChangesRequest
     */
    const ReindexAndApplyTeamMarketplaceChangesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReindexAndApplyTeamMarketplaceChangesResponse
     */
    const ReindexAndApplyTeamMarketplaceChangesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "plugins",
      kind: "message",
      T: RegisteredPlugin,
      repeated: true
    }, {
      no: 3,
      name: "removed_plugin_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Client-side marketplace registration: client discovers plugins from manifest,
     * sends metadata to backend which creates marketplace + plugin records.
     *
     * @generated from message aiserver.v1.RegisterMarketplaceAndPluginsRequest
     */
    const RegisterMarketplaceAndPluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsRequest", () => [{
      no: 1,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "marketplace_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "plugins",
      kind: "message",
      T: RegisterPluginEntry,
      repeated: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterPluginEntry
     */
    const RegisterPluginEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterPluginEntry", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "skills",
      kind: "message",
      T: SkillDescriptor,
      repeated: true
    }, {
      no: 9,
      name: "subagents",
      kind: "message",
      T: SubagentDescriptor,
      repeated: true
    }, {
      no: 10,
      name: "hooks",
      kind: "message",
      T: HookDescriptor,
      repeated: true
    }, {
      no: 11,
      name: "rules",
      kind: "message",
      T: RuleDescriptor,
      repeated: true
    }, {
      no: 12,
      name: "mcp_servers",
      kind: "message",
      T: McpDescriptor,
      repeated: true
    }, {
      no: 13,
      name: "commands",
      kind: "message",
      T: CommandDescriptor,
      repeated: true
    }, {
      no: 14,
      name: "logo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 16,
      name: "min_client_versions",
      kind: "message",
      T: PluginMinClientVersions,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterMarketplaceAndPluginsResponse
     */
    const RegisterMarketplaceAndPluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "plugins",
      kind: "message",
      T: RegisteredPlugin,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisteredPlugin
     */
    const RegisteredPlugin = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisteredPlugin", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A single marketplace access grant. The marketplace is the implicit resource;
     * principal_id is text (mirrors auth_grant.principal_external_id) so it stays
     * uniform across user/team (int) and org group (bigint) id-spaces.
     *
     * @generated from message aiserver.v1.MarketplaceAccessGrant
     */
    const MarketplaceAccessGrant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarketplaceAccessGrant", () => [{
      no: 1,
      name: "principal_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MarketplaceAccessPrincipalKind)
    }, {
      no: 2,
      name: "principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TeamMarketplaceConfig
     */
    const TeamMarketplaceConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamMarketplaceConfig", () => [{
      no: 1,
      name: "directory_group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }, {
      no: 2,
      name: "configured_by",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "access_grants",
      kind: "message",
      T: MarketplaceAccessGrant,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamMarketplaceConfigRequest
     */
    const UpdateTeamMarketplaceConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "directory_group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "access_grants",
      kind: "message",
      T: MarketplaceAccessGrant,
      repeated: true
    }, {
      no: 5,
      name: "sync_access_grants",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamMarketplaceConfigResponse
     */
    const UpdateTeamMarketplaceConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Marketplace
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplaceRepositoryRequest
     */
    const SetTeamMarketplaceRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryRequest", () => [{
      no: 1,
      name: "marketplace_id",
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
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplaceRepositoryResponse
     */
    const SetTeamMarketplaceRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Marketplace
    }]);

    /**
     * @generated from message aiserver.v1.SetMarketplaceOriginDistributionRequest
     */
    const SetMarketplaceOriginDistributionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetMarketplaceOriginDistributionResponse
     */
    const SetMarketplaceOriginDistributionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetMarketplaceOriginDistributionStatusRequest
     */
    const GetMarketplaceOriginDistributionStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMarketplaceOriginDistributionStatusResponse
     */
    const GetMarketplaceOriginDistributionStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "initial_sync_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TeamMarketplacePluginPolicy
     */
    const TeamMarketplacePluginPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamMarketplacePluginPolicy", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "install_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMarketplacePluginInstallMode)
    }, {
      no: 3,
      name: "configured_by",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplacePluginPoliciesRequest
     */
    const SetTeamMarketplacePluginPoliciesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "policies",
      kind: "message",
      T: SetTeamMarketplacePluginPoliciesRequest_Policy,
      repeated: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "mcp_server_plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplacePluginPoliciesRequest.Policy
     */
    const SetTeamMarketplacePluginPoliciesRequest_Policy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest.Policy", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "install_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMarketplacePluginInstallMode)
    }], {
      localName: "SetTeamMarketplacePluginPoliciesRequest_Policy"
    });

    /**
     * @generated from message aiserver.v1.SetTeamMarketplacePluginPoliciesResponse
     */
    const SetTeamMarketplacePluginPoliciesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesResponse", () => [{
      no: 1,
      name: "policies",
      kind: "message",
      T: TeamMarketplacePluginPolicy,
      repeated: true
    }, {
      no: 2,
      name: "mcp_servers",
      kind: "message",
      T: TeamPluginMcpServer,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplacePluginPolicyVariablesRequest
     */
    const SetTeamMarketplacePluginPolicyVariablesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteSharepointOauthRequest
     */
    const CompleteSharepointOauthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteSharepointOauthRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteSharepointOauthResponse
     */
    const CompleteSharepointOauthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteSharepointOauthResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamSharepointConnectorRequest
     */
    const GetTeamSharepointConnectorRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSharepointConnectorRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSharepointConnectorResponse
     */
    const GetTeamSharepointConnectorResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSharepointConnectorResponse", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "signed_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "application_permissions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "write_exists",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "write_connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "write_needs_sign_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "write_connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamSharepointAllowedSitesRequest
     */
    const SetTeamSharepointAllowedSitesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allowed_site_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamSharepointAllowedSitesResponse
     */
    const SetTeamSharepointAllowedSitesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesResponse", []);

    /**
     * @generated from message aiserver.v1.DisconnectTeamSharepointRequest
     */
    const DisconnectTeamSharepointRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectTeamSharepointRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectTeamSharepointResponse
     */
    const DisconnectTeamSharepointResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectTeamSharepointResponse", []);

    /**
     * @generated from message aiserver.v1.SetTeamMarketplacePluginPolicyVariablesResponse
     */
    const SetTeamMarketplacePluginPolicyVariablesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesResponse", () => [{
      no: 1,
      name: "auth_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "admin_consent_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinkPluginsToTeamMarketplaceRequest
     */
    const LinkPluginsToTeamMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceRequest", () => [{
      no: 1,
      name: "plugin_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.LinkPluginsToTeamMarketplaceResponse
     */
    const LinkPluginsToTeamMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);