getFullSelfDrivingTeamSettings: {
        name: "GetFullSelfDrivingTeamSettings",
        I: GetFullSelfDrivingTeamSettingsRequest,
        O: GetFullSelfDrivingTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      updateFullSelfDrivingTeamSettings: {
        name: "UpdateFullSelfDrivingTeamSettings",
        I: UpdateFullSelfDrivingTeamSettingsRequest,
        O: UpdateFullSelfDrivingTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingTeamRepoSettings: {
        name: "ListFullSelfDrivingTeamRepoSettings",
        I: ListFullSelfDrivingTeamRepoSettingsRequest,
        O: ListFullSelfDrivingTeamRepoSettingsResponse,
        kind: MethodKind.Unary
      },
      setFullSelfDrivingTeamRepoEnabled: {
        name: "SetFullSelfDrivingTeamRepoEnabled",
        I: SetFullSelfDrivingTeamRepoEnabledRequest,
        O: SetFullSelfDrivingTeamRepoEnabledResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingActiveAgents: {
        name: "ListFullSelfDrivingActiveAgents",
        I: ListFullSelfDrivingActiveAgentsRequest,
        O: ListFullSelfDrivingActiveAgentsResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingTeamActiveAgents: {
        name: "ListFullSelfDrivingTeamActiveAgents",
        I: ListFullSelfDrivingTeamActiveAgentsRequest,
        O: ListFullSelfDrivingTeamActiveAgentsResponse,
        kind: MethodKind.Unary
      },
      updateFullSelfDrivingPrConfig: {
        name: "UpdateFullSelfDrivingPrConfig",
        I: UpdateFullSelfDrivingPrConfigRequest,
        O: UpdateFullSelfDrivingPrConfigResponse,
        kind: MethodKind.Unary
      },
      getBugBotProUserSettings: {
        name: "GetBugBotProUserSettings",
        I: GetBugBotProUserSettingsRequest,
        O: GetBugBotProUserSettingsResponse,
        kind: MethodKind.Unary
      },
      updateBugBotProUserSettings: {
        name: "UpdateBugBotProUserSettings",
        I: UpdateBugBotProUserSettingsRequest,
        O: UpdateBugBotProUserSettingsResponse,
        kind: MethodKind.Unary
      },
      migrateBugBotProUserToUsageBasedBilling: {
        name: "MigrateBugBotProUserToUsageBasedBilling",
        I: MigrateBugBotProUserToUsageBasedBillingRequest,
        O: MigrateBugBotProUserToUsageBasedBillingResponse,
        kind: MethodKind.Unary
      },
      getGlassEarlyPreviewEnrollment: {
        name: "GetGlassEarlyPreviewEnrollment",
        I: GetGlassEarlyPreviewEnrollmentRequest,
        O: GetGlassEarlyPreviewEnrollmentResponse,
        kind: MethodKind.Unary
      },
      enrollInGlassEarlyPreview: {
        name: "EnrollInGlassEarlyPreview",
        I: EnrollInGlassEarlyPreviewRequest,
        O: EnrollInGlassEarlyPreviewResponse,
        kind: MethodKind.Unary
      },
      unenrollFromGlassEarlyPreview: {
        name: "UnenrollFromGlassEarlyPreview",
        I: UnenrollFromGlassEarlyPreviewRequest,
        O: UnenrollFromGlassEarlyPreviewResponse,
        kind: MethodKind.Unary
      },
      recordBugbotDeeplinkEvent: {
        name: "RecordBugbotDeeplinkEvent",
        I: RecordBugbotDeeplinkEventRequest,
        O: RecordBugbotDeeplinkEventResponse,
        kind: MethodKind.Unary
      },
      recordBugbotDeeplinkEventUnauthenticated: {
        name: "RecordBugbotDeeplinkEventUnauthenticated",
        I: RecordBugbotDeeplinkEventRequest,
        O: RecordBugbotDeeplinkEventResponse,
        kind: MethodKind.Unary
      },
      revokeBugBotLicenses: {
        name: "RevokeBugBotLicenses",
        I: RevokeBugBotLicensesRequest,
        O: RevokeBugBotLicensesResponse,
        kind: MethodKind.Unary
      },
      revokeUserBugbotLicense: {
        name: "RevokeUserBugbotLicense",
        I: RevokeUserBugbotLicenseRequest,
        O: RevokeUserBugbotLicenseResponse,
        kind: MethodKind.Unary
      },
      startBugbotBackfillLearning: {
        name: "StartBugbotBackfillLearning",
        I: StartBugbotBackfillLearningRequest,
        O: StartBugbotBackfillLearningResponse,
        kind: MethodKind.Unary
      },
      getBugbotBackfillStatus: {
        name: "GetBugbotBackfillStatus",
        I: GetBugbotBackfillStatusRequest,
        O: GetBugbotBackfillStatusResponse,
        kind: MethodKind.Unary
      },
      setSlackAuth: {
        name: "SetSlackAuth",
        I: SetSlackAuthRequest,
        O: SetSlackAuthResponse,
        kind: MethodKind.Unary
      },
      getSlackTeamSettings: {
        name: "GetSlackTeamSettings",
        I: GetSlackTeamSettingsRequest,
        O: GetSlackTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      updateSlackTeamSettings: {
        name: "UpdateSlackTeamSettings",
        I: UpdateSlackTeamSettingsRequest,
        O: UpdateSlackTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      getSlackSettings: {
        name: "GetSlackSettings",
        I: GetSlackSettingsRequest,
        O: GetSlackSettingsResponse,
        kind: MethodKind.Unary
      },
      getSlackModelOptions: {
        name: "GetSlackModelOptions",
        I: GetSlackModelOptionsRequest,
        O: GetSlackModelOptionsResponse,
        kind: MethodKind.Unary
      },
      getSlackInstallUrl: {
        name: "GetSlackInstallUrl",
        I: GetSlackInstallUrlRequest,
        O: GetSlackInstallUrlResponse,
        kind: MethodKind.Unary
      },
      getSlackInstallUrlPublic: {
        name: "GetSlackInstallUrlPublic",
        I: GetPublicSlackInstallUrlRequest,
        O: GetPublicSlackInstallUrlResponse,
        kind: MethodKind.Unary
      },
      getSlackInstallUrlPublicWithUserScopes: {
        name: "GetSlackInstallUrlPublicWithUserScopes",
        I: GetPublicSlackInstallUrlWithUserScopesRequest,
        O: GetPublicSlackInstallUrlWithUserScopesResponse,
        kind: MethodKind.Unary
      },
      getFilteredUsageEvents: {
        name: "GetFilteredUsageEvents",
        I: GetFilteredUsageEventsRequest,
        O: GetFilteredUsageEventsResponse,
        kind: MethodKind.Unary
      },
      getAggregatedUsageEvents: {
        name: "GetAggregatedUsageEvents",
        I: GetAggregatedUsageEventsRequest,
        O: GetAggregatedUsageEventsResponse,
        kind: MethodKind.Unary
      },
      getAuditLogs: {
        name: "GetAuditLogs",
        I: GetAuditLogsRequest,
        O: GetAuditLogsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationAuditLogs: {
        name: "GetOrganizationAuditLogs",
        I: GetOrganizationAuditLogsRequest,
        O: GetOrganizationAuditLogsResponse,
        kind: MethodKind.Unary
      },
      listTeamDataExports: {
        name: "ListTeamDataExports",
        I: ListTeamDataExportsRequest,
        O: ListTeamDataExportsResponse,
        kind: MethodKind.Unary
      },
      createTeamDataExportDownloadUrl: {
        name: "CreateTeamDataExportDownloadUrl",
        I: CreateTeamDataExportDownloadUrlRequest,
        O: CreateTeamDataExportDownloadUrlResponse,
        kind: MethodKind.Unary
      },
      getUserPrivacyMode: {
        name: "GetUserPrivacyMode",
        I: GetUserPrivacyModeRequest,
        O: GetUserPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      setUserPrivacyMode: {
        name: "SetUserPrivacyMode",
        I: SetUserPrivacyModeRequest,
        O: SetUserPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      webAcknowledgeGracePeriodDisclaimer: {
        name: "WebAcknowledgeGracePeriodDisclaimer",
        I: WebAcknowledgeGracePeriodDisclaimerRequest,
        O: WebAcknowledgeGracePeriodDisclaimerResponse,
        kind: MethodKind.Unary
      },
      skipPrivacyModeGracePeriod: {
        name: "SkipPrivacyModeGracePeriod",
        I: SkipPrivacyModeGracePeriodRequest,
        O: SkipPrivacyModeGracePeriodResponse,
        kind: MethodKind.Unary
      },
      needsPrivacyModeMigration: {
        name: "NeedsPrivacyModeMigration",
        I: NeedsPrivacyModeMigrationRequest,
        O: NeedsPrivacyModeMigrationResponse,
        kind: MethodKind.Unary
      },
      updateTeamPrivacyModeMigrationOptOut: {
        name: "UpdateTeamPrivacyModeMigrationOptOut",
        I: UpdateTeamPrivacyModeMigrationOptOutRequest,
        O: UpdateTeamPrivacyModeMigrationOptOutResponse,
        kind: MethodKind.Unary
      },
      shareConversation: {
        name: "ShareConversation",
        I: ShareConversationRequest,
        O: ShareConversationResponse,
        kind: MethodKind.Unary
      },
      getSharedConversation: {
        name: "GetSharedConversation",
        I: GetSharedConversationRequest,
        O: GetSharedConversationResponse,
        kind: MethodKind.Unary
      },
      getPublicSharedConversation: {
        name: "GetPublicSharedConversation",
        I: GetPublicSharedConversationRequest,
        O: GetPublicSharedConversationResponse,
        kind: MethodKind.Unary
      },
      listSharedConversations: {
        name: "ListSharedConversations",
        I: ListSharedConversationsRequest,
        O: ListSharedConversationsResponse,
        kind: MethodKind.Unary
      },
      deleteSharedConversation: {
        name: "DeleteSharedConversation",
        I: DeleteSharedConversationRequest,
        O: DeleteSharedConversationResponse,
        kind: MethodKind.Unary
      },
      updateSharedConversationVisibility: {
        name: "UpdateSharedConversationVisibility",
        I: UpdateSharedConversationVisibilityRequest,
        O: UpdateSharedConversationVisibilityResponse,
        kind: MethodKind.Unary
      },
      shareCanvas: {
        name: "ShareCanvas",
        I: ShareCanvasRequest,
        O: ShareCanvasResponse,
        kind: MethodKind.Unary
      },
      getSharedCanvas: {
        name: "GetSharedCanvas",
        I: GetSharedCanvasRequest,
        O: GetSharedCanvasResponse,
        kind: MethodKind.Unary
      },
      getPublicSharedCanvas: {
        name: "GetPublicSharedCanvas",
        I: GetPublicSharedCanvasRequest,
        O: GetPublicSharedCanvasResponse,
        kind: MethodKind.Unary
      },
      listSharedCanvases: {
        name: "ListSharedCanvases",
        I: ListSharedCanvasesRequest,
        O: ListSharedCanvasesResponse,
        kind: MethodKind.Unary
      },
      deleteSharedCanvas: {
        name: "DeleteSharedCanvas",
        I: DeleteSharedCanvasRequest,
        O: DeleteSharedCanvasResponse,
        kind: MethodKind.Unary
      },
      lookupSharedCanvasByKey: {
        name: "LookupSharedCanvasByKey",
        I: LookupSharedCanvasByKeyRequest,
        O: LookupSharedCanvasByKeyResponse,
        kind: MethodKind.Unary
      },
      listUserCanvases: {
        name: "ListUserCanvases",
        I: ListUserCanvasesRequest,
        O: ListUserCanvasesResponse,
        kind: MethodKind.Unary
      },
      getCanvasMetadata: {
        name: "GetCanvasMetadata",
        I: GetCanvasMetadataRequest,
        O: GetCanvasMetadataResponse,
        kind: MethodKind.Unary
      },
      getCanvasPayload: {
        name: "GetCanvasPayload",
        I: GetCanvasPayloadRequest,
        O: GetCanvasPayloadResponse,
        kind: MethodKind.Unary
      },
      getDocumentPayload: {
        name: "GetDocumentPayload",
        I: GetDocumentPayloadRequest,
        O: GetDocumentPayloadResponse,
        kind: MethodKind.Unary
      },
      setCanvasVisibility: {
        name: "SetCanvasVisibility",
        I: SetCanvasVisibilityRequest,
        O: SetCanvasVisibilityResponse,
        kind: MethodKind.Unary
      },
      getCanvasShareAccess: {
        name: "GetCanvasShareAccess",
        I: GetCanvasShareAccessRequest,
        O: GetCanvasShareAccessResponse,
        kind: MethodKind.Unary
      },
      updateCanvasShareAccess: {
        name: "UpdateCanvasShareAccess",
        I: UpdateCanvasShareAccessRequest,
        O: UpdateCanvasShareAccessResponse,
        kind: MethodKind.Unary
      },
      setPageAddress: {
        name: "SetPageAddress",
        I: SetPageAddressRequest,
        O: SetPageAddressResponse,
        kind: MethodKind.Unary
      },
      deleteCanvas: {
        name: "DeleteCanvas",
        I: DeleteCanvasRequest,
        O: DeleteCanvasResponse,
        kind: MethodKind.Unary
      },
      renameCanvas: {
        name: "RenameCanvas",
        I: RenameCanvasRequest,
        O: RenameCanvasResponse,
        kind: MethodKind.Unary
      },
      getTeamSharedConversationSettings: {
        name: "GetTeamSharedConversationSettings",
        I: GetTeamSharedConversationSettingsRequest,
        O: GetTeamSharedConversationSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamSharedConversationSettings: {
        name: "UpdateTeamSharedConversationSettings",
        I: UpdateTeamSharedConversationSettingsRequest,
        O: UpdateTeamSharedConversationSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamSharedCanvasSettings: {
        name: "GetTeamSharedCanvasSettings",
        I: GetTeamSharedCanvasSettingsRequest,
        O: GetTeamSharedCanvasSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamSharedCanvasSettings: {
        name: "UpdateTeamSharedCanvasSettings",
        I: UpdateTeamSharedCanvasSettingsRequest,
        O: UpdateTeamSharedCanvasSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamProjectsSettings: {
        name: "GetTeamProjectsSettings",
        I: GetTeamProjectsSettingsRequest,
        O: GetTeamProjectsSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamProjectsSettings: {
        name: "UpdateTeamProjectsSettings",
        I: UpdateTeamProjectsSettingsRequest,
        O: UpdateTeamProjectsSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamPublicProfileSettings: {
        name: "GetTeamPublicProfileSettings",
        I: GetTeamPublicProfileSettingsRequest,
        O: GetTeamPublicProfileSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamPublicProfileSettings: {
        name: "UpdateTeamPublicProfileSettings",
        I: UpdateTeamPublicProfileSettingsRequest,
        O: UpdateTeamPublicProfileSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamSandShareBotExportSettings: {
        name: "GetTeamSandShareBotExportSettings",
        I: GetTeamSandShareBotExportSettingsRequest,
        O: GetTeamSandShareBotExportSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamSandShareBotExportSettings: {
        name: "UpdateTeamSandShareBotExportSettings",
        I: UpdateTeamSandShareBotExportSettingsRequest,
        O: UpdateTeamSandShareBotExportSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGrokBotCapabilities: {
        name: "UpdateTeamGrokBotCapabilities",
        I: UpdateTeamGrokBotCapabilitiesRequest,
        O: UpdateTeamGrokBotCapabilitiesResponse,
        kind: MethodKind.Unary
      },
      getTeamSandHibernatedOwnerVmTerminationSettings: {
        name: "GetTeamSandHibernatedOwnerVmTerminationSettings",
        I: GetTeamSandHibernatedOwnerVmTerminationSettingsRequest,
        O: GetTeamSandHibernatedOwnerVmTerminationSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamSandHibernatedOwnerVmTerminationSettings: {
        name: "UpdateTeamSandHibernatedOwnerVmTerminationSettings",
        I: UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest,
        O: UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse,
        kind: MethodKind.Unary
      },
      listTeamGrokBotDefaultAgents: {
        name: "ListTeamGrokBotDefaultAgents",
        I: ListTeamGrokBotDefaultAgentsRequest,
        O: ListTeamGrokBotDefaultAgentsResponse,
        kind: MethodKind.Unary
      },
      setTeamGrokBotDefaultAudience: {
        name: "SetTeamGrokBotDefaultAudience",
        I: SetTeamGrokBotDefaultAudienceRequest,
        O: SetTeamGrokBotDefaultAudienceResponse,
        kind: MethodKind.Unary
      },
      listTeamGrokBotAgentAccess: {
        name: "ListTeamGrokBotAgentAccess",
        I: ListTeamGrokBotAgentAccessRequest,
        O: ListTeamGrokBotAgentAccessResponse,
        kind: MethodKind.Unary
      },
      setTeamGrokBotAgentAccess: {
        name: "SetTeamGrokBotAgentAccess",
        I: SetTeamGrokBotAgentAccessRequest,
        O: SetTeamGrokBotAgentAccessResponse,
        kind: MethodKind.Unary
      },
      getTeamSmartAutoSettings: {
        name: "GetTeamSmartAutoSettings",
        I: GetTeamSmartAutoSettingsRequest,
        O: GetTeamSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamSmartAutoSettings: {
        name: "UpdateTeamSmartAutoSettings",
        I: UpdateTeamSmartAutoSettingsRequest,
        O: UpdateTeamSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamPromptCachingSettings: {
        name: "GetTeamPromptCachingSettings",
        I: GetTeamPromptCachingSettingsRequest,
        O: GetTeamPromptCachingSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamPromptCachingSettings: {
        name: "UpdateTeamPromptCachingSettings",
        I: UpdateTeamPromptCachingSettingsRequest,
        O: UpdateTeamPromptCachingSettingsResponse,
        kind: MethodKind.Unary
      },
      resetTeamAgentRunModeToAutoReview: {
        name: "ResetTeamAgentRunModeToAutoReview",
        I: ResetTeamAgentRunModeToAutoReviewRequest,
        O: ResetTeamAgentRunModeToAutoReviewResponse,
        kind: MethodKind.Unary
      },
      getUserSmartAutoSettings: {
        name: "GetUserSmartAutoSettings",
        I: GetUserSmartAutoSettingsRequest,
        O: GetUserSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateUserSmartAutoSettings: {
        name: "UpdateUserSmartAutoSettings",
        I: UpdateUserSmartAutoSettingsRequest,
        O: UpdateUserSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamBackgroundAgentSettings: {
        name: "GetTeamBackgroundAgentSettings",
        I: GetTeamBackgroundAgentSettingsRequest,
        O: GetTeamBackgroundAgentSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamBackgroundAgentSettings: {
        name: "UpdateTeamBackgroundAgentSettings",
        I: UpdateTeamBackgroundAgentSettingsRequest,
        O: UpdateTeamBackgroundAgentSettingsResponse,
        kind: MethodKind.Unary
      },
      getRepoSourcePreference: {
        name: "GetRepoSourcePreference",
        I: GetRepoSourcePreferenceRequest,
        O: GetRepoSourcePreferenceResponse,
        kind: MethodKind.Unary
      },
      updateUserRepoSourcePreference: {
        name: "UpdateUserRepoSourcePreference",
        I: UpdateUserRepoSourcePreferenceRequest,
        O: UpdateUserRepoSourcePreferenceResponse,
        kind: MethodKind.Unary
      },
      updateTeamRepoSourcePreference: {
        name: "UpdateTeamRepoSourcePreference",
        I: UpdateTeamRepoSourcePreferenceRequest,
        O: UpdateTeamRepoSourcePreferenceResponse,
        kind: MethodKind.Unary
      },
      resolvePrCreationForge: {
        name: "ResolvePrCreationForge",
        I: ResolvePrCreationForgeRequest,
        O: ResolvePrCreationForgeResponse,
        kind: MethodKind.Unary
      },
      revokeTeamInviteLink: {
        name: "RevokeTeamInviteLink",
        I: RevokeTeamInviteLinkRequest,
        O: RevokeTeamInviteLinkResponse,
        kind: MethodKind.Unary
      },
      listTeamInviteLinks: {
        name: "ListTeamInviteLinks",
        I: ListTeamInviteLinksRequest,
        O: ListTeamInviteLinksResponse,
        kind: MethodKind.Unary
      },
      listTeamPendingInvites: {
        name: "ListTeamPendingInvites",
        I: ListTeamPendingInvitesRequest,
        O: ListTeamPendingInvitesResponse,
        kind: MethodKind.Unary
      },
      revokeTeamPendingInvite: {
        name: "RevokeTeamPendingInvite",
        I: RevokeTeamPendingInviteRequest,
        O: RevokeTeamPendingInviteResponse,
        kind: MethodKind.Unary
      },
      resendTeamPendingInvite: {
        name: "ResendTeamPendingInvite",
        I: ResendTeamPendingInviteRequest,
        O: ResendTeamPendingInviteResponse,
        kind: MethodKind.Unary
      },
      updateUserName: {
        name: "UpdateUserName",
        I: UpdateUserNameRequest,
        O: UpdateUserNameResponse,
        kind: MethodKind.Unary
      },
      uploadUserProfilePicture: {
        name: "UploadUserProfilePicture",
        I: UploadUserProfilePictureRequest,
        O: UploadUserProfilePictureResponse,
        kind: MethodKind.Unary
      },
      updateUserProfilePicture: {
        name: "UpdateUserProfilePicture",
        I: UpdateUserProfilePictureRequest,
        O: UpdateUserProfilePictureResponse,
        kind: MethodKind.Unary
      },
      listInvoices: {
        name: "ListInvoices",
        I: ListInvoicesRequest,
        O: ListInvoicesResponse,
        kind: MethodKind.Unary
      },
      listUnifiedInvoices: {
        name: "ListUnifiedInvoices",
        I: ListUnifiedInvoicesRequest,
        O: ListUnifiedInvoicesResponse,
        kind: MethodKind.Unary
      },
      listBlockingCheckoutInvoices: {
        name: "ListBlockingCheckoutInvoices",
        I: ListBlockingCheckoutInvoicesRequest,
        O: ListBlockingCheckoutInvoicesResponse,
        kind: MethodKind.Unary
      },
      listPayableTeamInvoices: {
        name: "ListPayableTeamInvoices",
        I: ListPayableTeamInvoicesRequest,
        O: ListPayableTeamInvoicesResponse,
        kind: MethodKind.Unary
      },
      listUnpaidUsageInvoices: {
        name: "ListUnpaidUsageInvoices",
        I: ListUnpaidUsageInvoicesRequest,
        O: ListUnpaidUsageInvoicesResponse,
        kind: MethodKind.Unary
      },
      getRemainingRefunds: {
        name: "GetRemainingRefunds",
        I: GetRemainingRefundsRequest,
        O: GetRemainingRefundsResponse,
        kind: MethodKind.Unary
      },
      getServiceAccountSpendLimit: {
        name: "GetServiceAccountSpendLimit",
        I: GetServiceAccountSpendLimitRequest,
        O: GetServiceAccountSpendLimitResponse,
        kind: MethodKind.Unary
      },
      setServiceAccountSpendLimit: {
        name: "SetServiceAccountSpendLimit",
        I: SetServiceAccountSpendLimitRequest,
        O: SetServiceAccountSpendLimitResponse,
        kind: MethodKind.Unary
      },
      setUserHardLimit: {
        name: "SetUserHardLimit",
        I: SetUserHardLimitRequest,
        O: SetUserHardLimitResponse,
        kind: MethodKind.Unary
      },
      setUserMonthlyLimit: {
        name: "SetUserMonthlyLimit",
        I: SetUserMonthlyLimitRequest,
        O: SetUserMonthlyLimitResponse,
        kind: MethodKind.Unary
      },
      toggleMarketingEmailOpt: {
        name: "ToggleMarketingEmailOpt",
        I: ToggleMarketingEmailOptRequest,
        O: ToggleMarketingEmailOptResponse,
        kind: MethodKind.Unary
      },
      getMarketingEmailOpt: {
        name: "GetMarketingEmailOpt",
        I: GetMarketingEmailOptRequest,
        O: GetMarketingEmailOptResponse,
        kind: MethodKind.Unary
      },
      getGlobalLeaderboardOptIn: {
        name: "GetGlobalLeaderboardOptIn",
        I: GetGlobalLeaderboardOptInRequest,
        O: GetGlobalLeaderboardOptInResponse,
        kind: MethodKind.Unary
      },
      setGlobalLeaderboardOptIn: {
        name: "SetGlobalLeaderboardOptIn",
        I: SetGlobalLeaderboardOptInRequest,
        O: SetGlobalLeaderboardOptInResponse,
        kind: MethodKind.Unary
      },
      createTeamApiKey: {
        name: "CreateTeamApiKey",
        I: CreateTeamApiKeyRequest,
        O: CreateTeamApiKeyResponse,
        kind: MethodKind.Unary
      },
      revokeTeamApiKey: {
        name: "RevokeTeamApiKey",
        I: RevokeTeamApiKeyRequest,
        O: RevokeTeamApiKeyResponse,
        kind: MethodKind.Unary
      },
      listTeamApiKeys: {
        name: "ListTeamApiKeys",
        I: ListTeamApiKeysRequest,
        O: ListTeamApiKeysResponse,
        kind: MethodKind.Unary
      },
      listGrokApiKeys: {
        name: "ListGrokApiKeys",
        I: ListGrokApiKeysRequest,
        O: ListGrokApiKeysResponse,
        kind: MethodKind.Unary
      },
      getPersonalGrokApiKeyTeam: {
        name: "GetPersonalGrokApiKeyTeam",
        I: GetPersonalGrokApiKeyTeamRequest,
        O: GetPersonalGrokApiKeyTeamResponse,
        kind: MethodKind.Unary
      },
      listGrokApiKeyAclOptions: {
        name: "ListGrokApiKeyAclOptions",
        I: ListGrokApiKeyAclOptionsRequest,
        O: ListGrokApiKeyAclOptionsResponse,
        kind: MethodKind.Unary
      },
      getGrokApiKeyAccess: {
        name: "GetGrokApiKeyAccess",
        I: GetGrokApiKeyAccessRequest,
        O: GetGrokApiKeyAccessResponse,
        kind: MethodKind.Unary
      },
      getGrokApiKeyPropagation: {
        name: "GetGrokApiKeyPropagation",
        I: GetGrokApiKeyPropagationRequest,
        O: GetGrokApiKeyPropagationResponse,
        kind: MethodKind.Unary
      },
      createGrokApiKey: {
        name: "CreateGrokApiKey",
        I: CreateGrokApiKeyRequest,
        O: CreateGrokApiKeyResponse,
        kind: MethodKind.Unary
      },
      deleteGrokApiKey: {
        name: "DeleteGrokApiKey",
        I: DeleteGrokApiKeyRequest,
        O: DeleteGrokApiKeyResponse,
        kind: MethodKind.Unary
      },
      updateGrokApiKey: {
        name: "UpdateGrokApiKey",
        I: UpdateGrokApiKeyRequest,
        O: UpdateGrokApiKeyResponse,
        kind: MethodKind.Unary
      },
      setGrokApiKeyAcls: {
        name: "SetGrokApiKeyAcls",
        I: SetGrokApiKeyAclsRequest,
        O: SetGrokApiKeyAclsResponse,
        kind: MethodKind.Unary
      },
      rotateGrokApiKey: {
        name: "RotateGrokApiKey",
        I: RotateGrokApiKeyRequest,
        O: RotateGrokApiKeyResponse,
        kind: MethodKind.Unary
      },
      getGrokAdminFeatureControls: {
        name: "GetGrokAdminFeatureControls",
        I: GetGrokAdminFeatureControlsRequest,
        O: GetGrokAdminFeatureControlsResponse,
        kind: MethodKind.Unary
      },
      updateGrokAdminFeatureControls: {
        name: "UpdateGrokAdminFeatureControls",
        I: UpdateGrokAdminFeatureControlsRequest,
        O: UpdateGrokAdminFeatureControlsResponse,
        kind: MethodKind.Unary
      },
      getGrokUserDataControls: {
        name: "GetGrokUserDataControls",
        I: GetGrokUserDataControlsRequest,
        O: GetGrokUserDataControlsResponse,
        kind: MethodKind.Unary
      },
      updateGrokUserDataControls: {
        name: "UpdateGrokUserDataControls",
        I: UpdateGrokUserDataControlsRequest,
        O: UpdateGrokUserDataControlsResponse,
        kind: MethodKind.Unary
      },
      getGrokAdminTeamSettings: {
        name: "GetGrokAdminTeamSettings",
        I: GetGrokAdminTeamSettingsRequest,
        O: GetGrokAdminTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      updateGrokAdminTeamSettings: {
        name: "UpdateGrokAdminTeamSettings",
        I: UpdateGrokAdminTeamSettingsRequest,
        O: UpdateGrokAdminTeamSettingsResponse,
        kind: MethodKind.Unary
      },
      getGrokAdminOrganizationControls: {
        name: "GetGrokAdminOrganizationControls",
        I: GetGrokAdminOrganizationControlsRequest,
        O: GetGrokAdminOrganizationControlsResponse,
        kind: MethodKind.Unary
      },
      updateGrokAdminOrganizationControls: {
        name: "UpdateGrokAdminOrganizationControls",
        I: UpdateGrokAdminOrganizationControlsRequest,
        O: UpdateGrokAdminOrganizationControlsResponse,
        kind: MethodKind.Unary
      },
      listGrokAdminGuardrails: {
        name: "ListGrokAdminGuardrails",
        I: ListGrokAdminGuardrailsRequest,
        O: ListGrokAdminGuardrailsResponse,
        kind: MethodKind.Unary
      },
      getGrokAdminGuardrail: {
        name: "GetGrokAdminGuardrail",
        I: GetGrokAdminGuardrailRequest,
        O: GetGrokAdminGuardrailResponse,
        kind: MethodKind.Unary
      },
      createGrokAdminGuardrail: {
        name: "CreateGrokAdminGuardrail",
        I: CreateGrokAdminGuardrailRequest,
        O: CreateGrokAdminGuardrailResponse,
        kind: MethodKind.Unary
      },
      updateGrokAdminGuardrail: {
        name: "UpdateGrokAdminGuardrail",
        I: UpdateGrokAdminGuardrailRequest,
        O: UpdateGrokAdminGuardrailResponse,
        kind: MethodKind.Unary
      },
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
      }