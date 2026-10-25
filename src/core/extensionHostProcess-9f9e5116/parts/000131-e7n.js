e7n = t.makeMessageType("aiserver.v1.AutoRunSandboxingControls", () => [{
    no: 1,
    name: "sandboxing",
    kind: "enum",
    T: t.getEnumType(k9n)
  }, {
    no: 2,
    name: "sandbox_networking",
    kind: "enum",
    T: t.getEnumType(v9n)
  }, {
    no: 3,
    name: "sandbox_git",
    kind: "enum",
    T: t.getEnumType(h9n)
  }, {
    no: 4,
    name: "sandbox_read_boundary",
    kind: "enum",
    T: t.getEnumType(f9n)
  }, {
    no: 5,
    name: "sandbox_read_allowlist_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "allow_user_override_sandbox_read_allowlist",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Qne = t.makeMessageType("aiserver.v1.PromptDeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Zne = t.makeMessageType("aiserver.v1.CommandDeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  eae = t.makeMessageType("aiserver.v1.DeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allow_public_deeplinks",
    kind: "scalar",
    T: 8
  }]),
  nae = t.makeMessageType("aiserver.v1.GithubIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  aae = t.makeMessageType("aiserver.v1.GitlabIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  tae = t.makeMessageType("aiserver.v1.BitbucketIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  rae = t.makeMessageType("aiserver.v1.SlackIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  sae = t.makeMessageType("aiserver.v1.LinearIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  oae = t.makeMessageType("aiserver.v1.JiraIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  iae = t.makeMessageType("aiserver.v1.WorkspaceTrustControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  $y = t.makeMessageType("aiserver.v1.SharedConversationSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allowed_visibilities",
    kind: "enum",
    T: t.getEnumType(Iu),
    repeated: !0
  }, {
    no: 3,
    name: "allow_public_indexing",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  zy = t.makeMessageType("aiserver.v1.SharedCanvasSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Yy = t.makeMessageType("aiserver.v1.PublicProfileSettings", () => [{
    no: 1,
    name: "public_visibility_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "policy",
    kind: "scalar",
    T: 9
  }]),
  lae = t.makeMessageType("aiserver.v1.CursorBlameSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  jy = t.makeMessageType("aiserver.v1.ProjectsSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  mae = t.makeMessageType("aiserver.v1.UserAgentStoreSkillsSyncSettings", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  n7n = t.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsRequest", []),
  a7n = t.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "disabled_by_team_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "disabled_by_privacy_mode",
    kind: "scalar",
    T: 8
  }]),
  t7n = t.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsRequest", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  r7n = t.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsResponse", []),
  cae = t.makeMessageType("aiserver.v1.ExtensionSigningSettings", () => [{
    no: 1,
    name: "verification_enabled",
    kind: "scalar",
    T: 8
  }]),
  dae = t.makeMessageType("aiserver.v1.ExtensionInstallCooldownSettings", () => [{
    no: 1,
    name: "cooldown_hours",
    kind: "scalar",
    T: 5
  }]),
  uae = t.makeMessageType("aiserver.v1.AttributionControls", () => [{
    no: 1,
    name: "disable_attribution",
    kind: "scalar",
    T: 8
  }]),
  pae = t.makeMessageType("aiserver.v1.TeamAdminModelRef", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: _ae,
    repeated: !0
  }]),
  _ae = t.makeMessageType("aiserver.v1.TeamAdminModelRef.ModelParameterValue", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }], {
    localName: "TeamAdminModelRef_ModelParameterValue"
  }),
  s7n = t.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetRule", () => [{
    no: 1,
    name: "source_model",
    kind: "message",
    T: pae
  }, {
    no: 2,
    name: "target_model",
    kind: "message",
    T: pae
  }]),
  Tae = t.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "rules",
    kind: "message",
    T: s7n,
    repeated: !0
  }]),
  gae = t.makeMessageType("aiserver.v1.LocalToolControls", () => [{
    no: 1,
    name: "permission_ceiling",
    kind: "enum",
    T: t.getEnumType(kg)
  }]),
  Ou = t.makeMessageType("aiserver.v1.SandNetworkControls", () => [{
    no: 1,
    name: "egress_mode",
    kind: "enum",
    T: t.getEnumType(E9n)
  }, {
    no: 2,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "locked",
    kind: "scalar",
    T: 8
  }]),
  kae = t.makeMessageType("aiserver.v1.SandActionAuditSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  vae = t.makeMessageType("aiserver.v1.SandAutoReviewControls", () => [{
    no: 1,
    name: "enforce_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "update_instructions",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  o7n = t.makeMessageType("aiserver.v1.SandLocalEgressControls", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  i7n = t.makeMessageType("aiserver.v1.SandShareBotExportSettings", () => [{
    no: 1,
    name: "policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  l7n = t.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  m7n = t.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: i7n
  }, {
    no: 2,
    name: "effective_policy",
    kind: "scalar",
    T: 9
  }]),
  c7n = t.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "policy",
    kind: "scalar",
    T: 9
  }]),
  d7n = t.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsResponse", []),
  Xy = t.makeMessageType("aiserver.v1.GrokBotAutoReviewRules", () => [{
    no: 1,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  u7n = t.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "action_recording",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "enforce_auto_review",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "auto_review_rules",
    kind: "message",
    T: Xy
  }, {
    no: 5,
    name: "local_execution_ceiling",
    kind: "enum",
    T: t.getEnumType(kg),
    opt: !0
  }, {
    no: 6,
    name: "local_egress_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "agent_email_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "box_sudo_disallowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "cloud_agent_secret_forwarding_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "meetings_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "pages_team_sharing_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  p7n = t.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesResponse", []),
  hae = t.makeMessageType("aiserver.v1.SandHibernatedOwnerVmTerminationSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "minimum_hibernation_days",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deletes_files",
    kind: "scalar",
    T: 8
  }]),
  _7n = t.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  T7n = t.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: hae
  }]),
  g7n = t.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "acknowledged_file_deletion",
    kind: "scalar",
    T: 8
  }]),
  k7n = t.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: hae
  }]),
  Jy = t.makeMessageType("aiserver.v1.TeamGrokBotDefaultAudience", () => [{
    no: 1,
    name: "all_team",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  v7n = t.makeMessageType("aiserver.v1.TeamGrokBotDefaultAgent", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "audience",
    kind: "message",
    T: Jy
  }]),
  h7n = t.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  f7n = t.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: v7n,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  E7n = t.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "audience",
    kind: "message",
    T: Jy
  }]),
  R7n = t.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceResponse", () => [{
    no: 1,
    name: "audience",
    kind: "message",
    T: Jy
  }]),
  fae = t.makeMessageType("aiserver.v1.TeamGrokBotAgentAccess", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "message",
    T: Pw
  }, {
    no: 3,
    name: "creator_user_id",
    kind: "scalar",
    T: 5
  }]),
  S7n = t.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "lists_cross_tier_principals",
    kind: "scalar",
    T: 8
  }]),
  y7n = t.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: fae,
    repeated: !0
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "setting_up_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  C7n = t.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "update",
    kind: "message",
    T: fee
  }]),
  I7n = t.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "message",
    T: fae
  }]),
  Eae = t.makeMessageType("aiserver.v1.GlassSettings", () => [{
    no: 1,
    name: "allowed_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "allow_all_team_members",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  A7n = t.makeMessageType("aiserver.v1.ModelAllowlistParameterRestriction", () => [{
    no: 1,
    name: "allowed_values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  N7n = t.makeMessageType("aiserver.v1.ModelAllowlistParameterGrant", () => [{
    no: 1,
    name: "granted_values",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  M7n = t.makeMessageType("aiserver.v1.ModelAllowlistModelEntry", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "parameter_restrictions",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: A7n
    }
  }, {
    no: 3,
    name: "parameter_grants",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: N7n
    }
  }, {
    no: 4,
    name: "default_parameter_values",
    kind: "message",
    T: _ae,
    repeated: !0
  }]),
  O7n = t.makeMessageType("aiserver.v1.ModelAllowlistProviderEntry", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "models",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: M7n
    }
  }]),
  Eg = t.makeMessageType("aiserver.v1.ModelAllowlistByokEntry", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  P7n = t.makeMessageType("aiserver.v1.ModelAllowlistByok", () => [{
    no: 1,
    name: "openai",
    kind: "message",
    T: Eg,
    opt: !0
  }, {
    no: 2,
    name: "anthropic",
    kind: "message",
    T: Eg,
    opt: !0
  }, {
    no: 3,
    name: "google",
    kind: "message",
    T: Eg,
    opt: !0
  }, {
    no: 4,
    name: "azure",
    kind: "message",
    T: Eg,
    opt: !0
  }, {
    no: 5,
    name: "bedrock",
    kind: "message",
    T: Eg,
    opt: !0
  }]),
  Pu = t.makeMessageType("aiserver.v1.ModelAllowlist", () => [{
    no: 1,
    name: "new_provider_default",
    kind: "enum",
    T: t.getEnumType(Rae)
  }, {
    no: 2,
    name: "new_model_default",
    kind: "enum",
    T: t.getEnumType(Rae)
  }, {
    no: 3,
    name: "providers",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: O7n
    }
  }, {
    no: 4,
    name: "byok",
    kind: "message",
    T: P7n,
    opt: !0
  }, {
    no: 5,
    name: "new_model_default_enabled_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "new_first_party_model_default",
    kind: "enum",
    T: t.getEnumType(b7n),
    opt: !0
  }, {
    no: 7,
    name: "can_set_first_party_default_manually",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "new_first_party_model_default_enabled_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "first_party_pending_models",
    kind: "message",
    T: D7n,
    repeated: !0
  }]),
  Rae = t.makeEnum("aiserver.v1.ModelAllowlist.DefaultBehavior", [{
    no: 0,
    name: "DEFAULT_BEHAVIOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DEFAULT_BEHAVIOR_ENABLED",
    localName: "ENABLED"
  }, {
    no: 2,
    name: "DEFAULT_BEHAVIOR_DISABLED",
    localName: "DISABLED"
  }]),
  b7n = t.makeEnum("aiserver.v1.ModelAllowlist.FirstPartyModelDefault", [{
    no: 0,
    name: "FIRST_PARTY_MODEL_DEFAULT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FIRST_PARTY_MODEL_DEFAULT_IMMEDIATELY",
    localName: "IMMEDIATELY"
  }, {
    no: 2,
    name: "FIRST_PARTY_MODEL_DEFAULT_AFTER_7_DAYS",
    localName: "AFTER_7_DAYS"
  }, {
    no: 3,
    name: "FIRST_PARTY_MODEL_DEFAULT_MANUALLY",
    localName: "MANUALLY"
  }]),
  D7n = t.makeMessageType("aiserver.v1.FirstPartyPendingModel", () => [{
    no: 1,
    name: "mcid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enables_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  U7n = t.makeMessageType("aiserver.v1.LlmGatewayTeamCredentialStatus", () => [{
    no: 1,
    name: "configured",
    kind: "scalar",
    T: 8
  }]),
  Qy = t.makeMessageType("aiserver.v1.TeamLlmGatewayCredentialStatus", () => [{
    no: 1,
    name: "configured",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "credential_version",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "updated_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  w7n = t.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  L7n = t.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Qy
  }]),
  G7n = t.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }]),
  x7n = t.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Qy
  }]),
  B7n = t.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }]),
  F7n = t.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Qy
  }]),
  q7n = t.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  H7n = t.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Qy
  }]),
  V7n = t.makeMessageType("aiserver.v1.LlmGatewayModelDiscoverySource", () => [{
    no: 1,
    name: "family",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "discovery_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "adapter",
    kind: "scalar",
    T: 9
  }]),
  Qw = t.makeMessageType("aiserver.v1.LlmGatewayModelDiscovery", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "sources",
    kind: "message",
    T: V7n,
    repeated: !0
  }, {
    no: 3,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(C9n)
  }]),
  W7n = t.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model_discovery",
    kind: "message",
    T: Qw
  }]),
  K7n = t.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryResponse", () => [{
    no: 1,
    name: "model_discovery",
    kind: "message",
    T: Qw
  }]),
  $7n = t.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "endpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  z7n = t.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsResponse", () => [{
    no: 1,
    name: "endpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  Sae = t.makeMessageType("aiserver.v1.LlmGatewaySettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "endpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 9,
    name: "outbound_model_prefixes",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 10,
    name: "outbound_model_rewrites",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "audience",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "routing",
    kind: "message",
    T: Y7n
  }, {
    no: 5,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "auth_mode",
    kind: "enum",
    T: t.getEnumType(R9n)
  }, {
    no: 7,
    name: "team_credential_status",
    kind: "message",
    T: U7n
  }, {
    no: 8,
    name: "credential_source_strategy",
    kind: "enum",
    T: t.getEnumType(y9n)
  }, {
    no: 11,
    name: "model_discovery",
    kind: "message",
    T: Qw
  }, {
    no: 12,
    name: "routing_mode",
    kind: "enum",
    T: t.getEnumType(S9n)
  }]),
  Y7n = t.makeMessageType("aiserver.v1.LlmGatewayRouting", () => [{
    no: 1,
    name: "providers",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: j7n
    }
  }]),
  j7n = t.makeMessageType("aiserver.v1.LlmGatewayRoutingProviderEntry", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "models",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: X7n
    }
  }]),
  X7n = t.makeMessageType("aiserver.v1.LlmGatewayRoutedModelEntry", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Zw = t.makeMessageType("aiserver.v1.AutoReviewRunModeReset", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  J7n = t.makeMessageType("aiserver.v1.InboundIpAllowlistEntry", () => [{
    no: 1,
    name: "cidr",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Q7n = t.makeMessageType("aiserver.v1.InboundIpAllowlist", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: J7n,
    repeated: !0
  }]),
  eL = t.makeMessageType("aiserver.v1.GetTeamAdminSettingsResponse", () => [{
    no: 1,
    name: "allowed_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "blocked_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }, {
    no: 4,
    name: "cursor_ignore_controls",
    kind: "message",
    T: $ne
  }, {
    no: 5,
    name: "dot_cursor_protection",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll,
    opt: !0
  }, {
    no: 7,
    name: "background_agent_settings",
    kind: "message",
    T: Ky,
    opt: !0
  }, {
    no: 8,
    name: "cli_settings",
    kind: "message",
    T: jne,
    opt: !0
  }, {
    no: 9,
    name: "mcp_controls",
    kind: "message",
    T: Jne,
    opt: !0
  }, {
    no: 10,
    name: "prompt_deeplink_controls",
    kind: "message",
    T: Qne,
    opt: !0
  }, {
    no: 11,
    name: "command_deeplink_controls",
    kind: "message",
    T: Zne,
    opt: !0
  }, {
    no: 12,
    name: "deeplink_controls",
    kind: "message",
    T: eae,
    opt: !0
  }, {
    no: 13,
    name: "github_integration_settings",
    kind: "message",
    T: nae,
    opt: !0
  }, {
    no: 14,
    name: "slack_integration_settings",
    kind: "message",
    T: rae,
    opt: !0
  }, {
    no: 15,
    name: "linear_integration_settings",
    kind: "message",
    T: sae,
    opt: !0
  }, {
    no: 16,
    name: "workspace_trust_controls",
    kind: "message",
    T: iae,
    opt: !0
  }, {
    no: 17,
    name: "gitlab_integration_settings",
    kind: "message",
    T: aae,
    opt: !0
  }, {
    no: 18,
    name: "browser_features",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 23,
    name: "browser_origin_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 19,
    name: "byok_disabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 20,
    name: "dashboard_analytics_requires_admin",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "shared_conversation_settings",
    kind: "message",
    T: $y,
    opt: !0
  }, {
    no: 22,
    name: "allowed_extensions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 24,
    name: "disable_conversation_insights",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 25,
    name: "cursor_blame_settings",
    kind: "message",
    T: lae,
    opt: !0
  }, {
    no: 26,
    name: "network_denylist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 27,
    name: "network_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 28,
    name: "extension_signing_settings",
    kind: "message",
    T: cae,
    opt: !0
  }, {
    no: 29,
    name: "enforce_invite_domain_on_accept",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 30,
    name: "first_party_plugin_configuration",
    kind: "message",
    T: zne,
    opt: !0
  }, {
    no: 31,
    name: "attribution_controls",
    kind: "message",
    T: uae,
    opt: !0
  }, {
    no: 32,
    name: "allow_third_party_plugin_imports",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 44,
    name: "allow_user_local_plugin_imports",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 33,
    name: "glass_settings",
    kind: "message",
    T: Eae,
    opt: !0
  }, {
    no: 34,
    name: "new_chat_model_reset_settings",
    kind: "message",
    T: Tae,
    opt: !0
  }, {
    no: 35,
    name: "model_allowlist",
    kind: "message",
    T: Pu,
    opt: !0
  }, {
    no: 36,
    name: "jira_integration_settings",
    kind: "message",
    T: oae,
    opt: !0
  }, {
    no: 37,
    name: "pull_request_preferences",
    kind: "message",
    T: Yne,
    opt: !0
  }, {
    no: 38,
    name: "browser_settings",
    kind: "message",
    T: Xne,
    opt: !0
  }, {
    no: 39,
    name: "cloud_agent_egress_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 40,
    name: "mirror_sandbox_allowlist_for_egress",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 49,
    name: "auto_review",
    kind: "message",
    T: Mu
  }, {
    no: 60,
    name: "local_tool_controls",
    kind: "message",
    T: gae,
    opt: !0
  }, {
    no: 64,
    name: "sand_network_controls",
    kind: "message",
    T: Ou,
    opt: !0
  }, {
    no: 61,
    name: "sand_action_audit_settings",
    kind: "message",
    T: kae,
    opt: !0
  }, {
    no: 41,
    name: "remote_permissions_file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 46,
    name: "remote_permissions_file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 45,
    name: "local_permissions_file_path",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 47,
    name: "permissions_file_overrides_auto_run",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 42,
    name: "shared_canvas_settings",
    kind: "message",
    T: zy,
    opt: !0
  }, {
    no: 43,
    name: "invite_link_max_ttl_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 48,
    name: "extension_install_cooldown_settings",
    kind: "message",
    T: dae,
    opt: !0
  }, {
    no: 50,
    name: "public_profile_settings",
    kind: "message",
    T: Yy,
    opt: !0
  }, {
    no: 51,
    name: "bitbucket_integration_settings",
    kind: "message",
    T: tae,
    opt: !0
  }, {
    no: 52,
    name: "marketplace_leaderboard_disabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 53,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 54,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 55,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 56,
    name: "restrict_invites_to_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 57,
    name: "viewer_can_invite_members",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 58,
    name: "enforce_hooks_readiness",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 59,
    name: "llm_gateway",
    kind: "message",
    T: Sae,
    opt: !0
  }, {
    no: 62,
    name: "sand_onboarding",
    kind: "message",
    T: sHn,
    opt: !0
  }, {
    no: 63,
    name: "origin_disabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 65,
    name: "user_agent_store_skills_sync_settings",
    kind: "message",
    T: mae,
    opt: !0
  }, {
    no: 66,
    name: "auto_review_run_mode_reset",
    kind: "message",
    T: Zw
  }, {
    no: 67,
    name: "enterprise_grok_bot_trial_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 68,
    name: "sand_group_access_mode",
    kind: "enum",
    T: t.getEnumType(Uee)
  }, {
    no: 69,
    name: "sand_auto_review_controls",
    kind: "message",
    T: vae,
    opt: !0
  }, {
    no: 71,
    name: "remote_control_v2_policy",
    kind: "message",
    T: bw
  }, {
    no: 72,
    name: "sand_local_egress_controls",
    kind: "message",
    T: o7n,
    opt: !0
  }, {
    no: 73,
    name: "inbound_ip_allowlist",
    kind: "message",
    T: Q7n,
    opt: !0
  }, {
    no: 74,
    name: "projects_settings",
    kind: "message",
    T: jy,
    opt: !0
  }, {
    no: 75,
    name: "allow_skills_cli_installs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 76,
    name: "grok_bot_agent_email_controls",
    kind: "message",
    T: nHn,
    opt: !0
  }, {
    no: 77,
    name: "sand_box_sudo_controls",
    kind: "message",
    T: eHn,
    opt: !0
  }, {
    no: 78,
    name: "sand_box_restart",
    kind: "message",
    T: Z7n,
    opt: !0
  }, {
    no: 79,
    name: "origin_allow_public_repos",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 80,
    name: "cloud_agent_group_access_mode",
    kind: "enum",
    T: t.getEnumType(wee),
    opt: !0
  }, {
    no: 81,
    name: "allow_unlisted_plugins_and_mcp_servers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 82,
    name: "team_list_enforced",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 83,
    name: "grok_bot_secret_forwarding_controls",
    kind: "message",
    T: aHn,
    opt: !0
  }, {
    no: 84,
    name: "grok_bot_meetings_controls",
    kind: "message",
    T: tHn,
    opt: !0
  }, {
    no: 85,
    name: "team_list_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 86,
    name: "grok_bot_pages_sharing_controls",
    kind: "message",
    T: rHn,
    opt: !0
  }]),
  Z7n = t.makeMessageType("aiserver.v1.SandBoxRestart", () => [{
    no: 1,
    name: "required_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  eHn = t.makeMessageType("aiserver.v1.SandBoxSudoControls", () => [{
    no: 1,
    name: "disallowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  nHn = t.makeMessageType("aiserver.v1.GrokBotAgentEmailControls", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  aHn = t.makeMessageType("aiserver.v1.GrokBotSecretForwardingControls", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  tHn = t.makeMessageType("aiserver.v1.GrokBotMeetingsControls", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  rHn = t.makeMessageType("aiserver.v1.GrokBotPagesSharingControls", () => [{
    no: 1,
    name: "team_sharing_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  sHn = t.makeMessageType("aiserver.v1.SandOnboardingState", () => [{
    no: 1,
    name: "completed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "seen",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "checked_setup_checklist_items",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "skipped_setup_checklist_items",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "has_ever_completed",
    kind: "scalar",
    T: 8
  }]),
  oHn = t.makeMessageType("aiserver.v1.GetBaseTeamAdminSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }])