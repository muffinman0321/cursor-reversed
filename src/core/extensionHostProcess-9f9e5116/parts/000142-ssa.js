ssa = t.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalRequest", () => [{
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
  osa = t.makeMessageType("aiserver.v1.RemoveOrganizationMemberInternalResponse", () => [{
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
  isa = t.makeMessageType("aiserver.v1.SubmitPluginForApprovalRequest", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }]),
  lsa = t.makeMessageType("aiserver.v1.SubmitPluginForApprovalResponse", () => [{
    no: 1,
    name: "plugin",
    kind: "message",
    T: Ut
  }]),
  msa = t.makeMessageType("aiserver.v1.ApprovePluginRequest", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }]),
  csa = t.makeMessageType("aiserver.v1.ApprovePluginResponse", () => [{
    no: 1,
    name: "plugin",
    kind: "message",
    T: Ut
  }]),
  dsa = t.makeMessageType("aiserver.v1.RejectPluginRequest", () => [{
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
  usa = t.makeMessageType("aiserver.v1.RejectPluginResponse", () => [{
    no: 1,
    name: "plugin",
    kind: "message",
    T: Ut
  }]),
  psa = t.makeMessageType("aiserver.v1.ListUserPluginInstallsRequest", () => [{
    no: 1,
    name: "use_replica",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _sa = t.makeMessageType("aiserver.v1.ListUserPluginInstallsResponse", () => [{
    no: 1,
    name: "installs",
    kind: "message",
    T: hL,
    repeated: !0
  }]),
  Tsa = t.makeMessageType("aiserver.v1.InstallUserPluginRequest", () => [{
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
    T: ge
  }]),
  gsa = t.makeMessageType("aiserver.v1.InstallUserPluginResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: hL
  }]),
  ksa = t.makeMessageType("aiserver.v1.UpdateUserPluginInstallRequest", () => [{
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
    T: ge
  }]),
  vsa = t.makeMessageType("aiserver.v1.UpdateUserPluginInstallResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: hL
  }]),
  hsa = t.makeMessageType("aiserver.v1.UninstallUserPluginRequest", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }]),
  fsa = t.makeMessageType("aiserver.v1.UninstallUserPluginResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Esa = t.makeMessageType("aiserver.v1.TeamPluginPopularityCount", () => [{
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
  Rsa = t.makeMessageType("aiserver.v1.GetTeamPluginPopularityRequest", () => [{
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
  Ssa = t.makeMessageType("aiserver.v1.GetTeamPluginPopularityResponse", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: Esa,
    repeated: !0
  }]),
  ysa = t.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "primitive_type",
    kind: "enum",
    T: t.getEnumType(ane)
  }, {
    no: 3,
    name: "interval",
    kind: "enum",
    T: t.getEnumType(pUn)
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
  Csa = t.makeMessageType("aiserver.v1.TeamPluginPrimitiveUsageRow", () => [{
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
    T: t.getEnumType(ane)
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
  Isa = t.makeMessageType("aiserver.v1.GetTeamPluginPrimitiveUsageResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: Csa,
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
  Asa = t.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsRequest", () => [{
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
  Nsa = t.makeMessageType("aiserver.v1.ListTeamAvailableMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Ut,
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
  Msa = t.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Osa = t.makeMessageType("aiserver.v1.GetTeamPinnedMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Ut,
    repeated: !0
  }]),
  Psa = t.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsRequest", () => [{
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
  bsa = t.makeMessageType("aiserver.v1.UpdateTeamPinnedMarketplacePluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Ut,
    repeated: !0
  }]),
  Dsa = t.makeMessageType("aiserver.v1.InstallTeamPluginRequest", () => [{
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
  Ete = t.makeMessageType("aiserver.v1.TeamPluginMcpServer", () => [{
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
  Usa = t.makeMessageType("aiserver.v1.InstallTeamPluginResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: kte
  }, {
    no: 2,
    name: "mcp_servers",
    kind: "message",
    T: Ete,
    repeated: !0
  }]),
  wsa = t.makeMessageType("aiserver.v1.UpdateTeamPluginInstallRequest", () => [{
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
  Lsa = t.makeMessageType("aiserver.v1.UpdateTeamPluginInstallResponse", () => [{
    no: 1,
    name: "install",
    kind: "message",
    T: kte
  }]),
  Gsa = t.makeMessageType("aiserver.v1.UninstallTeamPluginRequest", () => [{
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
  xsa = t.makeMessageType("aiserver.v1.UninstallTeamPluginResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Bsa = t.makeMessageType("aiserver.v1.GetEffectiveUserPluginsRequest", () => [{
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
  Rte = t.makeMessageType("aiserver.v1.EffectivePlugin", () => [{
    no: 1,
    name: "plugin",
    kind: "message",
    T: Ut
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
    T: ge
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
    T: t.getEnumType(_Un)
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
    T: t.getEnumType(sl)
  }, {
    no: 13,
    name: "viewer_can_unpublish",
    kind: "scalar",
    T: 8
  }]),
  Fsa = t.makeMessageType("aiserver.v1.GetEffectiveUserPluginsResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Rte,
    repeated: !0
  }, {
    no: 2,
    name: "marketplaces",
    kind: "message",
    T: ml,
    repeated: !0
  }]),
  qsa = t.makeMessageType("aiserver.v1.PluginRef", () => [{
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
  Hsa = t.makeMessageType("aiserver.v1.ResolvePluginsByRefRequest", () => [{
    no: 1,
    name: "refs",
    kind: "message",
    T: qsa,
    repeated: !0
  }]),
  Vsa = t.makeMessageType("aiserver.v1.ResolvePluginsByRefResponse", () => [{
    no: 1,
    name: "plugins",
    kind: "message",
    T: Ut,
    repeated: !0
  }]),
  Wsa = t.makeMessageType("aiserver.v1.ListMarketplacesRequest", []),
  Ksa = t.makeMessageType("aiserver.v1.ListMarketplacesResponse", () => [{
    no: 1,
    name: "marketplaces",
    kind: "message",
    T: ml,
    repeated: !0
  }]),
  $sa = t.makeMessageType("aiserver.v1.AddMarketplaceRequest", () => [{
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
  zsa = t.makeMessageType("aiserver.v1.AddMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: ml
  }]),
  Ysa = t.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  jsa = t.makeMessageType("aiserver.v1.GetOrCreateDefaultTeamMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }]),
  Xsa = t.makeMessageType("aiserver.v1.UpdateMarketplaceRequest", () => [{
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
  Jsa = t.makeMessageType("aiserver.v1.UpdateMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: ml
  }]),
  Qsa = t.makeMessageType("aiserver.v1.RemoveMarketplaceRequest", () => [{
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
  Zsa = t.makeMessageType("aiserver.v1.RemoveMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  eoa = t.makeMessageType("aiserver.v1.RefreshMarketplaceRequest", () => [{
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
  noa = t.makeMessageType("aiserver.v1.RefreshMarketplaceResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: ml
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
  aoa = t.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesRequest", () => [{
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
  toa = t.makeMessageType("aiserver.v1.ReindexAndApplyTeamMarketplaceChangesResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Ste,
    repeated: !0
  }, {
    no: 3,
    name: "removed_plugin_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  roa = t.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsRequest", () => [{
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
    T: soa,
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
  soa = t.makeMessageType("aiserver.v1.RegisterPluginEntry", () => [{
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
    T: Sg,
    repeated: !0
  }, {
    no: 9,
    name: "subagents",
    kind: "message",
    T: _L,
    repeated: !0
  }, {
    no: 10,
    name: "hooks",
    kind: "message",
    T: TL,
    repeated: !0
  }, {
    no: 11,
    name: "rules",
    kind: "message",
    T: gL,
    repeated: !0
  }, {
    no: 12,
    name: "mcp_servers",
    kind: "message",
    T: kL,
    repeated: !0
  }, {
    no: 13,
    name: "commands",
    kind: "message",
    T: cC,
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
    T: ge
  }, {
    no: 16,
    name: "min_client_versions",
    kind: "message",
    T: vL,
    opt: !0
  }]),
  ooa = t.makeMessageType("aiserver.v1.RegisterMarketplaceAndPluginsResponse", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Ste,
    repeated: !0
  }]),
  Ste = t.makeMessageType("aiserver.v1.RegisteredPlugin", () => [{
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
  yte = t.makeMessageType("aiserver.v1.MarketplaceAccessGrant", () => [{
    no: 1,
    name: "principal_kind",
    kind: "enum",
    T: t.getEnumType(TUn)
  }, {
    no: 2,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }]),
  ioa = t.makeMessageType("aiserver.v1.TeamMarketplaceConfig", () => [{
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
    T: yte,
    repeated: !0
  }]),
  loa = t.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigRequest", () => [{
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
    T: yte,
    repeated: !0
  }, {
    no: 5,
    name: "sync_access_grants",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  moa = t.makeMessageType("aiserver.v1.UpdateTeamMarketplaceConfigResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: ml
  }]),
  coa = t.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryRequest", () => [{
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
  doa = t.makeMessageType("aiserver.v1.SetTeamMarketplaceRepositoryResponse", () => [{
    no: 1,
    name: "marketplace",
    kind: "message",
    T: ml
  }]),
  uoa = t.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionRequest", () => [{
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
  poa = t.makeMessageType("aiserver.v1.SetMarketplaceOriginDistributionResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  _oa = t.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusRequest", () => [{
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
  Toa = t.makeMessageType("aiserver.v1.GetMarketplaceOriginDistributionStatusResponse", () => [{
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
  goa = t.makeMessageType("aiserver.v1.TeamMarketplacePluginPolicy", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "install_mode",
    kind: "enum",
    T: t.getEnumType(Hw)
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
  koa = t.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest", () => [{
    no: 1,
    name: "marketplace_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "policies",
    kind: "message",
    T: Cte,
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
  Cte = t.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesRequest.Policy", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "install_mode",
    kind: "enum",
    T: t.getEnumType(Hw)
  }], {
    localName: "SetTeamMarketplacePluginPoliciesRequest_Policy"
  }),
  voa = t.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: goa,
    repeated: !0
  }, {
    no: 2,
    name: "mcp_servers",
    kind: "message",
    T: Ete,
    repeated: !0
  }]),
  hoa = t.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesRequest", () => [{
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
    T: ge
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  foa = t.makeMessageType("aiserver.v1.CompleteSharepointOauthRequest", () => [{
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
  Eoa = t.makeMessageType("aiserver.v1.CompleteSharepointOauthResponse", []),
  Roa = t.makeMessageType("aiserver.v1.GetTeamSharepointConnectorRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Soa = t.makeMessageType("aiserver.v1.GetTeamSharepointConnectorResponse", () => [{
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
  yoa = t.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesRequest", () => [{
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
  Coa = t.makeMessageType("aiserver.v1.SetTeamSharepointAllowedSitesResponse", []),
  Ioa = t.makeMessageType("aiserver.v1.DisconnectTeamSharepointRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Aoa = t.makeMessageType("aiserver.v1.DisconnectTeamSharepointResponse", []),
  Noa = t.makeMessageType("aiserver.v1.SetTeamMarketplacePluginPolicyVariablesResponse", () => [{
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
  Moa = t.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceRequest", () => [{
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
  Ooa = t.makeMessageType("aiserver.v1.LinkPluginsToTeamMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Poa = t.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceRequest", () => [{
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
  boa = t.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Doa = t.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest", () => [{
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
    T: Uoa,
    oneof: "action"
  }, {
    no: 4,
    name: "remove_marketplace",
    kind: "message",
    T: woa,
    oneof: "action"
  }]),
  Uoa = t.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: Cte,
    repeated: !0
  }], {
    localName: "PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview"
  }),
  woa = t.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview", [], {
    localName: "PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview"
  }),
  Loa = t.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse", () => [{
    no: 1,
    name: "impacted_plugins",
    kind: "message",
    T: Goa,
    repeated: !0
  }]),
  Goa = t.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin", () => [{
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
  xoa = t.makeMessageType("aiserver.v1.GetPullRequestForBranchRequest", () => [{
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
  Boa = t.makeMessageType("aiserver.v1.GetPullRequestForBranchResponse", () => [{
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
  Foa = t.makeMessageType("aiserver.v1.GetManagedSkillsRequest", []),
  qoa = t.makeMessageType("aiserver.v1.ManagedSkill", () => [{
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
    T: VU,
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
  Hoa = t.makeMessageType("aiserver.v1.GetManagedSkillsResponse", () => [{
    no: 1,
    name: "skills",
    kind: "message",
    T: qoa,
    repeated: !0
  }]),
  Voa = t.makeMessageType("aiserver.v1.GetCursorUserStateRequest", []),
  Woa = t.makeMessageType("aiserver.v1.GetCursorUserStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: ge
  }]),
  Koa = t.makeMessageType("aiserver.v1.SetJobDataRequest", () => [{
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
  $oa = t.makeMessageType("aiserver.v1.SetJobDataResponse", []),
  zoa = t.makeMessageType("aiserver.v1.GetJiraInstallUrlRequest", []),
  Yoa = t.makeMessageType("aiserver.v1.GetJiraInstallUrlResponse", () => [{
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9
  }]),
  joa = t.makeMessageType("aiserver.v1.LinkJiraInstallationRequest", () => [{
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
  Xoa = t.makeMessageType("aiserver.v1.LinkJiraInstallationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Joa = t.makeMessageType("aiserver.v1.GetJiraStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Qoa = t.makeMessageType("aiserver.v1.GetJiraStatusResponse", () => [{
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
  Zoa = t.makeMessageType("aiserver.v1.JiraInstallation", () => [{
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
  eia = t.makeMessageType("aiserver.v1.ListJiraInstallationsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  nia = t.makeMessageType("aiserver.v1.ListJiraInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: Zoa,
    repeated: !0
  }]),
  aia = t.makeMessageType("aiserver.v1.GetBitbucketForgeStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  tia = t.makeMessageType("aiserver.v1.GetBitbucketForgeStatusResponse", () => [{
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
  ria = t.makeMessageType("aiserver.v1.DisconnectJiraRequest", () => [{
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
  sia = t.makeMessageType("aiserver.v1.DisconnectJiraResponse", []),
  oia = t.makeMessageType("aiserver.v1.DisconnectBitbucketForgeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  iia = t.makeMessageType("aiserver.v1.DisconnectBitbucketForgeResponse", []),
  lia = t.makeMessageType("aiserver.v1.JiraProject", () => [{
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
  mia = t.makeMessageType("aiserver.v1.GetJiraProjectsRequest", () => [{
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
  cia = t.makeMessageType("aiserver.v1.GetJiraProjectsResponse", () => [{
    no: 1,
    name: "projects",
    kind: "message",
    T: lia,
    repeated: !0
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dia = t.makeMessageType("aiserver.v1.GetJiraTeamSettingsRequest", () => [{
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
  uia = t.makeMessageType("aiserver.v1.GetJiraTeamSettingsResponse", () => [{
    no: 1,
    name: "require_user_auth",
    kind: "scalar",
    T: 8
  }]),
  pia = t.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsRequest", () => [{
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
  _ia = t.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsResponse", []),
  fL = t.makeMessageType("aiserver.v1.JiraRoutingRule", () => [{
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
  Tia = t.makeMessageType("aiserver.v1.GetJiraRoutingRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  gia = t.makeMessageType("aiserver.v1.GetJiraRoutingRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: fL,
    repeated: !0
  }]),
  kia = t.makeMessageType("aiserver.v1.CreateJiraRoutingRuleRequest", () => [{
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
  via = t.makeMessageType("aiserver.v1.CreateJiraRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: fL
  }]),
  hia = t.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleRequest", () => [{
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
  fia = t.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: fL
  }]),
  Eia = t.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleRequest", () => [{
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
  Ria = t.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleResponse", []),
  Sia = t.makeMessageType("aiserver.v1.LinkJiraUserRequest", () => [{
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
  yia = t.makeMessageType("aiserver.v1.LinkJiraUserResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Cia = t.makeMessageType("aiserver.v1.ListJiraUserLinksRequest", []),
  Iia = t.makeMessageType("aiserver.v1.ListJiraUserLinksResponse", () => [{
    no: 1,
    name: "links",
    kind: "message",
    T: Aia,
    repeated: !0
  }]),
  Aia = t.makeMessageType("aiserver.v1.JiraUserLink", () => [{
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
    name: "linked_at_ms",
    kind: "scalar",
    T: 3
  }]),
  Nia = t.makeMessageType("aiserver.v1.UnlinkJiraUserRequest", () => [{
    no: 1,
    name: "cloud_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "jira_account_id",
    kind: "scalar",
    T: 9
  }]),
  Mia = t.makeMessageType("aiserver.v1.UnlinkJiraUserResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Oia = t.makeMessageType("aiserver.v1.ListFinancialConnectionsRequest", [])