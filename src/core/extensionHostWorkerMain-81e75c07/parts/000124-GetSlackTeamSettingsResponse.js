GetSlackTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.GetSlackTeamSettingsResponse", () => [{
    no: 1,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "share_summary",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "share_summary_in_external_channel",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "channel_repo_mappings",
    kind: "message",
    T: SlackChannelRepoMapping,
    repeated: !0
  }, {
    no: 7,
    name: "auto_draft_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "default_model_selection",
    kind: "message",
    T: CloudAgentModelSelection,
    opt: !0
  }, {
    no: 12,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateSlackTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "share_summary",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "share_summary_in_external_channel",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "channel_repo_mappings",
    kind: "message",
    T: SlackChannelRepoMapping,
    repeated: !0
  }, {
    no: 8,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "default_model_selection",
    kind: "message",
    T: CloudAgentModelSelection,
    opt: !0
  }, {
    no: 12,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateSlackTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsResponse", []),
  GetSlackSettingsRequest = proto3.makeMessageType("aiserver.v1.GetSlackSettingsRequest", []),
  GetSlackSettingsResponse = proto3.makeMessageType("aiserver.v1.GetSlackSettingsResponse", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }]),
  GetSlackInstallUrlRequest = proto3.makeMessageType("aiserver.v1.GetSlackInstallUrlRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource),
    opt: !0
  }, {
    no: 4,
    name: "attempt_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "grok_bot_callback_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "site",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSite),
    opt: !0
  }]),
  GetSlackInstallUrlResponse = proto3.makeMessageType("aiserver.v1.GetSlackInstallUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource)
  }, {
    no: 3,
    name: "attempt_id",
    kind: "scalar",
    T: 9
  }]),
  GetPublicSlackInstallUrlRequest = proto3.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlRequest", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource),
    opt: !0
  }, {
    no: 2,
    name: "attempt_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetPublicSlackInstallUrlResponse = proto3.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource)
  }, {
    no: 3,
    name: "attempt_id",
    kind: "scalar",
    T: 9
  }]),
  GetPublicSlackInstallUrlWithUserScopesRequest = proto3.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlWithUserScopesRequest", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource),
    opt: !0
  }, {
    no: 2,
    name: "attempt_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetPublicSlackInstallUrlWithUserScopesResponse = proto3.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlWithUserScopesResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(SlackConnectSource)
  }, {
    no: 3,
    name: "attempt_id",
    kind: "scalar",
    T: 9
  }]),
  GetSlackModelOptionsRequest = proto3.makeMessageType("aiserver.v1.GetSlackModelOptionsRequest", []),
  GetSlackModelOptionsResponse = proto3.makeMessageType("aiserver.v1.GetSlackModelOptionsResponse", () => [{
    no: 1,
    name: "model_options",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetTeamMembersRequest = proto3.makeMessageType("aiserver.v1.GetTeamMembersRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "include_org_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  TeamMember = proto3.makeMessageType("aiserver.v1.TeamMember", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 5,
    name: "is_removed",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier)
  }, {
    no: 7,
    name: "pending_billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier)
  }, {
    no: 8,
    name: "role_is_managed",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "is_org_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "merged_seat_tier",
    kind: "enum",
    T: proto3.getEnumType(MergedTeamSeatTier),
    opt: !0
  }, {
    no: 12,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TeamOrgAdmin = proto3.makeMessageType("aiserver.v1.TeamOrgAdmin", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  GetTeamMembersResponse = proto3.makeMessageType("aiserver.v1.GetTeamMembersResponse", () => [{
    no: 1,
    name: "team_members",
    kind: "message",
    T: TeamMember,
    repeated: !0
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "is_scim_synced",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "org_admins",
    kind: "message",
    T: TeamOrgAdmin,
    repeated: !0
  }, {
    no: 5,
    name: "merged_seat_rail",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "team_linked_to_organization",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "invite_seat_tier_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "former_personal_owner_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamInviteLinkRequest = proto3.makeMessageType("aiserver.v1.GetTeamInviteLinkRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "create_if_missing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier),
    opt: !0
  }, {
    no: 5,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole),
    opt: !0
  }, {
    no: 6,
    name: "merged_seat_tier",
    kind: "enum",
    T: proto3.getEnumType(MergedTeamSeatTier),
    opt: !0
  }]),
  GetTeamInviteLinkResponse = proto3.makeMessageType("aiserver.v1.GetTeamInviteLinkResponse", () => [{
    no: 1,
    name: "invite_link",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SendTeamInviteRequest = proto3.makeMessageType("aiserver.v1.SendTeamInviteRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier),
    opt: !0
  }, {
    no: 7,
    name: "onboarding",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "merged_seat_tier",
    kind: "enum",
    T: proto3.getEnumType(MergedTeamSeatTier),
    opt: !0
  }]),
  SendTeamInviteResponse = proto3.makeMessageType("aiserver.v1.SendTeamInviteResponse", () => [{
    no: 1,
    name: "valid_until",
    kind: "scalar",
    T: 3
  }]),
  ContactImportConnectionSummary = proto3.makeMessageType("aiserver.v1.ContactImportConnectionSummary", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "provider",
    kind: "enum",
    T: proto3.getEnumType(ContactImportProvider)
  }, {
    no: 3,
    name: "provider_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "provider_workspace_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "provider_account_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last_synced_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "latest_sync_status",
    kind: "enum",
    T: proto3.getEnumType(ContactImportSyncRunStatus),
    opt: !0
  }, {
    no: 8,
    name: "latest_sync_total_contacts",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "latest_sync_completed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ListContactImportConnectionsRequest = proto3.makeMessageType("aiserver.v1.ListContactImportConnectionsRequest", []),
  ListContactImportConnectionsResponse = proto3.makeMessageType("aiserver.v1.ListContactImportConnectionsResponse", () => [{
    no: 1,
    name: "connections",
    kind: "message",
    T: ContactImportConnectionSummary,
    repeated: !0
  }]),
  GetGoogleContactImportAuthUrlRequest = proto3.makeMessageType("aiserver.v1.GetGoogleContactImportAuthUrlRequest", []),
  GetGoogleContactImportAuthUrlResponse = proto3.makeMessageType("aiserver.v1.GetGoogleContactImportAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "csrf_token",
    kind: "scalar",
    T: 9
  }]),
  ConnectGoogleContactImportCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectGoogleContactImportCallbackRequest", () => [{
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
  ConnectGoogleContactImportCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectGoogleContactImportCallbackResponse", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "sync_run_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "total_contacts",
    kind: "scalar",
    T: 5
  }]),
  ContactImportContactRow = proto3.makeMessageType("aiserver.v1.ContactImportContactRow", () => [{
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
  ListContactImportContactsRequest = proto3.makeMessageType("aiserver.v1.ListContactImportContactsRequest", () => [{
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
  ListContactImportContactsResponse = proto3.makeMessageType("aiserver.v1.ListContactImportContactsResponse", () => [{
    no: 1,
    name: "contacts",
    kind: "message",
    T: ContactImportContactRow,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  GetContactImportAvatarRequest = proto3.makeMessageType("aiserver.v1.GetContactImportAvatarRequest", () => [{
    no: 1,
    name: "contact_id",
    kind: "scalar",
    T: 3
  }]),
  GetContactImportAvatarResponse = proto3.makeMessageType("aiserver.v1.GetContactImportAvatarResponse", () => [{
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
  DisconnectContactImportConnectionRequest = proto3.makeMessageType("aiserver.v1.DisconnectContactImportConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 3
  }]),
  DisconnectContactImportConnectionResponse = proto3.makeMessageType("aiserver.v1.DisconnectContactImportConnectionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  AcceptInviteRequest = proto3.makeMessageType("aiserver.v1.AcceptInviteRequest", () => [{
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
  AcceptInviteResponse = proto3.makeMessageType("aiserver.v1.AcceptInviteResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamInviteMetadataRequest = proto3.makeMessageType("aiserver.v1.GetTeamInviteMetadataRequest", () => [{
    no: 1,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }]),
  GetTeamInviteMetadataResponse = proto3.makeMessageType("aiserver.v1.GetTeamInviteMetadataResponse", () => [{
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
  CreateTeamApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateTeamApiKeyRequest", () => [{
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
  CreateTeamApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateTeamApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  CreateAutomationWebhookApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyRequest", () => [{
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
  CreateAutomationWebhookApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  RevokeTeamApiKeyRequest = proto3.makeMessageType("aiserver.v1.RevokeTeamApiKeyRequest", () => [{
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
  RevokeTeamApiKeyResponse = proto3.makeMessageType("aiserver.v1.RevokeTeamApiKeyResponse", []),
  ApiKey = proto3.makeMessageType("aiserver.v1.ApiKey", () => [{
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
  ListTeamApiKeysRequest = proto3.makeMessageType("aiserver.v1.ListTeamApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListTeamApiKeysResponse = proto3.makeMessageType("aiserver.v1.ListTeamApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: ApiKey,
    repeated: !0
  }]),
  GrokApiKey = proto3.makeMessageType("aiserver.v1.GrokApiKey", () => [{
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
  GetPersonalGrokApiKeyTeamRequest = proto3.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamRequest", []),
  GetPersonalGrokApiKeyTeamResponse = proto3.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamResponse", () => [{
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
  ListGrokApiKeysRequest = proto3.makeMessageType("aiserver.v1.ListGrokApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListGrokApiKeysResponse = proto3.makeMessageType("aiserver.v1.ListGrokApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: GrokApiKey,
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
  CreateGrokApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateGrokApiKeyRequest", () => [{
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
  CreateGrokApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateGrokApiKeyResponse", () => [{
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
  DeleteGrokApiKeyRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokApiKeyRequest", () => [{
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
  DeleteGrokApiKeyResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokApiKeyResponse", []),
  UpdateGrokApiKeyRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokApiKeyRequest", () => [{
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
  UpdateGrokApiKeyResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokApiKeyResponse", []),
  SetGrokApiKeyAclsRequest = proto3.makeMessageType("aiserver.v1.SetGrokApiKeyAclsRequest", () => [{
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
  SetGrokApiKeyAclsResponse = proto3.makeMessageType("aiserver.v1.SetGrokApiKeyAclsResponse", []),
  RotateGrokApiKeyRequest = proto3.makeMessageType("aiserver.v1.RotateGrokApiKeyRequest", () => [{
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
  RotateGrokApiKeyResponse = proto3.makeMessageType("aiserver.v1.RotateGrokApiKeyResponse", () => [{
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
  GrokAdminCallStatus = proto3.makeMessageType("aiserver.v1.GrokAdminCallStatus", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminOutcome)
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
  GrokAdminFeatureControls = proto3.makeMessageType("aiserver.v1.GrokAdminFeatureControls", () => [{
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
  GetGrokAdminFeatureControlsRequest = proto3.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetGrokAdminFeatureControlsResponse = proto3.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "controls",
    kind: "message",
    T: GrokAdminFeatureControls
  }]),
  UpdateGrokAdminFeatureControlsRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "field",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminFeatureControlField)
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateGrokAdminFeatureControlsResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "controls",
    kind: "message",
    T: GrokAdminFeatureControls
  }]),
  GetGrokUserDataControlsRequest = proto3.makeMessageType("aiserver.v1.GetGrokUserDataControlsRequest", []),
  UpdateGrokUserDataControlsRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsRequest", () => [{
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
  GetGrokUserDataControlsResponse = proto3.makeMessageType("aiserver.v1.GetGrokUserDataControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GrokUserDataControlsStatus)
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
  UpdateGrokUserDataControlsResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsResponse", () => [{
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
  GrokAdminSharingCeiling = proto3.makeMessageType("aiserver.v1.GrokAdminSharingCeiling", () => [{
    no: 1,
    name: "conversations",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminConversationSharingScope)
  }, {
    no: 2,
    name: "projects",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope)
  }, {
    no: 3,
    name: "skills",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope)
  }]),
  GetGrokAdminTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetGrokAdminTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope)
  }, {
    no: 7,
    name: "organization_ceiling",
    kind: "message",
    T: GrokAdminSharingCeiling
  }]),
  UpdateGrokAdminTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsRequest", () => [{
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope),
    opt: !0
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope),
    opt: !0
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope),
    opt: !0
  }]),
  UpdateGrokAdminTeamSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope)
  }, {
    no: 7,
    name: "organization_ceiling",
    kind: "message",
    T: GrokAdminSharingCeiling
  }]),
  GetGrokAdminOrganizationControlsRequest = proto3.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetGrokAdminOrganizationControlsResponse = proto3.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope)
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
  UpdateGrokAdminOrganizationControlsRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "retention",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminOrganizationRetentionUpdate)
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope),
    opt: !0
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope),
    opt: !0
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope),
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
  UpdateGrokAdminOrganizationControlsResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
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
    T: proto3.getEnumType(GrokAdminConversationSharingScope)
  }, {
    no: 5,
    name: "project_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminProjectSharingScope)
  }, {
    no: 6,
    name: "skill_sharing",
    kind: "enum",
    T: proto3.getEnumType(GrokAdminSkillSharingScope)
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
  GrokAdminGuardrail = proto3.makeMessageType("aiserver.v1.GrokAdminGuardrail", () => [{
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
  ListGrokAdminGuardrailsRequest = proto3.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListGrokAdminGuardrailsResponse = proto3.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "guardrails",
    kind: "message",
    T: GrokAdminGuardrail,
    repeated: !0
  }]),
  GetGrokAdminGuardrailRequest = proto3.makeMessageType("aiserver.v1.GetGrokAdminGuardrailRequest", () => [{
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
  GetGrokAdminGuardrailResponse = proto3.makeMessageType("aiserver.v1.GetGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: GrokAdminGuardrail
  }]),
  CreateGrokAdminGuardrailRequest = proto3.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailRequest", () => [{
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
  CreateGrokAdminGuardrailResponse = proto3.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: GrokAdminGuardrail
  }]),
  UpdateGrokAdminGuardrailRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailRequest", () => [{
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
  UpdateGrokAdminGuardrailResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "guardrail",
    kind: "message",
    T: GrokAdminGuardrail
  }]),
  RemoveGrokAdminGuardrailRequest = proto3.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailRequest", () => [{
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
  RemoveGrokAdminGuardrailResponse = proto3.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }]),
  SetGrokAdminGuardrailActiveRequest = proto3.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveRequest", () => [{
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
  SetGrokAdminGuardrailActiveResponse = proto3.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "guardrails",
    kind: "message",
    T: GrokAdminGuardrail,
    repeated: !0
  }]),
  DeactivateGrokAdminGuardrailRequest = proto3.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "guardrail_id",
    kind: "scalar",
    T: 9
  }])