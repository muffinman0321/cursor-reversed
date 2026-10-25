deleteTeamRepo: {
        name: "DeleteTeamRepo",
        I: DeleteTeamRepoRequest,
        O: DeleteTeamRepoResponse,
        kind: MethodKind.Unary
      },
      addRepoPattern: {
        name: "AddRepoPattern",
        I: AddRepoPatternRequest,
        O: AddRepoPatternResponse,
        kind: MethodKind.Unary
      },
      removeRepoPattern: {
        name: "RemoveRepoPattern",
        I: RemoveRepoPatternRequest,
        O: RemoveRepoPatternResponse,
        kind: MethodKind.Unary
      },
      setTeamRepoType: {
        name: "SetTeamRepoType",
        I: SetTeamRepoTypeRequest,
        O: SetTeamRepoTypeResponse,
        kind: MethodKind.Unary
      },
      getTeamAdminSettings: {
        name: "GetTeamAdminSettings",
        I: GetTeamAdminSettingsRequest,
        O: GetTeamAdminSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamAdminSettingsOrEmptyIfNotInTeam: {
        name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
        I: GetTeamAdminSettingsRequest,
        O: GetTeamAdminSettingsResponse,
        kind: MethodKind.Unary
      },
      getBaseTeamAdminSettings: {
        name: "GetBaseTeamAdminSettings",
        I: GetBaseTeamAdminSettingsRequest,
        O: GetTeamAdminSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamOriginDisabled: {
        name: "GetTeamOriginDisabled",
        I: GetTeamOriginDisabledRequest,
        O: GetTeamOriginDisabledResponse,
        kind: MethodKind.Unary
      },
      updateTeamAdminSettings: {
        name: "UpdateTeamAdminSettings",
        I: UpdateTeamAdminSettingsRequest,
        O: UpdateTeamAdminSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamCustomerTelemetryDestinations: {
        name: "GetTeamCustomerTelemetryDestinations",
        I: GetTeamCustomerTelemetryDestinationsRequest,
        O: GetTeamCustomerTelemetryDestinationsResponse,
        kind: MethodKind.Unary
      },
      createTeamCustomerTelemetryDestination: {
        name: "CreateTeamCustomerTelemetryDestination",
        I: CreateTeamCustomerTelemetryDestinationRequest,
        O: CreateTeamCustomerTelemetryDestinationResponse,
        kind: MethodKind.Unary
      },
      updateTeamCustomerTelemetryDestination: {
        name: "UpdateTeamCustomerTelemetryDestination",
        I: UpdateTeamCustomerTelemetryDestinationRequest,
        O: UpdateTeamCustomerTelemetryDestinationResponse,
        kind: MethodKind.Unary
      },
      deleteTeamCustomerTelemetryDestination: {
        name: "DeleteTeamCustomerTelemetryDestination",
        I: DeleteTeamCustomerTelemetryDestinationRequest,
        O: DeleteTeamCustomerTelemetryDestinationResponse,
        kind: MethodKind.Unary
      },
      testTeamCustomerTelemetryDestinationConnection: {
        name: "TestTeamCustomerTelemetryDestinationConnection",
        I: TestTeamCustomerTelemetryDestinationConnectionRequest,
        O: TestTeamCustomerTelemetryDestinationConnectionResponse,
        kind: MethodKind.Unary
      },
      getTeamCustomerTelemetryDestinationHealth: {
        name: "GetTeamCustomerTelemetryDestinationHealth",
        I: GetTeamCustomerTelemetryDestinationHealthRequest,
        O: GetTeamCustomerTelemetryDestinationHealthResponse,
        kind: MethodKind.Unary
      },
      getTeamCustomerTelemetryContentExportOptIn: {
        name: "GetTeamCustomerTelemetryContentExportOptIn",
        I: GetTeamCustomerTelemetryContentExportOptInRequest,
        O: GetTeamCustomerTelemetryContentExportOptInResponse,
        kind: MethodKind.Unary
      },
      updateTeamCustomerTelemetryContentExportOptIn: {
        name: "UpdateTeamCustomerTelemetryContentExportOptIn",
        I: UpdateTeamCustomerTelemetryContentExportOptInRequest,
        O: UpdateTeamCustomerTelemetryContentExportOptInResponse,
        kind: MethodKind.Unary
      },
      getTeamInferenceHookConfig: {
        name: "GetTeamInferenceHookConfig",
        I: GetTeamInferenceHookConfigRequest,
        O: GetTeamInferenceHookConfigResponse,
        kind: MethodKind.Unary
      },
      updateTeamInferenceHookConfig: {
        name: "UpdateTeamInferenceHookConfig",
        I: UpdateTeamInferenceHookConfigRequest,
        O: UpdateTeamInferenceHookConfigResponse,
        kind: MethodKind.Unary
      },
      rotateTeamInferenceHookSigningSecret: {
        name: "RotateTeamInferenceHookSigningSecret",
        I: RotateTeamInferenceHookSigningSecretRequest,
        O: RotateTeamInferenceHookSigningSecretResponse,
        kind: MethodKind.Unary
      },
      getTeamInferenceHookHealth: {
        name: "GetTeamInferenceHookHealth",
        I: GetTeamInferenceHookHealthRequest,
        O: GetTeamInferenceHookHealthResponse,
        kind: MethodKind.Unary
      },
      resetTeamInferenceHookBreaker: {
        name: "ResetTeamInferenceHookBreaker",
        I: ResetTeamInferenceHookBreakerRequest,
        O: ResetTeamInferenceHookBreakerResponse,
        kind: MethodKind.Unary
      },
      getTeamLlmGatewayCredentialStatus: {
        name: "GetTeamLlmGatewayCredentialStatus",
        I: GetTeamLlmGatewayCredentialStatusRequest,
        O: GetTeamLlmGatewayCredentialStatusResponse,
        kind: MethodKind.Unary
      },
      setTeamLlmGatewayCredential: {
        name: "SetTeamLlmGatewayCredential",
        I: SetTeamLlmGatewayCredentialRequest,
        O: SetTeamLlmGatewayCredentialResponse,
        kind: MethodKind.Unary
      },
      replaceTeamLlmGatewayCredential: {
        name: "ReplaceTeamLlmGatewayCredential",
        I: ReplaceTeamLlmGatewayCredentialRequest,
        O: ReplaceTeamLlmGatewayCredentialResponse,
        kind: MethodKind.Unary
      },
      clearTeamLlmGatewayCredential: {
        name: "ClearTeamLlmGatewayCredential",
        I: ClearTeamLlmGatewayCredentialRequest,
        O: ClearTeamLlmGatewayCredentialResponse,
        kind: MethodKind.Unary
      },
      updateTeamLlmGatewayModelDiscovery: {
        name: "UpdateTeamLlmGatewayModelDiscovery",
        I: UpdateTeamLlmGatewayModelDiscoveryRequest,
        O: UpdateTeamLlmGatewayModelDiscoveryResponse,
        kind: MethodKind.Unary
      },
      updateTeamLlmGatewayProviderEndpoints: {
        name: "UpdateTeamLlmGatewayProviderEndpoints",
        I: UpdateTeamLlmGatewayProviderEndpointsRequest,
        O: UpdateTeamLlmGatewayProviderEndpointsResponse,
        kind: MethodKind.Unary
      },
      setTeamNoZdrModelConsent: {
        name: "SetTeamNoZdrModelConsent",
        I: SetTeamNoZdrModelConsentRequest,
        O: SetTeamNoZdrModelConsentResponse,
        kind: MethodKind.Unary
      },
      setOrganizationNoZdrModelConsent: {
        name: "SetOrganizationNoZdrModelConsent",
        I: SetOrganizationNoZdrModelConsentRequest,
        O: SetOrganizationNoZdrModelConsentResponse,
        kind: MethodKind.Unary
      },
      getOrganizationPrivateInferencePolicy: {
        name: "GetOrganizationPrivateInferencePolicy",
        I: GetOrganizationPrivateInferencePolicyRequest,
        O: GetOrganizationPrivateInferencePolicyResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationPrivateInferencePolicy: {
        name: "UpdateOrganizationPrivateInferencePolicy",
        I: UpdateOrganizationPrivateInferencePolicyRequest,
        O: UpdateOrganizationPrivateInferencePolicyResponse,
        kind: MethodKind.Unary
      },
      getTeamPrivateInferencePolicy: {
        name: "GetTeamPrivateInferencePolicy",
        I: GetTeamPrivateInferencePolicyRequest,
        O: GetTeamPrivateInferencePolicyResponse,
        kind: MethodKind.Unary
      },
      updateTeamPrivateInferencePolicy: {
        name: "UpdateTeamPrivateInferencePolicy",
        I: UpdateTeamPrivateInferencePolicyRequest,
        O: UpdateTeamPrivateInferencePolicyResponse,
        kind: MethodKind.Unary
      },
      getOrganizationOnDemandSpendDisabled: {
        name: "GetOrganizationOnDemandSpendDisabled",
        I: GetOrganizationOnDemandSpendDisabledRequest,
        O: GetOrganizationOnDemandSpendDisabledResponse,
        kind: MethodKind.Unary
      },
      setOrganizationOnDemandSpendDisabled: {
        name: "SetOrganizationOnDemandSpendDisabled",
        I: SetOrganizationOnDemandSpendDisabledRequest,
        O: SetOrganizationOnDemandSpendDisabledResponse,
        kind: MethodKind.Unary
      },
      getOrganizationCreditRequestButtonHidden: {
        name: "GetOrganizationCreditRequestButtonHidden",
        I: GetOrganizationCreditRequestButtonHiddenRequest,
        O: GetOrganizationCreditRequestButtonHiddenResponse,
        kind: MethodKind.Unary
      },
      setOrganizationCreditRequestButtonHidden: {
        name: "SetOrganizationCreditRequestButtonHidden",
        I: SetOrganizationCreditRequestButtonHiddenRequest,
        O: SetOrganizationCreditRequestButtonHiddenResponse,
        kind: MethodKind.Unary
      },
      getOrganizationSsoJitAutoEnrollment: {
        name: "GetOrganizationSsoJitAutoEnrollment",
        I: GetOrganizationSsoJitAutoEnrollmentRequest,
        O: GetOrganizationSsoJitAutoEnrollmentResponse,
        kind: MethodKind.Unary
      },
      setOrganizationSsoJitAutoEnrollment: {
        name: "SetOrganizationSsoJitAutoEnrollment",
        I: SetOrganizationSsoJitAutoEnrollmentRequest,
        O: SetOrganizationSsoJitAutoEnrollmentResponse,
        kind: MethodKind.Unary
      },
      getTeamSsoJitAutoEnrollment: {
        name: "GetTeamSsoJitAutoEnrollment",
        I: GetTeamSsoJitAutoEnrollmentRequest,
        O: GetTeamSsoJitAutoEnrollmentResponse,
        kind: MethodKind.Unary
      },
      setTeamSsoJitAutoEnrollment: {
        name: "SetTeamSsoJitAutoEnrollment",
        I: SetTeamSsoJitAutoEnrollmentRequest,
        O: SetTeamSsoJitAutoEnrollmentResponse,
        kind: MethodKind.Unary
      },
      getOrganizationRemoteControlSettings: {
        name: "GetOrganizationRemoteControlSettings",
        I: GetOrganizationRemoteControlSettingsRequest,
        O: GetOrganizationRemoteControlSettingsResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationRemoteControlSettings: {
        name: "UpdateOrganizationRemoteControlSettings",
        I: UpdateOrganizationRemoteControlSettingsRequest,
        O: UpdateOrganizationRemoteControlSettingsResponse,
        kind: MethodKind.Unary
      },
      setUserNoZdrModelConsent: {
        name: "SetUserNoZdrModelConsent",
        I: SetUserNoZdrModelConsentRequest,
        O: SetUserNoZdrModelConsentResponse,
        kind: MethodKind.Unary
      },
      setTeamMemberNoZdrModelConsent: {
        name: "SetTeamMemberNoZdrModelConsent",
        I: SetTeamMemberNoZdrModelConsentRequest,
        O: SetTeamMemberNoZdrModelConsentResponse,
        kind: MethodKind.Unary
      },
      getNoZdrModelConsentStatus: {
        name: "GetNoZdrModelConsentStatus",
        I: GetNoZdrModelConsentStatusRequest,
        O: GetNoZdrModelConsentStatusResponse,
        kind: MethodKind.Unary
      },
      updateTeamInviteLinkTTLSetting: {
        name: "UpdateTeamInviteLinkTTLSetting",
        I: UpdateTeamInviteLinkTTLSettingRequest,
        O: UpdateTeamInviteLinkTTLSettingResponse,
        kind: MethodKind.Unary
      },
      updateTeamMemberInviteSetting: {
        name: "UpdateTeamMemberInviteSetting",
        I: UpdateTeamMemberInviteSettingRequest,
        O: UpdateTeamMemberInviteSettingResponse,
        kind: MethodKind.Unary
      },
      updateTeamDefaultMemberBillingTier: {
        name: "UpdateTeamDefaultMemberBillingTier",
        I: UpdateTeamDefaultMemberBillingTierRequest,
        O: UpdateTeamDefaultMemberBillingTierResponse,
        kind: MethodKind.Unary
      },
      updateTeamSandOnboardingCompleted: {
        name: "UpdateTeamSandOnboardingCompleted",
        I: UpdateTeamSandOnboardingCompletedRequest,
        O: UpdateTeamSandOnboardingCompletedResponse,
        kind: MethodKind.Unary
      },
      updateTeamSandSetupChecklistItem: {
        name: "UpdateTeamSandSetupChecklistItem",
        I: UpdateTeamSandSetupChecklistItemRequest,
        O: UpdateTeamSandSetupChecklistItemResponse,
        kind: MethodKind.Unary
      },
      markTeamSandOnboardingSeen: {
        name: "MarkTeamSandOnboardingSeen",
        I: MarkTeamSandOnboardingSeenRequest,
        O: MarkTeamSandOnboardingSeenResponse,
        kind: MethodKind.Unary
      },
      getTeamGrokBotEligibleUserIds: {
        name: "GetTeamGrokBotEligibleUserIds",
        I: GetTeamGrokBotEligibleUserIdsRequest,
        O: GetTeamGrokBotEligibleUserIdsResponse,
        kind: MethodKind.Unary
      },
      sendTeamSandOnboardingInvites: {
        name: "SendTeamSandOnboardingInvites",
        I: SendTeamSandOnboardingInvitesRequest,
        O: SendTeamSandOnboardingInvitesResponse,
        kind: MethodKind.Unary
      },
      getProtectedGitScopes: {
        name: "GetProtectedGitScopes",
        I: GetProtectedGitScopesRequest,
        O: GetProtectedGitScopesResponse,
        kind: MethodKind.Unary
      },
      createProtectedGitScope: {
        name: "CreateProtectedGitScope",
        I: CreateProtectedGitScopeRequest,
        O: CreateProtectedGitScopeResponse,
        kind: MethodKind.Unary
      },
      deleteProtectedGitScope: {
        name: "DeleteProtectedGitScope",
        I: DeleteProtectedGitScopeRequest,
        O: DeleteProtectedGitScopeResponse,
        kind: MethodKind.Unary
      },
      createTeamFreeTrialCode: {
        name: "CreateTeamFreeTrialCode",
        I: CreateTeamFreeTrialCodeRequest,
        O: CreateTeamFreeTrialCodeResponse,
        kind: MethodKind.Unary
      },
      createTeamFreeTrialCodeInternal: {
        name: "CreateTeamFreeTrialCodeInternal",
        I: CreateTeamFreeTrialCodeRequest,
        O: CreateTeamFreeTrialCodeResponse,
        kind: MethodKind.Unary
      },
      setTrialSpendLimitOverrideInternal: {
        name: "SetTrialSpendLimitOverrideInternal",
        I: SetTrialSpendLimitOverrideInternalRequest,
        O: SetTrialSpendLimitOverrideInternalResponse,
        kind: MethodKind.Unary
      },
      getTrialSpendLimitInternal: {
        name: "GetTrialSpendLimitInternal",
        I: GetTrialSpendLimitInternalRequest,
        O: GetTrialSpendLimitInternalResponse,
        kind: MethodKind.Unary
      },
      getOrganizationEnterpriseTrialExtendContextInternal: {
        name: "GetOrganizationEnterpriseTrialExtendContextInternal",
        I: GetOrganizationEnterpriseTrialExtendContextInternalRequest,
        O: GetOrganizationEnterpriseTrialExtendContextInternalResponse,
        kind: MethodKind.Unary
      },
      applyOrganizationEnterpriseTrialEndInternal: {
        name: "ApplyOrganizationEnterpriseTrialEndInternal",
        I: ApplyOrganizationEnterpriseTrialEndInternalRequest,
        O: ApplyOrganizationEnterpriseTrialEndInternalResponse,
        kind: MethodKind.Unary
      },
      getXaiUserUsageSnapshot: {
        name: "GetXaiUserUsageSnapshot",
        I: GetXaiUserUsageSnapshotRequest,
        O: GetXaiUserUsageSnapshotResponse,
        kind: MethodKind.Unary
      },
      getXaiUserPrepaidBilling: {
        name: "GetXaiUserPrepaidBilling",
        I: GetUserPrepaidBillingRequest,
        O: GetUserPrepaidBillingResponse,
        kind: MethodKind.Unary
      },
      setXaiUserPrepaidAutoTopUp: {
        name: "SetXaiUserPrepaidAutoTopUp",
        I: SetUserPrepaidAutoTopUpRequest,
        O: SetUserPrepaidAutoTopUpResponse,
        kind: MethodKind.Unary
      },
      getXaiCommerceBearerToken: {
        name: "GetXaiCommerceBearerToken",
        I: GetXaiCommerceBearerTokenRequest,
        O: GetXaiCommerceBearerTokenResponse,
        kind: MethodKind.Unary
      },
      getTeamOffboardingConfigInternal: {
        name: "GetTeamOffboardingConfigInternal",
        I: GetTeamOffboardingConfigInternalRequest,
        O: GetTeamOffboardingConfigInternalResponse,
        kind: MethodKind.Unary
      },
      updateTeamOffboardingConfigInternal: {
        name: "UpdateTeamOffboardingConfigInternal",
        I: UpdateTeamOffboardingConfigInternalRequest,
        O: UpdateTeamOffboardingConfigInternalResponse,
        kind: MethodKind.Unary
      },
      createTeamCreditGrantInternal: {
        name: "CreateTeamCreditGrantInternal",
        I: CreateTeamCreditGrantInternalRequest,
        O: CreateTeamCreditGrantInternalResponse,
        kind: MethodKind.Unary
      },
      listTeamCreditGrantsInternal: {
        name: "ListTeamCreditGrantsInternal",
        I: ListTeamCreditGrantsInternalRequest,
        O: ListTeamCreditGrantsInternalResponse,
        kind: MethodKind.Unary
      },
      createTeamsTrialV2ReferralCode: {
        name: "CreateTeamsTrialV2ReferralCode",
        I: CreateTeamsTrialV2ReferralCodeRequest,
        O: CreateTeamsTrialV2ReferralCodeResponse,
        kind: MethodKind.Unary
      },
      getTeamAnalytics: {
        name: "GetTeamAnalytics",
        I: GetTeamAnalyticsRequest,
        O: GetTeamAnalyticsResponse,
        kind: MethodKind.Unary
      },
      getUserAnalytics: {
        name: "GetUserAnalytics",
        I: GetUserAnalyticsRequest,
        O: GetUserAnalyticsResponse,
        kind: MethodKind.Unary
      },
      getTeamRawData: {
        name: "GetTeamRawData",
        I: GetTeamRawDataRequest,
        O: GetTeamRawDataResponse,
        kind: MethodKind.Unary
      },
      getClientUsageData: {
        name: "GetClientUsageData",
        I: GetClientUsageDataRequest,
        O: GetClientUsageDataResponse,
        kind: MethodKind.Unary
      },
      getCurrentPeriodUsage: {
        name: "GetCurrentPeriodUsage",
        I: GetCurrentPeriodUsageRequest,
        O: GetCurrentPeriodUsageResponse,
        kind: MethodKind.Unary
      },
      useSandBankedReset: {
        name: "UseSandBankedReset",
        I: UseSandBankedResetRequest,
        O: UseSandBankedResetResponse,
        kind: MethodKind.Unary
      },
      listSandBankedResets: {
        name: "ListSandBankedResets",
        I: ListSandBankedResetsRequest,
        O: ListSandBankedResetsResponse,
        kind: MethodKind.Unary
      },
      getSandUsageStatus: {
        name: "GetSandUsageStatus",
        I: GetSandUsageStatusRequest,
        O: GetSandUsageStatusResponse,
        kind: MethodKind.Unary
      },
      startSandTrial: {
        name: "StartSandTrial",
        I: StartSandTrialRequest,
        O: StartSandTrialResponse,
        kind: MethodKind.Unary
      },
      claimSandTrialWithDeviceAttestation: {
        name: "ClaimSandTrialWithDeviceAttestation",
        I: ClaimSandTrialWithDeviceAttestationRequest,
        O: ClaimSandTrialWithDeviceAttestationResponse,
        kind: MethodKind.Unary
      },
      resetSandTrialDeviceAttestation: {
        name: "ResetSandTrialDeviceAttestation",
        I: ResetSandTrialDeviceAttestationRequest,
        O: ResetSandTrialDeviceAttestationResponse,
        kind: MethodKind.Unary
      },
      isEligibleForSandTrial: {
        name: "IsEligibleForSandTrial",
        I: IsEligibleForSandTrialRequest,
        O: IsEligibleForSandTrialResponse,
        kind: MethodKind.Unary
      },
      getSandTrialClaimStatus: {
        name: "GetSandTrialClaimStatus",
        I: GetSandTrialClaimStatusRequest,
        O: GetSandTrialClaimStatusResponse,
        kind: MethodKind.Unary
      },
      cancelSandTrial: {
        name: "CancelSandTrial",
        I: CancelSandTrialRequest,
        O: CancelSandTrialResponse,
        kind: MethodKind.Unary
      },
      getSandAccessStatus: {
        name: "GetSandAccessStatus",
        I: GetSandAccessStatusRequest,
        O: GetSandAccessStatusResponse,
        kind: MethodKind.Unary
      },
      getSandMarketingIdentity: {
        name: "GetSandMarketingIdentity",
        I: GetSandMarketingIdentityRequest,
        O: GetSandMarketingIdentityResponse,
        kind: MethodKind.Unary
      },
      registerSandMachine: {
        name: "RegisterSandMachine",
        I: RegisterSandMachineRequest,
        O: RegisterSandMachineResponse,
        kind: MethodKind.Unary
      },
      listSandMachines: {
        name: "ListSandMachines",
        I: ListSandMachinesRequest,
        O: ListSandMachinesResponse,
        kind: MethodKind.Unary
      },
      updateSandMachineLabel: {
        name: "UpdateSandMachineLabel",
        I: UpdateSandMachineLabelRequest,
        O: UpdateSandMachineLabelResponse,
        kind: MethodKind.Unary
      },
      updateSandMachineLocalToolPermission: {
        name: "UpdateSandMachineLocalToolPermission",
        I: UpdateSandMachineLocalToolPermissionRequest,
        O: UpdateSandMachineLocalToolPermissionResponse,
        kind: MethodKind.Unary
      },
      getSandMachineMessagesEnabled: {
        name: "GetSandMachineMessagesEnabled",
        I: GetSandMachineMessagesEnabledRequest,
        O: GetSandMachineMessagesEnabledResponse,
        kind: MethodKind.Unary
      },
      updateSandMachineMessagesEnabled: {
        name: "UpdateSandMachineMessagesEnabled",
        I: UpdateSandMachineMessagesEnabledRequest,
        O: UpdateSandMachineMessagesEnabledResponse,
        kind: MethodKind.Unary
      },
      removeSandMachine: {
        name: "RemoveSandMachine",
        I: RemoveSandMachineRequest,
        O: RemoveSandMachineResponse,
        kind: MethodKind.Unary
      },
      requestSandTeamAccess: {
        name: "RequestSandTeamAccess",
        I: RequestSandTeamAccessRequest,
        O: RequestSandTeamAccessResponse,
        kind: MethodKind.Unary
      },
      listPendingUserAccessRequests: {
        name: "ListPendingUserAccessRequests",
        I: ListPendingUserAccessRequestsRequest,
        O: ListPendingUserAccessRequestsResponse,
        kind: MethodKind.Unary
      },
      getUsageSignalsProjectionSnapshot: {
        name: "GetUsageSignalsProjectionSnapshot",
        I: GetProjectionSnapshotRequest,
        O: GetProjectionSnapshotResponse,
        kind: MethodKind.Unary
      },
      getPlanInfo: {
        name: "GetPlanInfo",
        I: GetPlanInfoRequest,
        O: GetPlanInfoResponse,
        kind: MethodKind.Unary
      },
      verifyAppleTransaction: {
        name: "VerifyAppleTransaction",
        I: VerifyAppleTransactionRequest,
        O: VerifyAppleTransactionResponse,
        kind: MethodKind.Unary
      },
      verifyGooglePlayPurchase: {
        name: "VerifyGooglePlayPurchase",
        I: VerifyGooglePlayPurchaseRequest,
        O: VerifyGooglePlayPurchaseResponse,
        kind: MethodKind.Unary
      },
      getGooglePlayBillingAccountId: {
        name: "GetGooglePlayBillingAccountId",
        I: GetGooglePlayBillingAccountIdRequest,
        O: GetGooglePlayBillingAccountIdResponse,
        kind: MethodKind.Unary
      },
      inventoryGooglePlayPurchaseTokens: {
        name: "InventoryGooglePlayPurchaseTokens",
        I: InventoryGooglePlayPurchaseTokensRequest,
        O: InventoryGooglePlayPurchaseTokensResponse,
        kind: MethodKind.Unary
      },
      restoreCommerceStorePurchases: {
        name: "RestoreCommerceStorePurchases",
        I: RestoreCommerceStorePurchasesRequest,
        O: RestoreCommerceStorePurchasesResponse,
        kind: MethodKind.Unary
      },
      inspectGooglePlaySubscriptionInternal: {
        name: "InspectGooglePlaySubscriptionInternal",
        I: InspectGooglePlaySubscriptionInternalRequest,
        O: InspectGooglePlaySubscriptionInternalResponse,
        kind: MethodKind.Unary
      },
      inspectGooglePlayTransactionsInternal: {
        name: "InspectGooglePlayTransactionsInternal",
        I: InspectGooglePlayTransactionsInternalRequest,
        O: InspectGooglePlayTransactionsInternalResponse,
        kind: MethodKind.Unary
      },
      getCursorReviewEntitlement: {
        name: "GetCursorReviewEntitlement",
        I: GetCursorReviewEntitlementRequest,
        O: GetCursorReviewEntitlementResponse,
        kind: MethodKind.Unary
      },
      searchOriginReviewPeople: {
        name: "SearchOriginReviewPeople",
        I: SearchOriginReviewPeopleRequest,
        O: SearchOriginReviewPeopleResponse,
        kind: MethodKind.Unary
      },
      getOriginReviewPreferences: {
        name: "GetOriginReviewPreferences",
        I: GetOriginReviewPreferencesRequest,
        O: GetOriginReviewPreferencesResponse,
        kind: MethodKind.Unary
      },
      setOriginReviewPreferences: {
        name: "SetOriginReviewPreferences",
        I: SetOriginReviewPreferencesRequest,
        O: SetOriginReviewPreferencesResponse,
        kind: MethodKind.Unary
      },
      listRepoLearnedRules: {
        name: "ListRepoLearnedRules",
        I: ListRepoLearnedRulesRequest,
        O: ListRepoLearnedRulesResponse,
        kind: MethodKind.Unary
      },
      removeRepoLearnedRule: {
        name: "RemoveRepoLearnedRule",
        I: RemoveRepoLearnedRuleRequest,
        O: RemoveRepoLearnedRuleResponse,
        kind: MethodKind.Unary
      },
      getUsageLimitPolicyStatus: {
        name: "GetUsageLimitPolicyStatus",
        I: GetUsageLimitPolicyStatusRequest,
        O: GetUsageLimitPolicyStatusResponse,
        kind: MethodKind.Unary
      },
      getUsageLimitStatusAndActiveGrants: {
        name: "GetUsageLimitStatusAndActiveGrants",
        I: GetUsageLimitStatusAndActiveGrantsRequest,
        O: GetUsageLimitStatusAndActiveGrantsResponse,
        kind: MethodKind.Unary
      },
      getCreditGrantsBalance: {
        name: "GetCreditGrantsBalance",
        I: GetCreditGrantsBalanceRequest,
        O: GetCreditGrantsBalanceResponse,
        kind: MethodKind.Unary
      },
      getClientVisibleCreditGrants: {
        name: "GetClientVisibleCreditGrants",
        I: GetClientVisibleCreditGrantsRequest,
        O: GetClientVisibleCreditGrantsResponse,
        kind: MethodKind.Unary
      },
      getAdvancedAnalyticsEnabled: {
        name: "GetAdvancedAnalyticsEnabled",
        I: GetAdvancedAnalyticsEnabledRequest,
        O: GetAdvancedAnalyticsEnabledResponse,
        kind: MethodKind.Unary
      },
      getTokenUsage: {
        name: "GetTokenUsage",
        I: GetTokenUsageRequest,
        O: GetTokenUsageResponse,
        kind: MethodKind.Unary
      },
      validateBedrockIamRole: {
        name: "ValidateBedrockIamRole",
        I: ValidateBedrockIamRoleRequest,
        O: ValidateBedrockIamRoleResponse,
        kind: MethodKind.Unary
      },
      getTeamSpend: {
        name: "GetTeamSpend",
        I: GetTeamSpendRequest,
        O: GetTeamSpendResponse,
        kind: MethodKind.Unary
      },
      getTeamSeatUpgradeRecommendations: {
        name: "GetTeamSeatUpgradeRecommendations",
        I: GetTeamSeatUpgradeRecommendationsRequest,
        O: GetTeamSeatUpgradeRecommendationsResponse,
        kind: MethodKind.Unary
      },
      getPendingSeatTierUpgradeRequests: {
        name: "GetPendingSeatTierUpgradeRequests",
        I: GetPendingSeatTierUpgradeRequestsRequest,
        O: GetPendingSeatTierUpgradeRequestsResponse,
        kind: MethodKind.Unary
      },
      getTeamSeatCapacity: {
        name: "GetTeamSeatCapacity",
        I: GetTeamSeatCapacityRequest,
        O: GetTeamSeatCapacityResponse,
        kind: MethodKind.Unary
      },
      startMergedTeamSeatChange: {
        name: "StartMergedTeamSeatChange",
        I: StartMergedTeamSeatChangeRequest,
        O: StartMergedTeamSeatChangeResponse,
        kind: MethodKind.Unary
      },
      changeMergedTeamSeat: {
        name: "ChangeMergedTeamSeat",
        I: ChangeMergedTeamSeatRequest,
        O: ChangeMergedTeamSeatResponse,
        kind: MethodKind.Unary
      },
      getMergedTeamSeatChanges: {
        name: "GetMergedTeamSeatChanges",
        I: GetMergedTeamSeatChangesRequest,
        O: GetMergedTeamSeatChangesResponse,
        kind: MethodKind.Unary
      },
      getXaiTeamPlanManagement: {
        name: "GetXaiTeamPlanManagement",
        I: GetXaiTeamPlanManagementRequest,
        O: GetXaiTeamPlanManagementResponse,
        kind: MethodKind.Unary
      },
      changeXaiTeamPlan: {
        name: "ChangeXaiTeamPlan",
        I: ChangeXaiTeamPlanRequest,
        O: ChangeXaiTeamPlanResponse,
        kind: MethodKind.Unary
      },
      getCurrentBillingCycle: {
        name: "GetCurrentBillingCycle",
        I: GetCurrentBillingCycleRequest,
        O: GetCurrentBillingCycleResponse,
        kind: MethodKind.Unary
      },
      getMonthlyBillingCycle: {
        name: "GetMonthlyBillingCycle",
        I: GetMonthlyBillingCycleRequest,
        O: GetMonthlyBillingCycleResponse,
        kind: MethodKind.Unary
      },
      getBugbotSettings: {
        name: "GetBugbotSettings",
        I: GetBugbotSettingsRequest,
        O: GetBugbotSettingsResponse,
        kind: MethodKind.Unary
      },
      getBugbotAnalyticsV2: {
        name: "GetBugbotAnalyticsV2",
        I: GetBugbotAnalyticsV2Request,
        O: GetBugbotAnalyticsV2Response,
        kind: MethodKind.Unary
      },
      getBugBotPRAnalytics: {
        name: "GetBugBotPRAnalytics",
        I: GetBugBotPRAnalyticsRequest,
        O: GetBugBotPRAnalyticsResponse,
        kind: MethodKind.Unary
      },
      getGithubInstallations: {
        name: "GetGithubInstallations",
        I: GetGithubInstallationsRequest,
        O: GetGithubInstallationsResponse,
        kind: MethodKind.Unary
      },
      getGithubInstallationTenantGrants: {
        name: "GetGithubInstallationTenantGrants",
        I: GetGithubInstallationTenantGrantsRequest,
        O: GetGithubInstallationTenantGrantsResponse,
        kind: MethodKind.Unary
      },
      grantGithubInstallationTenant: {
        name: "GrantGithubInstallationTenant",
        I: GrantGithubInstallationTenantRequest,
        O: GrantGithubInstallationTenantResponse,
        kind: MethodKind.Unary
      },
      revokeGithubInstallationTenant: {
        name: "RevokeGithubInstallationTenant",
        I: RevokeGithubInstallationTenantRequest,
        O: RevokeGithubInstallationTenantResponse,
        kind: MethodKind.Unary
      },
      getBugbotSuggestedRepos: {
        name: "GetBugbotSuggestedRepos",
        I: GetBugbotSuggestedReposRequest,
        O: GetBugbotSuggestedReposResponse,
        kind: MethodKind.Unary
      },
      getScmConnectionStatus: {
        name: "GetScmConnectionStatus",
        I: GetScmConnectionStatusRequest,
        O: GetScmConnectionStatusResponse,
        kind: MethodKind.Unary
      },
      getGithubRepoAccessStatus: {
        name: "GetGithubRepoAccessStatus",
        I: GetGithubRepoAccessStatusRequest,
        O: GetGithubRepoAccessStatusResponse,
        kind: MethodKind.Unary
      },
      getScmConnectionStatuses: {
        name: "GetScmConnectionStatuses",
        I: GetScmConnectionStatusesRequest,
        O: GetScmConnectionStatusesResponse,
        kind: MethodKind.Unary
      },
      getInstallationRepos: {
        name: "GetInstallationRepos",
        I: GetInstallationReposRequest,
        O: GetInstallationReposResponse,
        kind: MethodKind.Unary
      },
      fetchAllInstallationRepos: {
        name: "FetchAllInstallationRepos",
        I: FetchAllInstallationReposRequest,
        O: FetchAllInstallationReposResponse,
        kind: MethodKind.Unary
      },
      getInstallationGithubUsers: {
        name: "GetInstallationGithubUsers",
        I: GetInstallationGithubUsersRequest,
        O: GetInstallationGithubUsersResponse,
        kind: MethodKind.Unary
      },
      getUserAdminOrganizations: {
        name: "GetUserAdminOrganizations",
        I: GetUserAdminOrganizationsRequest,
        O: GetUserAdminOrganizationsResponse,
        kind: MethodKind.Unary
      },
      getTeamGithubUsers: {
        name: "GetTeamGithubUsers",
        I: GetTeamGithubUsersRequest,
        O: GetTeamGithubUsersResponse,
        kind: MethodKind.Unary
      },
      addGithubUsersToTeam: {
        name: "AddGithubUsersToTeam",
        I: AddGithubUsersToTeamRequest,
        O: AddGithubUsersToTeamResponse,
        kind: MethodKind.Unary
      },
      resolveGithubIdentities: {
        name: "ResolveGithubIdentities",
        I: ResolveGithubIdentitiesRequest,
        O: ResolveGithubIdentitiesResponse,
        kind: MethodKind.Unary
      },
      getUserPullRequests: {
        name: "GetUserPullRequests",
        I: GetUserPullRequestsRequest,
        O: GetUserPullRequestsResponse,
        kind: MethodKind.Unary
      },
      getUserReviewRequests: {
        name: "GetUserReviewRequests",
        I: GetUserReviewRequestsRequest,
        O: GetUserReviewRequestsResponse,
        kind: MethodKind.Unary
      },
      getPullRequestForBranch: {
        name: "GetPullRequestForBranch",
        I: GetPullRequestForBranchRequest,
        O: GetPullRequestForBranchResponse,
        kind: MethodKind.Unary
      },
      updateGithubRepoSettings: {
        name: "UpdateGithubRepoSettings",
        I: UpdateGithubRepoSettingsRequest,
        O: UpdateGithubRepoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateGithubInstallationSettings: {
        name: "UpdateGithubInstallationSettings",
        I: UpdateGithubInstallationSettingsRequest,
        O: UpdateGithubInstallationSettingsResponse,
        kind: MethodKind.Unary
      },
      updateAllGithubRepoSettings: {
        name: "UpdateAllGithubRepoSettings",
        I: UpdateAllGithubRepoSettingsRequest,
        O: UpdateAllGithubRepoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateGithubInstallationTeamScope: {
        name: "UpdateGithubInstallationTeamScope",
        I: UpdateGithubInstallationTeamScopeRequest,
        O: UpdateGithubInstallationTeamScopeResponse,
        kind: MethodKind.Unary
      },
      updateSelfGithubAllowlist: {
        name: "UpdateSelfGithubAllowlist",
        I: UpdateSelfGithubAllowlistRequest,
        O: UpdateSelfGithubAllowlistResponse,
        kind: MethodKind.Unary
      },
      getTeamBugbotSettings: {
        name: "GetTeamBugbotSettings",
        I: GetTeamBugbotSettingsRequest,
        O: GetTeamBugbotSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamBugbotSettings: {
        name: "UpdateTeamBugbotSettings",
        I: UpdateTeamBugbotSettingsRequest,
        O: UpdateTeamBugbotSettingsResponse,
        kind: MethodKind.Unary
      },
      migrateTeamBugbotToUsageBasedBilling: {
        name: "MigrateTeamBugbotToUsageBasedBilling",
        I: MigrateTeamBugbotToUsageBasedBillingRequest,
        O: MigrateTeamBugbotToUsageBasedBillingResponse,
        kind: MethodKind.Unary
      },
      getBugbotMergedPrScanSummary: {
        name: "GetBugbotMergedPrScanSummary",
        I: GetBugbotMergedPrScanSummaryRequest,
        O: GetBugbotMergedPrScanSummaryResponse,
        kind: MethodKind.Unary
      },
      getBugbotMode: {
        name: "GetBugbotMode",
        I: GetBugbotModeRequest,
        O: GetBugbotModeResponse,
        kind: MethodKind.Unary
      },
      updateBugbotMode: {
        name: "UpdateBugbotMode",
        I: UpdateBugbotModeRequest,
        O: UpdateBugbotModeResponse,
        kind: MethodKind.Unary
      },
      getBugBotProUserMode: {
        name: "GetBugBotProUserMode",
        I: GetBugBotProUserModeRequest,
        O: GetBugBotProUserModeResponse,
        kind: MethodKind.Unary
      },
      updateBugBotProUserMode: {
        name: "UpdateBugBotProUserMode",
        I: UpdateBugBotProUserModeRequest,
        O: UpdateBugBotProUserModeResponse,
        kind: MethodKind.Unary
      },
      getBugbotUserSettings: {
        name: "GetBugbotUserSettings",
        I: GetBugbotUserSettingsRequest,
        O: GetBugbotUserSettingsResponse,
        kind: MethodKind.Unary
      },
      updateBugbotUserSettings: {
        name: "UpdateBugbotUserSettings",
        I: UpdateBugbotUserSettingsRequest,
        O: UpdateBugbotUserSettingsResponse,
        kind: MethodKind.Unary
      },
      getFullSelfDrivingUserSettings: {
        name: "GetFullSelfDrivingUserSettings",
        I: GetFullSelfDrivingUserSettingsRequest,
        O: GetFullSelfDrivingUserSettingsResponse,
        kind: MethodKind.Unary
      },
      updateFullSelfDrivingUserSettings: {
        name: "UpdateFullSelfDrivingUserSettings",
        I: UpdateFullSelfDrivingUserSettingsRequest,
        O: UpdateFullSelfDrivingUserSettingsResponse,
        kind: MethodKind.Unary
      },
      listFullSelfDrivingRepoSettings: {
        name: "ListFullSelfDrivingRepoSettings",
        I: ListFullSelfDrivingRepoSettingsRequest,
        O: ListFullSelfDrivingRepoSettingsResponse,
        kind: MethodKind.Unary
      },
      setFullSelfDrivingRepoEnabled: {
        name: "SetFullSelfDrivingRepoEnabled",
        I: SetFullSelfDrivingRepoEnabledRequest,
        O: SetFullSelfDrivingRepoEnabledResponse,
        kind: MethodKind.Unary
      }