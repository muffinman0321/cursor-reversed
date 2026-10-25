const SubagentDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubagentDescriptor", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.HookDescriptor
     */
    const HookDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HookDescriptor", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RuleDescriptor
     */
    const RuleDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RuleDescriptor", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.McpDescriptor
     */
    const McpDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpDescriptor", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CommandDescriptor
     */
    const CommandDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommandDescriptor", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Core plugin message used in responses
     *
     * @generated from message aiserver.v1.Plugin
     */
    const Plugin = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Plugin", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PluginStatus)
    }, {
      no: 8,
      name: "repository_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "logo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "primary_color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "is_published",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 14,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 16,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 17,
      name: "publisher",
      kind: "message",
      T: Publisher,
      opt: true
    }, {
      no: 18,
      name: "is_deprecated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "deprecation_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "deprecated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 21,
      name: "replaced_by_plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 22,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 23,
      name: "marketplace",
      kind: "message",
      T: Marketplace,
      opt: true
    }, {
      no: 24,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 25,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "git_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 27,
      name: "full_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 28,
      name: "skills",
      kind: "message",
      T: SkillDescriptor,
      repeated: true
    }, {
      no: 29,
      name: "subagents",
      kind: "message",
      T: SubagentDescriptor,
      repeated: true
    }, {
      no: 30,
      name: "hooks",
      kind: "message",
      T: HookDescriptor,
      repeated: true
    }, {
      no: 31,
      name: "rules",
      kind: "message",
      T: RuleDescriptor,
      repeated: true
    }, {
      no: 32,
      name: "mcp_servers",
      kind: "message",
      T: McpDescriptor,
      repeated: true
    }, {
      no: 33,
      name: "commands",
      kind: "message",
      T: CommandDescriptor,
      repeated: true
    }, {
      no: 34,
      name: "release_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 35,
      name: "release_asset",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 36,
      name: "release_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 37,
      name: "curated_category_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 38,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 39,
      name: "team_marketplace_install_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMarketplacePluginInstallMode),
      opt: true
    }, {
      no: 40,
      name: "team_marketplace_configured_variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 41,
      name: "lifecycle_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PluginLifecycleState)
    }, {
      no: 42,
      name: "min_client_versions",
      kind: "message",
      T: PluginMinClientVersions,
      opt: true
    }, {
      no: 43,
      name: "published_by_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 44,
      name: "popularity_rank",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Per-surface minimum client versions for a plugin. Each value is a semver
     * minimum ("2.6.0") or the sentinel "never" (surface fully unsupported at any
     * version); a missing field means no restriction for that surface.
     *
     * @generated from message aiserver.v1.PluginMinClientVersions
     */
    const PluginMinClientVersions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PluginMinClientVersions", () => [{
      no: 1,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "sand",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UserPluginInstall
     */
    const UserPluginInstall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserPluginInstall", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "is_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "plugin",
      kind: "message",
      T: Plugin
    }, {
      no: 10,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamPluginInstall
     */
    const TeamPluginInstall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamPluginInstall", () => [{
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
      no: 3,
      name: "added_by_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "plugin",
      kind: "message",
      T: Plugin
    }, {
      no: 10,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * List marketplace plugins
     * If marketplace_id is set, lists plugins from that private marketplace (auth required)
     * Otherwise lists public plugins (unauthenticated access allowed)
     *
     * @generated from message aiserver.v1.ListMarketplacePluginsRequest
     */
    const ListMarketplacePluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMarketplacePluginsRequest", () => [{
      no: 1,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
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
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "skip_team_admin_filter",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "exclude_cloud_agent_plugins",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListMarketplacePluginsResponse
     */
    const ListMarketplacePluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMarketplacePluginsResponse", () => [{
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
      name: "superseded_plugin_popularity_ranks",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 5 /* ScalarType.INT32 */
      }
    }]);

    /**
     * @generated from message aiserver.v1.ListPublisherPublicPluginsRequest
     */
    const ListPublisherPublicPluginsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPublisherPublicPluginsRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPublisherPublicPluginsResponse
     */
    const ListPublisherPublicPluginsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPublisherPublicPluginsResponse", () => [{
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
    }]);

    /**
     * @generated from message aiserver.v1.UserProfile
     */
    const UserProfile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserProfile", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "visibility",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "links",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "badges",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "show_private_origin_contributions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PublicProfileDailyAgentCount
     */
    const PublicProfileDailyAgentCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileDailyAgentCount", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "agent_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.PublicProfileActivityCount
     */
    const PublicProfileActivityCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileActivityCount", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.PublicProfileModelUsage
     */
    const PublicProfileModelUsage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileModelUsage", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "agent_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "vendor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Total tokens (input + output, includes cache tokens) consumed on a given UTC
     * day. 64-bit because heavy users can exceed int32 token counts.
     *
     * @generated from message aiserver.v1.PublicProfileTokensPerDay
     */
    const PublicProfileTokensPerDay = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileTokensPerDay", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Distinct agent conversations active on a given UTC day, split by where the
     * agent ran: local (IDE/CLI/etc.) vs cloud (background agents).
     *
     * @generated from message aiserver.v1.PublicProfileAgentsPerDay
     */
    const PublicProfileAgentsPerDay = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileAgentsPerDay", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "local_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "cloud_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Pull requests opened and reviews submitted in Origin repositories on a given
     * UTC day: public repositories, plus private ones when the owner opted in.
     * When the owner opted in, also default-branch commits in repositories
     * mirrored into Origin from GitHub.
     *
     * @generated from message aiserver.v1.PublicProfileOriginContributionsPerDay
     */
    const PublicProfileOriginContributionsPerDay = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileOriginContributionsPerDay", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pull_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "reviews",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "commits",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.PublicProfileOriginActivity
     */
    const PublicProfileOriginActivity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileOriginActivity", () => [{
      no: 1,
      name: "days",
      kind: "message",
      T: PublicProfileOriginContributionsPerDay,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PublicProfileActivitySummary
     */
    const PublicProfileActivitySummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublicProfileActivitySummary", () => [{
      no: 1,
      name: "most_active_month",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "most_active_day",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "longest_streak",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "current_streak",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "active_dates",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "daily_agent_counts",
      kind: "message",
      T: PublicProfileDailyAgentCount,
      repeated: true
    }, {
      no: 7,
      name: "activity_counts",
      kind: "message",
      T: PublicProfileActivityCount,
      repeated: true
    }, {
      no: 8,
      name: "top_models",
      kind: "message",
      T: PublicProfileModelUsage,
      repeated: true
    }, {
      no: 10,
      name: "agents_local",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "agents_cloud",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "longest_agent_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 13,
      name: "tokens_over_time",
      kind: "message",
      T: PublicProfileTokensPerDay,
      repeated: true
    }, {
      no: 14,
      name: "agents_over_time",
      kind: "message",
      T: PublicProfileAgentsPerDay,
      repeated: true
    }, {
      no: 16,
      name: "origin_activity",
      kind: "message",
      T: PublicProfileOriginActivity
    }]);

    /**
     * @generated from message aiserver.v1.GetUserProfileRequest
     */
    const GetUserProfileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserProfileRequest", () => [{
      no: 1,
      name: "include_activity_summary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetUserProfileResponse
     */
    const GetUserProfileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserProfileResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile,
      opt: true
    }, {
      no: 3,
      name: "activity_summary",
      kind: "message",
      T: PublicProfileActivitySummary
    }, {
      no: 4,
      name: "public_visibility_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "max_visibility",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserProfileRequest
     */
    const UpdateUserProfileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserProfileRequest", () => [{
      no: 1,
      name: "visibility",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "links",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 3,
      name: "metadata",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct,
      opt: true
    }, {
      no: 4,
      name: "show_private_origin_contributions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserProfileResponse
     */
    const UpdateUserProfileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserProfileResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile
    }]);

    /**
     * @generated from message aiserver.v1.ClaimUserProfileHandleRequest
     */
    const ClaimUserProfileHandleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimUserProfileHandleRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClaimUserProfileHandleResponse
     */
    const ClaimUserProfileHandleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimUserProfileHandleResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicProfileByHandleRequest
     */
    const GetPublicProfileByHandleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicProfileByHandleRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicProfileByHandleResponse
     */
    const GetPublicProfileByHandleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicProfileByHandleResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile
    }, {
      no: 2,
      name: "activity_summary",
      kind: "message",
      T: PublicProfileActivitySummary
    }]);

    /**
     * @generated from message aiserver.v1.GetViewableProfileByHandleRequest
     */
    const GetViewableProfileByHandleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetViewableProfileByHandleRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetViewableProfileByHandleResponse
     */
    const GetViewableProfileByHandleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetViewableProfileByHandleResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile
    }, {
      no: 2,
      name: "activity_summary",
      kind: "message",
      T: PublicProfileActivitySummary
    }, {
      no: 3,
      name: "viewed_as",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamMemberProfileByHandleRequest
     */
    const GetTeamMemberProfileByHandleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMemberProfileByHandleRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamMemberProfileByHandleResponse
     */
    const GetTeamMemberProfileByHandleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMemberProfileByHandleResponse", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: UserProfile
    }, {
      no: 2,
      name: "activity_summary",
      kind: "message",
      T: PublicProfileActivitySummary
    }]);

    /**
     * Get a single plugin by ID
     *
     * @generated from message aiserver.v1.GetPluginRequest
     */
    const GetPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetPluginResponse
     */
    const GetPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * Inline skill stored on the plugin row (`plugin.skills` JSON), including
     * the SKILL.md body. Used by CreatePlugin.inline_skills and the bot-skills
     * plugin the Grok Bot Add/Remove RPCs write.
     *
     * @generated from message aiserver.v1.TeamSkill
     */
    const TeamSkill = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamSkill", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Placeholder for future subagent support in inline plugins.
     *
     * @generated from message aiserver.v1.TeamSubagent
     */
    const TeamSubagent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamSubagent", []);

    /**
     * DB-inline plugin CRUD. Caller must specify the marketplace_id to create the plugin in.
     * TODO: introduce user personal marketplaces later, if we want, so callers can omit
     * marketplace_id and have the server auto-resolve the caller's personal marketplace.
     *
     * @generated from message aiserver.v1.CreatePluginRequest
     */
    const CreatePluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePluginRequest", () => [{
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "git_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "git_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "repository_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "logo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "inline_rules",
      kind: "message",
      T: Rule,
      repeated: true
    }, {
      no: 17,
      name: "inline_hooks",
      kind: "message",
      T: TeamHook,
      repeated: true
    }, {
      no: 18,
      name: "inline_commands",
      kind: "message",
      T: TeamCommand,
      repeated: true
    }, {
      no: 19,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 20,
      name: "variables",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }, {
      no: 21,
      name: "inline_skills",
      kind: "message",
      T: TeamSkill,
      repeated: true
    }, {
      no: 22,
      name: "inline_subagents",
      kind: "message",
      T: TeamSubagent,
      repeated: true
    }, {
      no: 23,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 24,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreatePluginResponse
     */
    const CreatePluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePluginMcpConfigRequest
     */
    const UpdatePluginMcpConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePluginMcpConfigRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePluginMcpConfigResponse
     */
    const UpdatePluginMcpConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePluginMcpConfigResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: Plugin
    }]);

    /**
     * @generated from message aiserver.v1.PublishPluginRequest
     */
    const PublishPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishPluginRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "plugin_tar_gz",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 6,
      name: "commit_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PublishPluginResponse
     */
    const PublishPluginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishPluginResponse", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UnpublishPluginRequest
     */
    const UnpublishPluginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnpublishPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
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
      name: "commit_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);