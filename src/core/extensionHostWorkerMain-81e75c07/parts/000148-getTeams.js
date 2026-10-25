getTeams: {
        name: "GetTeams",
        I: GetTeamsRequest,
        O: GetTeamsResponse,
        kind: MethodKind.Unary
      },
      getMe: {
        name: "GetMe",
        I: GetMeRequest,
        O: GetMeResponse,
        kind: MethodKind.Unary
      },
      getUnificationLegacySuperGrokPlan: {
        name: "GetUnificationLegacySuperGrokPlan",
        I: GetUnificationLegacySuperGrokPlanRequest,
        O: GetUnificationLegacySuperGrokPlanResponse,
        kind: MethodKind.Unary
      },
      getUnifyEligibility: {
        name: "GetUnifyEligibility",
        I: GetUnifyEligibilityRequest,
        O: GetUnifyEligibilityResponse,
        kind: MethodKind.Unary
      },
      getPostPurchaseMergeOffer: {
        name: "GetPostPurchaseMergeOffer",
        I: GetPostPurchaseMergeOfferRequest,
        O: GetPostPurchaseMergeOfferResponse,
        kind: MethodKind.Unary
      },
      getUnifyWaitlistStatus: {
        name: "GetUnifyWaitlistStatus",
        I: GetUnifyWaitlistStatusRequest,
        O: GetUnifyWaitlistStatusResponse,
        kind: MethodKind.Unary
      },
      joinUnifyWaitlist: {
        name: "JoinUnifyWaitlist",
        I: JoinUnifyWaitlistRequest,
        O: JoinUnifyWaitlistResponse,
        kind: MethodKind.Unary
      },
      listCollapseCandidates: {
        name: "ListCollapseCandidates",
        I: ListCollapseCandidatesRequest,
        O: ListCollapseCandidatesResponse,
        kind: MethodKind.Unary
      },
      getUnificationIntent: {
        name: "GetUnificationIntent",
        I: GetUnificationIntentRequest,
        O: GetUnificationIntentResponse,
        kind: MethodKind.Unary
      },
      getStoreSubscriptionsToCancel: {
        name: "GetStoreSubscriptionsToCancel",
        I: GetStoreSubscriptionsToCancelRequest,
        O: GetStoreSubscriptionsToCancelResponse,
        kind: MethodKind.Unary
      },
      getIndividualUnificationPrepaidPreview: {
        name: "GetIndividualUnificationPrepaidPreview",
        I: GetIndividualUnificationPrepaidPreviewRequest,
        O: GetIndividualUnificationPrepaidPreviewResponse,
        kind: MethodKind.Unary
      },
      upsertUnificationIntent: {
        name: "UpsertUnificationIntent",
        I: UpsertUnificationIntentRequest,
        O: UpsertUnificationIntentResponse,
        kind: MethodKind.Unary
      },
      startUnifyGrokOAuth: {
        name: "StartUnifyGrokOAuth",
        I: StartUnifyGrokOAuthRequest,
        O: StartUnifyGrokOAuthResponse,
        kind: MethodKind.Unary
      },
      completeUnifyGrokOAuth: {
        name: "CompleteUnifyGrokOAuth",
        I: CompleteUnifyGrokOAuthRequest,
        O: CompleteUnifyGrokOAuthResponse,
        kind: MethodKind.Unary
      },
      parkUnifyGrokOAuthForAppSheet: {
        name: "ParkUnifyGrokOAuthForAppSheet",
        I: ParkUnifyGrokOAuthForAppSheetRequest,
        O: ParkUnifyGrokOAuthForAppSheetResponse,
        kind: MethodKind.Unary
      },
      completeUnifyGrokOAuthFromAppSheet: {
        name: "CompleteUnifyGrokOAuthFromAppSheet",
        I: CompleteUnifyGrokOAuthFromAppSheetRequest,
        O: CompleteUnifyGrokOAuthResponse,
        kind: MethodKind.Unary
      },
      startUnifyXLogin: {
        name: "StartUnifyXLogin",
        I: StartUnifyXLoginRequest,
        O: StartUnifyXLoginResponse,
        kind: MethodKind.Unary
      },
      completeUnifyXLogin: {
        name: "CompleteUnifyXLogin",
        I: CompleteUnifyXLoginRequest,
        O: CompleteUnifyXLoginResponse,
        kind: MethodKind.Unary
      },
      verifyUnifyXLoginEmail: {
        name: "VerifyUnifyXLoginEmail",
        I: VerifyUnifyXLoginEmailRequest,
        O: CompleteUnifyXLoginResponse,
        kind: MethodKind.Unary
      },
      parkUnifyXLoginForAppSheet: {
        name: "ParkUnifyXLoginForAppSheet",
        I: ParkUnifyXLoginForAppSheetRequest,
        O: ParkUnifyXLoginForAppSheetResponse,
        kind: MethodKind.Unary
      },
      completeUnifyXLoginFromAppSheet: {
        name: "CompleteUnifyXLoginFromAppSheet",
        I: CompleteUnifyXLoginFromAppSheetRequest,
        O: CompleteUnifyXLoginResponse,
        kind: MethodKind.Unary
      },
      startCollapseSourceProof: {
        name: "StartCollapseSourceProof",
        I: StartCollapseSourceProofRequest,
        O: StartCollapseSourceProofResponse,
        kind: MethodKind.Unary
      },
      completeCollapseSourceProof: {
        name: "CompleteCollapseSourceProof",
        I: CompleteCollapseSourceProofRequest,
        O: CompleteCollapseSourceProofResponse,
        kind: MethodKind.Unary
      },
      provisionUnifyGrokAccount: {
        name: "ProvisionUnifyGrokAccount",
        I: ProvisionUnifyGrokAccountRequest,
        O: ProvisionUnifyGrokAccountResponse,
        kind: MethodKind.Unary
      },
      finalizeIndividualUnification: {
        name: "FinalizeIndividualUnification",
        I: FinalizeIndividualUnificationRequest,
        O: FinalizeIndividualUnificationResponse,
        kind: MethodKind.Unary
      },
      getUnifyCta: {
        name: "GetUnifyCta",
        I: GetUnifyCtaRequest,
        O: GetUnifyCtaResponse,
        kind: MethodKind.Unary
      },
      startUnifiedCheckout: {
        name: "StartUnifiedCheckout",
        I: StartUnifiedCheckoutRequest,
        O: StartUnifiedCheckoutResponse,
        kind: MethodKind.Unary
      },
      resolveUnifiedTeamStart: {
        name: "ResolveUnifiedTeamStart",
        I: ResolveUnifiedTeamStartRequest,
        O: ResolveUnifiedTeamStartResponse,
        kind: MethodKind.Unary
      },
      startUnifiedTeamCheckout: {
        name: "StartUnifiedTeamCheckout",
        I: StartUnifiedTeamCheckoutRequest,
        O: StartUnifiedTeamCheckoutResponse,
        kind: MethodKind.Unary
      },
      createGrokSignInLink: {
        name: "CreateGrokSignInLink",
        I: CreateGrokSignInLinkRequest,
        O: CreateGrokSignInLinkResponse,
        kind: MethodKind.Unary
      },
      getOrCreateXaiUnificationIntent: {
        name: "GetOrCreateXaiUnificationIntent",
        I: GetOrCreateXaiUnificationIntentRequest,
        O: GetOrCreateXaiUnificationIntentResponse,
        kind: MethodKind.Unary
      },
      getXaiUnificationIntent: {
        name: "GetXaiUnificationIntent",
        I: GetXaiUnificationIntentRequest,
        O: GetXaiUnificationIntentResponse,
        kind: MethodKind.Unary
      },
      selectXaiUnificationCursorAccount: {
        name: "SelectXaiUnificationCursorAccount",
        I: SelectXaiUnificationCursorAccountRequest,
        O: SelectXaiUnificationCursorAccountResponse,
        kind: MethodKind.Unary
      },
      deselectXaiUnificationCursorAccount: {
        name: "DeselectXaiUnificationCursorAccount",
        I: DeselectXaiUnificationCursorAccountRequest,
        O: DeselectXaiUnificationCursorAccountResponse,
        kind: MethodKind.Unary
      },
      listXaiUnificationCollapseCandidates: {
        name: "ListXaiUnificationCollapseCandidates",
        I: ListXaiUnificationCollapseCandidatesRequest,
        O: ListCollapseCandidatesResponse,
        kind: MethodKind.Unary
      },
      startXaiUnificationCursorAccountProof: {
        name: "StartXaiUnificationCursorAccountProof",
        I: StartXaiUnificationCursorAccountProofRequest,
        O: StartXaiUnificationCursorAccountProofResponse,
        kind: MethodKind.Unary
      },
      completeXaiUnificationCursorAccountProof: {
        name: "CompleteXaiUnificationCursorAccountProof",
        I: CompleteXaiUnificationCursorAccountProofRequest,
        O: CompleteXaiUnificationCursorAccountProofResponse,
        kind: MethodKind.Unary
      },
      advanceXaiUnificationIntent: {
        name: "AdvanceXaiUnificationIntent",
        I: AdvanceXaiUnificationIntentRequest,
        O: AdvanceXaiUnificationIntentResponse,
        kind: MethodKind.Unary
      },
      startXaiCursorAccountLink: {
        name: "StartXaiCursorAccountLink",
        I: StartXaiCursorAccountLinkRequest,
        O: StartXaiCursorAccountLinkResponse,
        kind: MethodKind.Unary
      },
      completeXaiCursorAccountLink: {
        name: "CompleteXaiCursorAccountLink",
        I: CompleteXaiCursorAccountLinkRequest,
        O: CompleteXaiCursorAccountLinkResponse,
        kind: MethodKind.Unary
      },
      peekXaiCursorAccountLinkContinuation: {
        name: "PeekXaiCursorAccountLinkContinuation",
        I: PeekXaiCursorAccountLinkContinuationRequest,
        O: PeekXaiCursorAccountLinkContinuationResponse,
        kind: MethodKind.Unary
      },
      getAgenticOnboardingConfig: {
        name: "GetAgenticOnboardingConfig",
        I: GetAgenticOnboardingConfigRequest,
        O: GetAgenticOnboardingConfigResponse,
        kind: MethodKind.Unary
      },
      getUserOrganizations: {
        name: "GetUserOrganizations",
        I: GetUserOrganizationsRequest,
        O: GetUserOrganizationsResponse,
        kind: MethodKind.Unary
      },
      getTeamLinkedOrganization: {
        name: "GetTeamLinkedOrganization",
        I: GetTeamLinkedOrganizationRequest,
        O: GetTeamLinkedOrganizationResponse,
        kind: MethodKind.Unary
      },
      setUserDefaultTeam: {
        name: "SetUserDefaultTeam",
        I: SetUserDefaultTeamRequest,
        O: SetUserDefaultTeamResponse,
        kind: MethodKind.Unary
      },
      getOrganizationMembers: {
        name: "GetOrganizationMembers",
        I: GetOrganizationMembersRequest,
        O: GetOrganizationMembersResponse,
        kind: MethodKind.Unary
      },
      getOrganizationMember: {
        name: "GetOrganizationMember",
        I: GetOrganizationMemberRequest,
        O: GetOrganizationMemberResponse,
        kind: MethodKind.Unary
      },
      listOrganizationIdentityProviders: {
        name: "ListOrganizationIdentityProviders",
        I: ListOrganizationIdentityProvidersRequest,
        O: ListOrganizationIdentityProvidersResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationIdentityProviderSsoSettings: {
        name: "UpdateOrganizationIdentityProviderSsoSettings",
        I: UpdateOrganizationIdentityProviderSsoSettingsRequest,
        O: UpdateOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      setOrganizationIdentityProviderAllowDomainJoin: {
        name: "SetOrganizationIdentityProviderAllowDomainJoin",
        I: SetOrganizationIdentityProviderAllowDomainJoinRequest,
        O: UpdateOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      addOrganizationIdentityProviderDomainJoin: {
        name: "AddOrganizationIdentityProviderDomainJoin",
        I: AddOrganizationIdentityProviderDomainJoinRequest,
        O: UpdateOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      removeOrganizationIdentityProviderDomainJoin: {
        name: "RemoveOrganizationIdentityProviderDomainJoin",
        I: RemoveOrganizationIdentityProviderDomainJoinRequest,
        O: UpdateOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      mergeOrganizationIdentityProvider: {
        name: "MergeOrganizationIdentityProvider",
        I: MergeOrganizationIdentityProviderRequest,
        O: MergeOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      preflightMergeOrganizationIdentityProvider: {
        name: "PreflightMergeOrganizationIdentityProvider",
        I: PreflightMergeOrganizationIdentityProviderRequest,
        O: PreflightMergeOrganizationIdentityProviderResponse,
        kind: MethodKind.Unary
      },
      getOrganizationMergeIdpRequest: {
        name: "GetOrganizationMergeIdpRequest",
        I: GetOrganizationMergeIdpRequestRequest,
        O: GetOrganizationMergeIdpRequestResponse,
        kind: MethodKind.Unary
      },
      listOrganizationMergeIdpRequests: {
        name: "ListOrganizationMergeIdpRequests",
        I: ListOrganizationMergeIdpRequestsRequest,
        O: ListOrganizationMergeIdpRequestsResponse,
        kind: MethodKind.Unary
      },
      moveOrganizationMemberToTeam: {
        name: "MoveOrganizationMemberToTeam",
        I: MoveOrganizationMemberToTeamRequest,
        O: MoveOrganizationMemberToTeamResponse,
        kind: MethodKind.Unary
      },
      setOrganizationMemberTeams: {
        name: "SetOrganizationMemberTeams",
        I: SetOrganizationMemberTeamsRequest,
        O: SetOrganizationMemberTeamsResponse,
        kind: MethodKind.Unary
      },
      removeOrganizationMember: {
        name: "RemoveOrganizationMember",
        I: RemoveOrganizationMemberRequest,
        O: RemoveOrganizationMemberResponse,
        kind: MethodKind.Unary
      },
      bulkMoveOrganizationMembers: {
        name: "BulkMoveOrganizationMembers",
        I: BulkMoveOrganizationMembersRequest,
        O: BulkMoveOrganizationMembersResponse,
        kind: MethodKind.Unary
      },
      startBulkMoveOrganizationMembers: {
        name: "StartBulkMoveOrganizationMembers",
        I: StartBulkMoveOrganizationMembersRequest,
        O: StartBulkMoveOrganizationMembersResponse,
        kind: MethodKind.Unary
      },
      getBackgroundJob: {
        name: "GetBackgroundJob",
        I: GetBackgroundJobRequest,
        O: GetBackgroundJobResponse,
        kind: MethodKind.Unary
      },
      setOrganizationMemberRole: {
        name: "SetOrganizationMemberRole",
        I: SetOrganizationMemberRoleRequest,
        O: SetOrganizationMemberRoleResponse,
        kind: MethodKind.Unary
      },
      updateOrganization: {
        name: "UpdateOrganization",
        I: UpdateOrganizationRequest,
        O: UpdateOrganizationResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationTeam: {
        name: "UpdateOrganizationTeam",
        I: UpdateOrganizationTeamRequest,
        O: UpdateOrganizationTeamResponse,
        kind: MethodKind.Unary
      },
      createOrganizationTeam: {
        name: "CreateOrganizationTeam",
        I: CreateOrganizationTeamRequest,
        O: CreateOrganizationTeamResponse,
        kind: MethodKind.Unary
      },
      startEnterpriseGrokMigration: {
        name: "StartEnterpriseGrokMigration",
        I: StartEnterpriseGrokMigrationRequest,
        O: StartEnterpriseGrokMigrationResponse,
        kind: MethodKind.Unary
      },
      getEnterpriseGrokMigrationStatus: {
        name: "GetEnterpriseGrokMigrationStatus",
        I: GetEnterpriseGrokMigrationStatusRequest,
        O: GetEnterpriseGrokMigrationStatusResponse,
        kind: MethodKind.Unary
      },
      checkEnterpriseGrokMigrationEligibility: {
        name: "CheckEnterpriseGrokMigrationEligibility",
        I: CheckEnterpriseGrokMigrationEligibilityRequest,
        O: CheckEnterpriseGrokMigrationEligibilityResponse,
        kind: MethodKind.Unary
      },
      previewOrganizationTeamSettingsCopy: {
        name: "PreviewOrganizationTeamSettingsCopy",
        I: PreviewOrganizationTeamSettingsCopyRequest,
        O: PreviewOrganizationTeamSettingsCopyResponse,
        kind: MethodKind.Unary
      },
      copyOrganizationTeamSettingsToTeam: {
        name: "CopyOrganizationTeamSettingsToTeam",
        I: CopyOrganizationTeamSettingsToTeamRequest,
        O: CopyOrganizationTeamSettingsToTeamResponse,
        kind: MethodKind.Unary
      },
      listOrganizationTeamSettingsCopySources: {
        name: "ListOrganizationTeamSettingsCopySources",
        I: ListOrganizationTeamSettingsCopySourcesRequest,
        O: ListOrganizationTeamSettingsCopySourcesResponse,
        kind: MethodKind.Unary
      },
      getOrganizationTeamAdminCandidates: {
        name: "GetOrganizationTeamAdminCandidates",
        I: GetOrganizationTeamAdminCandidatesRequest,
        O: GetOrganizationTeamAdminCandidatesResponse,
        kind: MethodKind.Unary
      },
      getDirectoryGroups: {
        name: "GetDirectoryGroups",
        I: GetDirectoryGroupsRequest,
        O: GetDirectoryGroupsResponse,
        kind: MethodKind.Unary
      },
      updateDirectoryGroupSettings: {
        name: "UpdateDirectoryGroupSettings",
        I: UpdateDirectoryGroupSettingsRequest,
        O: UpdateDirectoryGroupSettingsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroups: {
        name: "GetOrganizationGroups",
        I: GetOrganizationGroupsRequest,
        O: GetOrganizationGroupsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroup: {
        name: "GetOrganizationGroup",
        I: GetOrganizationGroupRequest,
        O: GetOrganizationGroupResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupMembers: {
        name: "GetOrganizationGroupMembers",
        I: GetOrganizationGroupMembersRequest,
        O: GetOrganizationGroupMembersResponse,
        kind: MethodKind.Unary
      },
      createOrganizationGroup: {
        name: "CreateOrganizationGroup",
        I: CreateOrganizationGroupRequest,
        O: CreateOrganizationGroupResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroup: {
        name: "UpdateOrganizationGroup",
        I: UpdateOrganizationGroupRequest,
        O: UpdateOrganizationGroupResponse,
        kind: MethodKind.Unary
      },
      deleteOrganizationGroup: {
        name: "DeleteOrganizationGroup",
        I: DeleteOrganizationGroupRequest,
        O: DeleteOrganizationGroupResponse,
        kind: MethodKind.Unary
      },
      addOrganizationGroupMembers: {
        name: "AddOrganizationGroupMembers",
        I: AddOrganizationGroupMembersRequest,
        O: AddOrganizationGroupMembersResponse,
        kind: MethodKind.Unary
      },
      removeOrganizationGroupMembers: {
        name: "RemoveOrganizationGroupMembers",
        I: RemoveOrganizationGroupMembersRequest,
        O: RemoveOrganizationGroupMembersResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupMember: {
        name: "UpdateOrganizationGroupMember",
        I: UpdateOrganizationGroupMemberRequest,
        O: UpdateOrganizationGroupMemberResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupServiceAccountMembers: {
        name: "GetOrganizationGroupServiceAccountMembers",
        I: GetOrganizationGroupServiceAccountMembersRequest,
        O: GetOrganizationGroupServiceAccountMembersResponse,
        kind: MethodKind.Unary
      },
      getOrganizationServiceAccounts: {
        name: "GetOrganizationServiceAccounts",
        I: GetOrganizationServiceAccountsRequest,
        O: GetOrganizationServiceAccountsResponse,
        kind: MethodKind.Unary
      },
      addOrganizationGroupServiceAccounts: {
        name: "AddOrganizationGroupServiceAccounts",
        I: AddOrganizationGroupServiceAccountsRequest,
        O: AddOrganizationGroupServiceAccountsResponse,
        kind: MethodKind.Unary
      },
      removeOrganizationGroupServiceAccounts: {
        name: "RemoveOrganizationGroupServiceAccounts",
        I: RemoveOrganizationGroupServiceAccountsRequest,
        O: RemoveOrganizationGroupServiceAccountsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupAutorunSettings: {
        name: "GetOrganizationGroupAutorunSettings",
        I: GetOrganizationGroupAutorunSettingsRequest,
        O: GetOrganizationGroupAutorunSettingsResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupAutorunSettings: {
        name: "UpdateOrganizationGroupAutorunSettings",
        I: UpdateOrganizationGroupAutorunSettingsRequest,
        O: UpdateOrganizationGroupAutorunSettingsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupMcpSettings: {
        name: "GetOrganizationGroupMcpSettings",
        I: GetOrganizationGroupMcpSettingsRequest,
        O: GetOrganizationGroupMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupMcpSettings: {
        name: "UpdateOrganizationGroupMcpSettings",
        I: UpdateOrganizationGroupMcpSettingsRequest,
        O: UpdateOrganizationGroupMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      exportOrganizationGroupMcpAllowlist: {
        name: "ExportOrganizationGroupMcpAllowlist",
        I: ExportOrganizationGroupMcpAllowlistRequest,
        O: ExportOrganizationGroupMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      importOrganizationGroupMcpAllowlist: {
        name: "ImportOrganizationGroupMcpAllowlist",
        I: ImportOrganizationGroupMcpAllowlistRequest,
        O: ImportOrganizationGroupMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      exportTeamMcpAllowlist: {
        name: "ExportTeamMcpAllowlist",
        I: ExportTeamMcpAllowlistRequest,
        O: ExportTeamMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      importTeamMcpAllowlist: {
        name: "ImportTeamMcpAllowlist",
        I: ImportTeamMcpAllowlistRequest,
        O: ImportTeamMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      resetOrganizationGroupAgentRunModeToAutoReview: {
        name: "ResetOrganizationGroupAgentRunModeToAutoReview",
        I: ResetOrganizationGroupAgentRunModeToAutoReviewRequest,
        O: ResetOrganizationGroupAgentRunModeToAutoReviewResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupModelAllowlist: {
        name: "GetOrganizationGroupModelAllowlist",
        I: GetOrganizationGroupModelAllowlistRequest,
        O: GetOrganizationGroupModelAllowlistResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupModelAllowlist: {
        name: "UpdateOrganizationGroupModelAllowlist",
        I: UpdateOrganizationGroupModelAllowlistRequest,
        O: UpdateOrganizationGroupModelAllowlistResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupAutoReviewSettings: {
        name: "GetOrganizationGroupAutoReviewSettings",
        I: GetOrganizationGroupAutoReviewSettingsRequest,
        O: GetOrganizationGroupAutoReviewSettingsResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupAutoReviewSettings: {
        name: "UpdateOrganizationGroupAutoReviewSettings",
        I: UpdateOrganizationGroupAutoReviewSettingsRequest,
        O: UpdateOrganizationGroupAutoReviewSettingsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationGroupSmartAutoSettings: {
        name: "GetOrganizationGroupSmartAutoSettings",
        I: GetOrganizationGroupSmartAutoSettingsRequest,
        O: GetOrganizationGroupSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateOrganizationGroupSmartAutoSettings: {
        name: "UpdateOrganizationGroupSmartAutoSettings",
        I: UpdateOrganizationGroupSmartAutoSettingsRequest,
        O: UpdateOrganizationGroupSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      createOrganizationGroupAnthropicCyberEnrollmentUrl: {
        name: "CreateOrganizationGroupAnthropicCyberEnrollmentUrl",
        I: CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest,
        O: CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse,
        kind: MethodKind.Unary
      },
      requestOrganizationGroupAnthropicEfs: {
        name: "RequestOrganizationGroupAnthropicEfs",
        I: RequestOrganizationGroupAnthropicEfsRequest,
        O: RequestOrganizationGroupAnthropicEfsResponse,
        kind: MethodKind.Unary
      },
      requestOrganizationAnthropicEfs: {
        name: "RequestOrganizationAnthropicEfs",
        I: RequestOrganizationAnthropicEfsRequest,
        O: RequestOrganizationAnthropicEfsResponse,
        kind: MethodKind.Unary
      },
      getOrganizationAnthropicEfsStatus: {
        name: "GetOrganizationAnthropicEfsStatus",
        I: GetOrganizationAnthropicEfsStatusRequest,
        O: GetOrganizationAnthropicEfsStatusResponse,
        kind: MethodKind.Unary
      },
      reviewAnthropicEfsRequestInternal: {
        name: "ReviewAnthropicEfsRequestInternal",
        I: ReviewAnthropicEfsRequestInternalRequest,
        O: ReviewAnthropicEfsRequestInternalResponse,
        kind: MethodKind.Unary
      },
      getTeamGroups: {
        name: "GetTeamGroups",
        I: GetTeamGroupsRequest,
        O: GetTeamGroupsResponse,
        kind: MethodKind.Unary
      },
      getTeamGroup: {
        name: "GetTeamGroup",
        I: GetTeamGroupRequest,
        O: GetTeamGroupResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupMembers: {
        name: "GetTeamGroupMembers",
        I: GetTeamGroupMembersRequest,
        O: GetTeamGroupMembersResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupServiceAccountMembers: {
        name: "GetTeamGroupServiceAccountMembers",
        I: GetTeamGroupServiceAccountMembersRequest,
        O: GetTeamGroupServiceAccountMembersResponse,
        kind: MethodKind.Unary
      },
      createTeamGroup: {
        name: "CreateTeamGroup",
        I: CreateTeamGroupRequest,
        O: CreateTeamGroupResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroup: {
        name: "UpdateTeamGroup",
        I: UpdateTeamGroupRequest,
        O: UpdateTeamGroupResponse,
        kind: MethodKind.Unary
      },
      deleteTeamGroup: {
        name: "DeleteTeamGroup",
        I: DeleteTeamGroupRequest,
        O: DeleteTeamGroupResponse,
        kind: MethodKind.Unary
      },
      addTeamGroupMembers: {
        name: "AddTeamGroupMembers",
        I: AddTeamGroupMembersRequest,
        O: AddTeamGroupMembersResponse,
        kind: MethodKind.Unary
      },
      removeTeamGroupMembers: {
        name: "RemoveTeamGroupMembers",
        I: RemoveTeamGroupMembersRequest,
        O: RemoveTeamGroupMembersResponse,
        kind: MethodKind.Unary
      },
      addTeamGroupServiceAccounts: {
        name: "AddTeamGroupServiceAccounts",
        I: AddTeamGroupServiceAccountsRequest,
        O: AddTeamGroupServiceAccountsResponse,
        kind: MethodKind.Unary
      },
      removeTeamGroupServiceAccounts: {
        name: "RemoveTeamGroupServiceAccounts",
        I: RemoveTeamGroupServiceAccountsRequest,
        O: RemoveTeamGroupServiceAccountsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupMember: {
        name: "UpdateTeamGroupMember",
        I: UpdateTeamGroupMemberRequest,
        O: UpdateTeamGroupMemberResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupAutorunSettings: {
        name: "GetTeamGroupAutorunSettings",
        I: GetTeamGroupAutorunSettingsRequest,
        O: GetTeamGroupAutorunSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupAutorunSettings: {
        name: "UpdateTeamGroupAutorunSettings",
        I: UpdateTeamGroupAutorunSettingsRequest,
        O: UpdateTeamGroupAutorunSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupMcpSettings: {
        name: "GetTeamGroupMcpSettings",
        I: GetTeamGroupMcpSettingsRequest,
        O: GetTeamGroupMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupMcpSettings: {
        name: "UpdateTeamGroupMcpSettings",
        I: UpdateTeamGroupMcpSettingsRequest,
        O: UpdateTeamGroupMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      listBuiltinMcpServerTools: {
        name: "ListBuiltinMcpServerTools",
        I: ListBuiltinMcpServerToolsRequest,
        O: ListBuiltinMcpServerToolsResponse,
        kind: MethodKind.Unary
      },
      exportTeamGroupMcpAllowlist: {
        name: "ExportTeamGroupMcpAllowlist",
        I: ExportTeamGroupMcpAllowlistRequest,
        O: ExportTeamGroupMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      importTeamGroupMcpAllowlist: {
        name: "ImportTeamGroupMcpAllowlist",
        I: ImportTeamGroupMcpAllowlistRequest,
        O: ImportTeamGroupMcpAllowlistResponse,
        kind: MethodKind.Unary
      },
      resetTeamGroupAgentRunModeToAutoReview: {
        name: "ResetTeamGroupAgentRunModeToAutoReview",
        I: ResetTeamGroupAgentRunModeToAutoReviewRequest,
        O: ResetTeamGroupAgentRunModeToAutoReviewResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupModelAllowlist: {
        name: "GetTeamGroupModelAllowlist",
        I: GetTeamGroupModelAllowlistRequest,
        O: GetTeamGroupModelAllowlistResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupModelAllowlist: {
        name: "UpdateTeamGroupModelAllowlist",
        I: UpdateTeamGroupModelAllowlistRequest,
        O: UpdateTeamGroupModelAllowlistResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupAutoReviewSettings: {
        name: "GetTeamGroupAutoReviewSettings",
        I: GetTeamGroupAutoReviewSettingsRequest,
        O: GetTeamGroupAutoReviewSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupAutoReviewSettings: {
        name: "UpdateTeamGroupAutoReviewSettings",
        I: UpdateTeamGroupAutoReviewSettingsRequest,
        O: UpdateTeamGroupAutoReviewSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamSandNetworkSettings: {
        name: "GetTeamSandNetworkSettings",
        I: GetTeamSandNetworkSettingsRequest,
        O: GetTeamSandNetworkSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamGrokBotTrial: {
        name: "GetTeamGrokBotTrial",
        I: GetTeamGrokBotTrialRequest,
        O: GetTeamGrokBotTrialResponse,
        kind: MethodKind.Unary
      },
      listTeamGrokBotAgentsAdmin: {
        name: "ListTeamGrokBotAgentsAdmin",
        I: ListTeamGrokBotAgentsAdminRequest,
        O: ListTeamGrokBotAgentsAdminResponse,
        kind: MethodKind.Unary
      },
      updateTeamSandNetworkSettings: {
        name: "UpdateTeamSandNetworkSettings",
        I: UpdateTeamSandNetworkSettingsRequest,
        O: UpdateTeamSandNetworkSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupSandNetworkSettings: {
        name: "GetTeamGroupSandNetworkSettings",
        I: GetTeamGroupSandNetworkSettingsRequest,
        O: GetTeamGroupSandNetworkSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupSandNetworkSettings: {
        name: "UpdateTeamGroupSandNetworkSettings",
        I: UpdateTeamGroupSandNetworkSettingsRequest,
        O: UpdateTeamGroupSandNetworkSettingsResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupGrokBotCapabilities: {
        name: "GetTeamGroupGrokBotCapabilities",
        I: GetTeamGroupGrokBotCapabilitiesRequest,
        O: GetTeamGroupGrokBotCapabilitiesResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupGrokBotCapabilities: {
        name: "UpdateTeamGroupGrokBotCapabilities",
        I: UpdateTeamGroupGrokBotCapabilitiesRequest,
        O: UpdateTeamGroupGrokBotCapabilitiesResponse,
        kind: MethodKind.Unary
      },
      getTeamGroupSmartAutoSettings: {
        name: "GetTeamGroupSmartAutoSettings",
        I: GetTeamGroupSmartAutoSettingsRequest,
        O: GetTeamGroupSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      updateTeamGroupSmartAutoSettings: {
        name: "UpdateTeamGroupSmartAutoSettings",
        I: UpdateTeamGroupSmartAutoSettingsRequest,
        O: UpdateTeamGroupSmartAutoSettingsResponse,
        kind: MethodKind.Unary
      },
      createTeamGroupAnthropicCyberEnrollmentUrl: {
        name: "CreateTeamGroupAnthropicCyberEnrollmentUrl",
        I: CreateTeamGroupAnthropicCyberEnrollmentUrlRequest,
        O: CreateTeamGroupAnthropicCyberEnrollmentUrlResponse,
        kind: MethodKind.Unary
      },
      requestTeamGroupAnthropicEfs: {
        name: "RequestTeamGroupAnthropicEfs",
        I: RequestTeamGroupAnthropicEfsRequest,
        O: RequestTeamGroupAnthropicEfsResponse,
        kind: MethodKind.Unary
      },
      getTeamAnthropicEfsStatus: {
        name: "GetTeamAnthropicEfsStatus",
        I: GetTeamAnthropicEfsStatusRequest,
        O: GetTeamAnthropicEfsStatusResponse,
        kind: MethodKind.Unary
      },
      listTeamGroupScimDirectories: {
        name: "ListTeamGroupScimDirectories",
        I: ListTeamGroupScimDirectoriesRequest,
        O: ListTeamGroupScimDirectoriesResponse,
        kind: MethodKind.Unary
      },
      listTeamGroupScimGroupsFromUpstream: {
        name: "ListTeamGroupScimGroupsFromUpstream",
        I: ListTeamGroupScimGroupsFromUpstreamRequest,
        O: ListTeamGroupScimGroupsFromUpstreamResponse,
        kind: MethodKind.Unary
      },
      listTeamGroupScimTargetMappings: {
        name: "ListTeamGroupScimTargetMappings",
        I: ListTeamGroupScimTargetMappingsRequest,
        O: ListTeamGroupScimTargetMappingsResponse,
        kind: MethodKind.Unary
      },
      createTeamGroupScimTargetMapping: {
        name: "CreateTeamGroupScimTargetMapping",
        I: CreateTeamGroupScimTargetMappingRequest,
        O: CreateTeamGroupScimTargetMappingResponse,
        kind: MethodKind.Unary
      },
      deleteTeamGroupScimTargetMapping: {
        name: "DeleteTeamGroupScimTargetMapping",
        I: DeleteTeamGroupScimTargetMappingRequest,
        O: DeleteTeamGroupScimTargetMappingResponse,
        kind: MethodKind.Unary
      },
      getGroups: {
        name: "GetGroups",
        I: GetGroupsRequest,
        O: GetGroupsResponse,
        kind: MethodKind.Unary
      },
      getGroupMembers: {
        name: "GetGroupMembers",
        I: GetGroupMembersRequest,
        O: GetGroupMembersResponse,
        kind: MethodKind.Unary
      },
      createGroup: {
        name: "CreateGroup",
        I: CreateGroupRequest,
        O: CreateGroupResponse,
        kind: MethodKind.Unary
      },
      updateGroup: {
        name: "UpdateGroup",
        I: UpdateGroupRequest,
        O: UpdateGroupResponse,
        kind: MethodKind.Unary
      },
      deleteGroup: {
        name: "DeleteGroup",
        I: DeleteGroupRequest,
        O: DeleteGroupResponse,
        kind: MethodKind.Unary
      },
      addGroupMembers: {
        name: "AddGroupMembers",
        I: AddGroupMembersRequest,
        O: AddGroupMembersResponse,
        kind: MethodKind.Unary
      },
      removeGroupMembers: {
        name: "RemoveGroupMembers",
        I: RemoveGroupMembersRequest,
        O: RemoveGroupMembersResponse,
        kind: MethodKind.Unary
      },
      bulkAssignGroupMembers: {
        name: "BulkAssignGroupMembers",
        I: BulkAssignGroupMembersRequest,
        O: BulkAssignGroupMembersResponse,
        kind: MethodKind.Unary
      },
      previewAttachGroupToDirectory: {
        name: "PreviewAttachGroupToDirectory",
        I: PreviewAttachGroupToDirectoryRequest,
        O: PreviewAttachGroupToDirectoryResponse,
        kind: MethodKind.Unary
      },
      detachGroupFromDirectory: {
        name: "DetachGroupFromDirectory",
        I: DetachGroupFromDirectoryRequest,
        O: DetachGroupFromDirectoryResponse,
        kind: MethodKind.Unary
      },
      getScimConflicts: {
        name: "GetScimConflicts",
        I: GetScimConflictsRequest,
        O: GetScimConflictsResponse,
        kind: MethodKind.Unary
      },
      listScimDirectories: {
        name: "ListScimDirectories",
        I: ListScimDirectoriesRequest,
        O: ListScimDirectoriesResponse,
        kind: MethodKind.Unary
      },
      getOrganizationScimConfigurationLinks: {
        name: "GetOrganizationScimConfigurationLinks",
        I: ListScimDirectoriesRequest,
        O: GetOrganizationScimConfigurationLinksResponse,
        kind: MethodKind.Unary
      },
      createScimDirectory: {
        name: "CreateScimDirectory",
        I: CreateScimDirectoryRequest,
        O: CreateScimDirectoryResponse,
        kind: MethodKind.Unary
      },
      updateScimDirectorySyncSettings: {
        name: "UpdateScimDirectorySyncSettings",
        I: UpdateScimDirectorySyncSettingsRequest,
        O: UpdateScimDirectorySyncSettingsResponse,
        kind: MethodKind.Unary
      },
      deleteScimDirectory: {
        name: "DeleteScimDirectory",
        I: DeleteScimDirectoryRequest,
        O: DeleteScimDirectoryResponse,
        kind: MethodKind.Unary
      },
      listScimGroupsFromUpstream: {
        name: "ListScimGroupsFromUpstream",
        I: ListScimGroupsFromUpstreamRequest,
        O: ListScimGroupsFromUpstreamResponse,
        kind: MethodKind.Unary
      },
      listScimTargetMappings: {
        name: "ListScimTargetMappings",
        I: ListScimTargetMappingsRequest,
        O: ListScimTargetMappingsResponse,
        kind: MethodKind.Unary
      },
      listOrganizationGroupTargetMappings: {
        name: "ListOrganizationGroupTargetMappings",
        I: ListOrganizationGroupTargetMappingsRequest,
        O: ListOrganizationGroupTargetMappingsResponse,
        kind: MethodKind.Unary
      }