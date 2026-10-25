nj = $e.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "payment_method_required",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "add_credits_available",
      kind: "scalar",
      T: 8
    }]),
    sj = $e.makeMessageType("aiserver.v1.ListGrokApiKeysRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    oj = $e.makeMessageType("aiserver.v1.ListGrokApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: ej,
      repeated: !0
    }, {
      no: 2,
      name: "team_linked",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "user_linked",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    rj = $e.makeMessageType("aiserver.v1.CreateGrokApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "requests_per_minute",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "requests_per_second",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "tokens_per_minute",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    tj = $e.makeMessageType("aiserver.v1.CreateGrokApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "requests_per_minute",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "requests_per_second",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "tokens_per_minute",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    ij = $e.makeMessageType("aiserver.v1.DeleteGrokApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    mj = $e.makeMessageType("aiserver.v1.DeleteGrokApiKeyResponse", []),
    lj = $e.makeMessageType("aiserver.v1.UpdateGrokApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    dj = $e.makeMessageType("aiserver.v1.UpdateGrokApiKeyResponse", []),
    cj = $e.makeMessageType("aiserver.v1.SetGrokApiKeyAclsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Tj = $e.makeMessageType("aiserver.v1.SetGrokApiKeyAclsResponse", []),
    pj = $e.makeMessageType("aiserver.v1.RotateGrokApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    _j = $e.makeMessageType("aiserver.v1.RotateGrokApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    kj = $e.makeMessageType("aiserver.v1.GrokAdminCallStatus", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(cb)
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "cursor_only_enterprise",
      kind: "scalar",
      T: 8
    }]),
    uj = $e.makeMessageType("aiserver.v1.GrokAdminFeatureControls", () => [{
      no: 1,
      name: "enable_file_uploads",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "enable_image_uploads",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "enable_web_search",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "enable_x_search",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "enable_voice_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "enable_imagine",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "enable_imagine_chat",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "enable_grok_chat",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "enable_dictation",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 10,
      name: "enable_bots",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    gj = $e.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Ej = $e.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "controls",
      kind: "message",
      T: uj
    }]),
    vj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "field",
      kind: "enum",
      T: $e.getEnumType(Tb)
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    yj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "controls",
      kind: "message",
      T: uj
    }]),
    Sj = $e.makeMessageType("aiserver.v1.GetGrokUserDataControlsRequest", []),
    Rj = $e.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsRequest", () => [{
      no: 1,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 2,
      name: "enable_memory",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Ij = $e.makeMessageType("aiserver.v1.GetGrokUserDataControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(pb)
    }, {
      no: 2,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "enable_memory",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "exclude_from_training_locked",
      kind: "scalar",
      T: 8
    }]),
    Nj = $e.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsResponse", () => [{
      no: 1,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 2,
      name: "enable_memory",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    fj = $e.makeMessageType("aiserver.v1.GrokAdminSharingCeiling", () => [{
      no: 1,
      name: "conversations",
      kind: "enum",
      T: $e.getEnumType(_b)
    }, {
      no: 2,
      name: "projects",
      kind: "enum",
      T: $e.getEnumType(kb)
    }, {
      no: 3,
      name: "skills",
      kind: "enum",
      T: $e.getEnumType(ub)
    }]),
    Oj = $e.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    hj = $e.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub)
    }, {
      no: 7,
      name: "organization_ceiling",
      kind: "message",
      T: fj
    }]),
    Aj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b),
      opt: !0
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb),
      opt: !0
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub),
      opt: !0
    }]),
    Mj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub)
    }, {
      no: 7,
      name: "organization_ceiling",
      kind: "message",
      T: fj
    }]),
    Cj = $e.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    bj = $e.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub)
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8
    }]),
    Uj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "retention",
      kind: "enum",
      T: $e.getEnumType(gb)
    }, {
      no: 3,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b),
      opt: !0
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb),
      opt: !0
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub),
      opt: !0
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Pj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: $e.getEnumType(_b)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: $e.getEnumType(kb)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: $e.getEnumType(ub)
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8
    }]),
    Dj = $e.makeMessageType("aiserver.v1.GrokAdminGuardrail", () => [{
      no: 1,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "guardrail_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "guardrail_description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "guardrail_content",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "is_active",
      kind: "scalar",
      T: 8
    }]),
    Lj = $e.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Gj = $e.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: Dj,
      repeated: !0
    }]),
    wj = $e.makeMessageType("aiserver.v1.GetGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }]),
    Fj = $e.makeMessageType("aiserver.v1.GetGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: Dj
    }]),
    Bj = $e.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "guardrail_description",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "guardrail_content",
      kind: "scalar",
      T: 9
    }]),
    qj = $e.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: Dj
    }]),
    xj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "guardrail_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "guardrail_description",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "guardrail_content",
      kind: "scalar",
      T: 9
    }]),
    Vj = $e.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: Dj
    }]),
    Kj = $e.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }]),
    Yj = $e.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }]),
    jj = $e.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }]),
    Wj = $e.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: Dj,
      repeated: !0
    }]),
    Hj = $e.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9
    }]),
    Jj = $e.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: Dj,
      repeated: !0
    }]),
    zj = $e.makeMessageType("aiserver.v1.GrokAdminBlockedUrlInfo", () => [{
      no: 1,
      name: "has_blocklist",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "entry_count",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "uploaded_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 5
    }]),
    Xj = $e.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    $j = $e.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "info",
      kind: "message",
      T: zj
    }]),
    Qj = $e.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 12
    }]),
    Zj = $e.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "info",
      kind: "message",
      T: zj
    }]),
    eW = $e.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    aW = $e.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }]),
    nW = $e.makeMessageType("aiserver.v1.GrokAdminOnboardingPrompt", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prompt_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    sW = $e.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    oW = $e.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: nW,
      repeated: !0
    }]),
    rW = $e.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "prompt_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    tW = $e.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "prompt",
      kind: "message",
      T: nW
    }]),
    iW = $e.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "prompt_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "prompt_text",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mW = $e.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }, {
      no: 2,
      name: "prompt",
      kind: "message",
      T: nW
    }]),
    lW = $e.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "prompt_id",
      kind: "scalar",
      T: 9
    }]),
    dW = $e.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: kj
    }]),
    cW = $e.makeMessageType("aiserver.v1.XaiManagementApiKey", () => [{
      no: 1,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }]),
    TW = $e.makeMessageType("aiserver.v1.XaiManagementApiKeyEndpointAcl", () => [{
      no: 1,
      name: "acl",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    pW = $e.makeMessageType("aiserver.v1.ListXaiManagementApiKeysRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    _W = $e.makeMessageType("aiserver.v1.ListXaiManagementApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: cW,
      repeated: !0
    }, {
      no: 2,
      name: "team_linked",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    kW = $e.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "ip_ranges",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    uW = $e.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "ip_ranges",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    gW = $e.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    EW = $e.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyResponse", []),
    vW = $e.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    yW = $e.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyResponse", []),
    SW = $e.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    RW = $e.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsResponse", () => [{
      no: 1,
      name: "acls",
      kind: "message",
      T: TW,
      repeated: !0
    }]),
    IW = $e.makeMessageType("aiserver.v1.OrganizationApiKey", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    NW = $e.makeMessageType("aiserver.v1.CreateOrganizationApiKeyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    fW = $e.makeMessageType("aiserver.v1.CreateOrganizationApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    OW = $e.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }]),
    hW = $e.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyResponse", []),
    AW = $e.makeMessageType("aiserver.v1.ListOrganizationApiKeysRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    MW = $e.makeMessageType("aiserver.v1.ListOrganizationApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: IW,
      repeated: !0
    }]),
    CW = $e.makeMessageType("aiserver.v1.CreateTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "initial_repo_scope",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "initial_repo_scope_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    bW = $e.makeMessageType("aiserver.v1.CreateTeamServiceAccountResponse", () => [{
      no: 1,
      name: "service_account",
      kind: "message",
      T: DW
    }, {
      no: 2,
      name: "api_key",
      kind: "scalar",
      T: 9
    }]),
    UW = $e.makeMessageType("aiserver.v1.ListTeamServiceAccountsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "include_archived",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    PW = $e.makeMessageType("aiserver.v1.ListTeamServiceAccountsResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: DW,
      repeated: !0
    }]),
    DW = $e.makeMessageType("aiserver.v1.ServiceAccountInfo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "created_by_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "owning_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "owning_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "usage_limit_cents",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }, {
      no: 11,
      name: "default_scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 12,
      name: "api_keys",
      kind: "message",
      T: LW,
      repeated: !0
    }, {
      no: 13,
      name: "archived_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 14,
      name: "current_period_spend_cents",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 15,
      name: "suspended_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    LW = $e.makeMessageType("aiserver.v1.ServiceAccountKeyInfo", () => [{
      no: 1,
      name: "api_key_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "masked_api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "repo_scope",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "repo_scope_enabled",
      kind: "scalar",
      T: 8
    }]),
    GW = $e.makeMessageType("aiserver.v1.DeleteTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }]),
    wW = $e.makeMessageType("aiserver.v1.DeleteTeamServiceAccountResponse", []),
    FW = $e.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }]),
    BW = $e.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountResponse", []),
    qW = $e.makeMessageType("aiserver.v1.UpdateTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    xW = $e.makeMessageType("aiserver.v1.UpdateTeamServiceAccountResponse", []),
    VW = $e.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "old_api_key_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    KW = $e.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "key_info",
      kind: "message",
      T: LW
    }]),
    YW = $e.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    jW = $e.makeMessageType("aiserver.v1.ServiceAccountScopeRepository", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "html_url",
      kind: "scalar",
      T: 9
    }]),
    WW = $e.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeResponse", () => [{
      no: 1,
      name: "repositories",
      kind: "message",
      T: jW,
      repeated: !0
    }]),
    HW = $e.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "api_key_id",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "repo_scope",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "repo_scope_enabled",
      kind: "scalar",
      T: 8
    }]),
    JW = $e.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "message",
      T: LW
    }]),
    zW = $e.makeMessageType("aiserver.v1.CreateUserApiKeyRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    XW = $e.makeMessageType("aiserver.v1.CreateUserApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }]),
    $W = $e.makeMessageType("aiserver.v1.RevokeUserApiKeyRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }]),
    QW = $e.makeMessageType("aiserver.v1.RevokeUserApiKeyResponse", []),
    ZW = $e.makeMessageType("aiserver.v1.ListUserApiKeysRequest", []),
    eH = $e.makeMessageType("aiserver.v1.ListUserApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: $Y,
      repeated: !0
    }]),
    aH = $e.makeMessageType("aiserver.v1.ServiceTokenCreator", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    nH = $e.makeMessageType("aiserver.v1.ServiceToken", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "owner_type",
      kind: "enum",
      T: $e.getEnumType(Eb)
    }, {
      no: 3,
      name: "owner_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "permission_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }, {
      no: 9,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 10,
      name: "revoked_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 11,
      name: "created_by",
      kind: "message",
      T: aH
    }]),
    sH = $e.makeMessageType("aiserver.v1.CreateServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9,
      oneof: "owner"
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "permission_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }])