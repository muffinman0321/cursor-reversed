DeactivateGrokAdminGuardrailResponse = proto3.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailResponse", () => [{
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
  GrokAdminBlockedUrlInfo = proto3.makeMessageType("aiserver.v1.GrokAdminBlockedUrlInfo", () => [{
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
  GetGrokAdminBlockedUrlsRequest = proto3.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetGrokAdminBlockedUrlsResponse = proto3.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: GrokAdminBlockedUrlInfo
  }]),
  UploadGrokAdminBlockedUrlsRequest = proto3.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsRequest", () => [{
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
  UploadGrokAdminBlockedUrlsResponse = proto3.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "info",
    kind: "message",
    T: GrokAdminBlockedUrlInfo
  }]),
  DeleteGrokAdminBlockedUrlsRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  DeleteGrokAdminBlockedUrlsResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }]),
  GrokAdminOnboardingPrompt = proto3.makeMessageType("aiserver.v1.GrokAdminOnboardingPrompt", () => [{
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
  ListGrokAdminOnboardingPromptsRequest = proto3.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListGrokAdminOnboardingPromptsResponse = proto3.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: GrokAdminOnboardingPrompt,
    repeated: !0
  }]),
  CreateGrokAdminOnboardingPromptRequest = proto3.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptRequest", () => [{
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
  CreateGrokAdminOnboardingPromptResponse = proto3.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "prompt",
    kind: "message",
    T: GrokAdminOnboardingPrompt
  }]),
  UpdateGrokAdminOnboardingPromptRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptRequest", () => [{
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
  UpdateGrokAdminOnboardingPromptResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }, {
    no: 2,
    name: "prompt",
    kind: "message",
    T: GrokAdminOnboardingPrompt
  }]),
  DeleteGrokAdminOnboardingPromptRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptRequest", () => [{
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
  DeleteGrokAdminOnboardingPromptResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GrokAdminCallStatus
  }]),
  XaiManagementApiKey = proto3.makeMessageType("aiserver.v1.XaiManagementApiKey", () => [{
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
  XaiManagementApiKeyEndpointAcl = proto3.makeMessageType("aiserver.v1.XaiManagementApiKeyEndpointAcl", () => [{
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
  ListXaiManagementApiKeysRequest = proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeysRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListXaiManagementApiKeysResponse = proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: XaiManagementApiKey,
    repeated: !0
  }, {
    no: 2,
    name: "team_linked",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CreateXaiManagementApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyRequest", () => [{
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
  CreateXaiManagementApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyResponse", () => [{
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
  UpdateXaiManagementApiKeyRequest = proto3.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyRequest", () => [{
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
  UpdateXaiManagementApiKeyResponse = proto3.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyResponse", []),
  DeleteXaiManagementApiKeyRequest = proto3.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyRequest", () => [{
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
  DeleteXaiManagementApiKeyResponse = proto3.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyResponse", []),
  ListXaiManagementApiKeyEndpointAclsRequest = proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListXaiManagementApiKeyEndpointAclsResponse = proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsResponse", () => [{
    no: 1,
    name: "acls",
    kind: "message",
    T: XaiManagementApiKeyEndpointAcl,
    repeated: !0
  }]),
  OrganizationApiKey = proto3.makeMessageType("aiserver.v1.OrganizationApiKey", () => [{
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
  CreateOrganizationApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateOrganizationApiKeyRequest", () => [{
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
  CreateOrganizationApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateOrganizationApiKeyResponse", () => [{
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
  RevokeOrganizationApiKeyRequest = proto3.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyRequest", () => [{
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
  RevokeOrganizationApiKeyResponse = proto3.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyResponse", []),
  ListOrganizationApiKeysRequest = proto3.makeMessageType("aiserver.v1.ListOrganizationApiKeysRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  ListOrganizationApiKeysResponse = proto3.makeMessageType("aiserver.v1.ListOrganizationApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: OrganizationApiKey,
    repeated: !0
  }]),
  CreateTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.CreateTeamServiceAccountRequest", () => [{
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
  CreateTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.CreateTeamServiceAccountResponse", () => [{
    no: 1,
    name: "service_account",
    kind: "message",
    T: ServiceAccountInfo
  }, {
    no: 2,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  ListTeamServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.ListTeamServiceAccountsRequest", () => [{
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
  ListTeamServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.ListTeamServiceAccountsResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: ServiceAccountInfo,
    repeated: !0
  }]),
  ServiceAccountInfo = proto3.makeMessageType("aiserver.v1.ServiceAccountInfo", () => [{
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
    T: ServiceAccountKeyInfo,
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
  ServiceAccountKeyInfo = proto3.makeMessageType("aiserver.v1.ServiceAccountKeyInfo", () => [{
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
  DeleteTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamServiceAccountRequest", () => [{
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
  DeleteTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamServiceAccountResponse", []),
  ArchiveTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountRequest", () => [{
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
  ArchiveTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountResponse", []),
  UpdateTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamServiceAccountRequest", () => [{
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
  UpdateTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamServiceAccountResponse", []),
  RotateServiceAccountApiKeyRequest = proto3.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyRequest", () => [{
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
  RotateServiceAccountApiKeyResponse = proto3.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key_info",
    kind: "message",
    T: ServiceAccountKeyInfo
  }]),
  GetTeamRepositoriesForServiceAccountScopeRequest = proto3.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ServiceAccountScopeRepository = proto3.makeMessageType("aiserver.v1.ServiceAccountScopeRepository", () => [{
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
  GetTeamRepositoriesForServiceAccountScopeResponse = proto3.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: ServiceAccountScopeRepository,
    repeated: !0
  }]),
  UpdateServiceAccountRepoScopeRequest = proto3.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeRequest", () => [{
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
  UpdateServiceAccountRepoScopeResponse = proto3.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "message",
    T: ServiceAccountKeyInfo
  }]),
  CreateUserApiKeyRequest = proto3.makeMessageType("aiserver.v1.CreateUserApiKeyRequest", () => [{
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
  CreateUserApiKeyResponse = proto3.makeMessageType("aiserver.v1.CreateUserApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  RevokeUserApiKeyRequest = proto3.makeMessageType("aiserver.v1.RevokeUserApiKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }]),
  RevokeUserApiKeyResponse = proto3.makeMessageType("aiserver.v1.RevokeUserApiKeyResponse", []),
  ListUserApiKeysRequest = proto3.makeMessageType("aiserver.v1.ListUserApiKeysRequest", []),
  ListUserApiKeysResponse = proto3.makeMessageType("aiserver.v1.ListUserApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: ApiKey,
    repeated: !0
  }]),
  ServiceTokenCreator = proto3.makeMessageType("aiserver.v1.ServiceTokenCreator", () => [{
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
  ServiceToken = proto3.makeMessageType("aiserver.v1.ServiceToken", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(ServiceTokenOwnerType)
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
    T: ServiceTokenCreator
  }]),
  CreateServiceTokenRequest = proto3.makeMessageType("aiserver.v1.CreateServiceTokenRequest", () => [{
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
  }]),
  CreateServiceTokenResponse = proto3.makeMessageType("aiserver.v1.CreateServiceTokenResponse", () => [{
    no: 1,
    name: "secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "service_token",
    kind: "message",
    T: ServiceToken
  }]),
  ListServiceTokensRequest = proto3.makeMessageType("aiserver.v1.ListServiceTokensRequest", () => [{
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
  }]),
  ListServiceTokensResponse = proto3.makeMessageType("aiserver.v1.ListServiceTokensResponse", () => [{
    no: 1,
    name: "service_tokens",
    kind: "message",
    T: ServiceToken,
    repeated: !0
  }, {
    no: 2,
    name: "fine_grained_keys_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "team_catalog_permissions_enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateServiceTokenPermissionsRequest = proto3.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsRequest", () => [{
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
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "permission_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateServiceTokenPermissionsResponse = proto3.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsResponse", () => [{
    no: 1,
    name: "service_token",
    kind: "message",
    T: ServiceToken
  }]),
  RevokeServiceTokenRequest = proto3.makeMessageType("aiserver.v1.RevokeServiceTokenRequest", () => [{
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
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  RevokeServiceTokenResponse = proto3.makeMessageType("aiserver.v1.RevokeServiceTokenResponse", []),
  RotateServiceTokenRequest = proto3.makeMessageType("aiserver.v1.RotateServiceTokenRequest", () => [{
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
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  RotateServiceTokenResponse = proto3.makeMessageType("aiserver.v1.RotateServiceTokenResponse", () => [{
    no: 1,
    name: "secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "service_token",
    kind: "message",
    T: ServiceToken
  }]),
  CreateTeamRequest = proto3.makeMessageType("aiserver.v1.CreateTeamRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "allow_domain_join",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateTeamResponse = proto3.makeMessageType("aiserver.v1.CreateTeamResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetJoinableTeamsByDomainRequest = proto3.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainRequest", () => [{
    no: 1,
    name: "include_pending_invite_code",
    kind: "scalar",
    T: 8
  }]),
  JoinableTeam = proto3.makeMessageType("aiserver.v1.JoinableTeam", () => [{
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
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "member_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetJoinableTeamsByDomainResponse = proto3.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: JoinableTeam,
    repeated: !0
  }, {
    no: 2,
    name: "email_domain",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pending_invite_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JoinTeamByDomainRequest = proto3.makeMessageType("aiserver.v1.JoinTeamByDomainRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  JoinTeamByDomainResponse = proto3.makeMessageType("aiserver.v1.JoinTeamByDomainResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamDomainJoinSettingRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "allow_domain_join",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "enabled_domains",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "enforce_invite_domain_on_accept",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateTeamDomainJoinSettingResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingResponse", []),
  GetTeamMemberDomainsRequest = proto3.makeMessageType("aiserver.v1.GetTeamMemberDomainsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  TeamMemberDomain = proto3.makeMessageType("aiserver.v1.TeamMemberDomain", () => [{
    no: 1,
    name: "domain",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }]),
  GetTeamMemberDomainsResponse = proto3.makeMessageType("aiserver.v1.GetTeamMemberDomainsResponse", () => [{
    no: 1,
    name: "domains",
    kind: "message",
    T: TeamMemberDomain,
    repeated: !0
  }]),
  GetTeamIdForReactivationRequest = proto3.makeMessageType("aiserver.v1.GetTeamIdForReactivationRequest", []),
  GetTeamIdForReactivationResponse = proto3.makeMessageType("aiserver.v1.GetTeamIdForReactivationResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "is_eligible",
    kind: "scalar",
    T: 8
  }]),
  UpdateRoleRequest = proto3.makeMessageType("aiserver.v1.UpdateRoleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 4,
    name: "castle_request_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateRoleResponse = proto3.makeMessageType("aiserver.v1.UpdateRoleResponse", []),
  RemoveMemberRequest = proto3.makeMessageType("aiserver.v1.RemoveMemberRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "castle_request_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RemoveMemberResponse = proto3.makeMessageType("aiserver.v1.RemoveMemberResponse", () => [{
    no: 1,
    name: "has_billing_cycle_usage",
    kind: "scalar",
    T: 8
  }]),
  GetMemberRemovalInsightsRequest = proto3.makeMessageType("aiserver.v1.GetMemberRemovalInsightsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  GetMemberRemovalInsightsResponse = proto3.makeMessageType("aiserver.v1.GetMemberRemovalInsightsResponse", () => [{
    no: 1,
    name: "last_active_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 2,
    name: "accepted_generated_lines_last_30_days",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ChangeSeatRequest = proto3.makeMessageType("aiserver.v1.ChangeSeatRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_seats",
    kind: "scalar",
    T: 5
  }]),
  ChangeSeatResponse = proto3.makeMessageType("aiserver.v1.ChangeSeatResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ChangeTeamSubscriptionRequest = proto3.makeMessageType("aiserver.v1.ChangeTeamSubscriptionRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_num_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "new_request_quota_per_seat",
    kind: "scalar",
    T: 5
  }]),
  ChangeTeamSubscriptionResponse = proto3.makeMessageType("aiserver.v1.ChangeTeamSubscriptionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetSignUpTypeRequest = proto3.makeMessageType("aiserver.v1.GetSignUpTypeRequest", []),
  GetSignUpTypeResponse = proto3.makeMessageType("aiserver.v1.GetSignUpTypeResponse", () => [{
    no: 1,
    name: "sign_up_type",
    kind: "enum",
    T: proto3.getEnumType(GetSignUpTypeResponse_SignUpType)
  }]),
  GetSignUpTypeResponse_SignUpType = proto3.makeEnum("aiserver.v1.GetSignUpTypeResponse.SignUpType", [{
    no: 0,
    name: "SIGN_UP_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SIGN_UP_TYPE_AUTH_0",
    localName: "AUTH_0"
  }, {
    no: 2,
    name: "SIGN_UP_TYPE_GOOGLE",
    localName: "GOOGLE"
  }, {
    no: 3,
    name: "SIGN_UP_TYPE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 4,
    name: "SIGN_UP_TYPE_WORKOS",
    localName: "WORKOS"
  }, {
    no: 5,
    name: "SIGN_UP_TYPE_GROK",
    localName: "GROK"
  }, {
    no: 6,
    name: "SIGN_UP_TYPE_X",
    localName: "X"
  }]),
  GetDownloadLinkRequest = proto3.makeMessageType("aiserver.v1.GetDownloadLinkRequest", () => [{
    no: 1,
    name: "platform",
    kind: "enum",
    T: proto3.getEnumType(GetDownloadLinkRequest_Platform)
  }]),
  GetDownloadLinkRequest_Platform = proto3.makeEnum("aiserver.v1.GetDownloadLinkRequest.Platform", [{
    no: 0,
    name: "PLATFORM_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLATFORM_MAC_APPLE_SILICON",
    localName: "MAC_APPLE_SILICON"
  }, {
    no: 2,
    name: "PLATFORM_MAC_INTEL",
    localName: "MAC_INTEL"
  }, {
    no: 3,
    name: "PLATFORM_MAC_UNIVERSAL",
    localName: "MAC_UNIVERSAL"
  }, {
    no: 4,
    name: "PLATFORM_WINDOWS",
    localName: "WINDOWS"
  }, {
    no: 5,
    name: "PLATFORM_LINUX",
    localName: "LINUX"
  }]),
  GetDownloadLinkResponse = proto3.makeMessageType("aiserver.v1.GetDownloadLinkResponse", () => [{
    no: 1,
    name: "cached_download_link",
    kind: "scalar",
    T: 9
  }]),
  GetCliDownloadUrlRequest = proto3.makeMessageType("aiserver.v1.GetCliDownloadUrlRequest", () => [{
    no: 1,
    name: "current_version",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "channel",
    kind: "scalar",
    T: 9
  }]),
  GetCliDownloadUrlResponse = proto3.makeMessageType("aiserver.v1.GetCliDownloadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "version",
    kind: "scalar",
    T: 9
  }]),
  GetSsoConfigurationLinksRequest = proto3.makeMessageType("aiserver.v1.GetSsoConfigurationLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetSsoConfigurationLinksResponse = proto3.makeMessageType("aiserver.v1.GetSsoConfigurationLinksResponse", () => [{
    no: 1,
    name: "sso_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "domain_verification_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "sso_status",
    kind: "scalar",
    T: 9
  }]),
  GetScimConfigurationLinksRequest = proto3.makeMessageType("aiserver.v1.GetScimConfigurationLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetScimConfigurationLinksResponse = proto3.makeMessageType("aiserver.v1.GetScimConfigurationLinksResponse", () => [{
    no: 1,
    name: "scim_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_status",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationScimConfigurationLinksResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationScimConfigurationLinksResponse", () => [{
    no: 1,
    name: "scim_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_statuses",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SetAdminOnlyUsagePricingRequest = proto3.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "admin_only_usage_pricing",
    kind: "scalar",
    T: 8
  }]),
  SetAdminOnlyUsagePricingResponse = proto3.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingResponse", []),
  GetYearlyUpgradeEligibilityRequest = proto3.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetYearlyUpgradeEligibilityResponse = proto3.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }]),
  UpgradeToYearlyRequest = proto3.makeMessageType("aiserver.v1.UpgradeToYearlyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  UpgradeToYearlyResponse = proto3.makeMessageType("aiserver.v1.UpgradeToYearlyResponse", []),
  GetEnterpriseCTAEligibilityRequest = proto3.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetEnterpriseCTAEligibilityResponse = proto3.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }]),
  GetUsageBasedPremiumRequestsRequest = proto3.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetUsageBasedPremiumRequestsResponse = proto3.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsResponse", () => [{
    no: 1,
    name: "usage_based_premium_requests",
    kind: "scalar",
    T: 8
  }]),
  SetUsageBasedPremiumRequestsRequest = proto3.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "usage_based_premium_requests",
    kind: "scalar",
    T: 8
  }]),
  SetUsageBasedPremiumRequestsResponse = proto3.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsResponse", []),
  GetReferralsRequest = proto3.makeMessageType("aiserver.v1.GetReferralsRequest", []),
  GetReferralsResponse = proto3.makeMessageType("aiserver.v1.GetReferralsResponse", () => [{
    no: 1,
    name: "num_referrals",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "referral_code",
    kind: "scalar",
    T: 9
  }]),
  GetReferralCodesRequest = proto3.makeMessageType("aiserver.v1.GetReferralCodesRequest", []),
  GetReferralCodesResponse = proto3.makeMessageType("aiserver.v1.GetReferralCodesResponse", () => [{
    no: 1,
    name: "referral_codes",
    kind: "message",
    T: ReferralCodeEntry,
    repeated: !0
  }]),
  CreateP2PReferralLinkRequest = proto3.makeMessageType("aiserver.v1.CreateP2PReferralLinkRequest", []),
  CreateP2PReferralLinkResponse = proto3.makeMessageType("aiserver.v1.CreateP2PReferralLinkResponse", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  GetP2PReferralStatusRequest = proto3.makeMessageType("aiserver.v1.GetP2PReferralStatusRequest", [])