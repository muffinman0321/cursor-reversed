startGrokBotImagePrecaption: {
        name: "StartGrokBotImagePrecaption",
        I: StartGrokBotImagePrecaptionRequest,
        O: StartGrokBotImagePrecaptionResponse,
        kind: MethodKind.Unary
      },
      getGrokBotCloudAgentWatchers: {
        name: "GetGrokBotCloudAgentWatchers",
        I: GetGrokBotCloudAgentWatchersRequest,
        O: GetGrokBotCloudAgentWatchersResponse,
        kind: MethodKind.Unary
      },
      interruptGrokBotAgentRun: {
        name: "InterruptGrokBotAgentRun",
        I: InterruptGrokBotAgentRunRequest,
        O: InterruptGrokBotAgentRunResponse,
        kind: MethodKind.Unary
      },
      startFreshGrokBotConversation: {
        name: "StartFreshGrokBotConversation",
        I: StartFreshGrokBotConversationRequest,
        O: StartFreshGrokBotConversationResponse,
        kind: MethodKind.Unary
      },
      rollBackGrokBotConversation: {
        name: "RollBackGrokBotConversation",
        I: RollBackGrokBotConversationRequest,
        O: RollBackGrokBotConversationResponse,
        kind: MethodKind.Unary
      },
      respondGrokBotWidget: {
        name: "RespondGrokBotWidget",
        I: RespondGrokBotWidgetRequest,
        O: RespondGrokBotWidgetResponse,
        kind: MethodKind.Unary
      },
      submitGrokBotSecret: {
        name: "SubmitGrokBotSecret",
        I: SubmitGrokBotSecretRequest,
        O: SubmitGrokBotSecretResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotCredentialRequest: {
        name: "ResolveGrokBotCredentialRequest",
        I: ResolveGrokBotCredentialRequestRequest,
        O: ResolveGrokBotCredentialRequestResponse,
        kind: MethodKind.Unary
      },
      dismissGrokBotWidget: {
        name: "DismissGrokBotWidget",
        I: DismissGrokBotWidgetRequest,
        O: DismissGrokBotWidgetResponse,
        kind: MethodKind.Unary
      },
      submitGrokBotUserForm: {
        name: "SubmitGrokBotUserForm",
        I: SubmitGrokBotUserFormRequest,
        O: SubmitGrokBotUserFormResponse,
        kind: MethodKind.Unary
      },
      dismissGrokBotUserForm: {
        name: "DismissGrokBotUserForm",
        I: DismissGrokBotUserFormRequest,
        O: DismissGrokBotUserFormResponse,
        kind: MethodKind.Unary
      },
      sendGrokBotDraft: {
        name: "SendGrokBotDraft",
        I: SendGrokBotDraftRequest,
        O: SendGrokBotDraftResponse,
        kind: MethodKind.Unary
      },
      discardGrokBotDraft: {
        name: "DiscardGrokBotDraft",
        I: DiscardGrokBotDraftRequest,
        O: DiscardGrokBotDraftResponse,
        kind: MethodKind.Unary
      },
      reactToGrokBotMessage: {
        name: "ReactToGrokBotMessage",
        I: ReactToGrokBotMessageRequest,
        O: ReactToGrokBotMessageResponse,
        kind: MethodKind.Unary
      },
      voteGrokBotFeedback: {
        name: "VoteGrokBotFeedback",
        I: VoteGrokBotFeedbackRequest,
        O: VoteGrokBotFeedbackResponse,
        kind: MethodKind.Unary
      },
      sendGrokBotAgentMessage: {
        name: "SendGrokBotAgentMessage",
        I: SendGrokBotAgentMessageRequest,
        O: SendGrokBotAgentMessageResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotAutoReviewApproval: {
        name: "ResolveGrokBotAutoReviewApproval",
        I: ResolveGrokBotAutoReviewApprovalRequest,
        O: ResolveGrokBotAutoReviewApprovalResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotLocalToolPermission: {
        name: "ResolveGrokBotLocalToolPermission",
        I: ResolveGrokBotLocalToolPermissionRequest,
        O: ResolveGrokBotLocalToolPermissionResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotConnectorGrant: {
        name: "ResolveGrokBotConnectorGrant",
        I: ResolveGrokBotConnectorGrantRequest,
        O: ResolveGrokBotConnectorGrantResponse,
        kind: MethodKind.Unary
      },
      clearGrokBotConnectorAlwaysAllow: {
        name: "ClearGrokBotConnectorAlwaysAllow",
        I: ClearGrokBotConnectorAlwaysAllowRequest,
        O: ClearGrokBotConnectorAlwaysAllowResponse,
        kind: MethodKind.Unary
      },
      raiseGrokBotVirtualCard: {
        name: "RaiseGrokBotVirtualCard",
        I: RaiseGrokBotVirtualCardRequest,
        O: RaiseGrokBotVirtualCardResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotVirtualCardApproval: {
        name: "ResolveGrokBotVirtualCardApproval",
        I: ResolveGrokBotVirtualCardApprovalRequest,
        O: ResolveGrokBotVirtualCardApprovalResponse,
        kind: MethodKind.Unary
      },
      listGrokBotStripeLinkPaymentMethods: {
        name: "ListGrokBotStripeLinkPaymentMethods",
        I: ListGrokBotStripeLinkPaymentMethodsRequest,
        O: ListGrokBotStripeLinkPaymentMethodsResponse,
        kind: MethodKind.Unary
      },
      startPasskeyEnrollment: {
        name: "StartPasskeyEnrollment",
        I: StartPasskeyEnrollmentRequest,
        O: StartPasskeyEnrollmentResponse,
        kind: MethodKind.Unary
      },
      verifyPasskeyEnrollmentCode: {
        name: "VerifyPasskeyEnrollmentCode",
        I: VerifyPasskeyEnrollmentCodeRequest,
        O: VerifyPasskeyEnrollmentCodeResponse,
        kind: MethodKind.Unary
      },
      beginPasskeyRegistration: {
        name: "BeginPasskeyRegistration",
        I: BeginPasskeyRegistrationRequest,
        O: BeginPasskeyRegistrationResponse,
        kind: MethodKind.Unary
      },
      finishPasskeyRegistration: {
        name: "FinishPasskeyRegistration",
        I: FinishPasskeyRegistrationRequest,
        O: FinishPasskeyRegistrationResponse,
        kind: MethodKind.Unary
      },
      getPasskeyCeremony: {
        name: "GetPasskeyCeremony",
        I: GetPasskeyCeremonyRequest,
        O: GetPasskeyCeremonyResponse,
        kind: MethodKind.Unary
      },
      getPasskeyCeremonyStatus: {
        name: "GetPasskeyCeremonyStatus",
        I: GetPasskeyCeremonyStatusRequest,
        O: GetPasskeyCeremonyStatusResponse,
        kind: MethodKind.Unary
      },
      listPasskeys: {
        name: "ListPasskeys",
        I: ListPasskeysRequest,
        O: ListPasskeysResponse,
        kind: MethodKind.Unary
      },
      revokePasskey: {
        name: "RevokePasskey",
        I: RevokePasskeyRequest,
        O: RevokePasskeyResponse,
        kind: MethodKind.Unary
      },
      beginGrokBotSpendApproval: {
        name: "BeginGrokBotSpendApproval",
        I: BeginGrokBotSpendApprovalRequest,
        O: BeginGrokBotSpendApprovalResponse,
        kind: MethodKind.Unary
      },
      finishGrokBotSpendApprovalAssertion: {
        name: "FinishGrokBotSpendApprovalAssertion",
        I: FinishGrokBotSpendApprovalAssertionRequest,
        O: FinishGrokBotSpendApprovalAssertionResponse,
        kind: MethodKind.Unary
      },
      issueGrokBotUserComputerCredential: {
        name: "IssueGrokBotUserComputerCredential",
        I: IssueGrokBotUserComputerCredentialRequest,
        O: IssueGrokBotUserComputerCredentialResponse,
        kind: MethodKind.Unary
      },
      watchGrokBotUserComputerRequests: {
        name: "WatchGrokBotUserComputerRequests",
        I: WatchGrokBotUserComputerRequestsRequest,
        O: WatchGrokBotUserComputerRequestsEvent,
        kind: MethodKind.ServerStreaming
      },
      pollGrokBotUserComputerRequests: {
        name: "PollGrokBotUserComputerRequests",
        I: PollGrokBotUserComputerRequestsRequest,
        O: PollGrokBotUserComputerRequestsResponse,
        kind: MethodKind.Unary
      },
      submitGrokBotUserComputerResponses: {
        name: "SubmitGrokBotUserComputerResponses",
        I: SubmitGrokBotUserComputerResponsesRequest,
        O: SubmitGrokBotUserComputerResponsesResponse,
        kind: MethodKind.Unary
      },
      listGrokBotUserComputers: {
        name: "ListGrokBotUserComputers",
        I: ListGrokBotUserComputersRequest,
        O: ListGrokBotUserComputersResponse,
        kind: MethodKind.Unary
      },
      pullGrokBotMeetings: {
        name: "PullGrokBotMeetings",
        I: PullGrokBotMeetingsRequest,
        O: PullGrokBotMeetingsResponse,
        kind: MethodKind.Unary
      },
      reportGrokBotMeetings: {
        name: "ReportGrokBotMeetings",
        I: ReportGrokBotMeetingsRequest,
        O: ReportGrokBotMeetingsResponse,
        kind: MethodKind.Unary
      },
      listGrokBotServerMeetings: {
        name: "ListGrokBotServerMeetings",
        I: ListGrokBotServerMeetingsRequest,
        O: ListGrokBotServerMeetingsResponse,
        kind: MethodKind.Unary
      },
      leaveGrokBotServerMeeting: {
        name: "LeaveGrokBotServerMeeting",
        I: LeaveGrokBotServerMeetingRequest,
        O: LeaveGrokBotServerMeetingResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMeetingRecord: {
        name: "GetGrokBotMeetingRecord",
        I: GetGrokBotMeetingRecordRequest,
        O: GetGrokBotMeetingRecordResponse,
        kind: MethodKind.Unary
      },
      openGrokBotUserComputerRequest: {
        name: "OpenGrokBotUserComputerRequest",
        I: OpenGrokBotUserComputerRequestRequest,
        O: GrokBotUserComputerResponseFrame,
        kind: MethodKind.ServerStreaming
      },
      cancelGrokBotUserComputerRequest: {
        name: "CancelGrokBotUserComputerRequest",
        I: CancelGrokBotUserComputerRequestRequest,
        O: CancelGrokBotUserComputerRequestResponse,
        kind: MethodKind.Unary
      },
      endGrokBotBoxHandoff: {
        name: "EndGrokBotBoxHandoff",
        I: EndGrokBotBoxHandoffRequest,
        O: EndGrokBotBoxHandoffResponse,
        kind: MethodKind.Unary
      },
      requestGrokBotRoomMemberTurn: {
        name: "RequestGrokBotRoomMemberTurn",
        I: RequestGrokBotRoomMemberTurnRequest,
        O: RequestGrokBotRoomMemberTurnResponse,
        kind: MethodKind.Unary
      },
      cancelGrokBotRoomMemberTurn: {
        name: "CancelGrokBotRoomMemberTurn",
        I: CancelGrokBotRoomMemberTurnRequest,
        O: CancelGrokBotRoomMemberTurnResponse,
        kind: MethodKind.Unary
      },
      deliverGrokBotRoomMemberTurnResult: {
        name: "DeliverGrokBotRoomMemberTurnResult",
        I: DeliverGrokBotRoomMemberTurnResultRequest,
        O: DeliverGrokBotRoomMemberTurnResultResponse,
        kind: MethodKind.Unary
      },
      createGrokBotRoom: {
        name: "CreateGrokBotRoom",
        I: CreateGrokBotRoomRequest,
        O: CreateGrokBotRoomResponse,
        kind: MethodKind.Unary
      },
      setGrokBotRoomMembers: {
        name: "SetGrokBotRoomMembers",
        I: SetGrokBotRoomMembersRequest,
        O: SetGrokBotRoomMembersResponse,
        kind: MethodKind.Unary
      },
      addGrokBotRoomPeople: {
        name: "AddGrokBotRoomPeople",
        I: AddGrokBotRoomPeopleRequest,
        O: AddGrokBotRoomPeopleResponse,
        kind: MethodKind.Unary
      },
      removeGrokBotRoomPeople: {
        name: "RemoveGrokBotRoomPeople",
        I: RemoveGrokBotRoomPeopleRequest,
        O: RemoveGrokBotRoomPeopleResponse,
        kind: MethodKind.Unary
      },
      ensureGrokBotPullRequestChat: {
        name: "EnsureGrokBotPullRequestChat",
        I: EnsureGrokBotPullRequestChatRequest,
        O: EnsureGrokBotPullRequestChatResponse,
        kind: MethodKind.Unary
      },
      listGrokBotPullRequestChatEntries: {
        name: "ListGrokBotPullRequestChatEntries",
        I: ListGrokBotPullRequestChatEntriesRequest,
        O: ListGrokBotTranscriptEntriesResponse,
        kind: MethodKind.Unary
      },
      sendGrokBotPullRequestChatMessage: {
        name: "SendGrokBotPullRequestChatMessage",
        I: SendGrokBotPullRequestChatMessageRequest,
        O: SendGrokBotPullRequestChatMessageResponse,
        kind: MethodKind.Unary
      },
      getGrokBotSlackInstallState: {
        name: "GetGrokBotSlackInstallState",
        I: GetGrokBotSlackInstallStateRequest,
        O: GetGrokBotSlackInstallStateResponse,
        kind: MethodKind.Unary
      },
      startGrokBotSlackConnect: {
        name: "StartGrokBotSlackConnect",
        I: StartGrokBotSlackConnectRequest,
        O: StartGrokBotSlackConnectResponse,
        kind: MethodKind.Unary
      },
      installGrokBotSlackApp: {
        name: "InstallGrokBotSlackApp",
        I: InstallGrokBotSlackAppRequest,
        O: InstallGrokBotSlackAppResponse,
        kind: MethodKind.Unary
      },
      reinstallGrokBotSlackApp: {
        name: "ReinstallGrokBotSlackApp",
        I: ReinstallGrokBotSlackAppRequest,
        O: ReinstallGrokBotSlackAppResponse,
        kind: MethodKind.Unary
      },
      uninstallGrokBotSlackApp: {
        name: "UninstallGrokBotSlackApp",
        I: UninstallGrokBotSlackAppRequest,
        O: UninstallGrokBotSlackAppResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTeamsInstallState: {
        name: "GetGrokBotTeamsInstallState",
        I: GetGrokBotTeamsInstallStateRequest,
        O: GetGrokBotTeamsInstallStateResponse,
        kind: MethodKind.Unary
      },
      startGrokBotTeamsConnect: {
        name: "StartGrokBotTeamsConnect",
        I: StartGrokBotTeamsConnectRequest,
        O: StartGrokBotTeamsConnectResponse,
        kind: MethodKind.Unary
      },
      installGrokBotTeamsApp: {
        name: "InstallGrokBotTeamsApp",
        I: InstallGrokBotTeamsAppRequest,
        O: InstallGrokBotTeamsAppResponse,
        kind: MethodKind.Unary
      },
      reinstallGrokBotTeamsApp: {
        name: "ReinstallGrokBotTeamsApp",
        I: ReinstallGrokBotTeamsAppRequest,
        O: ReinstallGrokBotTeamsAppResponse,
        kind: MethodKind.Unary
      },
      uninstallGrokBotTeamsApp: {
        name: "UninstallGrokBotTeamsApp",
        I: UninstallGrokBotTeamsAppRequest,
        O: UninstallGrokBotTeamsAppResponse,
        kind: MethodKind.Unary
      },
      addGrokBotTeamsAppToTeam: {
        name: "AddGrokBotTeamsAppToTeam",
        I: AddGrokBotTeamsAppToTeamRequest,
        O: AddGrokBotTeamsAppToTeamResponse,
        kind: MethodKind.Unary
      },
      createGrokBotMarketplaceListingInternal: {
        name: "CreateGrokBotMarketplaceListingInternal",
        I: CreateGrokBotMarketplaceListingInternalRequest,
        O: GrokBotMarketplaceListing,
        kind: MethodKind.Unary
      },
      listGrokBotMarketplaceListingsInternal: {
        name: "ListGrokBotMarketplaceListingsInternal",
        I: ListGrokBotMarketplaceListingsInternalRequest,
        O: ListGrokBotMarketplaceListingsInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMarketplaceListingInternal: {
        name: "GetGrokBotMarketplaceListingInternal",
        I: GetGrokBotMarketplaceListingInternalRequest,
        O: GrokBotMarketplaceListing,
        kind: MethodKind.Unary
      },
      updateGrokBotMarketplaceListingInternal: {
        name: "UpdateGrokBotMarketplaceListingInternal",
        I: UpdateGrokBotMarketplaceListingInternalRequest,
        O: GrokBotMarketplaceListing,
        kind: MethodKind.Unary
      },
      setGrokBotMarketplaceListingStatusInternal: {
        name: "SetGrokBotMarketplaceListingStatusInternal",
        I: SetGrokBotMarketplaceListingStatusInternalRequest,
        O: GrokBotMarketplaceListing,
        kind: MethodKind.Unary
      },
      presignGrokBotMarketplaceImageUploadInternal: {
        name: "PresignGrokBotMarketplaceImageUploadInternal",
        I: PresignGrokBotMarketplaceImageUploadInternalRequest,
        O: PresignGrokBotMarketplaceImageUploadInternalResponse,
        kind: MethodKind.Unary
      },
      createGrokBotMarketplaceCreatorInternal: {
        name: "CreateGrokBotMarketplaceCreatorInternal",
        I: CreateGrokBotMarketplaceCreatorInternalRequest,
        O: GrokBotMarketplaceCreator,
        kind: MethodKind.Unary
      },
      listGrokBotMarketplaceCreatorsInternal: {
        name: "ListGrokBotMarketplaceCreatorsInternal",
        I: ListGrokBotMarketplaceCreatorsInternalRequest,
        O: ListGrokBotMarketplaceCreatorsInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMarketplaceCreatorInternal: {
        name: "GetGrokBotMarketplaceCreatorInternal",
        I: GetGrokBotMarketplaceCreatorInternalRequest,
        O: GrokBotMarketplaceCreator,
        kind: MethodKind.Unary
      },
      updateGrokBotMarketplaceCreatorInternal: {
        name: "UpdateGrokBotMarketplaceCreatorInternal",
        I: UpdateGrokBotMarketplaceCreatorInternalRequest,
        O: GrokBotMarketplaceCreator,
        kind: MethodKind.Unary
      },
      presignGrokBotMarketplaceCreatorProfileUploadInternal: {
        name: "PresignGrokBotMarketplaceCreatorProfileUploadInternal",
        I: PresignGrokBotMarketplaceCreatorProfileUploadInternalRequest,
        O: PresignGrokBotMarketplaceImageUploadInternalResponse,
        kind: MethodKind.Unary
      },
      previewGrokBotMarketplaceSourceInternal: {
        name: "PreviewGrokBotMarketplaceSourceInternal",
        I: PreviewGrokBotMarketplaceSourceInternalRequest,
        O: PreviewGrokBotMarketplaceSourceInternalResponse,
        kind: MethodKind.Unary
      },
      createGrokBotMarketplaceCategoryInternal: {
        name: "CreateGrokBotMarketplaceCategoryInternal",
        I: CreateGrokBotMarketplaceCategoryInternalRequest,
        O: GrokBotMarketplaceCategory,
        kind: MethodKind.Unary
      },
      listGrokBotMarketplaceCategoriesInternal: {
        name: "ListGrokBotMarketplaceCategoriesInternal",
        I: ListGrokBotMarketplaceCategoriesInternalRequest,
        O: ListGrokBotMarketplaceCategoriesInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMarketplaceCategoryInternal: {
        name: "GetGrokBotMarketplaceCategoryInternal",
        I: GetGrokBotMarketplaceCategoryInternalRequest,
        O: GrokBotMarketplaceCategory,
        kind: MethodKind.Unary
      },
      updateGrokBotMarketplaceCategoryInternal: {
        name: "UpdateGrokBotMarketplaceCategoryInternal",
        I: UpdateGrokBotMarketplaceCategoryInternalRequest,
        O: GrokBotMarketplaceCategory,
        kind: MethodKind.Unary
      },
      getGrokBotMarketplaceListingTemplateInternal: {
        name: "GetGrokBotMarketplaceListingTemplateInternal",
        I: GetGrokBotMarketplaceListingTemplateInternalRequest,
        O: GetGrokBotMarketplaceListingTemplateInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMarketplaceListingSourceTemplateInternal: {
        name: "GetGrokBotMarketplaceListingSourceTemplateInternal",
        I: GetGrokBotMarketplaceListingSourceTemplateInternalRequest,
        O: GetGrokBotMarketplaceListingSourceTemplateInternalResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotMarketplaceListingInternal: {
        name: "DeleteGrokBotMarketplaceListingInternal",
        I: DeleteGrokBotMarketplaceListingInternalRequest,
        O: DeleteGrokBotMarketplaceListingInternalResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotMarketplaceListingTemplateInternal: {
        name: "UpdateGrokBotMarketplaceListingTemplateInternal",
        I: UpdateGrokBotMarketplaceListingTemplateInternalRequest,
        O: GetGrokBotMarketplaceListingTemplateInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTemplateForOperatorInternal: {
        name: "GetGrokBotTemplateForOperatorInternal",
        I: GetGrokBotTemplateForOperatorInternalRequest,
        O: GrokBotTemplateOperatorView,
        kind: MethodKind.Unary
      },
      setGrokBotTemplateCreatorAttributionInternal: {
        name: "SetGrokBotTemplateCreatorAttributionInternal",
        I: SetGrokBotTemplateCreatorAttributionInternalRequest,
        O: GrokBotTemplateOperatorView,
        kind: MethodKind.Unary
      },
      getGrokBotHarnessMigrationStatusInternal: {
        name: "GetGrokBotHarnessMigrationStatusInternal",
        I: GetGrokBotHarnessMigrationStatusInternalRequest,
        O: GetGrokBotHarnessMigrationStatusInternalResponse,
        kind: MethodKind.Unary
      },
      clearGrokBotHarnessMigrationHoldInternal: {
        name: "ClearGrokBotHarnessMigrationHoldInternal",
        I: ClearGrokBotHarnessMigrationHoldInternalRequest,
        O: ClearGrokBotHarnessMigrationHoldInternalResponse,
        kind: MethodKind.Unary
      },
      previewInternalPrimaryBotMigration: {
        name: "PreviewInternalPrimaryBotMigration",
        I: PreviewInternalPrimaryBotMigrationRequest,
        O: PreviewInternalPrimaryBotMigrationResponse,
        kind: MethodKind.Unary
      },
      executeInternalPrimaryBotMigration: {
        name: "ExecuteInternalPrimaryBotMigration",
        I: ExecuteInternalPrimaryBotMigrationRequest,
        O: ExecuteInternalPrimaryBotMigrationResponse,
        kind: MethodKind.Unary
      },
      listGrokBotUserFormVaultEntries: {
        name: "ListGrokBotUserFormVaultEntries",
        I: ListGrokBotUserFormVaultEntriesRequest,
        O: ListGrokBotUserFormVaultEntriesResponse,
        kind: MethodKind.Unary
      },
      upsertGrokBotUserFormVaultEntry: {
        name: "UpsertGrokBotUserFormVaultEntry",
        I: UpsertGrokBotUserFormVaultEntryRequest,
        O: UpsertGrokBotUserFormVaultEntryResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotUserFormVaultEntry: {
        name: "DeleteGrokBotUserFormVaultEntry",
        I: DeleteGrokBotUserFormVaultEntryRequest,
        O: DeleteGrokBotUserFormVaultEntryResponse,
        kind: MethodKind.Unary
      },
      listGrokBotUserFormVaultKeys: {
        name: "ListGrokBotUserFormVaultKeys",
        I: ListGrokBotUserFormVaultKeysRequest,
        O: ListGrokBotUserFormVaultKeysResponse,
        kind: MethodKind.Unary
      },
      publishGrokBotUserSkillsSnapshot: {
        name: "PublishGrokBotUserSkillsSnapshot",
        I: PublishGrokBotUserSkillsSnapshotRequest,
        O: PublishGrokBotUserSkillsSnapshotResponse,
        kind: MethodKind.Unary
      },
      invalidateGrokBotUserSkillsCache: {
        name: "InvalidateGrokBotUserSkillsCache",
        I: InvalidateGrokBotUserSkillsCacheRequest,
        O: InvalidateGrokBotUserSkillsCacheResponse,
        kind: MethodKind.Unary
      },
      getGrokBotOnePasswordExtensionDownload: {
        name: "GetGrokBotOnePasswordExtensionDownload",
        I: GetGrokBotOnePasswordExtensionDownloadRequest,
        O: GetGrokBotOnePasswordExtensionDownloadResponse,
        kind: MethodKind.Unary
      },
      adminListGrokBotSessionBoxes: {
        name: "AdminListGrokBotSessionBoxes",
        I: AdminListGrokBotSessionBoxesRequest,
        O: AdminListGrokBotSessionBoxesResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotSessionBox: {
        name: "AdminGetGrokBotSessionBox",
        I: AdminGetGrokBotSessionBoxRequest,
        O: AdminGetGrokBotSessionBoxResponse,
        kind: MethodKind.Unary
      },
      adminReapGrokBotSessionBoxNow: {
        name: "AdminReapGrokBotSessionBoxNow",
        I: AdminReapGrokBotSessionBoxNowRequest,
        O: AdminReapGrokBotSessionBoxNowResponse,
        kind: MethodKind.Unary
      },
      adminHibernateGrokBotSessionBox: {
        name: "AdminHibernateGrokBotSessionBox",
        I: AdminHibernateGrokBotSessionBoxRequest,
        O: AdminHibernateGrokBotSessionBoxResponse,
        kind: MethodKind.Unary
      },
      adminForceDeleteGrokBotSessionBox: {
        name: "AdminForceDeleteGrokBotSessionBox",
        I: AdminForceDeleteGrokBotSessionBoxRequest,
        O: AdminForceDeleteGrokBotSessionBoxResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotAgentDefinition: {
        name: "AdminGetGrokBotAgentDefinition",
        I: AdminGetGrokBotAgentDefinitionRequest,
        O: AdminGetGrokBotAgentDefinitionResponse,
        kind: MethodKind.Unary
      },
      adminListGrokBotTeamAgents: {
        name: "AdminListGrokBotTeamAgents",
        I: AdminListGrokBotTeamAgentsRequest,
        O: AdminListGrokBotTeamAgentsResponse,
        kind: MethodKind.Unary
      },
      adminDeleteGrokBotAgent: {
        name: "AdminDeleteGrokBotAgent",
        I: AdminDeleteGrokBotAgentRequest,
        O: AdminDeleteGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      adminRetryGrokBotSlackAppRemoval: {
        name: "AdminRetryGrokBotSlackAppRemoval",
        I: AdminRetryGrokBotSlackAppRemovalRequest,
        O: AdminRetryGrokBotSlackAppRemovalResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotTeamAgentSharedState: {
        name: "AdminGetGrokBotTeamAgentSharedState",
        I: AdminGetGrokBotTeamAgentSharedStateRequest,
        O: AdminGetGrokBotTeamAgentSharedStateResponse,
        kind: MethodKind.Unary
      },
      adminListGrokBotEmailInboxes: {
        name: "AdminListGrokBotEmailInboxes",
        I: AdminListGrokBotEmailInboxesRequest,
        O: AdminListGrokBotEmailInboxesResponse,
        kind: MethodKind.Unary
      },
      adminListGrokBotEmailMessages: {
        name: "AdminListGrokBotEmailMessages",
        I: AdminListGrokBotEmailMessagesRequest,
        O: AdminListGrokBotEmailMessagesResponse,
        kind: MethodKind.Unary
      },
      adminSendGrokBotTestEmail: {
        name: "AdminSendGrokBotTestEmail",
        I: AdminSendGrokBotTestEmailRequest,
        O: AdminSendGrokBotTestEmailResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotEmailSendingState: {
        name: "AdminGetGrokBotEmailSendingState",
        I: AdminGetGrokBotEmailSendingStateRequest,
        O: AdminGrokBotEmailSendingStateResponse,
        kind: MethodKind.Unary
      },
      adminSetGrokBotEmailSendingState: {
        name: "AdminSetGrokBotEmailSendingState",
        I: AdminSetGrokBotEmailSendingStateRequest,
        O: AdminGrokBotEmailSendingStateResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotEmailLimits: {
        name: "AdminGetGrokBotEmailLimits",
        I: AdminGetGrokBotEmailLimitsRequest,
        O: AdminGrokBotEmailLimitsResponse,
        kind: MethodKind.Unary
      },
      adminSetGrokBotEmailThresholds: {
        name: "AdminSetGrokBotEmailThresholds",
        I: AdminSetGrokBotEmailThresholdsRequest,
        O: AdminGrokBotEmailLimitsResponse,
        kind: MethodKind.Unary
      },
      adminListGrokBotEmailSuppressions: {
        name: "AdminListGrokBotEmailSuppressions",
        I: AdminListGrokBotEmailSuppressionsRequest,
        O: AdminListGrokBotEmailSuppressionsResponse,
        kind: MethodKind.Unary
      },
      adminAddGrokBotEmailSuppression: {
        name: "AdminAddGrokBotEmailSuppression",
        I: AdminAddGrokBotEmailSuppressionRequest,
        O: AdminAddGrokBotEmailSuppressionResponse,
        kind: MethodKind.Unary
      },
      adminRemoveGrokBotEmailSuppressions: {
        name: "AdminRemoveGrokBotEmailSuppressions",
        I: AdminRemoveGrokBotEmailSuppressionsRequest,
        O: AdminRemoveGrokBotEmailSuppressionsResponse,
        kind: MethodKind.Unary
      },
      adminLookupGrokBotMeetings: {
        name: "AdminLookupGrokBotMeetings",
        I: AdminLookupGrokBotMeetingsRequest,
        O: AdminLookupGrokBotMeetingsResponse,
        kind: MethodKind.Unary
      },
      adminLookupGrokBotMeetingsByAgent: {
        name: "AdminLookupGrokBotMeetingsByAgent",
        I: AdminLookupGrokBotMeetingsByAgentRequest,
        O: AdminLookupGrokBotMeetingsByAgentResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotMeetingJoinConsent: {
        name: "AdminGetGrokBotMeetingJoinConsent",
        I: AdminGetGrokBotMeetingJoinConsentRequest,
        O: AdminGetGrokBotMeetingJoinConsentResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotMeetingTranscript: {
        name: "AdminGetGrokBotMeetingTranscript",
        I: AdminGetGrokBotMeetingTranscriptRequest,
        O: AdminGetGrokBotMeetingTranscriptResponse,
        kind: MethodKind.Unary
      },
      adminMintGrokBotMeetingAvatarLinks: {
        name: "AdminMintGrokBotMeetingAvatarLinks",
        I: AdminMintGrokBotMeetingAvatarLinksRequest,
        O: AdminMintGrokBotMeetingAvatarLinksResponse,
        kind: MethodKind.Unary
      },
      adminGetGrokBotMeetingSummaryVersions: {
        name: "AdminGetGrokBotMeetingSummaryVersions",
        I: AdminGetGrokBotMeetingSummaryVersionsRequest,
        O: AdminGetGrokBotMeetingSummaryVersionsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotEgressPolicy: {
        name: "GetGrokBotEgressPolicy",
        I: GetGrokBotEgressPolicyRequest,
        O: GetGrokBotEgressPolicyResponse,
        kind: MethodKind.Unary
      },
      voiceCallHarnessSession: {
        name: "VoiceCallHarnessSession",
        I: VoiceCallHarnessSessionRequest,
        O: VoiceCallHarnessSessionResponse,
        kind: MethodKind.Unary
      },
      voiceCallHarnessTool: {
        name: "VoiceCallHarnessTool",
        I: VoiceCallHarnessToolRequest,
        O: VoiceCallHarnessToolResponse,
        kind: MethodKind.Unary
      },
      createGrokBotChangelogInternal: {
        name: "CreateGrokBotChangelogInternal",
        I: CreateGrokBotChangelogInternalRequest,
        O: GrokBotChangelog,
        kind: MethodKind.Unary
      },
      listGrokBotChangelogsInternal: {
        name: "ListGrokBotChangelogsInternal",
        I: ListGrokBotChangelogsInternalRequest,
        O: ListGrokBotChangelogsInternalResponse,
        kind: MethodKind.Unary
      },
      getGrokBotChangelogInternal: {
        name: "GetGrokBotChangelogInternal",
        I: GetGrokBotChangelogInternalRequest,
        O: GrokBotChangelog,
        kind: MethodKind.Unary
      },
      updateGrokBotChangelogInternal: {
        name: "UpdateGrokBotChangelogInternal",
        I: UpdateGrokBotChangelogInternalRequest,
        O: GrokBotChangelog,
        kind: MethodKind.Unary
      },
      setGrokBotChangelogStatusInternal: {
        name: "SetGrokBotChangelogStatusInternal",
        I: SetGrokBotChangelogStatusInternalRequest,
        O: GrokBotChangelog,
        kind: MethodKind.Unary
      },
      ensureGrokBotCursorMainBot: {
        name: "EnsureGrokBotCursorMainBot",
        I: EnsureGrokBotCursorMainBotRequest,
        O: EnsureGrokBotCursorMainBotResponse,
        kind: MethodKind.Unary
      }