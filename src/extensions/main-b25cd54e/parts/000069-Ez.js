Ez = $e.makeMessageType("aiserver.v1.BrowserAccessControl", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "allowlist_config",
      kind: "enum",
      T: $e.getEnumType(oU)
    }]),
    vz = $e.makeMessageType("aiserver.v1.BrowserSettings", () => [{
      no: 1,
      name: "access_control",
      kind: "message",
      T: Ez
    }]),
    yz = $e.makeMessageType("aiserver.v1.MCPControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "allowed_tools",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Sz = $e.makeMessageType("aiserver.v1.AutoRunSandboxingControls", () => [{
      no: 1,
      name: "sandboxing",
      kind: "enum",
      T: $e.getEnumType(Cb)
    }, {
      no: 2,
      name: "sandbox_networking",
      kind: "enum",
      T: $e.getEnumType(bb)
    }, {
      no: 3,
      name: "sandbox_git",
      kind: "enum",
      T: $e.getEnumType(Ub)
    }, {
      no: 4,
      name: "sandbox_read_boundary",
      kind: "enum",
      T: $e.getEnumType(Pb)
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
    Rz = $e.makeMessageType("aiserver.v1.PromptDeeplinkControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Iz = $e.makeMessageType("aiserver.v1.CommandDeeplinkControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Nz = $e.makeMessageType("aiserver.v1.DeeplinkControls", () => [{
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
    fz = $e.makeMessageType("aiserver.v1.GithubIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    Oz = $e.makeMessageType("aiserver.v1.GitlabIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    hz = $e.makeMessageType("aiserver.v1.BitbucketIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    Az = $e.makeMessageType("aiserver.v1.SlackIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    Mz = $e.makeMessageType("aiserver.v1.LinearIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    Cz = $e.makeMessageType("aiserver.v1.JiraIntegrationSettings", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    bz = $e.makeMessageType("aiserver.v1.WorkspaceTrustControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Uz = $e.makeMessageType("aiserver.v1.SharedConversationSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "allowed_visibilities",
      kind: "enum",
      T: $e.getEnumType(zU),
      repeated: !0
    }, {
      no: 3,
      name: "allow_public_indexing",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Pz = $e.makeMessageType("aiserver.v1.SharedCanvasSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Dz = $e.makeMessageType("aiserver.v1.PublicProfileSettings", () => [{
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
    Lz = $e.makeMessageType("aiserver.v1.CursorBlameSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Gz = $e.makeMessageType("aiserver.v1.ProjectsSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    wz = $e.makeMessageType("aiserver.v1.UserAgentStoreSkillsSyncSettings", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8
    }]),
    Fz = $e.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsRequest", []),
    Bz = $e.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsResponse", () => [{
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
    qz = $e.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsRequest", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    xz = $e.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsResponse", []),
    Vz = $e.makeMessageType("aiserver.v1.ExtensionSigningSettings", () => [{
      no: 1,
      name: "verification_enabled",
      kind: "scalar",
      T: 8
    }]),
    Kz = $e.makeMessageType("aiserver.v1.ExtensionInstallCooldownSettings", () => [{
      no: 1,
      name: "cooldown_hours",
      kind: "scalar",
      T: 5
    }]),
    Yz = $e.makeMessageType("aiserver.v1.AttributionControls", () => [{
      no: 1,
      name: "disable_attribution",
      kind: "scalar",
      T: 8
    }]),
    jz = $e.makeMessageType("aiserver.v1.TeamAdminModelRef", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: Wz,
      repeated: !0
    }]),
    Wz = $e.makeMessageType("aiserver.v1.TeamAdminModelRef.ModelParameterValue", () => [{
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
    Hz = $e.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetRule", () => [{
      no: 1,
      name: "source_model",
      kind: "message",
      T: jz
    }, {
      no: 2,
      name: "target_model",
      kind: "message",
      T: jz
    }]),
    Jz = $e.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "rules",
      kind: "message",
      T: Hz,
      repeated: !0
    }]),
    zz = $e.makeMessageType("aiserver.v1.LocalToolControls", () => [{
      no: 1,
      name: "permission_ceiling",
      kind: "enum",
      T: $e.getEnumType(Db)
    }]),
    Xz = $e.makeMessageType("aiserver.v1.SandNetworkControls", () => [{
      no: 1,
      name: "egress_mode",
      kind: "enum",
      T: $e.getEnumType(Lb)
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
    $z = $e.makeMessageType("aiserver.v1.SandActionAuditSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Qz = $e.makeMessageType("aiserver.v1.SandAutoReviewControls", () => [{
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
    Zz = $e.makeMessageType("aiserver.v1.SandLocalEgressControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    eX = $e.makeMessageType("aiserver.v1.SandShareBotExportSettings", () => [{
      no: 1,
      name: "policy",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    aX = $e.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    nX = $e.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: eX
    }, {
      no: 2,
      name: "effective_policy",
      kind: "scalar",
      T: 9
    }]),
    sX = $e.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsRequest", () => [{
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
    oX = $e.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsResponse", []),
    rX = $e.makeMessageType("aiserver.v1.GrokBotAutoReviewRules", () => [{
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
    tX = $e.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesRequest", () => [{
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
      T: rX
    }, {
      no: 5,
      name: "local_execution_ceiling",
      kind: "enum",
      T: $e.getEnumType(Db),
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
    iX = $e.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesResponse", []),
    mX = $e.makeMessageType("aiserver.v1.SandHibernatedOwnerVmTerminationSettings", () => [{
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
    lX = $e.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    dX = $e.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: mX
    }]),
    cX = $e.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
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
    TX = $e.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: mX
    }]),
    pX = $e.makeMessageType("aiserver.v1.TeamGrokBotDefaultAudience", () => [{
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
    _X = $e.makeMessageType("aiserver.v1.TeamGrokBotDefaultAgent", () => [{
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
      T: pX
    }]),
    kX = $e.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsRequest", () => [{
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
    uX = $e.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: _X,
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
    gX = $e.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceRequest", () => [{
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
      T: pX
    }]),
    EX = $e.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceResponse", () => [{
      no: 1,
      name: "audience",
      kind: "message",
      T: pX
    }]),
    vX = $e.makeMessageType("aiserver.v1.TeamGrokBotAgentAccess", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "message",
      T: $M
    }, {
      no: 3,
      name: "creator_user_id",
      kind: "scalar",
      T: 5
    }]),
    yX = $e.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessRequest", () => [{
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
    SX = $e.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: vX,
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
    RX = $e.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessRequest", () => [{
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
      T: QM
    }]),
    IX = $e.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessResponse", () => [{
      no: 1,
      name: "access",
      kind: "message",
      T: vX
    }]),
    NX = $e.makeMessageType("aiserver.v1.GlassSettings", () => [{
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
    fX = $e.makeMessageType("aiserver.v1.ModelAllowlistParameterRestriction", () => [{
      no: 1,
      name: "allowed_values",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    OX = $e.makeMessageType("aiserver.v1.ModelAllowlistParameterGrant", () => [{
      no: 1,
      name: "granted_values",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    hX = $e.makeMessageType("aiserver.v1.ModelAllowlistModelEntry", () => [{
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
        T: fX
      }
    }, {
      no: 3,
      name: "parameter_grants",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: OX
      }
    }, {
      no: 4,
      name: "default_parameter_values",
      kind: "message",
      T: Wz,
      repeated: !0
    }]),
    AX = $e.makeMessageType("aiserver.v1.ModelAllowlistProviderEntry", () => [{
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
        T: hX
      }
    }]),
    MX = $e.makeMessageType("aiserver.v1.ModelAllowlistByokEntry", () => [{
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
    CX = $e.makeMessageType("aiserver.v1.ModelAllowlistByok", () => [{
      no: 1,
      name: "openai",
      kind: "message",
      T: MX,
      opt: !0
    }, {
      no: 2,
      name: "anthropic",
      kind: "message",
      T: MX,
      opt: !0
    }, {
      no: 3,
      name: "google",
      kind: "message",
      T: MX,
      opt: !0
    }, {
      no: 4,
      name: "azure",
      kind: "message",
      T: MX,
      opt: !0
    }, {
      no: 5,
      name: "bedrock",
      kind: "message",
      T: MX,
      opt: !0
    }]),
    bX = $e.makeMessageType("aiserver.v1.ModelAllowlist", () => [{
      no: 1,
      name: "new_provider_default",
      kind: "enum",
      T: $e.getEnumType(UX)
    }, {
      no: 2,
      name: "new_model_default",
      kind: "enum",
      T: $e.getEnumType(UX)
    }, {
      no: 3,
      name: "providers",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: AX
      }
    }, {
      no: 4,
      name: "byok",
      kind: "message",
      T: CX,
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
      T: $e.getEnumType(PX),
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
      T: DX,
      repeated: !0
    }]),
    UX = $e.makeEnum("aiserver.v1.ModelAllowlist.DefaultBehavior", [{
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
    PX = $e.makeEnum("aiserver.v1.ModelAllowlist.FirstPartyModelDefault", [{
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
    DX = $e.makeMessageType("aiserver.v1.FirstPartyPendingModel", () => [{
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
    LX = $e.makeMessageType("aiserver.v1.LlmGatewayTeamCredentialStatus", () => [{
      no: 1,
      name: "configured",
      kind: "scalar",
      T: 8
    }]),
    GX = $e.makeMessageType("aiserver.v1.TeamLlmGatewayCredentialStatus", () => [{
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
    wX = $e.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    FX = $e.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GX
    }]),
    BX = $e.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialRequest", () => [{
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
    qX = $e.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GX
    }]),
    xX = $e.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialRequest", () => [{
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
    VX = $e.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GX
    }]),
    KX = $e.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    YX = $e.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GX
    }]),
    jX = $e.makeMessageType("aiserver.v1.LlmGatewayModelDiscoverySource", () => [{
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
    WX = $e.makeMessageType("aiserver.v1.LlmGatewayModelDiscovery", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "sources",
      kind: "message",
      T: jX,
      repeated: !0
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(Bb)
    }]),
    HX = $e.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "model_discovery",
      kind: "message",
      T: WX
    }]),
    JX = $e.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryResponse", () => [{
      no: 1,
      name: "model_discovery",
      kind: "message",
      T: WX
    }]),
    zX = $e.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsRequest", () => [{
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
    XX = $e.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsResponse", () => [{
      no: 1,
      name: "endpoints",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]),
    $X = $e.makeMessageType("aiserver.v1.LlmGatewaySettings", () => [{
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
      T: QX
    }, {
      no: 5,
      name: "can_enable",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "auth_mode",
      kind: "enum",
      T: $e.getEnumType(Gb)
    }, {
      no: 7,
      name: "team_credential_status",
      kind: "message",
      T: LX
    }, {
      no: 8,
      name: "credential_source_strategy",
      kind: "enum",
      T: $e.getEnumType(Fb)
    }, {
      no: 11,
      name: "model_discovery",
      kind: "message",
      T: WX
    }, {
      no: 12,
      name: "routing_mode",
      kind: "enum",
      T: $e.getEnumType(wb)
    }]),
    QX = $e.makeMessageType("aiserver.v1.LlmGatewayRouting", () => [{
      no: 1,
      name: "providers",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: ZX
      }
    }]),
    ZX = $e.makeMessageType("aiserver.v1.LlmGatewayRoutingProviderEntry", () => [{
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
        T: e$
      }
    }]),
    e$ = $e.makeMessageType("aiserver.v1.LlmGatewayRoutedModelEntry", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    a$ = $e.makeMessageType("aiserver.v1.AutoReviewRunModeReset", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3
    }]),
    n$ = $e.makeMessageType("aiserver.v1.InboundIpAllowlistEntry", () => [{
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
    s$ = $e.makeMessageType("aiserver.v1.InboundIpAllowlist", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: n$,
      repeated: !0
    }]),
    o$ = $e.makeMessageType("aiserver.v1.GetTeamAdminSettingsResponse", () => [{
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
      T: $J
    }, {
      no: 4,
      name: "cursor_ignore_controls",
      kind: "message",
      T: ZJ
    }, {
      no: 5,
      name: "dot_cursor_protection",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: az,
      opt: !0
    }, {
      no: 7,
      name: "background_agent_settings",
      kind: "message",
      T: pz,
      opt: !0
    }, {
      no: 8,
      name: "cli_settings",
      kind: "message",
      T: gz,
      opt: !0
    }, {
      no: 9,
      name: "mcp_controls",
      kind: "message",
      T: yz,
      opt: !0
    }, {
      no: 10,
      name: "prompt_deeplink_controls",
      kind: "message",
      T: Rz,
      opt: !0
    }, {
      no: 11,
      name: "command_deeplink_controls",
      kind: "message",
      T: Iz,
      opt: !0
    }, {
      no: 12,
      name: "deeplink_controls",
      kind: "message",
      T: Nz,
      opt: !0
    }, {
      no: 13,
      name: "github_integration_settings",
      kind: "message",
      T: fz,
      opt: !0
    }, {
      no: 14,
      name: "slack_integration_settings",
      kind: "message",
      T: Az,
      opt: !0
    }, {
      no: 15,
      name: "linear_integration_settings",
      kind: "message",
      T: Mz,
      opt: !0
    }, {
      no: 16,
      name: "workspace_trust_controls",
      kind: "message",
      T: bz,
      opt: !0
    }, {
      no: 17,
      name: "gitlab_integration_settings",
      kind: "message",
      T: Oz,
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
      T: Uz,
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
      T: Lz,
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
      T: Vz,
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
      T: nz,
      opt: !0
    }, {
      no: 31,
      name: "attribution_controls",
      kind: "message",
      T: Yz,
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
      T: NX,
      opt: !0
    }, {
      no: 34,
      name: "new_chat_model_reset_settings",
      kind: "message",
      T: Jz,
      opt: !0
    }, {
      no: 35,
      name: "model_allowlist",
      kind: "message",
      T: bX,
      opt: !0
    }, {
      no: 36,
      name: "jira_integration_settings",
      kind: "message",
      T: Cz,
      opt: !0
    }, {
      no: 37,
      name: "pull_request_preferences",
      kind: "message",
      T: sz,
      opt: !0
    }, {
      no: 38,
      name: "browser_settings",
      kind: "message",
      T: vz,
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
      T: QJ
    }, {
      no: 60,
      name: "local_tool_controls",
      kind: "message",
      T: zz,
      opt: !0
    }, {
      no: 64,
      name: "sand_network_controls",
      kind: "message",
      T: Xz,
      opt: !0
    }, {
      no: 61,
      name: "sand_action_audit_settings",
      kind: "message",
      T: $z,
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
      T: Pz,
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
      T: Kz,
      opt: !0
    }, {
      no: 50,
      name: "public_profile_settings",
      kind: "message",
      T: Dz,
      opt: !0
    }, {
      no: 51,
      name: "bitbucket_integration_settings",
      kind: "message",
      T: hz,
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
      T: $X,
      opt: !0
    }, {
      no: 62,
      name: "sand_onboarding",
      kind: "message",
      T: c$,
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
      T: wz,
      opt: !0
    }, {
      no: 66,
      name: "auto_review_run_mode_reset",
      kind: "message",
      T: a$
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
      T: $e.getEnumType(qb)
    }, {
      no: 69,
      name: "sand_auto_review_controls",
      kind: "message",
      T: Qz,
      opt: !0
    }, {
      no: 71,
      name: "remote_control_v2_policy",
      kind: "message",
      T: eC
    }, {
      no: 72,
      name: "sand_local_egress_controls",
      kind: "message",
      T: Zz,
      opt: !0
    }, {
      no: 73,
      name: "inbound_ip_allowlist",
      kind: "message",
      T: s$,
      opt: !0
    }, {
      no: 74,
      name: "projects_settings",
      kind: "message",
      T: Gz,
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
      T: i$,
      opt: !0
    }, {
      no: 77,
      name: "sand_box_sudo_controls",
      kind: "message",
      T: t$,
      opt: !0
    }, {
      no: 78,
      name: "sand_box_restart",
      kind: "message",
      T: r$,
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
      T: $e.getEnumType(xb),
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
      T: m$,
      opt: !0
    }, {
      no: 84,
      name: "grok_bot_meetings_controls",
      kind: "message",
      T: l$,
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
      T: d$,
      opt: !0
    }]),
    r$ = $e.makeMessageType("aiserver.v1.SandBoxRestart", () => [{
      no: 1,
      name: "required_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    t$ = $e.makeMessageType("aiserver.v1.SandBoxSudoControls", () => [{
      no: 1,
      name: "disallowed",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    i$ = $e.makeMessageType("aiserver.v1.GrokBotAgentEmailControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8,
      opt: !0
    }])