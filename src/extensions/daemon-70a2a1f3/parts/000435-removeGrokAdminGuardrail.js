removeGrokAdminGuardrail: {
          name: "RemoveGrokAdminGuardrail",
          I: RemoveGrokAdminGuardrailRequest,
          O: RemoveGrokAdminGuardrailResponse,
          kind: MethodKind.Unary
        },
        setGrokAdminGuardrailActive: {
          name: "SetGrokAdminGuardrailActive",
          I: SetGrokAdminGuardrailActiveRequest,
          O: SetGrokAdminGuardrailActiveResponse,
          kind: MethodKind.Unary
        },
        deactivateGrokAdminGuardrail: {
          name: "DeactivateGrokAdminGuardrail",
          I: DeactivateGrokAdminGuardrailRequest,
          O: DeactivateGrokAdminGuardrailResponse,
          kind: MethodKind.Unary
        },
        getGrokAdminBlockedUrls: {
          name: "GetGrokAdminBlockedUrls",
          I: GetGrokAdminBlockedUrlsRequest,
          O: GetGrokAdminBlockedUrlsResponse,
          kind: MethodKind.Unary
        },
        uploadGrokAdminBlockedUrls: {
          name: "UploadGrokAdminBlockedUrls",
          I: UploadGrokAdminBlockedUrlsRequest,
          O: UploadGrokAdminBlockedUrlsResponse,
          kind: MethodKind.Unary
        },
        deleteGrokAdminBlockedUrls: {
          name: "DeleteGrokAdminBlockedUrls",
          I: DeleteGrokAdminBlockedUrlsRequest,
          O: DeleteGrokAdminBlockedUrlsResponse,
          kind: MethodKind.Unary
        },
        listGrokAdminOnboardingPrompts: {
          name: "ListGrokAdminOnboardingPrompts",
          I: ListGrokAdminOnboardingPromptsRequest,
          O: ListGrokAdminOnboardingPromptsResponse,
          kind: MethodKind.Unary
        },
        createGrokAdminOnboardingPrompt: {
          name: "CreateGrokAdminOnboardingPrompt",
          I: CreateGrokAdminOnboardingPromptRequest,
          O: CreateGrokAdminOnboardingPromptResponse,
          kind: MethodKind.Unary
        },
        updateGrokAdminOnboardingPrompt: {
          name: "UpdateGrokAdminOnboardingPrompt",
          I: UpdateGrokAdminOnboardingPromptRequest,
          O: UpdateGrokAdminOnboardingPromptResponse,
          kind: MethodKind.Unary
        },
        deleteGrokAdminOnboardingPrompt: {
          name: "DeleteGrokAdminOnboardingPrompt",
          I: DeleteGrokAdminOnboardingPromptRequest,
          O: DeleteGrokAdminOnboardingPromptResponse,
          kind: MethodKind.Unary
        },
        listXaiManagementApiKeys: {
          name: "ListXaiManagementApiKeys",
          I: ListXaiManagementApiKeysRequest,
          O: ListXaiManagementApiKeysResponse,
          kind: MethodKind.Unary
        },
        createXaiManagementApiKey: {
          name: "CreateXaiManagementApiKey",
          I: CreateXaiManagementApiKeyRequest,
          O: CreateXaiManagementApiKeyResponse,
          kind: MethodKind.Unary
        },
        updateXaiManagementApiKey: {
          name: "UpdateXaiManagementApiKey",
          I: UpdateXaiManagementApiKeyRequest,
          O: UpdateXaiManagementApiKeyResponse,
          kind: MethodKind.Unary
        },
        deleteXaiManagementApiKey: {
          name: "DeleteXaiManagementApiKey",
          I: DeleteXaiManagementApiKeyRequest,
          O: DeleteXaiManagementApiKeyResponse,
          kind: MethodKind.Unary
        },
        listXaiManagementApiKeyEndpointAcls: {
          name: "ListXaiManagementApiKeyEndpointAcls",
          I: ListXaiManagementApiKeyEndpointAclsRequest,
          O: ListXaiManagementApiKeyEndpointAclsResponse,
          kind: MethodKind.Unary
        },
        createOrganizationApiKey: {
          name: "CreateOrganizationApiKey",
          I: CreateOrganizationApiKeyRequest,
          O: CreateOrganizationApiKeyResponse,
          kind: MethodKind.Unary
        },
        revokeOrganizationApiKey: {
          name: "RevokeOrganizationApiKey",
          I: RevokeOrganizationApiKeyRequest,
          O: RevokeOrganizationApiKeyResponse,
          kind: MethodKind.Unary
        },
        listOrganizationApiKeys: {
          name: "ListOrganizationApiKeys",
          I: ListOrganizationApiKeysRequest,
          O: ListOrganizationApiKeysResponse,
          kind: MethodKind.Unary
        },
        createAutomationWebhookApiKey: {
          name: "CreateAutomationWebhookApiKey",
          I: CreateAutomationWebhookApiKeyRequest,
          O: CreateAutomationWebhookApiKeyResponse,
          kind: MethodKind.Unary
        },
        createTeamServiceAccount: {
          name: "CreateTeamServiceAccount",
          I: CreateTeamServiceAccountRequest,
          O: CreateTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        listTeamServiceAccounts: {
          name: "ListTeamServiceAccounts",
          I: ListTeamServiceAccountsRequest,
          O: ListTeamServiceAccountsResponse,
          kind: MethodKind.Unary
        },
        deleteTeamServiceAccount: {
          name: "DeleteTeamServiceAccount",
          I: DeleteTeamServiceAccountRequest,
          O: DeleteTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        archiveTeamServiceAccount: {
          name: "ArchiveTeamServiceAccount",
          I: ArchiveTeamServiceAccountRequest,
          O: ArchiveTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        updateTeamServiceAccount: {
          name: "UpdateTeamServiceAccount",
          I: UpdateTeamServiceAccountRequest,
          O: UpdateTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        suspendTeamServiceAccount: {
          name: "SuspendTeamServiceAccount",
          I: SuspendTeamServiceAccountRequest,
          O: SuspendTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        resumeTeamServiceAccount: {
          name: "ResumeTeamServiceAccount",
          I: ResumeTeamServiceAccountRequest,
          O: ResumeTeamServiceAccountResponse,
          kind: MethodKind.Unary
        },
        rotateServiceAccountApiKey: {
          name: "RotateServiceAccountApiKey",
          I: RotateServiceAccountApiKeyRequest,
          O: RotateServiceAccountApiKeyResponse,
          kind: MethodKind.Unary
        },
        getTeamRepositoriesForServiceAccountScope: {
          name: "GetTeamRepositoriesForServiceAccountScope",
          I: GetTeamRepositoriesForServiceAccountScopeRequest,
          O: GetTeamRepositoriesForServiceAccountScopeResponse,
          kind: MethodKind.Unary
        },
        updateServiceAccountRepoScope: {
          name: "UpdateServiceAccountRepoScope",
          I: UpdateServiceAccountRepoScopeRequest,
          O: UpdateServiceAccountRepoScopeResponse,
          kind: MethodKind.Unary
        },
        createUserApiKey: {
          name: "CreateUserApiKey",
          I: CreateUserApiKeyRequest,
          O: CreateUserApiKeyResponse,
          kind: MethodKind.Unary
        },
        revokeUserApiKey: {
          name: "RevokeUserApiKey",
          I: RevokeUserApiKeyRequest,
          O: RevokeUserApiKeyResponse,
          kind: MethodKind.Unary
        },
        listUserApiKeys: {
          name: "ListUserApiKeys",
          I: ListUserApiKeysRequest,
          O: ListUserApiKeysResponse,
          kind: MethodKind.Unary
        },
        createServiceToken: {
          name: "CreateServiceToken",
          I: CreateServiceTokenRequest,
          O: CreateServiceTokenResponse,
          kind: MethodKind.Unary
        },
        listServiceTokens: {
          name: "ListServiceTokens",
          I: ListServiceTokensRequest,
          O: ListServiceTokensResponse,
          kind: MethodKind.Unary
        },
        updateServiceTokenPermissions: {
          name: "UpdateServiceTokenPermissions",
          I: UpdateServiceTokenPermissionsRequest,
          O: UpdateServiceTokenPermissionsResponse,
          kind: MethodKind.Unary
        },
        revokeServiceToken: {
          name: "RevokeServiceToken",
          I: RevokeServiceTokenRequest,
          O: RevokeServiceTokenResponse,
          kind: MethodKind.Unary
        },
        rotateServiceToken: {
          name: "RotateServiceToken",
          I: RotateServiceTokenRequest,
          O: RotateServiceTokenResponse,
          kind: MethodKind.Unary
        },
        confirmGithubInstallation: {
          name: "ConfirmGithubInstallation",
          I: ConfirmGithubInstallationRequest,
          O: ConfirmGithubInstallationResponse,
          kind: MethodKind.Unary
        },
        updateTeamName: {
          name: "UpdateTeamName",
          I: UpdateTeamNameRequest,
          O: UpdateTeamNameResponse,
          kind: MethodKind.Unary
        },
        updateTeamDashboardAnalyticsSetting: {
          name: "UpdateTeamDashboardAnalyticsSetting",
          I: UpdateTeamDashboardAnalyticsSettingRequest,
          O: UpdateTeamDashboardAnalyticsSettingResponse,
          kind: MethodKind.Unary
        },
        updateTeamOriginSetting: {
          name: "UpdateTeamOriginSetting",
          I: UpdateTeamOriginSettingRequest,
          O: UpdateTeamOriginSettingResponse,
          kind: MethodKind.Unary
        },
        updateTeamScimRequireUserDirectorySetting: {
          name: "UpdateTeamScimRequireUserDirectorySetting",
          I: UpdateTeamScimRequireUserDirectorySettingRequest,
          O: UpdateTeamScimRequireUserDirectorySettingResponse,
          kind: MethodKind.Unary
        },
        getTeamScimRequireUserDirectoryPreview: {
          name: "GetTeamScimRequireUserDirectoryPreview",
          I: GetTeamScimRequireUserDirectoryPreviewRequest,
          O: GetTeamScimRequireUserDirectoryPreviewResponse,
          kind: MethodKind.Unary
        },
        getEffectiveUserAgentStoreSkillsSettings: {
          name: "GetEffectiveUserAgentStoreSkillsSettings",
          I: GetEffectiveUserAgentStoreSkillsSettingsRequest,
          O: GetEffectiveUserAgentStoreSkillsSettingsResponse,
          kind: MethodKind.Unary
        },
        updateUserAgentStoreSkillsSettings: {
          name: "UpdateUserAgentStoreSkillsSettings",
          I: UpdateUserAgentStoreSkillsSettingsRequest,
          O: UpdateUserAgentStoreSkillsSettingsResponse,
          kind: MethodKind.Unary
        },
        getSlackUserSettings: {
          name: "GetSlackUserSettings",
          I: GetSlackUserSettingsRequest,
          O: GetSlackUserSettingsResponse,
          kind: MethodKind.Unary
        },
        updateSlackUserSettings: {
          name: "UpdateSlackUserSettings",
          I: UpdateSlackUserSettingsRequest,
          O: UpdateSlackUserSettingsResponse,
          kind: MethodKind.Unary
        },
        setSlackCursorTeam: {
          name: "SetSlackCursorTeam",
          I: SetSlackCursorTeamRequest,
          O: SetSlackCursorTeamResponse,
          kind: MethodKind.Unary
        },
        getSlackRepoRoutingRules: {
          name: "GetSlackRepoRoutingRules",
          I: GetSlackRepoRoutingRulesRequest,
          O: GetSlackRepoRoutingRulesResponse,
          kind: MethodKind.Unary
        },
        createSlackRepoRoutingRule: {
          name: "CreateSlackRepoRoutingRule",
          I: CreateSlackRepoRoutingRuleRequest,
          O: CreateSlackRepoRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        updateSlackRepoRoutingRule: {
          name: "UpdateSlackRepoRoutingRule",
          I: UpdateSlackRepoRoutingRuleRequest,
          O: UpdateSlackRepoRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        deleteSlackRepoRoutingRule: {
          name: "DeleteSlackRepoRoutingRule",
          I: DeleteSlackRepoRoutingRuleRequest,
          O: DeleteSlackRepoRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        getSlackDefaultWorkerRules: {
          name: "GetSlackDefaultWorkerRules",
          I: GetSlackDefaultWorkerRulesRequest,
          O: GetSlackDefaultWorkerRulesResponse,
          kind: MethodKind.Unary
        },
        setSlackDefaultWorkerRule: {
          name: "SetSlackDefaultWorkerRule",
          I: SetSlackDefaultWorkerRuleRequest,
          O: SetSlackDefaultWorkerRuleResponse,
          kind: MethodKind.Unary
        },
        deleteSlackDefaultWorkerRule: {
          name: "DeleteSlackDefaultWorkerRule",
          I: DeleteSlackDefaultWorkerRuleRequest,
          O: DeleteSlackDefaultWorkerRuleResponse,
          kind: MethodKind.Unary
        },
        isOnNewPricing: {
          name: "IsOnNewPricing",
          I: IsOnNewPricingRequest,
          O: IsOnNewPricingResponse,
          kind: MethodKind.Unary
        },
        getLinearAuthUrl: {
          name: "GetLinearAuthUrl",
          I: GetLinearAuthUrlRequest,
          O: GetLinearAuthUrlResponse,
          kind: MethodKind.Unary
        },
        connectLinearCallback: {
          name: "ConnectLinearCallback",
          I: ConnectLinearCallbackRequest,
          O: ConnectLinearCallbackResponse,
          kind: MethodKind.Unary
        },
        getMicrosoftTeamsLinkContext: {
          name: "GetMicrosoftTeamsLinkContext",
          I: GetMicrosoftTeamsLinkContextRequest,
          O: GetMicrosoftTeamsLinkContextResponse,
          kind: MethodKind.Unary
        },
        setMicrosoftTeamsAuth: {
          name: "SetMicrosoftTeamsAuth",
          I: SetMicrosoftTeamsAuthRequest,
          O: SetMicrosoftTeamsAuthResponse,
          kind: MethodKind.Unary
        },
        getLinearStatus: {
          name: "GetLinearStatus",
          I: GetLinearStatusRequest,
          O: GetLinearStatusResponse,
          kind: MethodKind.Unary
        },
        disconnectLinear: {
          name: "DisconnectLinear",
          I: DisconnectLinearRequest,
          O: DisconnectLinearResponse,
          kind: MethodKind.Unary
        },
        getLinearTeams: {
          name: "GetLinearTeams",
          I: GetLinearTeamsRequest,
          O: GetLinearTeamsResponse,
          kind: MethodKind.Unary
        },
        getLinearSettings: {
          name: "GetLinearSettings",
          I: GetLinearSettingsRequest,
          O: GetLinearSettingsResponse,
          kind: MethodKind.Unary
        },
        updateLinearTeamSetting: {
          name: "UpdateLinearTeamSetting",
          I: UpdateLinearTeamSettingRequest,
          O: UpdateLinearTeamSettingResponse,
          kind: MethodKind.Unary
        },
        updateLinearProjectSetting: {
          name: "UpdateLinearProjectSetting",
          I: UpdateLinearProjectSettingRequest,
          O: UpdateLinearProjectSettingResponse,
          kind: MethodKind.Unary
        },
        getLinearLabels: {
          name: "GetLinearLabels",
          I: GetLinearLabelsRequest,
          O: GetLinearLabelsResponse,
          kind: MethodKind.Unary
        },
        getLinearIssues: {
          name: "GetLinearIssues",
          I: GetLinearIssuesRequest,
          O: GetLinearIssuesResponse,
          kind: MethodKind.Unary
        },
        batchGetLinearIssueSummaries: {
          name: "BatchGetLinearIssueSummaries",
          I: BatchGetLinearIssueSummariesRequest,
          O: BatchGetLinearIssueSummariesResponse,
          kind: MethodKind.Unary
        },
        getXaiTeamLinkStatus: {
          name: "GetXaiTeamLinkStatus",
          I: GetXaiTeamLinkStatusRequest,
          O: GetXaiTeamLinkStatusResponse,
          kind: MethodKind.Unary
        },
        startXaiTeamLink: {
          name: "StartXaiTeamLink",
          I: StartXaiTeamLinkRequest,
          O: StartXaiTeamLinkResponse,
          kind: MethodKind.Unary
        },
        confirmXaiTeamLink: {
          name: "ConfirmXaiTeamLink",
          I: ConfirmXaiTeamLinkRequest,
          O: ConfirmXaiTeamLinkResponse,
          kind: MethodKind.Unary
        },
        cancelXaiTeamLinkProposal: {
          name: "CancelXaiTeamLinkProposal",
          I: CancelXaiTeamLinkProposalRequest,
          O: CancelXaiTeamLinkProposalResponse,
          kind: MethodKind.Unary
        },
        unlinkXaiTeam: {
          name: "UnlinkXaiTeam",
          I: UnlinkXaiTeamRequest,
          O: UnlinkXaiTeamResponse,
          kind: MethodKind.Unary
        },
        getXaiCursorTeamMergeStatus: {
          name: "GetXaiCursorTeamMergeStatus",
          I: GetXaiCursorTeamMergeStatusRequest,
          O: GetXaiCursorTeamMergeStatusResponse,
          kind: MethodKind.Unary
        },
        getXaiCursorTeamMembershipPreview: {
          name: "GetXaiCursorTeamMembershipPreview",
          I: GetXaiCursorTeamMembershipPreviewRequest,
          O: GetXaiCursorTeamMembershipPreviewResponse,
          kind: MethodKind.Unary
        },
        updateXaiCursorTeamMemberRoles: {
          name: "UpdateXaiCursorTeamMemberRoles",
          I: UpdateXaiCursorTeamMemberRolesRequest,
          O: UpdateXaiCursorTeamMemberRolesResponse,
          kind: MethodKind.Unary
        },
        startXaiCursorTeamMerge: {
          name: "StartXaiCursorTeamMerge",
          I: StartXaiCursorTeamMergeRequest,
          O: StartXaiCursorTeamMergeResponse,
          kind: MethodKind.Unary
        },
        getXaiCursorTeamMergeGrokTeams: {
          name: "GetXaiCursorTeamMergeGrokTeams",
          I: GetXaiCursorTeamMergeGrokTeamsRequest,
          O: GetXaiCursorTeamMergeGrokTeamsResponse,
          kind: MethodKind.Unary
        },
        selectXaiCursorTeamMergeGrokTeam: {
          name: "SelectXaiCursorTeamMergeGrokTeam",
          I: SelectXaiCursorTeamMergeGrokTeamRequest,
          O: SelectXaiCursorTeamMergeGrokTeamResponse,
          kind: MethodKind.Unary
        },
        confirmXaiCursorTeamMerge: {
          name: "ConfirmXaiCursorTeamMerge",
          I: ConfirmXaiCursorTeamMergeRequest,
          O: ConfirmXaiCursorTeamMergeResponse,
          kind: MethodKind.Unary
        },
        prepareXaiCursorTeamMergeCheckout: {
          name: "PrepareXaiCursorTeamMergeCheckout",
          I: PrepareXaiCursorTeamMergeCheckoutRequest,
          O: PrepareXaiCursorTeamMergeCheckoutResponse,
          kind: MethodKind.Unary
        },
        unprepareXaiCursorTeamMergeCheckout: {
          name: "UnprepareXaiCursorTeamMergeCheckout",
          I: UnprepareXaiCursorTeamMergeCheckoutRequest,
          O: UnprepareXaiCursorTeamMergeCheckoutResponse,
          kind: MethodKind.Unary
        },
        finalizeXaiCursorTeamMergeCheckout: {
          name: "FinalizeXaiCursorTeamMergeCheckout",
          I: FinalizeXaiCursorTeamMergeCheckoutRequest,
          O: FinalizeXaiCursorTeamMergeCheckoutResponse,
          kind: MethodKind.Unary
        },
        ensureXaiCursorTeamForMerge: {
          name: "EnsureXaiCursorTeamForMerge",
          I: EnsureXaiCursorTeamForMergeRequest,
          O: EnsureXaiCursorTeamForMergeResponse,
          kind: MethodKind.Unary
        },
        getXaiCursorTeamMergePrepaidPreview: {
          name: "GetXaiCursorTeamMergePrepaidPreview",
          I: GetXaiCursorTeamMergePrepaidPreviewRequest,
          O: GetXaiCursorTeamMergePrepaidPreviewResponse,
          kind: MethodKind.Unary
        },
        cancelXaiCursorTeamMergeProposal: {
          name: "CancelXaiCursorTeamMergeProposal",
          I: CancelXaiCursorTeamMergeProposalRequest,
          O: CancelXaiCursorTeamMergeProposalResponse,
          kind: MethodKind.Unary
        },
        transferXaiCredits: {
          name: "TransferXaiCredits",
          I: TransferXaiCreditsRequest,
          O: TransferXaiCreditsResponse,
          kind: MethodKind.Unary
        },
        getXaiCreditTransferStatus: {
          name: "GetXaiCreditTransferStatus",
          I: GetXaiCreditTransferStatusRequest,
          O: TransferXaiCreditsResponse,
          kind: MethodKind.Unary
        },
        listXaiCreditTransfers: {
          name: "ListXaiCreditTransfers",
          I: ListXaiCreditTransfersRequest,
          O: ListXaiCreditTransfersResponse,
          kind: MethodKind.Unary
        },
        getPagerDutyAuthUrl: {
          name: "GetPagerDutyAuthUrl",
          I: GetPagerDutyAuthUrlRequest,
          O: GetPagerDutyAuthUrlResponse,
          kind: MethodKind.Unary
        },
        connectPagerDutyCallback: {
          name: "ConnectPagerDutyCallback",
          I: ConnectPagerDutyCallbackRequest,
          O: ConnectPagerDutyCallbackResponse,
          kind: MethodKind.Unary
        },
        getPagerDutyStatus: {
          name: "GetPagerDutyStatus",
          I: GetPagerDutyStatusRequest,
          O: GetPagerDutyStatusResponse,
          kind: MethodKind.Unary
        },
        getPagerDutyServices: {
          name: "GetPagerDutyServices",
          I: GetPagerDutyServicesRequest,
          O: GetPagerDutyServicesResponse,
          kind: MethodKind.Unary
        },
        disconnectPagerDuty: {
          name: "DisconnectPagerDuty",
          I: DisconnectPagerDutyRequest,
          O: DisconnectPagerDutyResponse,
          kind: MethodKind.Unary
        },
        getJiraInstallUrl: {
          name: "GetJiraInstallUrl",
          I: GetJiraInstallUrlRequest,
          O: GetJiraInstallUrlResponse,
          kind: MethodKind.Unary
        },
        linkJiraInstallation: {
          name: "LinkJiraInstallation",
          I: LinkJiraInstallationRequest,
          O: LinkJiraInstallationResponse,
          kind: MethodKind.Unary
        },
        getJiraStatus: {
          name: "GetJiraStatus",
          I: GetJiraStatusRequest,
          O: GetJiraStatusResponse,
          kind: MethodKind.Unary
        },
        listJiraInstallations: {
          name: "ListJiraInstallations",
          I: ListJiraInstallationsRequest,
          O: ListJiraInstallationsResponse,
          kind: MethodKind.Unary
        },
        getBitbucketForgeStatus: {
          name: "GetBitbucketForgeStatus",
          I: GetBitbucketForgeStatusRequest,
          O: GetBitbucketForgeStatusResponse,
          kind: MethodKind.Unary
        },
        disconnectJira: {
          name: "DisconnectJira",
          I: DisconnectJiraRequest,
          O: DisconnectJiraResponse,
          kind: MethodKind.Unary
        },
        disconnectBitbucketForge: {
          name: "DisconnectBitbucketForge",
          I: DisconnectBitbucketForgeRequest,
          O: DisconnectBitbucketForgeResponse,
          kind: MethodKind.Unary
        },
        getJiraProjects: {
          name: "GetJiraProjects",
          I: GetJiraProjectsRequest,
          O: GetJiraProjectsResponse,
          kind: MethodKind.Unary
        },
        getJiraTeamSettings: {
          name: "GetJiraTeamSettings",
          I: GetJiraTeamSettingsRequest,
          O: GetJiraTeamSettingsResponse,
          kind: MethodKind.Unary
        },
        updateJiraTeamSettings: {
          name: "UpdateJiraTeamSettings",
          I: UpdateJiraTeamSettingsRequest,
          O: UpdateJiraTeamSettingsResponse,
          kind: MethodKind.Unary
        },
        getJiraRoutingRules: {
          name: "GetJiraRoutingRules",
          I: GetJiraRoutingRulesRequest,
          O: GetJiraRoutingRulesResponse,
          kind: MethodKind.Unary
        },
        createJiraRoutingRule: {
          name: "CreateJiraRoutingRule",
          I: CreateJiraRoutingRuleRequest,
          O: CreateJiraRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        updateJiraRoutingRule: {
          name: "UpdateJiraRoutingRule",
          I: UpdateJiraRoutingRuleRequest,
          O: UpdateJiraRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        deleteJiraRoutingRule: {
          name: "DeleteJiraRoutingRule",
          I: DeleteJiraRoutingRuleRequest,
          O: DeleteJiraRoutingRuleResponse,
          kind: MethodKind.Unary
        },
        linkJiraUser: {
          name: "LinkJiraUser",
          I: LinkJiraUserRequest,
          O: LinkJiraUserResponse,
          kind: MethodKind.Unary
        },
        listJiraUserLinks: {
          name: "ListJiraUserLinks",
          I: ListJiraUserLinksRequest,
          O: ListJiraUserLinksResponse,
          kind: MethodKind.Unary
        },
        unlinkJiraUser: {
          name: "UnlinkJiraUser",
          I: UnlinkJiraUserRequest,
          O: UnlinkJiraUserResponse,
          kind: MethodKind.Unary
        },
        deleteBedrockIamRole: {
          name: "DeleteBedrockIamRole",
          I: DeleteBedrockIamRoleRequest,
          O: DeleteBedrockIamRoleResponse,
          kind: MethodKind.Unary
        },
        unlinkSlackAccess: {
          name: "UnlinkSlackAccess",
          I: UnlinkSlackAccessRequest,
          O: UnlinkSlackAccessResponse,
          kind: MethodKind.Unary
        },
        listSlackConversations: {
          name: "ListSlackConversations",
          I: ListSlackConversationsRequest,
          O: ListSlackConversationsResponse,
          kind: MethodKind.Unary
        },
        listMicrosoftTeamsChannels: {
          name: "ListMicrosoftTeamsChannels",
          I: ListMicrosoftTeamsChannelsRequest,
          O: ListMicrosoftTeamsChannelsResponse,
          kind: MethodKind.Unary
        },
        getSlackConversationsByIds: {
          name: "GetSlackConversationsByIds",
          I: GetSlackConversationsByIdsRequest,
          O: GetSlackConversationsByIdsResponse,
          kind: MethodKind.Unary
        },
        logSlackbotAuthConversionFunnel: {
          name: "LogSlackbotAuthConversionFunnel",
          I: LogSlackbotAuthConversionFunnelRequest,
          O: LogSlackbotAuthConversionFunnelResponse,
          kind: MethodKind.Unary
        },
        logClickedConnectSlack: {
          name: "LogClickedConnectSlack",
          I: LogClickedConnectSlackRequest,
          O: LogClickedConnectSlackResponse,
          kind: MethodKind.Unary
        },
        checkUserApiKeyAccess: {
          name: "CheckUserApiKeyAccess",
          I: CheckUserApiKeyAccessRequest,
          O: CheckUserApiKeyAccessResponse,
          kind: MethodKind.Unary
        },
        isAllowedFreeTrialUsage: {
          name: "IsAllowedFreeTrialUsage",
          I: IsAllowedFreeTrialUsageRequest,
          O: IsAllowedFreeTrialUsageResponse,
          kind: MethodKind.Unary
        },
        isNextSetupRunFree: {
          name: "IsNextSetupRunFree",
          I: IsNextSetupRunFreeRequest,
          O: IsNextSetupRunFreeResponse,
          kind: MethodKind.Unary
        },
        completedLinkSlackAccount: {
          name: "CompletedLinkSlackAccount",
          I: CompletedLinkSlackAccountRequest,
          O: CompletedLinkSlackAccountResponse,
          kind: MethodKind.Unary
        },
        notifyBugbotTeamAdmins: {
          name: "NotifyBugbotTeamAdmins",
          I: NotifyTeamAdminsRequest,
          O: NotifyTeamAdminsResponse,
          kind: MethodKind.Unary
        },
        getAdminNotificationStatus: {
          name: "GetAdminNotificationStatus",
          I: GetAdminNotificationStatusRequest,
          O: GetAdminNotificationStatusResponse,
          kind: MethodKind.Unary
        },
        optOutNewPricing: {
          name: "OptOutNewPricing",
          I: OptOutNewPricingRequest,
          O: OptOutNewPricingResponse,
          kind: MethodKind.Unary
        },
        submitFeedback: {
          name: "SubmitFeedback",
          I: SubmitFeedbackRequest,
          O: SubmitFeedbackResponse,
          kind: MethodKind.Unary
        },
        submitFeedbackAnon: {
          name: "SubmitFeedbackAnon",
          I: SubmitFeedbackRequest,
          O: SubmitFeedbackResponse,
          kind: MethodKind.Unary
        },
        submitRepositoryProtectionClaim: {
          name: "SubmitRepositoryProtectionClaim",
          I: SubmitRepositoryProtectionClaimRequest,
          O: SubmitRepositoryProtectionClaimResponse,
          kind: MethodKind.Unary
        },
        activateRepositoryProtectionInvite: {
          name: "ActivateRepositoryProtectionInvite",
          I: ActivateRepositoryProtectionInviteRequest,
          O: ActivateRepositoryProtectionInviteResponse,
          kind: MethodKind.Unary
        },
        getActiveOffboardingBanner: {
          name: "GetActiveOffboardingBanner",
          I: GetActiveOffboardingBannerRequest,
          O: GetActiveOffboardingBannerResponse,
          kind: MethodKind.Unary
        },
        clientAction: {
          name: "ClientAction",
          I: ClientActionRequest,
          O: ClientActionResponse,
          kind: MethodKind.Unary
        },
        listUsageAlerts: {
          name: "ListUsageAlerts",
          I: ListUsageAlertsRequest,
          O: ListUsageAlertsResponse,
          kind: MethodKind.Unary
        },
        createUsageAlerts: {
          name: "CreateUsageAlerts",
          I: CreateUsageAlertsRequest,
          O: CreateUsageAlertsResponse,
          kind: MethodKind.Unary
        },
        deleteUsageAlerts: {
          name: "DeleteUsageAlerts",
          I: DeleteUsageAlertsRequest,
          O: DeleteUsageAlertsResponse,
          kind: MethodKind.Unary
        },
        updateUsageAlerts: {
          name: "UpdateUsageAlerts",
          I: UpdateUsageAlertsRequest,
          O: UpdateUsageAlertsResponse,
          kind: MethodKind.Unary
        },
        requestIndividualLimitsOptOut: {
          name: "RequestIndividualLimitsOptOut",
          I: RequestIndividualLimitsOptOutRequest,
          O: RequestIndividualLimitsOptOutResponse,
          kind: MethodKind.Unary
        },
        listMarketplacePlugins: {
          name: "ListMarketplacePlugins",
          I: ListMarketplacePluginsRequest,
          O: ListMarketplacePluginsResponse,
          kind: MethodKind.Unary
        },
        listPublisherPublicPlugins: {
          name: "ListPublisherPublicPlugins",
          I: ListPublisherPublicPluginsRequest,
          O: ListPublisherPublicPluginsResponse,
          kind: MethodKind.Unary
        },
        getUserProfile: {
          name: "GetUserProfile",
          I: GetUserProfileRequest,
          O: GetUserProfileResponse,
          kind: MethodKind.Unary
        },
        updateUserProfile: {
          name: "UpdateUserProfile",
          I: UpdateUserProfileRequest,
          O: UpdateUserProfileResponse,
          kind: MethodKind.Unary
        },
        claimUserProfileHandle: {
          name: "ClaimUserProfileHandle",
          I: ClaimUserProfileHandleRequest,
          O: ClaimUserProfileHandleResponse,
          kind: MethodKind.Unary
        },
        getPublicProfileByHandle: {
          name: "GetPublicProfileByHandle",
          I: GetPublicProfileByHandleRequest,
          O: GetPublicProfileByHandleResponse,
          kind: MethodKind.Unary
        },
        getViewableProfileByHandle: {
          name: "GetViewableProfileByHandle",
          I: GetViewableProfileByHandleRequest,
          O: GetViewableProfileByHandleResponse,
          kind: MethodKind.Unary
        },
        getTeamMemberProfileByHandle: {
          name: "GetTeamMemberProfileByHandle",
          I: GetTeamMemberProfileByHandleRequest,
          O: GetTeamMemberProfileByHandleResponse,
          kind: MethodKind.Unary
        },
        getPlugin: {
          name: "GetPlugin",
          I: GetPluginRequest,
          O: GetPluginResponse,
          kind: MethodKind.Unary
        },
        createPlugin: {
          name: "CreatePlugin",
          I: CreatePluginRequest,
          O: CreatePluginResponse,
          kind: MethodKind.Unary
        },
        updatePluginMcpConfig: {
          name: "UpdatePluginMcpConfig",
          I: UpdatePluginMcpConfigRequest,
          O: UpdatePluginMcpConfigResponse,
          kind: MethodKind.Unary
        },
        publishPlugin: {
          name: "PublishPlugin",
          I: PublishPluginRequest,
          O: PublishPluginResponse,
          kind: MethodKind.Unary
        },
        unpublishPlugin: {
          name: "UnpublishPlugin",
          I: UnpublishPluginRequest,
          O: UnpublishPluginResponse,
          kind: MethodKind.Unary
        },
        parseGitHubRepoForPlugins: {
          name: "ParseGitHubRepoForPlugins",
          I: ParseGitHubRepoForPluginRequest,
          O: ParseGitHubRepoForPluginsResponse,
          kind: MethodKind.Unary
        },
        parsePluginPublisherRepoInternal: {
          name: "ParsePluginPublisherRepoInternal",
          I: ParsePluginPublisherRepoInternalRequest,
          O: ParsePluginPublisherRepoInternalResponse,
          kind: MethodKind.Unary
        },
        previewReindexPluginRepoInternal: {
          name: "PreviewReindexPluginRepoInternal",
          I: PreviewReindexPluginRepoInternalRequest,
          O: PreviewReindexPluginRepoResponse,
          kind: MethodKind.Unary
        },
        applyReindexPluginRepoInternal: {
          name: "ApplyReindexPluginRepoInternal",
          I: ApplyReindexPluginRepoInternalRequest,
          O: ApplyReindexPluginRepoResponse,
          kind: MethodKind.Unary
        },
        previewMigrateReindexPluginRepoInternal: {
          name: "PreviewMigrateReindexPluginRepoInternal",
          I: PreviewMigrateReindexPluginRepoInternalRequest,
          O: PreviewMigrateReindexPluginRepoResponse,
          kind: MethodKind.Unary
        },
        applyMigrateReindexPluginRepoInternal: {
          name: "ApplyMigrateReindexPluginRepoInternal",
          I: ApplyMigrateReindexPluginRepoInternalRequest,
          O: ApplyMigrateReindexPluginRepoResponse,
          kind: MethodKind.Unary
        },
        updateTeamMarketplaceOriginDistributionInternal: {
          name: "UpdateTeamMarketplaceOriginDistributionInternal",
          I: UpdateTeamMarketplaceOriginDistributionInternalRequest,
          O: UpdateTeamMarketplaceOriginDistributionInternalResponse,
          kind: MethodKind.Unary
        },
        getXaiEmailEligibilityInternal: {
          name: "GetXaiEmailEligibilityInternal",
          I: GetXaiEmailEligibilityInternalRequest,
          O: GetXaiEmailEligibilityInternalResponse,
          kind: MethodKind.Unary
        },
        createSupportImpersonationSessionInternal: {
          name: "CreateSupportImpersonationSessionInternal",
          I: CreateSupportImpersonationSessionInternalRequest,
          O: CreateSupportImpersonationSessionInternalResponse,
          kind: MethodKind.Unary
        },
        removeOrganizationMemberInternal: {
          name: "RemoveOrganizationMemberInternal",
          I: RemoveOrganizationMemberInternalRequest,
          O: RemoveOrganizationMemberInternalResponse,
          kind: MethodKind.Unary
        },
        submitPluginForApproval: {
          name: "SubmitPluginForApproval",
          I: SubmitPluginForApprovalRequest,
          O: SubmitPluginForApprovalResponse,
          kind: MethodKind.Unary
        },
        approvePlugin: {
          name: "ApprovePlugin",
          I: ApprovePluginRequest,
          O: ApprovePluginResponse,
          kind: MethodKind.Unary
        },
        rejectPlugin: {
          name: "RejectPlugin",
          I: RejectPluginRequest,
          O: RejectPluginResponse,
          kind: MethodKind.Unary
        },
        listUserPluginInstalls: {
          name: "ListUserPluginInstalls",
          I: ListUserPluginInstallsRequest,
          O: ListUserPluginInstallsResponse,
          kind: MethodKind.Unary
        },
        installUserPlugin: {
          name: "InstallUserPlugin",
          I: InstallUserPluginRequest,
          O: InstallUserPluginResponse,
          kind: MethodKind.Unary
        },
        updateUserPluginInstall: {
          name: "UpdateUserPluginInstall",
          I: UpdateUserPluginInstallRequest,
          O: UpdateUserPluginInstallResponse,
          kind: MethodKind.Unary
        },
        uninstallUserPlugin: {
          name: "UninstallUserPlugin",
          I: UninstallUserPluginRequest,
          O: UninstallUserPluginResponse,
          kind: MethodKind.Unary
        },
        getTeamPluginPopularity: {
          name: "GetTeamPluginPopularity",
          I: GetTeamPluginPopularityRequest,
          O: GetTeamPluginPopularityResponse,
          kind: MethodKind.Unary
        },
        getTeamPluginPrimitiveUsage: {
          name: "GetTeamPluginPrimitiveUsage",
          I: GetTeamPluginPrimitiveUsageRequest,
          O: GetTeamPluginPrimitiveUsageResponse,
          kind: MethodKind.Unary
        },
        listTeamAvailableMarketplacePlugins: {
          name: "ListTeamAvailableMarketplacePlugins",
          I: ListTeamAvailableMarketplacePluginsRequest,
          O: ListTeamAvailableMarketplacePluginsResponse,
          kind: MethodKind.Unary
        },
        getTeamPinnedMarketplacePlugins: {
          name: "GetTeamPinnedMarketplacePlugins",
          I: GetTeamPinnedMarketplacePluginsRequest,
          O: GetTeamPinnedMarketplacePluginsResponse,
          kind: MethodKind.Unary
        }