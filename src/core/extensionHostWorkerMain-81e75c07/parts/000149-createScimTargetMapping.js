createScimTargetMapping: {
        name: "CreateScimTargetMapping",
        I: CreateScimTargetMappingRequest,
        O: CreateScimTargetMappingResponse,
        kind: MethodKind.Unary
      },
      deleteScimTargetMapping: {
        name: "DeleteScimTargetMapping",
        I: DeleteScimTargetMappingRequest,
        O: DeleteScimTargetMappingResponse,
        kind: MethodKind.Unary
      },
      getActivationCheckoutUrl: {
        name: "GetActivationCheckoutUrl",
        I: GetActivationCheckoutUrlRequest,
        O: GetActivationCheckoutUrlResponse,
        kind: MethodKind.Unary
      },
      checkPromotionEligibility: {
        name: "CheckPromotionEligibility",
        I: CheckPromotionEligibilityRequest,
        O: CheckPromotionEligibilityResponse,
        kind: MethodKind.Unary
      },
      activatePromotion: {
        name: "ActivatePromotion",
        I: ActivatePromotionRequest,
        O: ActivatePromotionResponse,
        kind: MethodKind.Unary
      },
      getTeamCustomerPortalUrl: {
        name: "GetTeamCustomerPortalUrl",
        I: GetTeamCustomerPortalUrlRequest,
        O: GetTeamCustomerPortalUrlResponse,
        kind: MethodKind.Unary
      },
      cancelPendingTeamSubscriptionNow: {
        name: "CancelPendingTeamSubscriptionNow",
        I: CancelPendingTeamSubscriptionNowRequest,
        O: CancelPendingTeamSubscriptionNowResponse,
        kind: MethodKind.Unary
      },
      createPendingTeamProCheckout: {
        name: "CreatePendingTeamProCheckout",
        I: CreatePendingTeamProCheckoutRequest,
        O: CreatePendingTeamProCheckoutResponse,
        kind: MethodKind.Unary
      },
      getTeamPrepaidBilling: {
        name: "GetTeamPrepaidBilling",
        I: GetTeamPrepaidBillingRequest,
        O: GetTeamPrepaidBillingResponse,
        kind: MethodKind.Unary
      },
      setTeamPrepaidAutoTopUp: {
        name: "SetTeamPrepaidAutoTopUp",
        I: SetTeamPrepaidAutoTopUpRequest,
        O: SetTeamPrepaidAutoTopUpResponse,
        kind: MethodKind.Unary
      },
      createPrepaidTopUp: {
        name: "CreatePrepaidTopUp",
        I: CreatePrepaidTopUpRequest,
        O: CreatePrepaidTopUpResponse,
        kind: MethodKind.Unary
      },
      getUserPrepaidBilling: {
        name: "GetUserPrepaidBilling",
        I: GetUserPrepaidBillingRequest,
        O: GetUserPrepaidBillingResponse,
        kind: MethodKind.Unary
      },
      setUserPrepaidAutoTopUp: {
        name: "SetUserPrepaidAutoTopUp",
        I: SetUserPrepaidAutoTopUpRequest,
        O: SetUserPrepaidAutoTopUpResponse,
        kind: MethodKind.Unary
      },
      createUserPrepaidTopUp: {
        name: "CreateUserPrepaidTopUp",
        I: CreateUserPrepaidTopUpRequest,
        O: CreateUserPrepaidTopUpResponse,
        kind: MethodKind.Unary
      },
      getTeamMembers: {
        name: "GetTeamMembers",
        I: GetTeamMembersRequest,
        O: GetTeamMembersResponse,
        kind: MethodKind.Unary
      },
      sendTeamInvite: {
        name: "SendTeamInvite",
        I: SendTeamInviteRequest,
        O: SendTeamInviteResponse,
        kind: MethodKind.Unary
      },
      getTeamInviteLink: {
        name: "GetTeamInviteLink",
        I: GetTeamInviteLinkRequest,
        O: GetTeamInviteLinkResponse,
        kind: MethodKind.Unary
      },
      acceptInvite: {
        name: "AcceptInvite",
        I: AcceptInviteRequest,
        O: AcceptInviteResponse,
        kind: MethodKind.Unary
      },
      getTeamInviteMetadata: {
        name: "GetTeamInviteMetadata",
        I: GetTeamInviteMetadataRequest,
        O: GetTeamInviteMetadataResponse,
        kind: MethodKind.Unary
      },
      listContactImportConnections: {
        name: "ListContactImportConnections",
        I: ListContactImportConnectionsRequest,
        O: ListContactImportConnectionsResponse,
        kind: MethodKind.Unary
      },
      getGoogleContactImportAuthUrl: {
        name: "GetGoogleContactImportAuthUrl",
        I: GetGoogleContactImportAuthUrlRequest,
        O: GetGoogleContactImportAuthUrlResponse,
        kind: MethodKind.Unary
      },
      connectGoogleContactImportCallback: {
        name: "ConnectGoogleContactImportCallback",
        I: ConnectGoogleContactImportCallbackRequest,
        O: ConnectGoogleContactImportCallbackResponse,
        kind: MethodKind.Unary
      },
      listContactImportContacts: {
        name: "ListContactImportContacts",
        I: ListContactImportContactsRequest,
        O: ListContactImportContactsResponse,
        kind: MethodKind.Unary
      },
      getContactImportAvatar: {
        name: "GetContactImportAvatar",
        I: GetContactImportAvatarRequest,
        O: GetContactImportAvatarResponse,
        kind: MethodKind.Unary
      },
      disconnectContactImportConnection: {
        name: "DisconnectContactImportConnection",
        I: DisconnectContactImportConnectionRequest,
        O: DisconnectContactImportConnectionResponse,
        kind: MethodKind.Unary
      },
      createTeam: {
        name: "CreateTeam",
        I: CreateTeamRequest,
        O: CreateTeamResponse,
        kind: MethodKind.Unary
      },
      getJoinableTeamsByDomain: {
        name: "GetJoinableTeamsByDomain",
        I: GetJoinableTeamsByDomainRequest,
        O: GetJoinableTeamsByDomainResponse,
        kind: MethodKind.Unary
      },
      joinTeamByDomain: {
        name: "JoinTeamByDomain",
        I: JoinTeamByDomainRequest,
        O: JoinTeamByDomainResponse,
        kind: MethodKind.Unary
      },
      updateTeamDomainJoinSetting: {
        name: "UpdateTeamDomainJoinSetting",
        I: UpdateTeamDomainJoinSettingRequest,
        O: UpdateTeamDomainJoinSettingResponse,
        kind: MethodKind.Unary
      },
      getTeamMemberDomains: {
        name: "GetTeamMemberDomains",
        I: GetTeamMemberDomainsRequest,
        O: GetTeamMemberDomainsResponse,
        kind: MethodKind.Unary
      },
      getTeamIdForReactivation: {
        name: "GetTeamIdForReactivation",
        I: GetTeamIdForReactivationRequest,
        O: GetTeamIdForReactivationResponse,
        kind: MethodKind.Unary
      },
      changeSeat: {
        name: "ChangeSeat",
        I: ChangeSeatRequest,
        O: ChangeSeatResponse,
        kind: MethodKind.Unary
      },
      changeTeamSubscription: {
        name: "ChangeTeamSubscription",
        I: ChangeTeamSubscriptionRequest,
        O: ChangeTeamSubscriptionResponse,
        kind: MethodKind.Unary
      },
      connectGithubCallback: {
        name: "ConnectGithubCallback",
        I: ConnectGithubCallbackRequest,
        O: ConnectGithubCallbackResponse,
        kind: MethodKind.Unary
      },
      registerGithubCursorCode: {
        name: "RegisterGithubCursorCode",
        I: RegisterGithubCursorCodeRequest,
        O: RegisterGithubCursorCodeResponse,
        kind: MethodKind.Unary
      },
      prepareGithubConnectFlow: {
        name: "PrepareGithubConnectFlow",
        I: PrepareGithubConnectFlowRequest,
        O: PrepareGithubConnectFlowResponse,
        kind: MethodKind.Unary
      },
      completeGithubConnectFlow: {
        name: "CompleteGithubConnectFlow",
        I: CompleteGithubConnectFlowRequest,
        O: CompleteGithubConnectFlowResponse,
        kind: MethodKind.Unary
      },
      disconnectGithub: {
        name: "DisconnectGithub",
        I: DisconnectGithubRequest,
        O: DisconnectGithubResponse,
        kind: MethodKind.Unary
      },
      prepareSetupGithubEnterpriseApp: {
        name: "PrepareSetupGithubEnterpriseApp",
        I: PrepareSetupGithubEnterpriseAppRequest,
        O: PrepareSetupGithubEnterpriseAppResponse,
        kind: MethodKind.Unary
      },
      finishSetupGithubEnterpriseApp: {
        name: "FinishSetupGithubEnterpriseApp",
        I: FinishSetupGithubEnterpriseAppRequest,
        O: FinishSetupGithubEnterpriseAppResponse,
        kind: MethodKind.Unary
      },
      listGithubEnterpriseApps: {
        name: "ListGithubEnterpriseApps",
        I: ListGithubEnterpriseAppsRequest,
        O: ListGithubEnterpriseAppsResponse,
        kind: MethodKind.Unary
      },
      deleteGithubEnterpriseApp: {
        name: "DeleteGithubEnterpriseApp",
        I: DeleteGithubEnterpriseAppRequest,
        O: DeleteGithubEnterpriseAppResponse,
        kind: MethodKind.Unary
      },
      setupGitlabEnterpriseInstance: {
        name: "SetupGitlabEnterpriseInstance",
        I: SetupGitlabEnterpriseInstanceRequest,
        O: SetupGitlabEnterpriseInstanceResponse,
        kind: MethodKind.Unary
      },
      listGitlabEnterpriseInstances: {
        name: "ListGitlabEnterpriseInstances",
        I: ListGitlabEnterpriseInstancesRequest,
        O: ListGitlabEnterpriseInstancesResponse,
        kind: MethodKind.Unary
      },
      setGitlabEnterpriseHostControlledServiceAccountToken: {
        name: "SetGitlabEnterpriseHostControlledServiceAccountToken",
        I: SetGitlabEnterpriseHostControlledServiceAccountTokenRequest,
        O: SetGitlabEnterpriseHostControlledServiceAccountTokenResponse,
        kind: MethodKind.Unary
      },
      rotateGitlabEnterpriseWebhookSecret: {
        name: "RotateGitlabEnterpriseWebhookSecret",
        I: RotateGitlabEnterpriseWebhookSecretRequest,
        O: RotateGitlabEnterpriseWebhookSecretResponse,
        kind: MethodKind.Unary
      },
      deleteGitlabEnterpriseInstance: {
        name: "DeleteGitlabEnterpriseInstance",
        I: DeleteGitlabEnterpriseInstanceRequest,
        O: DeleteGitlabEnterpriseInstanceResponse,
        kind: MethodKind.Unary
      },
      setupBitbucketServerInstance: {
        name: "SetupBitbucketServerInstance",
        I: SetupBitbucketServerInstanceRequest,
        O: SetupBitbucketServerInstanceResponse,
        kind: MethodKind.Unary
      },
      listBitbucketServerInstances: {
        name: "ListBitbucketServerInstances",
        I: ListBitbucketServerInstancesRequest,
        O: ListBitbucketServerInstancesResponse,
        kind: MethodKind.Unary
      },
      updateBitbucketServerInstanceToken: {
        name: "UpdateBitbucketServerInstanceToken",
        I: UpdateBitbucketServerInstanceTokenRequest,
        O: UpdateBitbucketServerInstanceTokenResponse,
        kind: MethodKind.Unary
      },
      deleteBitbucketServerInstance: {
        name: "DeleteBitbucketServerInstance",
        I: DeleteBitbucketServerInstanceRequest,
        O: DeleteBitbucketServerInstanceResponse,
        kind: MethodKind.Unary
      },
      syncGitlabRepos: {
        name: "SyncGitlabRepos",
        I: SyncGitlabReposRequest,
        O: SyncGitlabReposResponse,
        kind: MethodKind.Unary
      },
      getGitlabReposSyncStatus: {
        name: "GetGitlabReposSyncStatus",
        I: GetGitlabReposSyncStatusRequest,
        O: GetGitlabReposSyncStatusResponse,
        kind: MethodKind.Unary
      },
      updateRole: {
        name: "UpdateRole",
        I: UpdateRoleRequest,
        O: UpdateRoleResponse,
        kind: MethodKind.Unary
      },
      removeMember: {
        name: "RemoveMember",
        I: RemoveMemberRequest,
        O: RemoveMemberResponse,
        kind: MethodKind.Unary
      },
      getMemberRemovalInsights: {
        name: "GetMemberRemovalInsights",
        I: GetMemberRemovalInsightsRequest,
        O: GetMemberRemovalInsightsResponse,
        kind: MethodKind.Unary
      },
      getSignUpType: {
        name: "GetSignUpType",
        I: GetSignUpTypeRequest,
        O: GetSignUpTypeResponse,
        kind: MethodKind.Unary
      },
      getHardLimit: {
        name: "GetHardLimit",
        I: GetHardLimitRequest,
        O: GetHardLimitResponse,
        kind: MethodKind.Unary
      },
      setHardLimit: {
        name: "SetHardLimit",
        I: SetHardLimitRequest,
        O: SetHardLimitResponse,
        kind: MethodKind.Unary
      },
      getSpendLimitPolicy: {
        name: "GetSpendLimitPolicy",
        I: GetSpendLimitPolicyRequest,
        O: GetSpendLimitPolicyResponse,
        kind: MethodKind.Unary
      },
      setSpendLimitPolicy: {
        name: "SetSpendLimitPolicy",
        I: SetSpendLimitPolicyRequest,
        O: SetSpendLimitPolicyResponse,
        kind: MethodKind.Unary
      },
      getOrgTeamBudgets: {
        name: "GetOrgTeamBudgets",
        I: GetOrgTeamBudgetsRequest,
        O: GetOrgTeamBudgetsResponse,
        kind: MethodKind.Unary
      },
      setOrgTeamBudget: {
        name: "SetOrgTeamBudget",
        I: SetOrgTeamBudgetRequest,
        O: SetOrgTeamBudgetResponse,
        kind: MethodKind.Unary
      },
      getOrgDailySpendByCategory: {
        name: "GetOrgDailySpendByCategory",
        I: GetOrgDailySpendByCategoryRequest,
        O: GetDailySpendByCategoryResponse,
        kind: MethodKind.Unary
      },
      enableOnDemandSpend: {
        name: "EnableOnDemandSpend",
        I: EnableOnDemandSpendRequest,
        O: EnableOnDemandSpendResponse,
        kind: MethodKind.Unary
      },
      deleteAccount: {
        name: "DeleteAccount",
        I: DeleteAccountRequest,
        O: DeleteAccountResponse,
        kind: MethodKind.Unary
      },
      getAccountSettings: {
        name: "GetAccountSettings",
        I: GetAccountSettingsRequest,
        O: AccountSettings,
        kind: MethodKind.Unary
      },
      createAccountHandoff: {
        name: "CreateAccountHandoff",
        I: CreateAccountHandoffRequest,
        O: CreateAccountHandoffResponse,
        kind: MethodKind.Unary
      },
      startAccountCollapseRun: {
        name: "StartAccountCollapseRun",
        I: StartAccountCollapseRunRequest,
        O: StartAccountCollapseRunResponse,
        kind: MethodKind.Unary
      },
      getAccountCollapseRun: {
        name: "GetAccountCollapseRun",
        I: GetAccountCollapseRunRequest,
        O: GetAccountCollapseRunResponse,
        kind: MethodKind.Unary
      },
      startAccountCollapseRunInternal: {
        name: "StartAccountCollapseRunInternal",
        I: StartAccountCollapseRunRequest,
        O: StartAccountCollapseRunResponse,
        kind: MethodKind.Unary
      },
      getAccountCollapseRunInternal: {
        name: "GetAccountCollapseRunInternal",
        I: GetAccountCollapseRunRequest,
        O: GetAccountCollapseRunResponse,
        kind: MethodKind.Unary
      },
      startCursorAccountCollapse: {
        name: "StartCursorAccountCollapse",
        I: StartCursorAccountCollapseRequest,
        O: StartCursorAccountCollapseResponse,
        kind: MethodKind.Unary
      },
      getCursorAccountCollapseByTarget: {
        name: "GetCursorAccountCollapseByTarget",
        I: GetCursorAccountCollapseByTargetRequest,
        O: GetCursorAccountCollapseByTargetResponse,
        kind: MethodKind.Unary
      },
      startCursorSessionAccountCollapse: {
        name: "StartCursorSessionAccountCollapse",
        I: StartCursorSessionAccountCollapseRequest,
        O: StartCursorAccountCollapseResponse,
        kind: MethodKind.Unary
      },
      getCursorSessionAccountCollapse: {
        name: "GetCursorSessionAccountCollapse",
        I: GetCursorSessionAccountCollapseRequest,
        O: GetCursorAccountCollapseByTargetResponse,
        kind: MethodKind.Unary
      },
      listCursorSessionAccountCollapseCandidates: {
        name: "ListCursorSessionAccountCollapseCandidates",
        I: ListCursorSessionAccountCollapseCandidatesRequest,
        O: ListCollapseCandidatesResponse,
        kind: MethodKind.Unary
      },
      startCursorSessionAccountCollapseProof: {
        name: "StartCursorSessionAccountCollapseProof",
        I: StartCursorSessionAccountCollapseProofRequest,
        O: StartCollapseSourceProofResponse,
        kind: MethodKind.Unary
      },
      completeCursorSessionAccountCollapseProof: {
        name: "CompleteCursorSessionAccountCollapseProof",
        I: CompleteCursorSessionAccountCollapseProofRequest,
        O: CompleteCollapseSourceProofResponse,
        kind: MethodKind.Unary
      },
      sendDownloadEmail: {
        name: "SendDownloadEmail",
        I: SendDownloadEmailRequest,
        O: SendDownloadEmailResponse,
        kind: MethodKind.Unary
      },
      getMonthlyInvoice: {
        name: "GetMonthlyInvoice",
        I: GetMonthlyInvoiceRequest,
        O: GetMonthlyInvoiceResponse,
        kind: MethodKind.Unary
      },
      listInvoiceCycles: {
        name: "ListInvoiceCycles",
        I: ListInvoiceCyclesRequest,
        O: ListInvoiceCyclesResponse,
        kind: MethodKind.Unary
      },
      getDailySpendByCategory: {
        name: "GetDailySpendByCategory",
        I: GetDailySpendByCategoryRequest,
        O: GetDailySpendByCategoryResponse,
        kind: MethodKind.Unary
      },
      getPricingHistory: {
        name: "GetPricingHistory",
        I: GetPricingHistoryRequest,
        O: GetPricingHistoryResponse,
        kind: MethodKind.Unary
      },
      listBackgroundComposerSecrets: {
        name: "ListBackgroundComposerSecrets",
        I: ListBackgroundComposerSecretsRequest,
        O: ListBackgroundComposerSecretsResponse,
        kind: MethodKind.Unary
      },
      createBackgroundComposerSecret: {
        name: "CreateBackgroundComposerSecret",
        I: CreateBackgroundComposerSecretRequest,
        O: CreateBackgroundComposerSecretResponse,
        kind: MethodKind.Unary
      },
      createBackgroundComposerSecretBatch: {
        name: "CreateBackgroundComposerSecretBatch",
        I: CreateBackgroundComposerSecretBatchRequest,
        O: CreateBackgroundComposerSecretBatchResponse,
        kind: MethodKind.Unary
      },
      revokeBackgroundComposerSecret: {
        name: "RevokeBackgroundComposerSecret",
        I: RevokeBackgroundComposerSecretRequest,
        O: RevokeBackgroundComposerSecretResponse,
        kind: MethodKind.Unary
      },
      updateBackgroundComposerSecret: {
        name: "UpdateBackgroundComposerSecret",
        I: UpdateBackgroundComposerSecretRequest,
        O: UpdateBackgroundComposerSecretResponse,
        kind: MethodKind.Unary
      },
      getMcpConfig: {
        name: "GetMcpConfig",
        I: GetMcpConfigRequest,
        O: GetMcpConfigResponse,
        kind: MethodKind.Unary
      },
      getEffectiveMcpConfigForUser: {
        name: "GetEffectiveMcpConfigForUser",
        I: GetEffectiveMcpConfigForUserRequest,
        O: GetEffectiveMcpConfigForUserResponse,
        kind: MethodKind.Unary
      },
      getAvailableMcpServers: {
        name: "GetAvailableMcpServers",
        I: GetAvailableMcpServersRequest,
        O: GetAvailableMcpServersResponse,
        kind: MethodKind.Unary
      },
      getMcpServerUsageSummary: {
        name: "GetMcpServerUsageSummary",
        I: GetMcpServerUsageSummaryRequest,
        O: GetMcpServerUsageSummaryResponse,
        kind: MethodKind.Unary
      },
      setMcpConfig: {
        name: "SetMcpConfig",
        I: SetMcpConfigRequest,
        O: SetMcpConfigResponse,
        kind: MethodKind.Unary
      },
      updateUserDefaultMcpSettings: {
        name: "UpdateUserDefaultMcpSettings",
        I: UpdateUserDefaultMcpSettingsRequest,
        O: UpdateUserDefaultMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      markMcpServersSeen: {
        name: "MarkMcpServersSeen",
        I: MarkMcpServersSeenRequest,
        O: MarkMcpServersSeenResponse,
        kind: MethodKind.Unary
      },
      storeMcpOAuthToken: {
        name: "StoreMcpOAuthToken",
        I: StoreMcpOAuthTokenRequest,
        O: StoreMcpOAuthTokenResponse,
        kind: MethodKind.Unary
      },
      getMcpOAuthTokens: {
        name: "GetMcpOAuthTokens",
        I: GetMcpOAuthTokensRequest,
        O: GetMcpOAuthTokensResponse,
        kind: MethodKind.Unary
      },
      listSandMcpTools: {
        name: "ListSandMcpTools",
        I: ListSandMcpToolsRequest,
        O: ListSandMcpToolsResponse,
        kind: MethodKind.Unary
      },
      previewTeamMcpTools: {
        name: "PreviewTeamMcpTools",
        I: PreviewTeamMcpToolsRequest,
        O: PreviewTeamMcpToolsResponse,
        kind: MethodKind.Unary
      },
      executeSandMcpTool: {
        name: "ExecuteSandMcpTool",
        I: ExecuteSandMcpToolRequest,
        O: ExecuteSandMcpToolResponse,
        kind: MethodKind.Unary
      },
      readSandMcpResource: {
        name: "ReadSandMcpResource",
        I: ReadSandMcpResourceRequest,
        O: ReadSandMcpResourceResponse,
        kind: MethodKind.Unary
      },
      classifySandAutoReview: {
        name: "ClassifySandAutoReview",
        I: ClassifySandAutoReviewRequest,
        O: ClassifySandAutoReviewResponse,
        kind: MethodKind.Unary
      },
      recordSandAuditEvents: {
        name: "RecordSandAuditEvents",
        I: RecordSandAuditEventsRequest,
        O: RecordSandAuditEventsResponse,
        kind: MethodKind.Unary
      },
      mcpOAuthRefreshLockBegin: {
        name: "McpOAuthRefreshLockBegin",
        I: McpOAuthRefreshLockBeginRequest,
        O: McpOAuthRefreshLockBeginResponse,
        kind: MethodKind.Unary
      },
      mcpOAuthRefreshLockRelease: {
        name: "McpOAuthRefreshLockRelease",
        I: McpOAuthRefreshLockReleaseRequest,
        O: McpOAuthRefreshLockReleaseResponse,
        kind: MethodKind.Unary
      },
      deleteMcpOAuthToken: {
        name: "DeleteMcpOAuthToken",
        I: DeleteMcpOAuthTokenRequest,
        O: DeleteMcpOAuthTokenResponse,
        kind: MethodKind.Unary
      },
      validateMcpOAuthTokens: {
        name: "ValidateMcpOAuthTokens",
        I: ValidateMcpOAuthTokensRequest,
        O: ValidateMcpOAuthTokensResponse,
        kind: MethodKind.Unary
      },
      checkHttpMcpStatus: {
        name: "CheckHttpMcpStatus",
        I: CheckHttpMcpStatusRequest,
        O: CheckHttpMcpStatusResponse,
        kind: MethodKind.Unary
      },
      storeMcpOAuthPendingState: {
        name: "StoreMcpOAuthPendingState",
        I: StoreMcpOAuthPendingStateRequest,
        O: StoreMcpOAuthPendingStateResponse,
        kind: MethodKind.Unary
      },
      getMcpOAuthPendingState: {
        name: "GetMcpOAuthPendingState",
        I: GetMcpOAuthPendingStateRequest,
        O: GetMcpOAuthPendingStateResponse,
        kind: MethodKind.Unary
      },
      renameMcpOAuthAccount: {
        name: "RenameMcpOAuthAccount",
        I: RenameMcpOAuthAccountRequest,
        O: RenameMcpOAuthAccountResponse,
        kind: MethodKind.Unary
      },
      deleteMcpOAuthAccount: {
        name: "DeleteMcpOAuthAccount",
        I: DeleteMcpOAuthAccountRequest,
        O: DeleteMcpOAuthAccountResponse,
        kind: MethodKind.Unary
      },
      completeMcpOAuth: {
        name: "CompleteMcpOAuth",
        I: CompleteMcpOAuthRequest,
        O: CompleteMcpOAuthResponse,
        kind: MethodKind.Unary
      },
      getPluginMcpConfig: {
        name: "GetPluginMcpConfig",
        I: GetPluginMcpConfigRequest,
        O: GetPluginMcpConfigResponse,
        kind: MethodKind.Unary
      },
      batchGetPluginMcpConfig: {
        name: "BatchGetPluginMcpConfig",
        I: BatchGetPluginMcpConfigRequest,
        O: BatchGetPluginMcpConfigResponse,
        kind: MethodKind.Unary
      },
      addMcpServersFromPlugin: {
        name: "AddMcpServersFromPlugin",
        I: AddMcpServersFromPluginRequest,
        O: AddMcpServersFromPluginResponse,
        kind: MethodKind.Unary
      },
      moveUserMcpServerToTeam: {
        name: "MoveUserMcpServerToTeam",
        I: MoveUserMcpServerToTeamRequest,
        O: MoveUserMcpServerToTeamResponse,
        kind: MethodKind.Unary
      },
      getTeamMcpPlacementDefault: {
        name: "GetTeamMcpPlacementDefault",
        I: GetTeamMcpPlacementDefaultRequest,
        O: GetTeamMcpPlacementDefaultResponse,
        kind: MethodKind.Unary
      },
      updateTeamMcpPlacementDefault: {
        name: "UpdateTeamMcpPlacementDefault",
        I: UpdateTeamMcpPlacementDefaultRequest,
        O: UpdateTeamMcpPlacementDefaultResponse,
        kind: MethodKind.Unary
      },
      migrateTeamMcpServersToDefaultMarketplace: {
        name: "MigrateTeamMcpServersToDefaultMarketplace",
        I: MigrateTeamMcpServersToDefaultMarketplaceRequest,
        O: MigrateTeamMcpServersToDefaultMarketplaceResponse,
        kind: MethodKind.Unary
      },
      probeMcpUrl: {
        name: "ProbeMcpUrl",
        I: ProbeMcpUrlRequest,
        O: ProbeMcpUrlResponse,
        kind: MethodKind.Unary
      },
      createTeamWithFreeTrial: {
        name: "CreateTeamWithFreeTrial",
        I: CreateTeamWithFreeTrialRequest,
        O: CreateTeamWithFreeTrialResponse,
        kind: MethodKind.Unary
      },
      createTeamWithOrg: {
        name: "CreateTeamWithOrg",
        I: CreateTeamWithOrgRequest,
        O: CreateTeamWithOrgResponse,
        kind: MethodKind.Unary
      },
      getTeamHasValidPaymentMethod: {
        name: "GetTeamHasValidPaymentMethod",
        I: GetTeamHasValidPaymentMethodRequest,
        O: GetTeamHasValidPaymentMethodResponse,
        kind: MethodKind.Unary
      },
      getTeamPrivacyModeForced: {
        name: "GetTeamPrivacyModeForced",
        I: GetTeamPrivacyModeForcedRequest,
        O: GetTeamPrivacyModeForcedResponse,
        kind: MethodKind.Unary
      },
      switchTeamPrivacyMode: {
        name: "SwitchTeamPrivacyMode",
        I: SwitchTeamPrivacyModeRequest,
        O: SwitchTeamPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      updateFastRequests: {
        name: "UpdateFastRequests",
        I: UpdateFastRequestsRequest,
        O: UpdateFastRequestsResponse,
        kind: MethodKind.Unary
      },
      getFastRequests: {
        name: "GetFastRequests",
        I: GetFastRequestsRequest,
        O: GetFastRequestsResponse,
        kind: MethodKind.Unary
      },
      getDownloadLink: {
        name: "GetDownloadLink",
        I: GetDownloadLinkRequest,
        O: GetDownloadLinkResponse,
        kind: MethodKind.Unary
      },
      getCliDownloadUrl: {
        name: "GetCliDownloadUrl",
        I: GetCliDownloadUrlRequest,
        O: GetCliDownloadUrlResponse,
        kind: MethodKind.Unary
      },
      getSsoConfigurationLinks: {
        name: "GetSsoConfigurationLinks",
        I: GetSsoConfigurationLinksRequest,
        O: GetSsoConfigurationLinksResponse,
        kind: MethodKind.Unary
      },
      getScimConfigurationLinks: {
        name: "GetScimConfigurationLinks",
        I: GetScimConfigurationLinksRequest,
        O: GetScimConfigurationLinksResponse,
        kind: MethodKind.Unary
      },
      setAdminOnlyUsagePricing: {
        name: "SetAdminOnlyUsagePricing",
        I: SetAdminOnlyUsagePricingRequest,
        O: SetAdminOnlyUsagePricingResponse,
        kind: MethodKind.Unary
      },
      getYearlyUpgradeEligibility: {
        name: "GetYearlyUpgradeEligibility",
        I: GetYearlyUpgradeEligibilityRequest,
        O: GetYearlyUpgradeEligibilityResponse,
        kind: MethodKind.Unary
      },
      upgradeToYearly: {
        name: "UpgradeToYearly",
        I: UpgradeToYearlyRequest,
        O: UpgradeToYearlyResponse,
        kind: MethodKind.Unary
      },
      getEnterpriseCTAEligibility: {
        name: "GetEnterpriseCTAEligibility",
        I: GetEnterpriseCTAEligibilityRequest,
        O: GetEnterpriseCTAEligibilityResponse,
        kind: MethodKind.Unary
      },
      getUsageBasedPremiumRequests: {
        name: "GetUsageBasedPremiumRequests",
        I: GetUsageBasedPremiumRequestsRequest,
        O: GetUsageBasedPremiumRequestsResponse,
        kind: MethodKind.Unary
      },
      setUsageBasedPremiumRequests: {
        name: "SetUsageBasedPremiumRequests",
        I: SetUsageBasedPremiumRequestsRequest,
        O: SetUsageBasedPremiumRequestsResponse,
        kind: MethodKind.Unary
      },
      getReferrals: {
        name: "GetReferrals",
        I: GetReferralsRequest,
        O: GetReferralsResponse,
        kind: MethodKind.Unary
      },
      getReferralCodes: {
        name: "GetReferralCodes",
        I: GetReferralCodesRequest,
        O: GetReferralCodesResponse,
        kind: MethodKind.Unary
      },
      createP2PReferralLink: {
        name: "CreateP2PReferralLink",
        I: CreateP2PReferralLinkRequest,
        O: CreateP2PReferralLinkResponse,
        kind: MethodKind.Unary
      },
      getP2PReferralStatus: {
        name: "GetP2PReferralStatus",
        I: GetP2PReferralStatusRequest,
        O: GetP2PReferralStatusResponse,
        kind: MethodKind.Unary
      },
      sendP2PReferralInvites: {
        name: "SendP2PReferralInvites",
        I: SendP2PReferralInvitesRequest,
        O: SendP2PReferralInvitesResponse,
        kind: MethodKind.Unary
      },
      getP2PReferralHistory: {
        name: "GetP2PReferralHistory",
        I: GetP2PReferralHistoryRequest,
        O: GetP2PReferralHistoryResponse,
        kind: MethodKind.Unary
      },
      checkReferralAllowlist: {
        name: "CheckReferralAllowlist",
        I: CheckReferralAllowlistRequest,
        O: CheckReferralAllowlistResponse,
        kind: MethodKind.Unary
      },
      checkReferralCode: {
        name: "CheckReferralCode",
        I: CheckReferralCodeRequest,
        O: CheckReferralCodeResponse,
        kind: MethodKind.Unary
      },
      redeemGiftCode: {
        name: "RedeemGiftCode",
        I: RedeemGiftCodeRequest,
        O: RedeemGiftCodeResponse,
        kind: MethodKind.Unary
      },
      getEventCodeInfo: {
        name: "GetEventCodeInfo",
        I: GetEventCodeInfoRequest,
        O: GetEventCodeInfoResponse,
        kind: MethodKind.Unary
      },
      redeemEventCode: {
        name: "RedeemEventCode",
        I: RedeemEventCodeRequest,
        O: RedeemEventCodeResponse,
        kind: MethodKind.Unary
      },
      getTeamRepos: {
        name: "GetTeamRepos",
        I: GetTeamReposRequest,
        O: GetTeamReposResponse,
        kind: MethodKind.Unary
      },
      getTeamReposOrEmptyIfNotInTeam: {
        name: "GetTeamReposOrEmptyIfNotInTeam",
        I: GetTeamReposRequest,
        O: GetTeamReposResponse,
        kind: MethodKind.Unary
      },
      getTeamRules: {
        name: "GetTeamRules",
        I: GetTeamRulesRequest,
        O: GetTeamRulesResponse,
        kind: MethodKind.Unary
      },
      createTeamRule: {
        name: "CreateTeamRule",
        I: CreateTeamRuleRequest,
        O: CreateTeamRuleResponse,
        kind: MethodKind.Unary
      },
      updateTeamRule: {
        name: "UpdateTeamRule",
        I: UpdateTeamRuleRequest,
        O: UpdateTeamRuleResponse,
        kind: MethodKind.Unary
      },
      deleteTeamRule: {
        name: "DeleteTeamRule",
        I: DeleteTeamRuleRequest,
        O: DeleteTeamRuleResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupRules: {
        name: "GetTeamGroupRules",
        I: GetTeamGroupRulesRequest,
        O: GetTeamGroupRulesResponse,
        kind: MethodKind.Unary
      },
      createTeamGroupRule: {
        name: "CreateTeamGroupRule",
        I: CreateTeamGroupRuleRequest,
        O: CreateTeamGroupRuleResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupRule: {
        name: "UpdateTeamGroupRule",
        I: UpdateTeamGroupRuleRequest,
        O: UpdateTeamGroupRuleResponse,
        kind: MethodKind.Unary
      },
      deleteTeamGroupRule: {
        name: "DeleteTeamGroupRule",
        I: DeleteTeamGroupRuleRequest,
        O: DeleteTeamGroupRuleResponse,
        kind: MethodKind.Unary
      },
      getTeamHooks: {
        name: "GetTeamHooks",
        I: GetTeamHooksRequest,
        O: GetTeamHooksResponse,
        kind: MethodKind.Unary
      },
      createTeamHook: {
        name: "CreateTeamHook",
        I: CreateTeamHookRequest,
        O: CreateTeamHookResponse,
        kind: MethodKind.Unary
      },
      updateTeamHook: {
        name: "UpdateTeamHook",
        I: UpdateTeamHookRequest,
        O: UpdateTeamHookResponse,
        kind: MethodKind.Unary
      },
      deleteTeamHook: {
        name: "DeleteTeamHook",
        I: DeleteTeamHookRequest,
        O: DeleteTeamHookResponse,
        kind: MethodKind.Unary
      },
      getTeamCommands: {
        name: "GetTeamCommands",
        I: GetTeamCommandsRequest,
        O: GetTeamCommandsResponse,
        kind: MethodKind.Unary
      },
      createTeamCommand: {
        name: "CreateTeamCommand",
        I: CreateTeamCommandRequest,
        O: CreateTeamCommandResponse,
        kind: MethodKind.Unary
      },
      updateTeamCommand: {
        name: "UpdateTeamCommand",
        I: UpdateTeamCommandRequest,
        O: UpdateTeamCommandResponse,
        kind: MethodKind.Unary
      },
      deleteTeamCommand: {
        name: "DeleteTeamCommand",
        I: DeleteTeamCommandRequest,
        O: DeleteTeamCommandResponse,
        kind: MethodKind.Unary
      },
      getGlobalCommands: {
        name: "GetGlobalCommands",
        I: GetGlobalCommandsRequest,
        O: GetGlobalCommandsResponse,
        kind: MethodKind.Unary
      },
      getRepoSlashCommands: {
        name: "GetRepoSlashCommands",
        I: GetRepoSlashCommandsRequest,
        O: GetRepoSlashCommandsResponse,
        kind: MethodKind.Unary
      },
      getBackgroundComposerSlashCommands: {
        name: "GetBackgroundComposerSlashCommands",
        I: GetBackgroundComposerSlashCommandsRequest,
        O: GetBackgroundComposerSlashCommandsResponse,
        kind: MethodKind.Unary
      },
      getCloudAgentPluginsSnapshot: {
        name: "GetCloudAgentPluginsSnapshot",
        I: GetCloudAgentPluginsSnapshotRequest,
        O: GetCloudAgentPluginsSnapshotResponse,
        kind: MethodKind.Unary
      },
      getBugbotTeamRules: {
        name: "GetBugbotTeamRules",
        I: GetBugbotTeamRulesRequest,
        O: GetBugbotTeamRulesResponse,
        kind: MethodKind.Unary
      },
      createBugbotTeamRule: {
        name: "CreateBugbotTeamRule",
        I: CreateBugbotTeamRuleRequest,
        O: CreateBugbotTeamRuleResponse,
        kind: MethodKind.Unary
      },
      updateBugbotTeamRule: {
        name: "UpdateBugbotTeamRule",
        I: UpdateBugbotTeamRuleRequest,
        O: UpdateBugbotTeamRuleResponse,
        kind: MethodKind.Unary
      },
      deleteBugbotTeamRule: {
        name: "DeleteBugbotTeamRule",
        I: DeleteBugbotTeamRuleRequest,
        O: DeleteBugbotTeamRuleResponse,
        kind: MethodKind.Unary
      },
      getBugbotLearnedRules: {
        name: "GetBugbotLearnedRules",
        I: GetBugbotLearnedRulesRequest,
        O: GetBugbotLearnedRulesResponse,
        kind: MethodKind.Unary
      },
      updateBugbotLearnedRule: {
        name: "UpdateBugbotLearnedRule",
        I: UpdateBugbotLearnedRuleRequest,
        O: UpdateBugbotLearnedRuleResponse,
        kind: MethodKind.Unary
      },
      deleteBugbotLearnedRule: {
        name: "DeleteBugbotLearnedRule",
        I: DeleteBugbotLearnedRuleRequest,
        O: DeleteBugbotLearnedRuleResponse,
        kind: MethodKind.Unary
      },
      createBugbotManualRepositoryRule: {
        name: "CreateBugbotManualRepositoryRule",
        I: CreateBugbotManualRepositoryRuleRequest,
        O: CreateBugbotManualRepositoryRuleResponse,
        kind: MethodKind.Unary
      },
      getBugbotManualRepositoryRules: {
        name: "GetBugbotManualRepositoryRules",
        I: GetBugbotManualRepositoryRulesRequest,
        O: GetBugbotManualRepositoryRulesResponse,
        kind: MethodKind.Unary
      },
      updateBugbotManualRepositoryRule: {
        name: "UpdateBugbotManualRepositoryRule",
        I: UpdateBugbotManualRepositoryRuleRequest,
        O: UpdateBugbotManualRepositoryRuleResponse,
        kind: MethodKind.Unary
      },
      deleteBugbotManualRepositoryRule: {
        name: "DeleteBugbotManualRepositoryRule",
        I: DeleteBugbotManualRepositoryRuleRequest,
        O: DeleteBugbotManualRepositoryRuleResponse,
        kind: MethodKind.Unary
      },
      runDiamondToBugbotMigration: {
        name: "RunDiamondToBugbotMigration",
        I: RunDiamondToBugbotMigrationRequest,
        O: RunDiamondToBugbotMigrationResponse,
        kind: MethodKind.Unary
      },
      getBugbotRuleAnalytics: {
        name: "GetBugbotRuleAnalytics",
        I: GetBugbotRuleAnalyticsRequest,
        O: GetBugbotRuleAnalyticsResponse,
        kind: MethodKind.Unary
      },
      getBugbotRuleById: {
        name: "GetBugbotRuleById",
        I: GetBugbotRuleByIdRequest,
        O: GetBugbotRuleByIdResponse,
        kind: MethodKind.Unary
      },
      createTeamRepo: {
        name: "CreateTeamRepo",
        I: CreateTeamRepoRequest,
        O: CreateTeamRepoResponse,
        kind: MethodKind.Unary
      }