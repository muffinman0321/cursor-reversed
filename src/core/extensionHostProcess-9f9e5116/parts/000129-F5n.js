F5n = t.makeMessageType("aiserver.v1.ContactImportContactRow", () => [{
    no: 1,
    name: "contact_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "provider_contact_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "given_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "family_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "primary_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "normalized_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "photo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  q5n = t.makeMessageType("aiserver.v1.ListContactImportContactsRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "normalized_email_query",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "after_contact_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  H5n = t.makeMessageType("aiserver.v1.ListContactImportContactsResponse", () => [{
    no: 1,
    name: "contacts",
    kind: "message",
    T: F5n,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  V5n = t.makeMessageType("aiserver.v1.GetContactImportAvatarRequest", () => [{
    no: 1,
    name: "contact_id",
    kind: "scalar",
    T: 3
  }]),
  W5n = t.makeMessageType("aiserver.v1.GetContactImportAvatarResponse", () => [{
    no: 1,
    name: "bytes",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  K5n = t.makeMessageType("aiserver.v1.DisconnectContactImportConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 3
  }]),
  $5n = t.makeMessageType("aiserver.v1.DisconnectContactImportConnectionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  z5n = t.makeMessageType("aiserver.v1.AcceptInviteRequest", () => [{
    no: 1,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "castle_request_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "invite_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Y5n = t.makeMessageType("aiserver.v1.AcceptInviteResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  j5n = t.makeMessageType("aiserver.v1.GetTeamInviteMetadataRequest", () => [{
    no: 1,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }]),
  X5n = t.makeMessageType("aiserver.v1.GetTeamInviteMetadataResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "inviter_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "inviter_email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "invitee_email_matches_authenticated_user",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "invite_has_bound_recipient",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  J5n = t.makeMessageType("aiserver.v1.CreateTeamApiKeyRequest", () => [{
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
  Q5n = t.makeMessageType("aiserver.v1.CreateTeamApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  Z5n = t.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyRequest", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  e4n = t.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  n4n = t.makeMessageType("aiserver.v1.RevokeTeamApiKeyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }]),
  a4n = t.makeMessageType("aiserver.v1.RevokeTeamApiKeyResponse", []),
  Lne = t.makeMessageType("aiserver.v1.ApiKey", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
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
    name: "service_account_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  t4n = t.makeMessageType("aiserver.v1.ListTeamApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  r4n = t.makeMessageType("aiserver.v1.ListTeamApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: Lne,
    repeated: !0
  }]),
  s4n = t.makeMessageType("aiserver.v1.GrokApiKey", () => [{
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
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "acls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  o4n = t.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamRequest", []),
  i4n = t.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamResponse", () => [{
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
  l4n = t.makeMessageType("aiserver.v1.ListGrokApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  m4n = t.makeMessageType("aiserver.v1.ListGrokApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: s4n,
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
  c4n = t.makeMessageType("aiserver.v1.CreateGrokApiKeyRequest", () => [{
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
  d4n = t.makeMessageType("aiserver.v1.CreateGrokApiKeyResponse", () => [{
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
  u4n = t.makeMessageType("aiserver.v1.DeleteGrokApiKeyRequest", () => [{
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
  p4n = t.makeMessageType("aiserver.v1.DeleteGrokApiKeyResponse", []),
  _4n = t.makeMessageType("aiserver.v1.UpdateGrokApiKeyRequest", () => [{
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
  T4n = t.makeMessageType("aiserver.v1.UpdateGrokApiKeyResponse", []),
  g4n = t.makeMessageType("aiserver.v1.SetGrokApiKeyAclsRequest", () => [{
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
  k4n = t.makeMessageType("aiserver.v1.SetGrokApiKeyAclsResponse", []),
  v4n = t.makeMessageType("aiserver.v1.RotateGrokApiKeyRequest", () => [{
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
  h4n = t.makeMessageType("aiserver.v1.RotateGrokApiKeyResponse", () => [{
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
  Ga = t.makeMessageType("aiserver.v1.GrokAdminCallStatus", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(i9n)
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
  Gne = t.makeMessageType("aiserver.v1.GrokAdminFeatureControls", () => [{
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
  f4n = t.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  E4n = t.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "controls",
    kind: "message",
    T: Gne
  }]),
  R4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "field",
    kind: "enum",
    T: t.getEnumType(l9n)
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  S4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "controls",
    kind: "message",
    T: Gne
  }]),
  y4n = t.makeMessageType("aiserver.v1.GetGrokUserDataControlsRequest", []),
  C4n = t.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsRequest", () => [{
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
  I4n = t.makeMessageType("aiserver.v1.GetGrokUserDataControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(m9n)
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
  A4n = t.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsResponse", () => [{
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
  xne = t.makeMessageType("aiserver.v1.GrokAdminSharingCeiling", () => [{
    no: 1,
    name: "conversations",
    kind: "enum",
    T: t.getEnumType(Vm)
  }, {
    no: 2,
    name: "projects",
    kind: "enum",
    T: t.getEnumType(Wm)
  }, {
    no: 3,
    name: "skills",
    kind: "enum",
    T: t.getEnumType(Km)
  }]),
  N4n = t.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  M4n = t.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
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
    T: t.getEnumType(Vm)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km)
  }, {
    no: 7,
    name: "organization_ceiling",
    kind: "message",
    T: xne
  }]),
  O4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsRequest", () => [{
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
    T: t.getEnumType(Vm),
    opt: !0
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm),
    opt: !0
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km),
    opt: !0
  }]),
  P4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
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
    T: t.getEnumType(Vm)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km)
  }, {
    no: 7,
    name: "organization_ceiling",
    kind: "message",
    T: xne
  }]),
  b4n = t.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  D4n = t.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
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
    T: t.getEnumType(Vm)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km)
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
  U4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "retention",
    kind: "enum",
    T: t.getEnumType(c9n)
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
    T: t.getEnumType(Vm),
    opt: !0
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm),
    opt: !0
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km),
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
  w4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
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
    T: t.getEnumType(Vm)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: t.getEnumType(Wm)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: t.getEnumType(Km)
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
  Nu = t.makeMessageType("aiserver.v1.GrokAdminGuardrail", () => [{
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
  L4n = t.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  G4n = t.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrails",
    kind: "message",
    T: Nu,
    repeated: !0
  }]),
  x4n = t.makeMessageType("aiserver.v1.GetGrokAdminGuardrailRequest", () => [{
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
  B4n = t.makeMessageType("aiserver.v1.GetGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: Nu
  }]),
  F4n = t.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailRequest", () => [{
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
  q4n = t.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: Nu
  }]),
  H4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailRequest", () => [{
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
  V4n = t.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: Nu
  }]),
  W4n = t.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailRequest", () => [{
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
  K4n = t.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }]),
  $4n = t.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveRequest", () => [{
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
  z4n = t.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrails",
    kind: "message",
    T: Nu,
    repeated: !0
  }]),
  Y4n = t.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailRequest", () => [{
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
  j4n = t.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "guardrails",
    kind: "message",
    T: Nu,
    repeated: !0
  }]),
  Bne = t.makeMessageType("aiserver.v1.GrokAdminBlockedUrlInfo", () => [{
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
  X4n = t.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  J4n = t.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: Bne
  }]),
  Q4n = t.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsRequest", () => [{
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
  Z4n = t.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: Bne
  }]),
  e8n = t.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  n8n = t.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }]),
  jw = t.makeMessageType("aiserver.v1.GrokAdminOnboardingPrompt", () => [{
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
  a8n = t.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  t8n = t.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: jw,
    repeated: !0
  }]),
  r8n = t.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptRequest", () => [{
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
  s8n = t.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "prompt",
    kind: "message",
    T: jw
  }]),
  o8n = t.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptRequest", () => [{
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
  i8n = t.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }, {
    no: 2,
    name: "prompt",
    kind: "message",
    T: jw
  }]),
  l8n = t.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptRequest", () => [{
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
  m8n = t.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: Ga
  }]),
  c8n = t.makeMessageType("aiserver.v1.XaiManagementApiKey", () => [{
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
  d8n = t.makeMessageType("aiserver.v1.XaiManagementApiKeyEndpointAcl", () => [{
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
  u8n = t.makeMessageType("aiserver.v1.ListXaiManagementApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  p8n = t.makeMessageType("aiserver.v1.ListXaiManagementApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: c8n,
    repeated: !0
  }, {
    no: 2,
    name: "team_linked",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _8n = t.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyRequest", () => [{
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
  T8n = t.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyResponse", () => [{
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
  g8n = t.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyRequest", () => [{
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
  k8n = t.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyResponse", []),
  v8n = t.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyRequest", () => [{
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
  h8n = t.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyResponse", []),
  f8n = t.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  E8n = t.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsResponse", () => [{
    no: 1,
    name: "acls",
    kind: "message",
    T: d8n,
    repeated: !0
  }]),
  R8n = t.makeMessageType("aiserver.v1.OrganizationApiKey", () => [{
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
  S8n = t.makeMessageType("aiserver.v1.CreateOrganizationApiKeyRequest", () => [{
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
  y8n = t.makeMessageType("aiserver.v1.CreateOrganizationApiKeyResponse", () => [{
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
  C8n = t.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyRequest", () => [{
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
  I8n = t.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyResponse", []),
  A8n = t.makeMessageType("aiserver.v1.ListOrganizationApiKeysRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  N8n = t.makeMessageType("aiserver.v1.ListOrganizationApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: R8n,
    repeated: !0
  }]),
  M8n = t.makeMessageType("aiserver.v1.CreateTeamServiceAccountRequest", () => [{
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
  O8n = t.makeMessageType("aiserver.v1.CreateTeamServiceAccountResponse", () => [{
    no: 1,
    name: "service_account",
    kind: "message",
    T: Fne
  }, {
    no: 2,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  P8n = t.makeMessageType("aiserver.v1.ListTeamServiceAccountsRequest", () => [{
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
  b8n = t.makeMessageType("aiserver.v1.ListTeamServiceAccountsResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: Fne,
    repeated: !0
  }]),
  Fne = t.makeMessageType("aiserver.v1.ServiceAccountInfo", () => [{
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
    T: Xw,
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
  Xw = t.makeMessageType("aiserver.v1.ServiceAccountKeyInfo", () => [{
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
  D8n = t.makeMessageType("aiserver.v1.DeleteTeamServiceAccountRequest", () => [{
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
  U8n = t.makeMessageType("aiserver.v1.DeleteTeamServiceAccountResponse", []),
  w8n = t.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountRequest", () => [{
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
  L8n = t.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountResponse", []),
  G8n = t.makeMessageType("aiserver.v1.UpdateTeamServiceAccountRequest", () => [{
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
  x8n = t.makeMessageType("aiserver.v1.UpdateTeamServiceAccountResponse", []),
  B8n = t.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyRequest", () => [{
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
  F8n = t.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key_info",
    kind: "message",
    T: Xw
  }]),
  q8n = t.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  H8n = t.makeMessageType("aiserver.v1.ServiceAccountScopeRepository", () => [{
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
  V8n = t.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: H8n,
    repeated: !0
  }]),
  W8n = t.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeRequest", () => [{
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
  K8n = t.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "message",
    T: Xw
  }])