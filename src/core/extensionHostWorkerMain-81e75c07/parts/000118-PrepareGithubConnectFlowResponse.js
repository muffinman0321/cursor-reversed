PrepareGithubConnectFlowResponse = proto3.makeMessageType("aiserver.v1.PrepareGithubConnectFlowResponse", () => [{
    no: 1,
    name: "flow_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "github_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "should_install",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CompleteGithubConnectFlowRequest = proto3.makeMessageType("aiserver.v1.CompleteGithubConnectFlowRequest", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verifier",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "setup_action",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CompleteGithubConnectFlowResponse = proto3.makeMessageType("aiserver.v1.CompleteGithubConnectFlowResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CompleteGithubConnectFlowResponse_Outcome)
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "confirmation_code",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "github_login",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CompleteGithubConnectFlowResponse_Outcome = proto3.makeEnum("aiserver.v1.CompleteGithubConnectFlowResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_CONNECTED",
    localName: "CONNECTED"
  }, {
    no: 2,
    name: "OUTCOME_PENDING_APPROVAL",
    localName: "PENDING_APPROVAL"
  }, {
    no: 3,
    name: "OUTCOME_NEEDS_CONFIRMATION",
    localName: "NEEDS_CONFIRMATION"
  }]),
  PrepareSetupGithubEnterpriseAppRequest = proto3.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppRequest", () => [{
    no: 1,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "external_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  PrepareSetupGithubEnterpriseAppResponse = proto3.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppResponse", () => [{
    no: 1,
    name: "pending_app_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "serialized_manifest",
    kind: "scalar",
    T: 9
  }]),
  FinishSetupGithubEnterpriseAppRequest = proto3.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppRequest", () => [{
    no: 1,
    name: "installation_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pending_app_uuid",
    kind: "scalar",
    T: 9
  }]),
  FinishSetupGithubEnterpriseAppResponse = proto3.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppResponse", () => [{
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListGithubEnterpriseAppsRequest = proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListGithubEnterpriseAppsResponse = proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: ListGithubEnterpriseAppsResponse_GithubEnterpriseApp,
    repeated: !0
  }, {
    no: 2,
    name: "can_manage",
    kind: "scalar",
    T: 8
  }]),
  ListGithubEnterpriseAppsResponse_GithubEnterpriseApp = proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse.GithubEnterpriseApp", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "can_delete",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "html_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ListGithubEnterpriseAppsResponse_GithubEnterpriseApp"
  }),
  DeleteGithubEnterpriseAppRequest = proto3.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  DeleteGithubEnterpriseAppResponse = proto3.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppResponse", []),
  SetupGitlabEnterpriseInstanceRequest = proto3.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceRequest", () => [{
    no: 1,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "client_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "external_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetupGitlabEnterpriseInstanceResponse = proto3.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceResponse", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  ListGitlabEnterpriseInstancesRequest = proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListGitlabEnterpriseInstancesResponse = proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse", () => [{
    no: 1,
    name: "instances",
    kind: "message",
    T: ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance,
    repeated: !0
  }, {
    no: 2,
    name: "gitlab_service_account_token_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "can_manage_gitlab_service_account_token",
    kind: "scalar",
    T: 8
  }]),
  ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance = proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "can_delete",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "host_controlled_webhook_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "host_controlled_webhook_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "host_controlled_service_account_token_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "external_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance"
  }),
  SetGitlabEnterpriseHostControlledServiceAccountTokenRequest = proto3.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenRequest", () => [{
    no: 1,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "clear_token",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetGitlabEnterpriseHostControlledServiceAccountTokenResponse = proto3.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenResponse", []),
  RotateGitlabEnterpriseWebhookSecretRequest = proto3.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretRequest", () => [{
    no: 1,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  RotateGitlabEnterpriseWebhookSecretResponse = proto3.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretResponse", []),
  DeleteGitlabEnterpriseInstanceRequest = proto3.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DeleteGitlabEnterpriseInstanceResponse = proto3.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceResponse", []),
  SetupBitbucketServerInstanceRequest = proto3.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceRequest", () => [{
    no: 1,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "external_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  SetupBitbucketServerInstanceResponse = proto3.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceResponse", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  ListBitbucketServerInstancesRequest = proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesRequest", []),
  ListBitbucketServerInstancesResponse = proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse", () => [{
    no: 1,
    name: "instances",
    kind: "message",
    T: ListBitbucketServerInstancesResponse_BitbucketServerInstance,
    repeated: !0
  }]),
  ListBitbucketServerInstancesResponse_BitbucketServerInstance = proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse.BitbucketServerInstance", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "external_host",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "can_delete",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "service_account_token_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "browser_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "outbound_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "oauth_app_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "current_user_connected",
    kind: "scalar",
    T: 8
  }], {
    localName: "ListBitbucketServerInstancesResponse_BitbucketServerInstance"
  }),
  UpdateBitbucketServerInstanceTokenRequest = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "set_token",
    kind: "message",
    T: UpdateBitbucketServerInstanceTokenRequest_SetToken,
    oneof: "action"
  }, {
    no: 3,
    name: "clear_token",
    kind: "message",
    T: UpdateBitbucketServerInstanceTokenRequest_ClearToken,
    oneof: "action"
  }]),
  UpdateBitbucketServerInstanceTokenRequest_SetToken = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.SetToken", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }], {
    localName: "UpdateBitbucketServerInstanceTokenRequest_SetToken"
  }),
  UpdateBitbucketServerInstanceTokenRequest_ClearToken = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.ClearToken", [], {
    localName: "UpdateBitbucketServerInstanceTokenRequest_ClearToken"
  }),
  UpdateBitbucketServerInstanceTokenResponse = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenResponse", []),
  DeleteBitbucketServerInstanceRequest = proto3.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  DeleteBitbucketServerInstanceResponse = proto3.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceResponse", []),
  SyncGitlabReposRequest = proto3.makeMessageType("aiserver.v1.SyncGitlabReposRequest", () => [{
    no: 1,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SyncGitlabReposResponse = proto3.makeMessageType("aiserver.v1.SyncGitlabReposResponse", () => [{
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  GetGitlabReposSyncStatusRequest = proto3.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusRequest", () => [{
    no: 1,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9
  }]),
  GetGitlabReposSyncStatusResponse = proto3.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GitlabReposSyncStatus)
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repos_populated",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ConfirmGithubInstallationRequest = proto3.makeMessageType("aiserver.v1.ConfirmGithubInstallationRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "confirmation_code",
    kind: "scalar",
    T: 9
  }]),
  ConfirmGithubInstallationResponse = proto3.makeMessageType("aiserver.v1.ConfirmGithubInstallationResponse", () => [{
    no: 1,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RegisterGithubCursorCodeRequest = proto3.makeMessageType("aiserver.v1.RegisterGithubCursorCodeRequest", () => [{
    no: 1,
    name: "github_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "connect_target",
    kind: "message",
    T: ScmConnectIntentTarget,
    opt: !0
  }, {
    no: 5,
    name: "connect_source",
    kind: "enum",
    T: proto3.getEnumType(ScmConnectIntentSource),
    opt: !0
  }]),
  RegisterGithubCursorCodeResponse = proto3.makeMessageType("aiserver.v1.RegisterGithubCursorCodeResponse", () => [{
    no: 1,
    name: "cursor_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "should_install",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "ghe_hostname",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "ghe_app_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "ghe_client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "github_oauth_client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "github_app_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "ghe_app_html_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DisconnectGithubRequest = proto3.makeMessageType("aiserver.v1.DisconnectGithubRequest", () => [{
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "user_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  DisconnectGithubResponse = proto3.makeMessageType("aiserver.v1.DisconnectGithubResponse", () => [{
    no: 1,
    name: "removed_connections_count",
    kind: "scalar",
    T: 5
  }]),
  UpdateFastRequestsRequest = proto3.makeMessageType("aiserver.v1.UpdateFastRequestsRequest", () => [{
    no: 1,
    name: "request_quota",
    kind: "scalar",
    T: 5
  }]),
  UpdateFastRequestsResponse = proto3.makeMessageType("aiserver.v1.UpdateFastRequestsResponse", []),
  GetFastRequestsRequest = proto3.makeMessageType("aiserver.v1.GetFastRequestsRequest", []),
  GetFastRequestsResponse = proto3.makeMessageType("aiserver.v1.GetFastRequestsResponse", () => [{
    no: 1,
    name: "request_quota",
    kind: "scalar",
    T: 5
  }]),
  DeleteAccountRequest = proto3.makeMessageType("aiserver.v1.DeleteAccountRequest", []),
  DeleteAccountResponse = proto3.makeMessageType("aiserver.v1.DeleteAccountResponse", []),
  GetAccountSettingsRequest = proto3.makeMessageType("aiserver.v1.GetAccountSettingsRequest", []),
  AccountSettings = proto3.makeMessageType("aiserver.v1.AccountSettings", () => [{
    no: 1,
    name: "profile",
    kind: "message",
    T: AccountProfile
  }, {
    no: 2,
    name: "xai_link",
    kind: "message",
    T: AccountXaiLink
  }, {
    no: 3,
    name: "cursor",
    kind: "message",
    T: AccountCursorControls
  }]),
  AccountProfile = proto3.makeMessageType("aiserver.v1.AccountProfile", () => [{
    no: 1,
    name: "given_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "family_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "profile_image_url",
    kind: "scalar",
    T: 9
  }]),
  AccountXaiLink = proto3.makeMessageType("aiserver.v1.AccountXaiLink", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(AccountSectionStatus)
  }]),
  AccountCursorControls = proto3.makeMessageType("aiserver.v1.AccountCursorControls", () => [{
    no: 1,
    name: "on_paid_team",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pricing_opted_out",
    kind: "scalar",
    T: 8
  }]),
  CreateAccountHandoffRequest = proto3.makeMessageType("aiserver.v1.CreateAccountHandoffRequest", () => [{
    no: 1,
    name: "target",
    kind: "enum",
    T: proto3.getEnumType(AccountHandoffTarget)
  }]),
  CreateAccountHandoffResponse = proto3.makeMessageType("aiserver.v1.CreateAccountHandoffResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signed_in",
    kind: "scalar",
    T: 8
  }]),
  AccountCollapseRun = proto3.makeMessageType("aiserver.v1.AccountCollapseRun", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sources",
    kind: "message",
    T: AccountCollapseRunSource,
    repeated: !0
  }, {
    no: 5,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  AccountCollapseRunSource = proto3.makeMessageType("aiserver.v1.AccountCollapseRunSource", () => [{
    no: 1,
    name: "source_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "steps",
    kind: "message",
    T: AccountCollapseStep,
    repeated: !0
  }, {
    no: 4,
    name: "total_steps",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "done_steps",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "progress_percent",
    kind: "scalar",
    T: 5
  }]),
  AccountCollapseStep = proto3.makeMessageType("aiserver.v1.AccountCollapseStep", () => [{
    no: 1,
    name: "step_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "attempt_count",
    kind: "scalar",
    T: 5
  }]),
  StartAccountCollapseRunRequest = proto3.makeMessageType("aiserver.v1.StartAccountCollapseRunRequest", () => [{
    no: 1,
    name: "target_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "source_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  StartAccountCollapseRunResponse = proto3.makeMessageType("aiserver.v1.StartAccountCollapseRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: AccountCollapseRun
  }]),
  GetAccountCollapseRunRequest = proto3.makeMessageType("aiserver.v1.GetAccountCollapseRunRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  GetAccountCollapseRunResponse = proto3.makeMessageType("aiserver.v1.GetAccountCollapseRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: AccountCollapseRun
  }]),
  StartCursorAccountCollapseRequest = proto3.makeMessageType("aiserver.v1.StartCursorAccountCollapseRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "source_cursor_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 3,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  StartCursorAccountCollapseResponse = proto3.makeMessageType("aiserver.v1.StartCursorAccountCollapseResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: AccountCollapseRun
  }]),
  GetCursorAccountCollapseByTargetRequest = proto3.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  GetCursorAccountCollapseByTargetResponse = proto3.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: AccountCollapseRun,
    opt: !0
  }]),
  StartCursorSessionAccountCollapseRequest = proto3.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseRequest", () => [{
    no: 1,
    name: "source_cursor_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  GetCursorSessionAccountCollapseRequest = proto3.makeMessageType("aiserver.v1.GetCursorSessionAccountCollapseRequest", []),
  ListCursorSessionAccountCollapseCandidatesRequest = proto3.makeMessageType("aiserver.v1.ListCursorSessionAccountCollapseCandidatesRequest", []),
  StartCursorSessionAccountCollapseProofRequest = proto3.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseProofRequest", () => [{
    no: 1,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "candidate_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CompleteCursorSessionAccountCollapseProofRequest = proto3.makeMessageType("aiserver.v1.CompleteCursorSessionAccountCollapseProofRequest", () => [{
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
  GetMeRequest = proto3.makeMessageType("aiserver.v1.GetMeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "source_site_hostname",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "include_mobile_app_status",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetUnificationLegacySuperGrokPlanRequest = proto3.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanRequest", []),
  GetUnificationLegacySuperGrokPlanResponse = proto3.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanResponse", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }]),
  GetMeResponse = proto3.makeMessageType("aiserver.v1.GetMeResponse", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "workos_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "created_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "is_enterprise_user",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "email_domain_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "country",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "cursor_review_onboarding_use_cursor_github_app",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 16,
    name: "organization_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "is_team_admin",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "has_active_mobile_session",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 19,
    name: "public_user_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 20,
    name: "scm_only_restricted",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ListCollapseCandidatesRequest = proto3.makeMessageType("aiserver.v1.ListCollapseCandidatesRequest", []),
  CollapseCandidateMembershipSummary = proto3.makeMessageType("aiserver.v1.CollapseCandidateMembershipSummary", () => [{
    no: 1,
    name: "individual_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "active_team_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "has_enterprise_membership",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "has_sso_or_scim_membership",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "active_organization_count",
    kind: "scalar",
    T: 5
  }]),
  CollapseCandidateApiKey = proto3.makeMessageType("aiserver.v1.CollapseCandidateApiKey", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "masked_key",
    kind: "scalar",
    T: 9
  }]),
  CollapseCandidate = proto3.makeMessageType("aiserver.v1.CollapseCandidate", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "email",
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
    name: "workos_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "membership",
    kind: "message",
    T: CollapseCandidateMembershipSummary
  }, {
    no: 7,
    name: "last_sign_in_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 8,
    name: "match_reasons",
    kind: "enum",
    T: proto3.getEnumType(CollapseCandidateMatchReason),
    repeated: !0
  }, {
    no: 9,
    name: "mergeability",
    kind: "enum",
    T: proto3.getEnumType(CollapseCandidateMergeability)
  }, {
    no: 10,
    name: "block_reasons",
    kind: "enum",
    T: proto3.getEnumType(CollapseCandidateBlockReason),
    repeated: !0
  }, {
    no: 11,
    name: "suggested_target",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "suggestion_reason",
    kind: "enum",
    T: proto3.getEnumType(CollapseCandidateSuggestionReason),
    opt: !0
  }, {
    no: 13,
    name: "requires_proof",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "candidate_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "xai_jit_shadow",
    kind: "scalar",
    T: 8
  }, {
    no: 16,
    name: "api_keys",
    kind: "message",
    T: CollapseCandidateApiKey,
    repeated: !0
  }]),
  CollapseLinkedGrokAccount = proto3.makeMessageType("aiserver.v1.CollapseLinkedGrokAccount", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListCollapseCandidatesResponse = proto3.makeMessageType("aiserver.v1.ListCollapseCandidatesResponse", () => [{
    no: 1,
    name: "candidates",
    kind: "message",
    T: CollapseCandidate,
    repeated: !0
  }, {
    no: 2,
    name: "linked_grok_account",
    kind: "message",
    T: CollapseLinkedGrokAccount,
    opt: !0
  }, {
    no: 3,
    name: "session_account_created_by_unification",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "grok_bot_data_transfer_blocked",
    kind: "scalar",
    T: 8
  }]),
  LegacyBillingSettlement = proto3.makeMessageType("aiserver.v1.LegacyBillingSettlement", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(LegacyBillingSettlementStatus)
  }, {
    no: 2,
    name: "hosted_invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "amount_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "currency",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UnificationIntent = proto3.makeMessageType("aiserver.v1.UnificationIntent", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "initiated_from",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "subject_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "intended_xai_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 8,
    name: "intended_cursor_resource_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "intended_xai_resource_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "joined_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "step",
    kind: "enum",
    T: proto3.getEnumType(UnificationIntentStep)
  }, {
    no: 12,
    name: "collapse_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "x_hosted_flow_returned_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 14,
    name: "x_link_state",
    kind: "enum",
    T: proto3.getEnumType(UnificationIntentXLinkState)
  }, {
    no: 15,
    name: "pending_x_username",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "xai_selection_kind",
    kind: "enum",
    T: proto3.getEnumType(UnificationIntentXaiSelectionKind)
  }, {
    no: 17,
    name: "background_grok_account_selected",
    kind: "scalar",
    T: 8
  }, {
    no: 18,
    name: "cursor_stripe_credit_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 19,
    name: "x_account_refusal",
    kind: "message",
    T: UnificationIntentXAccountRefusal,
    opt: !0
  }]),
  GetUnificationIntentRequest = proto3.makeMessageType("aiserver.v1.GetUnificationIntentRequest", []),
  GetStoreSubscriptionsToCancelRequest = proto3.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelRequest", () => [{
    no: 1,
    name: "for_duplicate_subscription_reminder",
    kind: "scalar",
    T: 8
  }]),
  StoreSubscriptionToCancel = proto3.makeMessageType("aiserver.v1.StoreSubscriptionToCancel", () => [{
    no: 1,
    name: "store",
    kind: "enum",
    T: proto3.getEnumType(StoreSubscriptionToCancel_Store)
  }, {
    no: 2,
    name: "app",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "plan_label",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "manage_url",
    kind: "scalar",
    T: 9
  }]),
  StoreSubscriptionToCancel_Store = proto3.makeEnum("aiserver.v1.StoreSubscriptionToCancel.Store", [{
    no: 0,
    name: "STORE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STORE_APPLE",
    localName: "APPLE"
  }, {
    no: 2,
    name: "STORE_GOOGLE",
    localName: "GOOGLE"
  }]),
  GetStoreSubscriptionsToCancelResponse = proto3.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelResponse", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: StoreSubscriptionToCancel,
    repeated: !0
  }, {
    no: 2,
    name: "duplicate_subscription_reminder_eligible",
    kind: "scalar",
    T: 8
  }]),
  GetUnificationIntentResponse = proto3.makeMessageType("aiserver.v1.GetUnificationIntentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }, {
    no: 3,
    name: "merge_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationMergeStatus)
  }, {
    no: 4,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "email_update_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationEmailUpdateStatus)
  }, {
    no: 6,
    name: "linked_grok_account",
    kind: "message",
    T: CollapseLinkedGrokAccount,
    opt: !0
  }, {
    no: 7,
    name: "grok_reselection_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "cursor_account_linking_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "linked_grok_account_has_grok_bot_entitlement",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "has_previously_selected_grok_account",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "continue_with_free_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "legacy_billing_settlement",
    kind: "message",
    T: LegacyBillingSettlement,
    opt: !0
  }, {
    no: 13,
    name: "x_first_linking_available",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "blocked_by_cursor_team",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "same_email_grok_account_linked",
    kind: "scalar",
    T: 8
  }, {
    no: 16,
    name: "grok_email_account_exists",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "grok_email_can_proceed_without_suggestion",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "grok_email_linked_to_different_email",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 20,
    name: "held_unified_plan_carry_over_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 21,
    name: "x_waits_for_grok_sign_in",
    kind: "scalar",
    T: 8
  }, {
    no: 23,
    name: "grok_bot_data_transfer_blocked",
    kind: "scalar",
    T: 8
  }]),
  GetIndividualUnificationPrepaidPreviewRequest = proto3.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewRequest", []),
  GetIndividualUnificationPrepaidPreviewResponse = proto3.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewResponse", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "prepaid_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "grok_auto_top_up",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }, {
    no: 4,
    name: "xai_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "grok_monthly_cap_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  UpsertUnificationIntentRequest = proto3.makeMessageType("aiserver.v1.UpsertUnificationIntentRequest", () => [{
    no: 1,
    name: "deselect_xai_account",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "clear_pending_x_account",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "acknowledge_x_account_refusal",
    kind: "scalar",
    T: 8
  }]),
  UpsertUnificationIntentResponse = proto3.makeMessageType("aiserver.v1.UpsertUnificationIntentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }]),
  StartUnifyGrokOAuthRequest = proto3.makeMessageType("aiserver.v1.StartUnifyGrokOAuthRequest", () => [{
    no: 1,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_sheet_verifier_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_sheet_host",
    kind: "enum",
    T: proto3.getEnumType(UnifyAppSheetHost)
  }]),
  StartUnifyGrokOAuthResponse = proto3.makeMessageType("aiserver.v1.StartUnifyGrokOAuthResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  CompleteUnifyGrokOAuthRequest = proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }])