jre = $e.makeMessageType("aiserver.v1.PreviewMigrateReindexPluginRepoResponse", () => [{
      no: 1,
      name: "publisher_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "from_git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "to_git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "git_ref",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "commit_sha",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "plugin_diffs",
      kind: "message",
      T: Dre,
      repeated: !0
    }, {
      no: 8,
      name: "summary",
      kind: "message",
      T: Lre
    }, {
      no: 9,
      name: "conflicting_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 10,
      name: "target_repo_name_conflicts",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 11,
      name: "deprecated_source_name_conflicts",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 12,
      name: "can_apply",
      kind: "scalar",
      T: 8
    }]),
    Wre = $e.makeMessageType("aiserver.v1.ApplyMigrateReindexPluginRepoInternalRequest", () => [{
      no: 1,
      name: "publisher_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "from_git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "to_git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "release_tag",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "deprecate_removed",
      kind: "scalar",
      T: 8
    }]),
    Hre = $e.makeMessageType("aiserver.v1.ApplyMigrateReindexPluginRepoResponse", () => [{
      no: 1,
      name: "migrated_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "created_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "updated_count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "deprecated_count",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "created_plugin_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "updated_plugin_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "deprecated_plugin_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 8,
      name: "to_git_url",
      kind: "scalar",
      T: 9
    }]),
    Jre = $e.makeMessageType("aiserver.v1.CreateSupportImpersonationSessionInternalRequest", () => [{
      no: 1,
      name: "target_user_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    zre = $e.makeMessageType("aiserver.v1.CreateSupportImpersonationSessionInternalResponse", () => [{
      no: 1,
      name: "redemption_code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "target_auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "redemption_expires_at_ms",
      kind: "scalar",
      T: 3
    }]),
    Xre = $e.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalRequest", () => [{
      no: 1,
      name: "organization_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }]),
    $re = $e.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    Qre = $e.makeMessageType("aiserver.v1.SubmitPluginForApprovalRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }]),
    Zre = $e.makeMessageType("aiserver.v1.SubmitPluginForApprovalResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: xoe
    }]),
    ete = $e.makeMessageType("aiserver.v1.ApprovePluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }]),
    ate = $e.makeMessageType("aiserver.v1.ApprovePluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: xoe
    }]),
    nte = $e.makeMessageType("aiserver.v1.RejectPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ste = $e.makeMessageType("aiserver.v1.RejectPluginResponse", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: xoe
    }]),
    ote = $e.makeMessageType("aiserver.v1.ListUserPluginInstallsRequest", () => [{
      no: 1,
      name: "use_replica",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    rte = $e.makeMessageType("aiserver.v1.ListUserPluginInstallsResponse", () => [{
      no: 1,
      name: "installs",
      kind: "message",
      T: Koe,
      repeated: !0
    }]),
    tte = $e.makeMessageType("aiserver.v1.InstallUserPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "variables",
      kind: "message",
      T: Fn
    }]),
    ite = $e.makeMessageType("aiserver.v1.InstallUserPluginResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: Koe
    }]),
    mte = $e.makeMessageType("aiserver.v1.UpdateUserPluginInstallRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "is_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "variables",
      kind: "message",
      T: Fn
    }]),
    lte = $e.makeMessageType("aiserver.v1.UpdateUserPluginInstallResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: Koe
    }]),
    dte = $e.makeMessageType("aiserver.v1.UninstallUserPluginRequest", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }]),
    cte = $e.makeMessageType("aiserver.v1.UninstallUserPluginResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Tte = $e.makeMessageType("aiserver.v1.TeamPluginPopularityCount", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "member_install_count",
      kind: "scalar",
      T: 5
    }]),
    pte = $e.makeMessageType("aiserver.v1.GetTeamPluginPopularityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "use_replica",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    _te = $e.makeMessageType("aiserver.v1.GetTeamPluginPopularityResponse", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: Tte,
      repeated: !0
    }]),
    kte = $e.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "primitive_type",
      kind: "enum",
      T: $e.getEnumType(lP)
    }, {
      no: 3,
      name: "interval",
      kind: "enum",
      T: $e.getEnumType(dP)
    }, {
      no: 4,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "page_number",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    ute = $e.makeMessageType("aiserver.v1.TeamPluginPrimitiveUsageRow", () => [{
      no: 1,
      name: "primitive_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "primitive_type",
      kind: "enum",
      T: $e.getEnumType(lP)
    }, {
      no: 4,
      name: "usage_count",
      kind: "scalar",
      T: 4
    }, {
      no: 5,
      name: "human_usage_count",
      kind: "scalar",
      T: 4
    }, {
      no: 6,
      name: "agent_usage_count",
      kind: "scalar",
      T: 4
    }]),
    gte = $e.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: ute,
      repeated: !0
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "page_number",
      kind: "scalar",
      T: 5
    }]),
    Ete = $e.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "search",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "page_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "sort_by_team_popularity",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 6,
      name: "offset",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    vte = $e.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: xoe,
      repeated: !0
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "total_count",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    yte = $e.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Ste = $e.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: xoe,
      repeated: !0
    }]),
    Rte = $e.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "plugin_ids",
      kind: "scalar",
      T: 3,
      repeated: !0
    }]),
    Ite = $e.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: xoe,
      repeated: !0
    }]),
    Nte = $e.makeMessageType("aiserver.v1.InstallTeamPluginRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fte = $e.makeMessageType("aiserver.v1.TeamPluginMcpServer", () => [{
      no: 1,
      name: "server_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9
    }]),
    Ote = $e.makeMessageType("aiserver.v1.InstallTeamPluginResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: Yoe
    }, {
      no: 2,
      name: "mcp_servers",
      kind: "message",
      T: fte,
      repeated: !0
    }]),
    hte = $e.makeMessageType("aiserver.v1.UpdateTeamPluginInstallRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ate = $e.makeMessageType("aiserver.v1.UpdateTeamPluginInstallResponse", () => [{
      no: 1,
      name: "install",
      kind: "message",
      T: Yoe
    }]),
    Mte = $e.makeMessageType("aiserver.v1.UninstallTeamPluginRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }]),
    Cte = $e.makeMessageType("aiserver.v1.UninstallTeamPluginResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    bte = $e.makeMessageType("aiserver.v1.GetEffectiveUserPluginsRequest", () => [{
      no: 1,
      name: "use_replica",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "exclude_configured_variables",
      kind: "scalar",
      T: 8
    }]),
    Ute = $e.makeMessageType("aiserver.v1.EffectivePlugin", () => [{
      no: 1,
      name: "plugin",
      kind: "message",
      T: xoe
    }, {
      no: 3,
      name: "is_team_required",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "is_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "pinned_git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "configured_variables",
      kind: "message",
      T: Fn
    }, {
      no: 8,
      name: "has_team_configured_variables",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "inline_content_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "install_mode",
      kind: "enum",
      T: $e.getEnumType(cP)
    }, {
      no: 11,
      name: "configured_variable_keys",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 12,
      name: "served_by",
      kind: "enum",
      T: $e.getEnumType(jC)
    }, {
      no: 13,
      name: "viewer_can_unpublish",
      kind: "scalar",
      T: 8
    }]),
    Pte = $e.makeMessageType("aiserver.v1.GetEffectiveUserPluginsResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: Ute,
      repeated: !0
    }, {
      no: 2,
      name: "marketplaces",
      kind: "message",
      T: Doe,
      repeated: !0
    }]),
    Dte = $e.makeMessageType("aiserver.v1.PluginRef", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "marketplace_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Lte = $e.makeMessageType("aiserver.v1.ResolvePluginsByRefRequest", () => [{
      no: 1,
      name: "refs",
      kind: "message",
      T: Dte,
      repeated: !0
    }]),
    Gte = $e.makeMessageType("aiserver.v1.ResolvePluginsByRefResponse", () => [{
      no: 1,
      name: "plugins",
      kind: "message",
      T: xoe,
      repeated: !0
    }]),
    wte = $e.makeMessageType("aiserver.v1.ListMarketplacesRequest", []),
    Fte = $e.makeMessageType("aiserver.v1.ListMarketplacesResponse", () => [{
      no: 1,
      name: "marketplaces",
      kind: "message",
      T: Doe,
      repeated: !0
    }]),
    Bte = $e.makeMessageType("aiserver.v1.AddMarketplaceRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "auto_reindex",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    qte = $e.makeMessageType("aiserver.v1.AddMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Doe
    }]),
    xte = $e.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Vte = $e.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }]),
    Kte = $e.makeMessageType("aiserver.v1.UpdateMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "auto_reindex",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "display_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "allow_user_publish",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Yte = $e.makeMessageType("aiserver.v1.UpdateMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Doe
    }]),
    jte = $e.makeMessageType("aiserver.v1.RemoveMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Wte = $e.makeMessageType("aiserver.v1.RemoveMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Hte = $e.makeMessageType("aiserver.v1.RefreshMarketplaceRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Jte = $e.makeMessageType("aiserver.v1.RefreshMarketplaceResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Doe
    }, {
      no: 2,
      name: "plugins_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "plugins_updated",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "plugins_deprecated",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "deprecated_plugin_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "errors",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    zte = $e.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "commit_sha",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Xte = $e.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "plugins",
      kind: "message",
      T: eie,
      repeated: !0
    }, {
      no: 3,
      name: "removed_plugin_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    $te = $e.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsRequest", () => [{
      no: 1,
      name: "git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "git_ref",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "marketplace_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "plugins",
      kind: "message",
      T: Qte,
      repeated: !0
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "commit_sha",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Qte = $e.makeMessageType("aiserver.v1.RegisterPluginEntry", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "version",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "git_path",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "git_ref",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "skills",
      kind: "message",
      T: Loe,
      repeated: !0
    }, {
      no: 9,
      name: "subagents",
      kind: "message",
      T: Goe,
      repeated: !0
    }, {
      no: 10,
      name: "hooks",
      kind: "message",
      T: woe,
      repeated: !0
    }, {
      no: 11,
      name: "rules",
      kind: "message",
      T: Foe,
      repeated: !0
    }, {
      no: 12,
      name: "mcp_servers",
      kind: "message",
      T: Boe,
      repeated: !0
    }, {
      no: 13,
      name: "commands",
      kind: "message",
      T: qoe,
      repeated: !0
    }, {
      no: 14,
      name: "logo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "variables",
      kind: "message",
      T: Fn
    }, {
      no: 16,
      name: "min_client_versions",
      kind: "message",
      T: Voe,
      opt: !0
    }]),
    Zte = $e.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsResponse", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "plugins",
      kind: "message",
      T: eie,
      repeated: !0
    }]),
    eie = $e.makeMessageType("aiserver.v1.RegisteredPlugin", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    aie = $e.makeMessageType("aiserver.v1.MarketplaceAccessGrant", () => [{
      no: 1,
      name: "principal_kind",
      kind: "enum",
      T: $e.getEnumType(TP)
    }, {
      no: 2,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }]),
    nie = $e.makeMessageType("aiserver.v1.TeamMarketplaceConfig", () => [{
      no: 1,
      name: "directory_group_ids",
      kind: "scalar",
      T: 3,
      repeated: !0
    }, {
      no: 2,
      name: "configured_by",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "access_grants",
      kind: "message",
      T: aie,
      repeated: !0
    }]),
    sie = $e.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "directory_group_ids",
      kind: "scalar",
      T: 3,
      repeated: !0
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "access_grants",
      kind: "message",
      T: aie,
      repeated: !0
    }, {
      no: 5,
      name: "sync_access_grants",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    oie = $e.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Doe
    }]),
    rie = $e.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "git_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    tie = $e.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryResponse", () => [{
      no: 1,
      name: "marketplace",
      kind: "message",
      T: Doe
    }]),
    iie = $e.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    mie = $e.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    lie = $e.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    die = $e.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "initial_sync_complete",
      kind: "scalar",
      T: 8
    }]),
    cie = $e.makeMessageType("aiserver.v1.TeamMarketplacePluginPolicy", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "install_mode",
      kind: "enum",
      T: $e.getEnumType(pP)
    }, {
      no: 3,
      name: "configured_by",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }]),
    Tie = $e.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "policies",
      kind: "message",
      T: pie,
      repeated: !0
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "mcp_server_plugin_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    pie = $e.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest.Policy", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "install_mode",
      kind: "enum",
      T: $e.getEnumType(pP)
    }], {
      localName: "SetTeamMarketplacePluginPoliciesRequest_Policy"
    }),
    _ie = $e.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesResponse", () => [{
      no: 1,
      name: "policies",
      kind: "message",
      T: cie,
      repeated: !0
    }, {
      no: 2,
      name: "mcp_servers",
      kind: "message",
      T: fte,
      repeated: !0
    }]),
    kie = $e.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "variables",
      kind: "message",
      T: Fn
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    uie = $e.makeMessageType("aiserver.v1.CompleteSharepointOauthRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    gie = $e.makeMessageType("aiserver.v1.CompleteSharepointOauthResponse", []),
    Eie = $e.makeMessageType("aiserver.v1.GetTeamSharepointConnectorRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    vie = $e.makeMessageType("aiserver.v1.GetTeamSharepointConnectorResponse", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "signed_in",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "application_permissions",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "write_exists",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "write_connector_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "write_needs_sign_in",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "write_connected",
      kind: "scalar",
      T: 8
    }]),
    yie = $e.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "connector_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allowed_site_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Sie = $e.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesResponse", []),
    Rie = $e.makeMessageType("aiserver.v1.DisconnectTeamSharepointRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Iie = $e.makeMessageType("aiserver.v1.DisconnectTeamSharepointResponse", []),
    Nie = $e.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesResponse", () => [{
      no: 1,
      name: "auth_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "admin_consent_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fie = $e.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceRequest", () => [{
      no: 1,
      name: "plugin_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }]),
    Oie = $e.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    hie = $e.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceRequest", () => [{
      no: 1,
      name: "plugin_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }]),
    Aie = $e.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Mie = $e.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "set_policies",
      kind: "message",
      T: Cie,
      oneof: "action"
    }, {
      no: 4,
      name: "remove_marketplace",
      kind: "message",
      T: bie,
      oneof: "action"
    }]),
    Cie = $e.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview", () => [{
      no: 1,
      name: "policies",
      kind: "message",
      T: pie,
      repeated: !0
    }], {
      localName: "PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview"
    }),
    bie = $e.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview", [], {
      localName: "PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview"
    }),
    Uie = $e.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse", () => [{
      no: 1,
      name: "impacted_plugins",
      kind: "message",
      T: Pie,
      repeated: !0
    }]),
    Pie = $e.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "plugin_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "mcp_server_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin"
    }),
    Die = $e.makeMessageType("aiserver.v1.GetPullRequestForBranchRequest", () => [{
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
    Lie = $e.makeMessageType("aiserver.v1.GetPullRequestForBranchResponse", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "pr_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Gie = $e.makeMessageType("aiserver.v1.GetManagedSkillsRequest", []),
    wie = $e.makeMessageType("aiserver.v1.ManagedSkill", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "disable_model_invocation",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "environments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "disabled_environments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "custom_mode",
      kind: "message",
      T: Hv,
      opt: !0
    }, {
      no: 9,
      name: "resources",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]),
    Fie = $e.makeMessageType("aiserver.v1.GetManagedSkillsResponse", () => [{
      no: 1,
      name: "skills",
      kind: "message",
      T: wie,
      repeated: !0
    }]),
    Bie = $e.makeMessageType("aiserver.v1.GetCursorUserStateRequest", []),
    qie = $e.makeMessageType("aiserver.v1.GetCursorUserStateResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: Fn
    }]),
    xie = $e.makeMessageType("aiserver.v1.SetJobDataRequest", () => [{
      no: 1,
      name: "job_role",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "use_case",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Vie = $e.makeMessageType("aiserver.v1.SetJobDataResponse", []),
    Kie = $e.makeMessageType("aiserver.v1.GetJiraInstallUrlRequest", []),
    Yie = $e.makeMessageType("aiserver.v1.GetJiraInstallUrlResponse", () => [{
      no: 1,
      name: "install_url",
      kind: "scalar",
      T: 9
    }]),
    jie = $e.makeMessageType("aiserver.v1.LinkJiraInstallationRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "install_token",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "setup_code",
      kind: "scalar",
      T: 9
    }]),
    Wie = $e.makeMessageType("aiserver.v1.LinkJiraInstallationResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Hie = $e.makeMessageType("aiserver.v1.GetJiraStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Jie = $e.makeMessageType("aiserver.v1.GetJiraStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "site_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "base_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }])