GetTeamPluginPopularityResponse = proto3.makeMessageType("aiserver.v1.GetTeamPluginPopularityResponse", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: TeamPluginPopularityCount,
    repeated: !0
  }]),
  GetTeamPluginPrimitiveUsageRequest = proto3.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "primitive_type",
    kind: "enum",
    T: proto3.getEnumType(PluginPrimitiveType)
  }, {
    no: 3,
    name: "interval",
    kind: "enum",
    T: proto3.getEnumType(PluginPrimitiveUsageInterval)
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
  TeamPluginPrimitiveUsageRow = proto3.makeMessageType("aiserver.v1.TeamPluginPrimitiveUsageRow", () => [{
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
    T: proto3.getEnumType(PluginPrimitiveType)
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
  GetTeamPluginPrimitiveUsageResponse = proto3.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: TeamPluginPrimitiveUsageRow,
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
  ListTeamAvailableMarketplacePluginsRequest = proto3.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsRequest", () => [{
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
  ListTeamAvailableMarketplacePluginsResponse = proto3.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Plugin,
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
  GetTeamPinnedMarketplacePluginsRequest = proto3.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamPinnedMarketplacePluginsResponse = proto3.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Plugin,
    repeated: !0
  }]),
  UpdateTeamPinnedMarketplacePluginsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsRequest", () => [{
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
  UpdateTeamPinnedMarketplacePluginsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Plugin,
    repeated: !0
  }]),
  InstallTeamPluginRequest = proto3.makeMessageType("aiserver.v1.InstallTeamPluginRequest", () => [{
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
  TeamPluginMcpServer = proto3.makeMessageType("aiserver.v1.TeamPluginMcpServer", () => [{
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
  InstallTeamPluginResponse = proto3.makeMessageType("aiserver.v1.InstallTeamPluginResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: TeamPluginInstall
  }, {
    no: 2,
    name: "mcp_servers",
    kind: "message",
    T: TeamPluginMcpServer,
    repeated: !0
  }]),
  UpdateTeamPluginInstallRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamPluginInstallRequest", () => [{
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
  UpdateTeamPluginInstallResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamPluginInstallResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: TeamPluginInstall
  }]),
  UninstallTeamPluginRequest = proto3.makeMessageType("aiserver.v1.UninstallTeamPluginRequest", () => [{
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
  UninstallTeamPluginResponse = proto3.makeMessageType("aiserver.v1.UninstallTeamPluginResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetEffectiveUserPluginsRequest = proto3.makeMessageType("aiserver.v1.GetEffectiveUserPluginsRequest", () => [{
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
  EffectivePlugin = proto3.makeMessageType("aiserver.v1.EffectivePlugin", () => [{
    no: 1,
    name: "plugin",
    kind: "message",
    T: Plugin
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
    T: Struct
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
    T: proto3.getEnumType(EffectivePluginInstallMode)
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
    T: proto3.getEnumType(McpServedBy)
  }, {
    no: 13,
    name: "viewer_can_unpublish",
    kind: "scalar",
    T: 8
  }]),
  GetEffectiveUserPluginsResponse = proto3.makeMessageType("aiserver.v1.GetEffectiveUserPluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: EffectivePlugin,
    repeated: !0
  }, {
    no: 2,
    name: "marketplaces",
    kind: "message",
    T: Marketplace,
    repeated: !0
  }]),
  PluginRef = proto3.makeMessageType("aiserver.v1.PluginRef", () => [{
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
  ResolvePluginsByRefRequest = proto3.makeMessageType("aiserver.v1.ResolvePluginsByRefRequest", () => [{
    no: 1,
    name: "refs",
    kind: "message",
    T: PluginRef,
    repeated: !0
  }]),
  ResolvePluginsByRefResponse = proto3.makeMessageType("aiserver.v1.ResolvePluginsByRefResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Plugin,
    repeated: !0
  }]),
  ListMarketplacesRequest = proto3.makeMessageType("aiserver.v1.ListMarketplacesRequest", []),
  ListMarketplacesResponse = proto3.makeMessageType("aiserver.v1.ListMarketplacesResponse", () => [{
    no: 1,
    name: "marketplaces",
    kind: "message",
    T: Marketplace,
    repeated: !0
  }]),
  AddMarketplaceRequest = proto3.makeMessageType("aiserver.v1.AddMarketplaceRequest", () => [{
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
  AddMarketplaceResponse = proto3.makeMessageType("aiserver.v1.AddMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: Marketplace
  }]),
  GetOrCreateDefaultTeamMarketplaceRequest = proto3.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetOrCreateDefaultTeamMarketplaceResponse = proto3.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }]),
  UpdateMarketplaceRequest = proto3.makeMessageType("aiserver.v1.UpdateMarketplaceRequest", () => [{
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
  UpdateMarketplaceResponse = proto3.makeMessageType("aiserver.v1.UpdateMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: Marketplace
  }]),
  RemoveMarketplaceRequest = proto3.makeMessageType("aiserver.v1.RemoveMarketplaceRequest", () => [{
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
  RemoveMarketplaceResponse = proto3.makeMessageType("aiserver.v1.RemoveMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  RefreshMarketplaceRequest = proto3.makeMessageType("aiserver.v1.RefreshMarketplaceRequest", () => [{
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
  RefreshMarketplaceResponse = proto3.makeMessageType("aiserver.v1.RefreshMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: Marketplace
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
  ReindexAndApplyTeamMarketplaceChangesRequest = proto3.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesRequest", () => [{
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
  ReindexAndApplyTeamMarketplaceChangesResponse = proto3.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: RegisteredPlugin,
    repeated: !0
  }, {
    no: 3,
    name: "removed_plugin_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  RegisterMarketplaceAndPluginsRequest = proto3.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsRequest", () => [{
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
    T: RegisterPluginEntry,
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
  RegisterPluginEntry = proto3.makeMessageType("aiserver.v1.RegisterPluginEntry", () => [{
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
    T: SkillDescriptor2,
    repeated: !0
  }, {
    no: 9,
    name: "subagents",
    kind: "message",
    T: SubagentDescriptor,
    repeated: !0
  }, {
    no: 10,
    name: "hooks",
    kind: "message",
    T: HookDescriptor,
    repeated: !0
  }, {
    no: 11,
    name: "rules",
    kind: "message",
    T: RuleDescriptor,
    repeated: !0
  }, {
    no: 12,
    name: "mcp_servers",
    kind: "message",
    T: McpDescriptor2,
    repeated: !0
  }, {
    no: 13,
    name: "commands",
    kind: "message",
    T: CommandDescriptor,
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
    T: Struct
  }, {
    no: 16,
    name: "min_client_versions",
    kind: "message",
    T: PluginMinClientVersions,
    opt: !0
  }]),
  RegisterMarketplaceAndPluginsResponse = proto3.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: RegisteredPlugin,
    repeated: !0
  }]),
  RegisteredPlugin = proto3.makeMessageType("aiserver.v1.RegisteredPlugin", () => [{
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
  MarketplaceAccessGrant = proto3.makeMessageType("aiserver.v1.MarketplaceAccessGrant", () => [{
    no: 1,
    name: "principal_kind",
    kind: "enum",
    T: proto3.getEnumType(MarketplaceAccessPrincipalKind)
  }, {
    no: 2,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }]),
  TeamMarketplaceConfig = proto3.makeMessageType("aiserver.v1.TeamMarketplaceConfig", () => [{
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
    T: MarketplaceAccessGrant,
    repeated: !0
  }]),
  UpdateTeamMarketplaceConfigRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigRequest", () => [{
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
    T: MarketplaceAccessGrant,
    repeated: !0
  }, {
    no: 5,
    name: "sync_access_grants",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateTeamMarketplaceConfigResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: Marketplace
  }]),
  SetTeamMarketplaceRepositoryRequest = proto3.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryRequest", () => [{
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
  SetTeamMarketplaceRepositoryResponse = proto3.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: Marketplace
  }]),
  SetMarketplaceOriginDistributionRequest = proto3.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionRequest", () => [{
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
  SetMarketplaceOriginDistributionResponse = proto3.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  GetMarketplaceOriginDistributionStatusRequest = proto3.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusRequest", () => [{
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
  GetMarketplaceOriginDistributionStatusResponse = proto3.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusResponse", () => [{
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
  TeamMarketplacePluginPolicy = proto3.makeMessageType("aiserver.v1.TeamMarketplacePluginPolicy", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "install_mode",
    kind: "enum",
    T: proto3.getEnumType(TeamMarketplacePluginInstallMode)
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
  SetTeamMarketplacePluginPoliciesRequest = proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "policies",
    kind: "message",
    T: SetTeamMarketplacePluginPoliciesRequest_Policy,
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
  SetTeamMarketplacePluginPoliciesRequest_Policy = proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest.Policy", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "install_mode",
    kind: "enum",
    T: proto3.getEnumType(TeamMarketplacePluginInstallMode)
  }], {
    localName: "SetTeamMarketplacePluginPoliciesRequest_Policy"
  }),
  SetTeamMarketplacePluginPoliciesResponse = proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: TeamMarketplacePluginPolicy,
    repeated: !0
  }, {
    no: 2,
    name: "mcp_servers",
    kind: "message",
    T: TeamPluginMcpServer,
    repeated: !0
  }]),
  SetTeamMarketplacePluginPolicyVariablesRequest = proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesRequest", () => [{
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
    T: Struct
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CompleteSharepointOauthRequest = proto3.makeMessageType("aiserver.v1.CompleteSharepointOauthRequest", () => [{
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
  CompleteSharepointOauthResponse = proto3.makeMessageType("aiserver.v1.CompleteSharepointOauthResponse", []),
  GetTeamSharepointConnectorRequest = proto3.makeMessageType("aiserver.v1.GetTeamSharepointConnectorRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamSharepointConnectorResponse = proto3.makeMessageType("aiserver.v1.GetTeamSharepointConnectorResponse", () => [{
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
  SetTeamSharepointAllowedSitesRequest = proto3.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesRequest", () => [{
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
  SetTeamSharepointAllowedSitesResponse = proto3.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesResponse", []),
  DisconnectTeamSharepointRequest = proto3.makeMessageType("aiserver.v1.DisconnectTeamSharepointRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DisconnectTeamSharepointResponse = proto3.makeMessageType("aiserver.v1.DisconnectTeamSharepointResponse", []),
  SetTeamMarketplacePluginPolicyVariablesResponse = proto3.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesResponse", () => [{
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
  LinkPluginsToTeamMarketplaceRequest = proto3.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceRequest", () => [{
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
  LinkPluginsToTeamMarketplaceResponse = proto3.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  UnlinkPluginsFromTeamMarketplaceRequest = proto3.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceRequest", () => [{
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
  UnlinkPluginsFromTeamMarketplaceResponse = proto3.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  PreviewTeamMarketplaceMcpImpactRequest = proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest", () => [{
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
    T: PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview,
    oneof: "action"
  }, {
    no: 4,
    name: "remove_marketplace",
    kind: "message",
    T: PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview,
    oneof: "action"
  }]),
  PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview = proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: SetTeamMarketplacePluginPoliciesRequest_Policy,
    repeated: !0
  }], {
    localName: "PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview"
  }),
  PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview = proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview", [], {
    localName: "PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview"
  }),
  PreviewTeamMarketplaceMcpImpactResponse = proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse", () => [{
    no: 1,
    name: "impacted_plugins",
    kind: "message",
    T: PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin,
    repeated: !0
  }]),
  PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin = proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin", () => [{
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
  GetPullRequestForBranchRequest = proto3.makeMessageType("aiserver.v1.GetPullRequestForBranchRequest", () => [{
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
  GetPullRequestForBranchResponse = proto3.makeMessageType("aiserver.v1.GetPullRequestForBranchResponse", () => [{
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
  GetManagedSkillsRequest = proto3.makeMessageType("aiserver.v1.GetManagedSkillsRequest", []),
  ManagedSkill = proto3.makeMessageType("aiserver.v1.ManagedSkill", () => [{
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
    T: CustomModeDescriptor,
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
  GetManagedSkillsResponse = proto3.makeMessageType("aiserver.v1.GetManagedSkillsResponse", () => [{
    no: 1,
    name: "skills",
    kind: "message",
    T: ManagedSkill,
    repeated: !0
  }]),
  GetCursorUserStateRequest = proto3.makeMessageType("aiserver.v1.GetCursorUserStateRequest", []),
  GetCursorUserStateResponse = proto3.makeMessageType("aiserver.v1.GetCursorUserStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: Struct
  }]),
  SetJobDataRequest = proto3.makeMessageType("aiserver.v1.SetJobDataRequest", () => [{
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
  SetJobDataResponse = proto3.makeMessageType("aiserver.v1.SetJobDataResponse", []),
  GetJiraInstallUrlRequest = proto3.makeMessageType("aiserver.v1.GetJiraInstallUrlRequest", []),
  GetJiraInstallUrlResponse = proto3.makeMessageType("aiserver.v1.GetJiraInstallUrlResponse", () => [{
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9
  }]),
  LinkJiraInstallationRequest = proto3.makeMessageType("aiserver.v1.LinkJiraInstallationRequest", () => [{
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
  LinkJiraInstallationResponse = proto3.makeMessageType("aiserver.v1.LinkJiraInstallationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetJiraStatusRequest = proto3.makeMessageType("aiserver.v1.GetJiraStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetJiraStatusResponse = proto3.makeMessageType("aiserver.v1.GetJiraStatusResponse", () => [{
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
  }]),
  JiraInstallation = proto3.makeMessageType("aiserver.v1.JiraInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cloud_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "site_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "linked_user_count",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "active_task_count",
    kind: "scalar",
    T: 13
  }]),
  ListJiraInstallationsRequest = proto3.makeMessageType("aiserver.v1.ListJiraInstallationsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListJiraInstallationsResponse = proto3.makeMessageType("aiserver.v1.ListJiraInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: JiraInstallation,
    repeated: !0
  }]),
  GetBitbucketForgeStatusRequest = proto3.makeMessageType("aiserver.v1.GetBitbucketForgeStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetBitbucketForgeStatusResponse = proto3.makeMessageType("aiserver.v1.GetBitbucketForgeStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "base_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "workspace_settings_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DisconnectJiraRequest = proto3.makeMessageType("aiserver.v1.DisconnectJiraRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cloud_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DisconnectJiraResponse = proto3.makeMessageType("aiserver.v1.DisconnectJiraResponse", []),
  DisconnectBitbucketForgeRequest = proto3.makeMessageType("aiserver.v1.DisconnectBitbucketForgeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  DisconnectBitbucketForgeResponse = proto3.makeMessageType("aiserver.v1.DisconnectBitbucketForgeResponse", []),
  JiraProject = proto3.makeMessageType("aiserver.v1.JiraProject", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  GetJiraProjectsRequest = proto3.makeMessageType("aiserver.v1.GetJiraProjectsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cloud_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetJiraProjectsResponse = proto3.makeMessageType("aiserver.v1.GetJiraProjectsResponse", () => [{
    no: 1,
    name: "projects",
    kind: "message",
    T: JiraProject,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetJiraTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.GetJiraTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "cloud_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetJiraTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.GetJiraTeamSettingsResponse", () => [{
    no: 1,
    name: "require_user_auth",
    kind: "scalar",
    T: 8
  }]),
  UpdateJiraTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "require_user_auth",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "cloud_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateJiraTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsResponse", []),
  JiraRoutingRule = proto3.makeMessageType("aiserver.v1.JiraRoutingRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "rule_text",
    kind: "scalar",
    T: 9
  }]),
  GetJiraRoutingRulesRequest = proto3.makeMessageType("aiserver.v1.GetJiraRoutingRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetJiraRoutingRulesResponse = proto3.makeMessageType("aiserver.v1.GetJiraRoutingRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: JiraRoutingRule,
    repeated: !0
  }]),
  CreateJiraRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.CreateJiraRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "rule_text",
    kind: "scalar",
    T: 9
  }]),
  CreateJiraRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.CreateJiraRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: JiraRoutingRule
  }]),
  UpdateJiraRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "rule_text",
    kind: "scalar",
    T: 9
  }]),
  UpdateJiraRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: JiraRoutingRule
  }]),
  DeleteJiraRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteJiraRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleResponse", []),
  LinkJiraUserRequest = proto3.makeMessageType("aiserver.v1.LinkJiraUserRequest", () => [{
    no: 1,
    name: "cloud_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "jira_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "link_token",
    kind: "scalar",
    T: 9
  }]),
  LinkJiraUserResponse = proto3.makeMessageType("aiserver.v1.LinkJiraUserResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ListJiraUserLinksRequest = proto3.makeMessageType("aiserver.v1.ListJiraUserLinksRequest", [])