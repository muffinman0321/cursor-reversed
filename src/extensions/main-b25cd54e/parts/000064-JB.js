JB = $e.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.State", [{
      no: 0,
      name: "STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATE_ACTIVE",
      localName: "ACTIVE"
    }, {
      no: 2,
      name: "STATE_DELETED",
      localName: "DELETED"
    }]),
    zB = $e.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Shareability", [{
      no: 0,
      name: "SHAREABILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SHAREABILITY_PERSONAL",
      localName: "PERSONAL"
    }, {
      no: 2,
      name: "SHAREABILITY_TEAM_SHARED",
      localName: "TEAM_SHARED"
    }]),
    XB = $e.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_AGENT",
      localName: "AGENT"
    }, {
      no: 2,
      name: "KIND_ROOM",
      localName: "ROOM"
    }]),
    $B = $e.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "filter",
      kind: "message",
      T: HB
    }]),
    QB = $e.makeMessageType("aiserver.v1.TeamGrokBotAdminRoomRef", () => [{
      no: 1,
      name: "room_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    ZB = $e.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentRow", () => [{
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
      name: "owner_user_email",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "owner_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "is_team_agent",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "created_at",
      kind: "message",
      T: Mn
    }, {
      no: 9,
      name: "deleted_at",
      kind: "message",
      T: Mn
    }, {
      no: 10,
      name: "rooms",
      kind: "message",
      T: QB,
      repeated: !0
    }, {
      no: 11,
      name: "owner_display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "avatar_url",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "avatar_shape",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "avatar_color",
      kind: "scalar",
      T: 9
    }, {
      no: 15,
      name: "audience",
      kind: "message",
      T: pX
    }, {
      no: 16,
      name: "is_published",
      kind: "scalar",
      T: 8
    }]),
    eq = $e.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: ZB,
      repeated: !0
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "team_default_bots_enabled",
      kind: "scalar",
      T: 8
    }]),
    aq = $e.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "sand_network_controls",
      kind: "message",
      T: Xz
    }]),
    nq = $e.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsResponse", []),
    sq = $e.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }]),
    oq = $e.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsResponse", () => [{
      no: 1,
      name: "sand_network_controls",
      kind: "message",
      T: Xz
    }, {
      no: 2,
      name: "team_sand_network_controls",
      kind: "message",
      T: Xz
    }]),
    rq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "sand_network_controls",
      kind: "message",
      T: Xz
    }]),
    tq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsResponse", []),
    iq = $e.makeMessageType("aiserver.v1.GrokBotGroupCapabilities", () => [{
      no: 1,
      name: "cloud_agents",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 2,
      name: "local_execution_ceiling",
      kind: "enum",
      T: $e.getEnumType(Db)
    }, {
      no: 3,
      name: "local_egress_allowed",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 4,
      name: "enforce_auto_review",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 5,
      name: "auto_review_rules",
      kind: "message",
      T: rX
    }, {
      no: 6,
      name: "agent_email",
      kind: "enum",
      T: $e.getEnumType(xC)
    }]),
    mq = $e.makeMessageType("aiserver.v1.GrokBotTeamCapabilities", () => [{
      no: 1,
      name: "cloud_agents_allowed",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "local_execution_ceiling",
      kind: "enum",
      T: $e.getEnumType(Db)
    }, {
      no: 3,
      name: "local_egress_allowed",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "enforce_auto_review",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "auto_review_rules",
      kind: "message",
      T: rX
    }, {
      no: 6,
      name: "agent_email_allowed",
      kind: "scalar",
      T: 8
    }]),
    lq = $e.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }]),
    dq = $e.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesResponse", () => [{
      no: 1,
      name: "capabilities",
      kind: "message",
      T: iq
    }, {
      no: 2,
      name: "team_capabilities",
      kind: "message",
      T: mq
    }]),
    cq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "cloud_agents",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 4,
      name: "local_execution_ceiling",
      kind: "enum",
      T: $e.getEnumType(Db),
      opt: !0
    }, {
      no: 5,
      name: "local_egress_allowed",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 6,
      name: "enforce_auto_review",
      kind: "enum",
      T: $e.getEnumType(xC)
    }, {
      no: 7,
      name: "auto_review_rules",
      kind: "message",
      T: rX
    }, {
      no: 8,
      name: "agent_email",
      kind: "enum",
      T: $e.getEnumType(xC)
    }]),
    Tq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesResponse", []),
    pq = $e.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }]),
    _q = $e.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "models_auto_only",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    kq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "settings",
      kind: "message",
      T: hse
    }, {
      no: 4,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "models_auto_only",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 6,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    uq = $e.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsResponse", []),
    gq = $e.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }]),
    Eq = $e.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlResponse", () => [{
      no: 1,
      name: "enrollment_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_profile_id",
      kind: "scalar",
      T: 9
    }]),
    vq = $e.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }]),
    yq = $e.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }]),
    Sq = $e.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Rq = $e.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusResponse", () => [{
      no: 1,
      name: "organization_anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }, {
      no: 2,
      name: "can_request_anthropic_efs",
      kind: "scalar",
      T: 8
    }]),
    Iq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Nq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesResponse", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: a7,
      repeated: !0
    }]),
    fq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3
    }]),
    Oq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: d7,
      repeated: !0
    }]),
    hq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }]),
    Aq = $e.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsResponse", () => [{
      no: 1,
      name: "mappings",
      kind: "message",
      T: p7,
      repeated: !0
    }]),
    Mq = $e.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "scim_group_external_id",
      kind: "scalar",
      T: 9
    }]),
    Cq = $e.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingResponse", () => [{
      no: 1,
      name: "mapping",
      kind: "message",
      T: p7
    }]),
    bq = $e.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "scim_target_mapping_id",
      kind: "scalar",
      T: 3
    }]),
    Uq = $e.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingResponse", []),
    Pq = $e.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro)
    }]),
    Dq = $e.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeResponse", []),
    Lq = $e.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Gq = $e.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedResponse", () => [{
      no: 1,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro)
    }, {
      no: 3,
      name: "privacy_mode_migration_opted_out",
      kind: "scalar",
      T: 8
    }]),
    wq = $e.makeMessageType("aiserver.v1.BackgroundComposerSecretOwner", () => [{
      no: 1,
      name: "user",
      kind: "scalar",
      T: 8,
      oneof: "kind"
    }, {
      no: 2,
      name: "team",
      kind: "scalar",
      T: 8,
      oneof: "kind"
    }, {
      no: 3,
      name: "environment_id",
      kind: "scalar",
      T: 9,
      oneof: "kind"
    }]),
    Fq = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 3,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }]),
    Bq = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: qq,
      repeated: !0
    }]),
    qq = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse.Secret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(VC)
    }, {
      no: 5,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 7,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }], {
      localName: "ListBackgroundComposerSecretsResponse_Secret"
    }),
    xq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(VC)
    }, {
      no: 6,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 7,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }]),
    Vq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretResponse", []),
    Kq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: Yq,
      repeated: !0
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 5,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }]),
    Yq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest.Secret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(VC)
    }], {
      localName: "CreateBackgroundComposerSecretBatchRequest_Secret"
    }),
    jq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Jq,
      repeated: !0
    }]),
    Wq = $e.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_CREATED",
      localName: "CREATED"
    }, {
      no: 2,
      name: "STATUS_UPDATED",
      localName: "UPDATED"
    }, {
      no: 3,
      name: "STATUS_ERROR",
      localName: "ERROR"
    }]),
    Hq = $e.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.ErrorType", [{
      no: 0,
      name: "ERROR_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ERROR_TYPE_BAD_REQUEST",
      localName: "BAD_REQUEST"
    }, {
      no: 2,
      name: "ERROR_TYPE_UNAUTHORIZED",
      localName: "UNAUTHORIZED"
    }, {
      no: 3,
      name: "ERROR_TYPE_INTERNAL",
      localName: "INTERNAL"
    }]),
    Jq = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Result", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(Wq)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "error_type",
      kind: "enum",
      T: $e.getEnumType(Hq),
      opt: !0
    }], {
      localName: "CreateBackgroundComposerSecretBatchResponse_Result"
    }),
    zq = $e.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 5,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }]),
    Xq = $e.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretResponse", []),
    $q = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(VC)
    }, {
      no: 5,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "owner",
      kind: "message",
      T: wq
    }, {
      no: 8,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(KC)
    }]),
    Qq = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretResponse", []),
    Zq = $e.makeMessageType("aiserver.v1.GetMcpConfigRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "redact_secrets",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "expand_plugin_variables",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "local_override_rows_only",
      kind: "scalar",
      T: 8
    }]),
    ex = $e.makeMessageType("aiserver.v1.McpServerMetadata", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 2,
      name: "server_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "team_list_client_skip_reason",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ax = $e.makeMessageType("aiserver.v1.GetMcpConfigResponse", () => [{
      no: 1,
      name: "config_json",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "server_metadata_by_name",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: ex
      }
    }]),
    nx = $e.makeMessageType("aiserver.v1.GetEffectiveMcpConfigForUserRequest", []),
    sx = $e.makeMessageType("aiserver.v1.GetEffectiveMcpConfigForUserResponse", () => [{
      no: 1,
      name: "config_json",
      kind: "scalar",
      T: 9
    }]),
    ox = $e.makeMessageType("aiserver.v1.GrokBotPluginScope", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "session_kind",
      kind: "scalar",
      T: 9
    }]),
    rx = $e.makeMessageType("aiserver.v1.GetAvailableMcpServersRequest", () => [{
      no: 1,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: ox,
      opt: !0
    }, {
      no: 2,
      name: "grok_bot_agent_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    tx = $e.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse", () => [{
      no: 1,
      name: "servers",
      kind: "message",
      T: ix,
      repeated: !0
    }]),
    ix = $e.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse.McpServerInfo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "is_team_server",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "type",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "command",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "args",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 8,
      name: "url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "plugin_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 10,
      name: "is_unseen",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "user_has_access_token",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "is_required",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "managed_by_team_plugin_policy",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "disabled_by_team_admin_policy",
      kind: "scalar",
      T: 8
    }, {
      no: 15,
      name: "server_identifier",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 16,
      name: "owning_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 17,
      name: "accounts",
      kind: "message",
      T: mx,
      repeated: !0
    }, {
      no: 18,
      name: "has_static_credential_headers",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "served_by",
      kind: "enum",
      T: $e.getEnumType(jC)
    }, {
      no: 20,
      name: "cursor_scm_provider",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 21,
      name: "logo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 22,
      name: "needs_grant",
      kind: "scalar",
      T: 8
    }, {
      no: 23,
      name: "credential_is_cursor_account",
      kind: "scalar",
      T: 8
    }, {
      no: 24,
      name: "merge_connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 25,
      name: "grok_connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 26,
      name: "single_account",
      kind: "scalar",
      T: 8
    }], {
      localName: "GetAvailableMcpServersResponse_McpServerInfo"
    }),
    mx = $e.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse.McpAccountInfo", () => [{
      no: 1,
      name: "account_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "user_has_access_token",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "account_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "GetAvailableMcpServersResponse_McpAccountInfo"
    }),
    lx = $e.makeMessageType("aiserver.v1.GetMcpServerUsageSummaryRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "server_ids",
      kind: "scalar",
      T: 3,
      repeated: !0
    }]),
    dx = $e.makeMessageType("aiserver.v1.McpServerUsageSummary", () => [{
      no: 1,
      name: "server_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "enabled_user_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "automation_count",
      kind: "scalar",
      T: 5
    }]),
    cx = $e.makeMessageType("aiserver.v1.GetMcpServerUsageSummaryResponse", () => [{
      no: 1,
      name: "summaries",
      kind: "message",
      T: dx,
      repeated: !0
    }]),
    Tx = $e.makeMessageType("aiserver.v1.SetMcpConfigRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "config_json",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "server_renames",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 5,
      name: "server_ids_by_name",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 3
      }
    }]),
    px = $e.makeMessageType("aiserver.v1.SetMcpConfigResponse", []),
    _x = $e.makeMessageType("aiserver.v1.MoveUserMcpServerToTeamRequest", () => [{
      no: 1,
      name: "server_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    kx = $e.makeMessageType("aiserver.v1.MoveUserMcpServerToTeamResponse", []),
    ux = $e.makeMessageType("aiserver.v1.GetTeamMcpPlacementDefaultRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    gx = $e.makeMessageType("aiserver.v1.GetTeamMcpPlacementDefaultResponse", () => [{
      no: 1,
      name: "placement_default",
      kind: "enum",
      T: $e.getEnumType(YC)
    }]),
    Ex = $e.makeMessageType("aiserver.v1.UpdateTeamMcpPlacementDefaultRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "placement_default",
      kind: "enum",
      T: $e.getEnumType(YC)
    }]),
    vx = $e.makeMessageType("aiserver.v1.UpdateTeamMcpPlacementDefaultResponse", () => [{
      no: 1,
      name: "placement_default",
      kind: "enum",
      T: $e.getEnumType(YC)
    }]),
    yx = $e.makeMessageType("aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Sx = $e.makeMessageType("aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceResponse", () => [{
      no: 1,
      name: "migrated_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "skipped_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "default_marketplace_id",
      kind: "scalar",
      T: 3
    }]),
    Rx = $e.makeMessageType("aiserver.v1.UpdateUserDefaultMcpSettingsRequest", () => [{
      no: 1,
      name: "enabled_server_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    Ix = $e.makeMessageType("aiserver.v1.UpdateUserDefaultMcpSettingsResponse", []),
    Nx = $e.makeMessageType("aiserver.v1.MarkMcpServersSeenRequest", () => [{
      no: 1,
      name: "server_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    fx = $e.makeMessageType("aiserver.v1.MarkMcpServersSeenResponse", []),
    Ox = $e.makeMessageType("aiserver.v1.StoreMcpOAuthTokenRequest", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "refresh_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "client_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "client_secret",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "redirect_uri",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "access_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "client_token_created_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 9,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "account_key",
      kind: "scalar",
      T: 9
    }]),
    hx = $e.makeMessageType("aiserver.v1.StoreMcpOAuthTokenResponse", () => [{
      no: 1,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 2,
      name: "applied",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "skipped_because_backend_newer",
      kind: "scalar",
      T: 8
    }]),
    Ax = $e.makeMessageType("aiserver.v1.GetMcpOAuthTokensRequest", () => [{
      no: 1,
      name: "server_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "account_key",
      kind: "scalar",
      T: 9
    }]),
    Mx = $e.makeMessageType("aiserver.v1.GetMcpOAuthTokensResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: Cx,
      repeated: !0
    }]),
    Cx = $e.makeMessageType("aiserver.v1.GetMcpOAuthTokensResponse.Entry", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "token_data",
      kind: "message",
      T: WM
    }, {
      no: 3,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "account_key",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetMcpOAuthTokensResponse_Entry"
    }),
    bx = $e.makeMessageType("aiserver.v1.ListSandMcpToolsRequest", () => [{
      no: 1,
      name: "server_identifiers",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: ox,
      opt: !0
    }]),
    Ux = $e.makeMessageType("aiserver.v1.ListSandMcpToolsResponse", () => [{
      no: 1,
      name: "servers",
      kind: "message",
      T: Px,
      repeated: !0
    }]),
    Px = $e.makeMessageType("aiserver.v1.ListSandMcpToolsResponse.Server", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "tools",
      kind: "message",
      T: Am,
      repeated: !0
    }, {
      no: 4,
      name: "account_label",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "row_server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "served_by",
      kind: "enum",
      T: $e.getEnumType(jC)
    }, {
      no: 7,
      name: "status_detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "grok_connector_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ListSandMcpToolsResponse_Server"
    }),
    Dx = $e.makeMessageType("aiserver.v1.PreviewTeamMcpToolsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "server_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "oauth_redirect_uri",
      kind: "scalar",
      T: 9
    }]),
    Lx = $e.makeMessageType("aiserver.v1.PreviewTeamMcpToolsResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "auth_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "tools",
      kind: "message",
      T: Am,
      repeated: !0
    }]),
    Gx = $e.makeMessageType("aiserver.v1.ExecuteSandMcpToolRequest", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "args",
      kind: "message",
      T: Fn
    }, {
      no: 4,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "turn_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: ox,
      opt: !0
    }, {
      no: 9,
      name: "event_sequence",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "mcp_analytics_reported_by_caller",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]),
    wx = $e.makeMessageType("aiserver.v1.ClassifySandAutoReviewRequest", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Th
    }, {
      no: 2,
      name: "attempt_index",
      kind: "scalar",
      T: 13,
      opt: !0
    }, {
      no: 3,
      name: "mode",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Fx = $e.makeMessageType("aiserver.v1.ClassifySandAutoReviewResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: _h
    }]),
    Bx = $e.makeMessageType("aiserver.v1.ExecuteSandMcpToolResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: Gm
    }]),
    qx = $e.makeMessageType("aiserver.v1.ReadSandMcpResourceRequest", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: ox,
      opt: !0
    }]),
    xx = $e.makeMessageType("aiserver.v1.ReadSandMcpResourceResponse", () => [{
      no: 1,
      name: "contents",
      kind: "message",
      T: Vx,
      repeated: !0
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }])