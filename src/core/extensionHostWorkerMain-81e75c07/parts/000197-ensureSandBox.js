ensureSandBox: {
        name: "EnsureSandBox",
        I: EnsureSandBoxRequest,
        O: EnsureSandBoxResponse,
        kind: MethodKind.Unary
      },
      ensureSandBoxWindow: {
        name: "EnsureSandBoxWindow",
        I: EnsureSandBoxWindowRequest,
        O: EnsureSandBoxResponse,
        kind: MethodKind.Unary
      },
      recreateSandBox: {
        name: "RecreateSandBox",
        I: RecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      forceRecreateSandBox: {
        name: "ForceRecreateSandBox",
        I: ForceRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminRecreateSandBox: {
        name: "AdminRecreateSandBox",
        I: AdminRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminForceRecreateSandBox: {
        name: "AdminForceRecreateSandBox",
        I: AdminForceRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminBreakGlassDeleteSandBoxPod: {
        name: "AdminBreakGlassDeleteSandBoxPod",
        I: AdminBreakGlassDeleteSandBoxPodRequest,
        O: AdminBreakGlassDeleteSandBoxPodResponse,
        kind: MethodKind.Unary
      },
      presignSandBoxStoreWrites: {
        name: "PresignSandBoxStoreWrites",
        I: PresignSandBoxStoreWritesRequest,
        O: PresignSandBoxStoreWritesResponse,
        kind: MethodKind.Unary
      },
      completeSandBoxStoreMultipartWrites: {
        name: "CompleteSandBoxStoreMultipartWrites",
        I: CompleteSandBoxStoreMultipartWritesRequest,
        O: CompleteSandBoxStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      commitSandBoxStoreManifest: {
        name: "CommitSandBoxStoreManifest",
        I: CommitSandBoxStoreManifestRequest,
        O: CommitSandBoxStoreManifestResponse,
        kind: MethodKind.Unary
      },
      abortSandBoxStoreMultipartWrites: {
        name: "AbortSandBoxStoreMultipartWrites",
        I: AbortSandBoxStoreMultipartWritesRequest,
        O: AbortSandBoxStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      presignSandBoxStoreReads: {
        name: "PresignSandBoxStoreReads",
        I: PresignSandBoxStoreReadsRequest,
        O: PresignSandBoxStoreReadsResponse,
        kind: MethodKind.Unary
      },
      statSandBoxStoreObject: {
        name: "StatSandBoxStoreObject",
        I: StatSandBoxStoreObjectRequest,
        O: StatSandBoxStoreObjectResponse,
        kind: MethodKind.Unary
      },
      listSandBoxStoreObjects: {
        name: "ListSandBoxStoreObjects",
        I: ListSandBoxStoreObjectsRequest,
        O: ListSandBoxStoreObjectsResponse,
        kind: MethodKind.Unary
      },
      adminGetSandBoxStoreStatus: {
        name: "AdminGetSandBoxStoreStatus",
        I: AdminSandBoxStoreStatusRequest,
        O: AdminSandBoxStoreStatusResponse,
        kind: MethodKind.Unary
      },
      adminUpdateSandBoxHost: {
        name: "AdminUpdateSandBoxHost",
        I: AdminUpdateSandBoxHostRequest,
        O: AdminUpdateSandBoxHostResponse,
        kind: MethodKind.Unary
      },
      adminGetSandBoxHostStatus: {
        name: "AdminGetSandBoxHostStatus",
        I: AdminSandBoxHostStatusRequest,
        O: AdminSandBoxHostStatusResponse,
        kind: MethodKind.Unary
      },
      adminSnapshotSandBoxStore: {
        name: "AdminSnapshotSandBoxStore",
        I: AdminSnapshotSandBoxStoreRequest,
        O: AdminSnapshotSandBoxStoreResponse,
        kind: MethodKind.Unary
      },
      adminListSandBoxStoreManifestVersions: {
        name: "AdminListSandBoxStoreManifestVersions",
        I: AdminListSandBoxStoreManifestVersionsRequest,
        O: AdminListSandBoxStoreManifestVersionsResponse,
        kind: MethodKind.Unary
      },
      adminStatSandBoxStoreObject: {
        name: "AdminStatSandBoxStoreObject",
        I: AdminStatSandBoxStoreObjectRequest,
        O: AdminStatSandBoxStoreObjectResponse,
        kind: MethodKind.Unary
      },
      adminRestoreSandBoxStoreSnapshot: {
        name: "AdminRestoreSandBoxStoreSnapshot",
        I: AdminRestoreSandBoxStoreSnapshotRequest,
        O: AdminRestoreSandBoxStoreSnapshotResponse,
        kind: MethodKind.Unary
      },
      adminHibernateSandBox: {
        name: "AdminHibernateSandBox",
        I: AdminHibernateSandBoxRequest,
        O: AdminHibernateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminRefreshSandBoxEgress: {
        name: "AdminRefreshSandBoxEgress",
        I: AdminRefreshSandBoxEgressRequest,
        O: AdminRefreshSandBoxEgressResponse,
        kind: MethodKind.Unary
      },
      adminListSandAgents: {
        name: "AdminListSandAgents",
        I: AdminListSandAgentsRequest,
        O: AdminListSandAgentsResponse,
        kind: MethodKind.Unary
      },
      adminGetSandAgentTranscriptPage: {
        name: "AdminGetSandAgentTranscriptPage",
        I: AdminGetSandAgentTranscriptPageRequest,
        O: AdminGetSandAgentTranscriptPageResponse,
        kind: MethodKind.Unary
      },
      watchSandBoxMigration: {
        name: "WatchSandBoxMigration",
        I: WatchSandBoxMigrationRequest,
        O: SandBoxMigrationEvent,
        kind: MethodKind.ServerStreaming
      },
      adminWatchSandBoxMigration: {
        name: "AdminWatchSandBoxMigration",
        I: AdminWatchSandBoxMigrationRequest,
        O: SandBoxMigrationEvent,
        kind: MethodKind.ServerStreaming
      },
      getSandBoxRunState: {
        name: "GetSandBoxRunState",
        I: GetSandBoxRunStateRequest,
        O: GetSandBoxRunStateResponse,
        kind: MethodKind.Unary
      },
      getSandBoxUpgradeSchedule: {
        name: "GetSandBoxUpgradeSchedule",
        I: GetSandBoxUpgradeScheduleRequest,
        O: GetSandBoxUpgradeScheduleResponse,
        kind: MethodKind.Unary
      },
      scheduleSandBoxUpgrade: {
        name: "ScheduleSandBoxUpgrade",
        I: ScheduleSandBoxUpgradeRequest,
        O: ScheduleSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      cancelSandBoxUpgrade: {
        name: "CancelSandBoxUpgrade",
        I: CancelSandBoxUpgradeRequest,
        O: CancelSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      rescheduleSandBoxUpgrade: {
        name: "RescheduleSandBoxUpgrade",
        I: RescheduleSandBoxUpgradeRequest,
        O: RescheduleSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      listSandBoxes: {
        name: "ListSandBoxes",
        I: ListSandBoxesRequest,
        O: ListSandBoxesResponse,
        kind: MethodKind.Unary
      },
      notifySandAgentTurnFinished: {
        name: "NotifySandAgentTurnFinished",
        I: NotifySandAgentTurnFinishedRequest,
        O: NotifySandAgentTurnFinishedResponse,
        kind: MethodKind.Unary
      },
      listSandSetupManifests: {
        name: "ListSandSetupManifests",
        I: ListSandSetupManifestsRequest,
        O: ListSandSetupManifestsResponse,
        kind: MethodKind.Unary
      },
      listTeamSandSetupManifests: {
        name: "ListTeamSandSetupManifests",
        I: ListTeamSandSetupManifestsRequest,
        O: ListTeamSandSetupManifestsResponse,
        kind: MethodKind.Unary
      },
      saveTeamSandSetupManifest: {
        name: "SaveTeamSandSetupManifest",
        I: SaveTeamSandSetupManifestRequest,
        O: SaveTeamSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      deleteTeamSandSetupManifest: {
        name: "DeleteTeamSandSetupManifest",
        I: DeleteTeamSandSetupManifestRequest,
        O: DeleteTeamSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      listTeamGroupSandSetupManifests: {
        name: "ListTeamGroupSandSetupManifests",
        I: ListTeamGroupSandSetupManifestsRequest,
        O: ListTeamGroupSandSetupManifestsResponse,
        kind: MethodKind.Unary
      },
      saveTeamGroupSandSetupManifest: {
        name: "SaveTeamGroupSandSetupManifest",
        I: SaveTeamGroupSandSetupManifestRequest,
        O: SaveTeamGroupSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      deleteTeamGroupSandSetupManifest: {
        name: "DeleteTeamGroupSandSetupManifest",
        I: DeleteTeamGroupSandSetupManifestRequest,
        O: DeleteTeamGroupSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      deleteTeamGrokBot: {
        name: "DeleteTeamGrokBot",
        I: DeleteTeamGrokBotRequest,
        O: DeleteTeamGrokBotResponse,
        kind: MethodKind.Unary
      },
      listTeamMemberSandBoxes: {
        name: "ListTeamMemberSandBoxes",
        I: ListTeamMemberSandBoxesRequest,
        O: ListTeamMemberSandBoxesResponse,
        kind: MethodKind.Unary
      },
      killTeamMemberSandBox: {
        name: "KillTeamMemberSandBox",
        I: KillTeamMemberSandBoxRequest,
        O: KillTeamMemberSandBoxResponse,
        kind: MethodKind.Unary
      },
      recreateTeamMemberSandBox: {
        name: "RecreateTeamMemberSandBox",
        I: RecreateTeamMemberSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      getTeamMemberSandBoxMigrationStatus: {
        name: "GetTeamMemberSandBoxMigrationStatus",
        I: GetTeamMemberSandBoxMigrationStatusRequest,
        O: GetTeamMemberSandBoxMigrationStatusResponse,
        kind: MethodKind.Unary
      },
      startBulkTeamMemberSandBoxOperation: {
        name: "StartBulkTeamMemberSandBoxOperation",
        I: StartBulkTeamMemberSandBoxOperationRequest,
        O: StartBulkTeamMemberSandBoxOperationResponse,
        kind: MethodKind.Unary
      },
      getBulkTeamMemberSandBoxOperationStatus: {
        name: "GetBulkTeamMemberSandBoxOperationStatus",
        I: GetBulkTeamMemberSandBoxOperationStatusRequest,
        O: GetBulkTeamMemberSandBoxOperationStatusResponse,
        kind: MethodKind.Unary
      },
      mintSandVoiceCallSecret: {
        name: "MintSandVoiceCallSecret",
        I: MintSandVoiceCallSecretRequest,
        O: MintSandVoiceCallSecretResponse,
        kind: MethodKind.Unary
      },
      beginOnePasswordConnection: {
        name: "BeginOnePasswordConnection",
        I: BeginOnePasswordConnectionRequest,
        O: BeginOnePasswordConnectionResponse,
        kind: MethodKind.Unary
      },
      completeOnePasswordConnection: {
        name: "CompleteOnePasswordConnection",
        I: CompleteOnePasswordConnectionRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      getOnePasswordState: {
        name: "GetOnePasswordState",
        I: GetOnePasswordStateRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      syncOnePasswordConnections: {
        name: "SyncOnePasswordConnections",
        I: SyncOnePasswordConnectionsRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      deleteOnePasswordConnection: {
        name: "DeleteOnePasswordConnection",
        I: DeleteOnePasswordConnectionRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      startOnePasswordOAuth: {
        name: "StartOnePasswordOAuth",
        I: StartOnePasswordOAuthRequest,
        O: StartOnePasswordOAuthResponse,
        kind: MethodKind.Unary
      },
      storeOnePasswordIntegrationKey: {
        name: "StoreOnePasswordIntegrationKey",
        I: StoreOnePasswordIntegrationKeyRequest,
        O: StoreOnePasswordIntegrationKeyResponse,
        kind: MethodKind.Unary
      },
      completeOnePasswordOAuth: {
        name: "CompleteOnePasswordOAuth",
        I: CompleteOnePasswordOAuthRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      approveOnePasswordCredentialRequest: {
        name: "ApproveOnePasswordCredentialRequest",
        I: ApproveOnePasswordCredentialRequestRequest,
        O: OnePasswordCredentialDecisionResponse,
        kind: MethodKind.Unary
      },
      denyOnePasswordCredentialRequest: {
        name: "DenyOnePasswordCredentialRequest",
        I: DenyOnePasswordCredentialRequestRequest,
        O: OnePasswordCredentialDecisionResponse,
        kind: MethodKind.Unary
      },
      commitGrokBotTranscriptEntries: {
        name: "CommitGrokBotTranscriptEntries",
        I: CommitGrokBotTranscriptEntriesRequest,
        O: CommitGrokBotTranscriptEntriesResponse,
        kind: MethodKind.Unary
      },
      listGrokBotTranscriptEntries: {
        name: "ListGrokBotTranscriptEntries",
        I: ListGrokBotTranscriptEntriesRequest,
        O: ListGrokBotTranscriptEntriesResponse,
        kind: MethodKind.Unary
      },
      watchGrokBotTranscripts: {
        name: "WatchGrokBotTranscripts",
        I: WatchGrokBotTranscriptsRequest,
        O: GrokBotTranscriptWatchFrame,
        kind: MethodKind.ServerStreaming
      },
      setGrokBotAgentClientState: {
        name: "SetGrokBotAgentClientState",
        I: SetGrokBotAgentClientStateRequest,
        O: SetGrokBotAgentClientStateResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentStatuses: {
        name: "ListGrokBotAgentStatuses",
        I: ListGrokBotAgentStatusesRequest,
        O: ListGrokBotAgentStatusesResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentSessions: {
        name: "ListGrokBotAgentSessions",
        I: ListGrokBotAgentSessionsRequest,
        O: ListGrokBotAgentSessionsResponse,
        kind: MethodKind.Unary
      },
      readGrokBotAgentAttachmentChunk: {
        name: "ReadGrokBotAgentAttachmentChunk",
        I: ReadGrokBotAgentAttachmentChunkRequest,
        O: ReadGrokBotAgentAttachmentChunkResponse,
        kind: MethodKind.Unary
      },
      resolveGrokBotAttachmentReads: {
        name: "ResolveGrokBotAttachmentReads",
        I: ResolveGrokBotAttachmentReadsRequest,
        O: ResolveGrokBotAttachmentReadsResponse,
        kind: MethodKind.Unary
      },
      readGrokBotGroupChatDocument: {
        name: "ReadGrokBotGroupChatDocument",
        I: ReadGrokBotGroupChatDocumentRequest,
        O: ReadGrokBotGroupChatDocumentResponse,
        kind: MethodKind.Unary
      },
      readGrokBotGroupChatCanvas: {
        name: "ReadGrokBotGroupChatCanvas",
        I: ReadGrokBotGroupChatCanvasRequest,
        O: ReadGrokBotGroupChatCanvasResponse,
        kind: MethodKind.Unary
      },
      readGrokBotMcpAppDocument: {
        name: "ReadGrokBotMcpAppDocument",
        I: ReadGrokBotMcpAppDocumentRequest,
        O: ReadGrokBotMcpAppDocumentResponse,
        kind: MethodKind.Unary
      },
      uploadGrokBotAgentAttachmentChunk: {
        name: "UploadGrokBotAgentAttachmentChunk",
        I: UploadGrokBotAgentAttachmentChunkRequest,
        O: UploadGrokBotAgentAttachmentChunkResponse,
        kind: MethodKind.Unary
      },
      beginGrokBotAttachmentUpload: {
        name: "BeginGrokBotAttachmentUpload",
        I: BeginGrokBotAttachmentUploadRequest,
        O: BeginGrokBotAttachmentUploadResponse,
        kind: MethodKind.Unary
      },
      presignGrokBotAttachmentUploadParts: {
        name: "PresignGrokBotAttachmentUploadParts",
        I: PresignGrokBotAttachmentUploadPartsRequest,
        O: PresignGrokBotAttachmentUploadPartsResponse,
        kind: MethodKind.Unary
      },
      completeGrokBotAttachmentUpload: {
        name: "CompleteGrokBotAttachmentUpload",
        I: CompleteGrokBotAttachmentUploadRequest,
        O: CompleteGrokBotAttachmentUploadResponse,
        kind: MethodKind.Unary
      },
      abortGrokBotAttachmentUpload: {
        name: "AbortGrokBotAttachmentUpload",
        I: AbortGrokBotAttachmentUploadRequest,
        O: AbortGrokBotAttachmentUploadResponse,
        kind: MethodKind.Unary
      },
      reportGrokBotClientPresence: {
        name: "ReportGrokBotClientPresence",
        I: ReportGrokBotClientPresenceRequest,
        O: ReportGrokBotClientPresenceResponse,
        kind: MethodKind.Unary
      },
      reportGrokBotDesktopActivity: {
        name: "ReportGrokBotDesktopActivity",
        I: ReportGrokBotDesktopActivityRequest,
        O: ReportGrokBotDesktopActivityResponse,
        kind: MethodKind.Unary
      },
      reportGrokBotNotificationPermission: {
        name: "ReportGrokBotNotificationPermission",
        I: ReportGrokBotNotificationPermissionRequest,
        O: ReportGrokBotNotificationPermissionResponse,
        kind: MethodKind.Unary
      },
      reportSandBoxHostState: {
        name: "ReportSandBoxHostState",
        I: ReportSandBoxHostStateRequest,
        O: ReportSandBoxHostStateResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentAutomations: {
        name: "ListGrokBotAgentAutomations",
        I: ListGrokBotAgentAutomationsRequest,
        O: ListGrokBotAgentAutomationsResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAccountAutomations: {
        name: "ListGrokBotAccountAutomations",
        I: ListGrokBotAccountAutomationsRequest,
        O: ListGrokBotAccountAutomationsResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentTodos: {
        name: "ListGrokBotAgentTodos",
        I: ListGrokBotAgentTodosRequest,
        O: ListGrokBotAgentTodosResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentTasks: {
        name: "ListGrokBotAgentTasks",
        I: ListGrokBotAgentTasksRequest,
        O: ListGrokBotAgentTasksResponse,
        kind: MethodKind.Unary
      },
      listGrokBotSubagents: {
        name: "ListGrokBotSubagents",
        I: ListGrokBotSubagentsRequest,
        O: ListGrokBotSubagentsResponse,
        kind: MethodKind.Unary
      },
      markGrokBotAgentTaskDone: {
        name: "MarkGrokBotAgentTaskDone",
        I: MarkGrokBotAgentTaskDoneRequest,
        O: MarkGrokBotAgentTaskDoneResponse,
        kind: MethodKind.Unary
      },
      markGrokBotAgentTaskRead: {
        name: "MarkGrokBotAgentTaskRead",
        I: MarkGrokBotAgentTaskReadRequest,
        O: MarkGrokBotAgentTaskReadResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentTaskPinned: {
        name: "SetGrokBotAgentTaskPinned",
        I: SetGrokBotAgentTaskPinnedRequest,
        O: SetGrokBotAgentTaskPinnedResponse,
        kind: MethodKind.Unary
      },
      listGrokBotLibraryDocs: {
        name: "ListGrokBotLibraryDocs",
        I: ListGrokBotLibraryDocsRequest,
        O: ListGrokBotLibraryDocsResponse,
        kind: MethodKind.Unary
      },
      keepGrokBotTaskList: {
        name: "KeepGrokBotTaskList",
        I: KeepGrokBotTaskListRequest,
        O: KeepGrokBotTaskListResponse,
        kind: MethodKind.Unary
      },
      listGrokBotTasks: {
        name: "ListGrokBotTasks",
        I: ListGrokBotTasksRequest,
        O: ListGrokBotTasksResponse,
        kind: MethodKind.Unary
      },
      dismissGrokBotTask: {
        name: "DismissGrokBotTask",
        I: DismissGrokBotTaskRequest,
        O: DismissGrokBotTaskResponse,
        kind: MethodKind.Unary
      },
      markGrokBotTasksSeen: {
        name: "MarkGrokBotTasksSeen",
        I: MarkGrokBotTasksSeenRequest,
        O: MarkGrokBotTasksSeenResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentAutomationEnabled: {
        name: "SetGrokBotAgentAutomationEnabled",
        I: SetGrokBotAgentAutomationEnabledRequest,
        O: SetGrokBotAgentAutomationEnabledResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotAgentAutomation: {
        name: "DeleteGrokBotAgentAutomation",
        I: DeleteGrokBotAgentAutomationRequest,
        O: DeleteGrokBotAgentAutomationResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentSkills: {
        name: "ListGrokBotAgentSkills",
        I: ListGrokBotAgentSkillsRequest,
        O: ListGrokBotAgentSkillsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotUserMcpSettings: {
        name: "GetGrokBotUserMcpSettings",
        I: GetGrokBotUserMcpSettingsRequest,
        O: GetGrokBotUserMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      setGrokBotUserMcpSettings: {
        name: "SetGrokBotUserMcpSettings",
        I: SetGrokBotUserMcpSettingsRequest,
        O: SetGrokBotUserMcpSettingsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotUserRuntimeSettings: {
        name: "GetGrokBotUserRuntimeSettings",
        I: GetGrokBotUserRuntimeSettingsRequest,
        O: GetGrokBotUserRuntimeSettingsResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotUserRuntimeSettings: {
        name: "UpdateGrokBotUserRuntimeSettings",
        I: UpdateGrokBotUserRuntimeSettingsRequest,
        O: UpdateGrokBotUserRuntimeSettingsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotMcpToolPermissions: {
        name: "GetGrokBotMcpToolPermissions",
        I: GetGrokBotMcpToolPermissionsRequest,
        O: GetGrokBotMcpToolPermissionsResponse,
        kind: MethodKind.Unary
      },
      setGrokBotMcpToolPermissions: {
        name: "SetGrokBotMcpToolPermissions",
        I: SetGrokBotMcpToolPermissionsRequest,
        O: SetGrokBotMcpToolPermissionsResponse,
        kind: MethodKind.Unary
      },
      setGrokBotMainAgent: {
        name: "SetGrokBotMainAgent",
        I: SetGrokBotMainAgentRequest,
        O: SetGrokBotMainAgentResponse,
        kind: MethodKind.Unary
      },
      ensureGrokBotDefaultMainAgent: {
        name: "EnsureGrokBotDefaultMainAgent",
        I: EnsureGrokBotDefaultMainAgentRequest,
        O: EnsureGrokBotDefaultMainAgentResponse,
        kind: MethodKind.Unary
      },
      markGrokBotTermsSeen: {
        name: "MarkGrokBotTermsSeen",
        I: MarkGrokBotTermsSeenRequest,
        O: MarkGrokBotTermsSeenResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTermsSeen: {
        name: "GetGrokBotTermsSeen",
        I: GetGrokBotTermsSeenRequest,
        O: GetGrokBotTermsSeenResponse,
        kind: MethodKind.Unary
      },
      createGrokBotAgent: {
        name: "CreateGrokBotAgent",
        I: CreateGrokBotAgentRequest,
        O: CreateGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      createGrokBotTemporalAgent: {
        name: "CreateGrokBotTemporalAgent",
        I: CreateGrokBotAgentRequest,
        O: CreateGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgents: {
        name: "ListGrokBotAgents",
        I: ListGrokBotAgentsRequest,
        O: ListGrokBotAgentsResponse,
        kind: MethodKind.Unary
      },
      listGrokBotTeamAgents: {
        name: "ListGrokBotTeamAgents",
        I: ListGrokBotTeamAgentsRequest,
        O: ListGrokBotTeamAgentsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotRuntimeCapabilities: {
        name: "GetGrokBotRuntimeCapabilities",
        I: GetGrokBotRuntimeCapabilitiesRequest,
        O: GetGrokBotRuntimeCapabilitiesResponse,
        kind: MethodKind.Unary
      },
      listDeletedGrokBotAgentIds: {
        name: "ListDeletedGrokBotAgentIds",
        I: ListDeletedGrokBotAgentIdsRequest,
        O: ListDeletedGrokBotAgentIdsResponse,
        kind: MethodKind.Unary
      },
      ensureGrokBotBoxHarnessMigrationPass: {
        name: "EnsureGrokBotBoxHarnessMigrationPass",
        I: EnsureGrokBotBoxHarnessMigrationPassRequest,
        O: EnsureGrokBotBoxHarnessMigrationPassResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentVisibility: {
        name: "SetGrokBotAgentVisibility",
        I: SetGrokBotAgentVisibilityRequest,
        O: SetGrokBotAgentVisibilityResponse,
        kind: MethodKind.Unary
      },
      cloneGrokBotAgentToTeam: {
        name: "CloneGrokBotAgentToTeam",
        I: CloneGrokBotAgentToTeamRequest,
        O: CloneGrokBotAgentToTeamResponse,
        kind: MethodKind.Unary
      },
      publishGrokBotAgent: {
        name: "PublishGrokBotAgent",
        I: PublishGrokBotAgentRequest,
        O: PublishGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      unpublishGrokBotAgent: {
        name: "UnpublishGrokBotAgent",
        I: UnpublishGrokBotAgentRequest,
        O: UnpublishGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      addGrokBotAgentManager: {
        name: "AddGrokBotAgentManager",
        I: AddGrokBotAgentManagerRequest,
        O: AddGrokBotAgentManagerResponse,
        kind: MethodKind.Unary
      },
      removeGrokBotAgentManager: {
        name: "RemoveGrokBotAgentManager",
        I: RemoveGrokBotAgentManagerRequest,
        O: RemoveGrokBotAgentManagerResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentManagers: {
        name: "ListGrokBotAgentManagers",
        I: ListGrokBotAgentManagersRequest,
        O: ListGrokBotAgentManagersResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentMeetings: {
        name: "ListGrokBotAgentMeetings",
        I: ListGrokBotAgentMeetingsRequest,
        O: ListGrokBotAgentMeetingsResponse,
        kind: MethodKind.Unary
      },
      addGrokBotAgentAccessPrincipal: {
        name: "AddGrokBotAgentAccessPrincipal",
        I: AddGrokBotAgentAccessPrincipalRequest,
        O: AddGrokBotAgentAccessPrincipalResponse,
        kind: MethodKind.Unary
      },
      removeGrokBotAgentAccessPrincipal: {
        name: "RemoveGrokBotAgentAccessPrincipal",
        I: RemoveGrokBotAgentAccessPrincipalRequest,
        O: RemoveGrokBotAgentAccessPrincipalResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentAccessPrincipals: {
        name: "ListGrokBotAgentAccessPrincipals",
        I: ListGrokBotAgentAccessPrincipalsRequest,
        O: ListGrokBotAgentAccessPrincipalsResponse,
        kind: MethodKind.Unary
      },
      getGrokBotAgentAccess: {
        name: "GetGrokBotAgentAccess",
        I: GetGrokBotAgentAccessRequest,
        O: GetGrokBotAgentAccessResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotAgentAccess: {
        name: "UpdateGrokBotAgentAccess",
        I: UpdateGrokBotAgentAccessRequest,
        O: UpdateGrokBotAgentAccessResponse,
        kind: MethodKind.Unary
      },
      getGrokBotAgentLinkAccess: {
        name: "GetGrokBotAgentLinkAccess",
        I: GetGrokBotAgentLinkAccessRequest,
        O: GetGrokBotAgentLinkAccessResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotAgent: {
        name: "UpdateGrokBotAgent",
        I: UpdateGrokBotAgentRequest,
        O: UpdateGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentVoice: {
        name: "SetGrokBotAgentVoice",
        I: SetGrokBotAgentVoiceRequest,
        O: SetGrokBotAgentVoiceResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentDraftingDisabled: {
        name: "SetGrokBotAgentDraftingDisabled",
        I: SetGrokBotAgentDraftingDisabledRequest,
        O: SetGrokBotAgentDraftingDisabledResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotAgent: {
        name: "DeleteGrokBotAgent",
        I: DeleteGrokBotAgentRequest,
        O: DeleteGrokBotAgentResponse,
        kind: MethodKind.Unary
      },
      listGrokBotSecrets: {
        name: "ListGrokBotSecrets",
        I: ListGrokBotSecretsRequest,
        O: ListGrokBotSecretsResponse,
        kind: MethodKind.Unary
      },
      putGrokBotSecret: {
        name: "PutGrokBotSecret",
        I: PutGrokBotSecretRequest,
        O: PutGrokBotSecretResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotSecret: {
        name: "DeleteGrokBotSecret",
        I: DeleteGrokBotSecretRequest,
        O: DeleteGrokBotSecretResponse,
        kind: MethodKind.Unary
      },
      listGrokBotVaultCredentials: {
        name: "ListGrokBotVaultCredentials",
        I: ListGrokBotVaultCredentialsRequest,
        O: ListGrokBotVaultCredentialsResponse,
        kind: MethodKind.Unary
      },
      putGrokBotVaultCredential: {
        name: "PutGrokBotVaultCredential",
        I: PutGrokBotVaultCredentialRequest,
        O: PutGrokBotVaultCredentialResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotVaultCard: {
        name: "UpdateGrokBotVaultCard",
        I: UpdateGrokBotVaultCardRequest,
        O: UpdateGrokBotVaultCardResponse,
        kind: MethodKind.Unary
      },
      createGrokBotVaultCard: {
        name: "CreateGrokBotVaultCard",
        I: CreateGrokBotVaultCardRequest,
        O: CreateGrokBotVaultCardResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotVaultCredential: {
        name: "DeleteGrokBotVaultCredential",
        I: DeleteGrokBotVaultCredentialRequest,
        O: DeleteGrokBotVaultCredentialResponse,
        kind: MethodKind.Unary
      },
      createGrokBotEmailInbox: {
        name: "CreateGrokBotEmailInbox",
        I: CreateGrokBotEmailInboxRequest,
        O: CreateGrokBotEmailInboxResponse,
        kind: MethodKind.Unary
      },
      listGrokBotEmailInboxes: {
        name: "ListGrokBotEmailInboxes",
        I: ListGrokBotEmailInboxesRequest,
        O: ListGrokBotEmailInboxesResponse,
        kind: MethodKind.Unary
      },
      checkGrokBotEmailAddressAvailability: {
        name: "CheckGrokBotEmailAddressAvailability",
        I: CheckGrokBotEmailAddressAvailabilityRequest,
        O: CheckGrokBotEmailAddressAvailabilityResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotEmailInbox: {
        name: "DeleteGrokBotEmailInbox",
        I: DeleteGrokBotEmailInboxRequest,
        O: DeleteGrokBotEmailInboxResponse,
        kind: MethodKind.Unary
      },
      sendGrokBotEmail: {
        name: "SendGrokBotEmail",
        I: SendGrokBotEmailRequest,
        O: SendGrokBotEmailResponse,
        kind: MethodKind.Unary
      },
      searchGrokBotEmailThreads: {
        name: "SearchGrokBotEmailThreads",
        I: SearchGrokBotEmailThreadsRequest,
        O: SearchGrokBotEmailThreadsResponse,
        kind: MethodKind.Unary
      },
      readGrokBotEmailThread: {
        name: "ReadGrokBotEmailThread",
        I: ReadGrokBotEmailThreadRequest,
        O: ReadGrokBotEmailThreadResponse,
        kind: MethodKind.Unary
      },
      readGrokBotEmailAttachment: {
        name: "ReadGrokBotEmailAttachment",
        I: ReadGrokBotEmailAttachmentRequest,
        O: ReadGrokBotEmailAttachmentResponse,
        kind: MethodKind.Unary
      },
      getGrokBotAgentPlugins: {
        name: "GetGrokBotAgentPlugins",
        I: GetGrokBotAgentPluginsRequest,
        O: GetGrokBotAgentPluginsResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentPlugins: {
        name: "SetGrokBotAgentPlugins",
        I: SetGrokBotAgentPluginsRequest,
        O: SetGrokBotAgentPluginsResponse,
        kind: MethodKind.Unary
      },
      setGrokBotAgentPluginVariables: {
        name: "SetGrokBotAgentPluginVariables",
        I: SetGrokBotAgentPluginVariablesRequest,
        O: SetGrokBotAgentPluginVariablesResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotAgentMarketplace: {
        name: "UpdateGrokBotAgentMarketplace",
        I: UpdateGrokBotAgentMarketplaceRequest,
        O: UpdateGrokBotAgentMarketplaceResponse,
        kind: MethodKind.Unary
      },
      addGrokBotAgentSkill: {
        name: "AddGrokBotAgentSkill",
        I: AddGrokBotAgentSkillRequest,
        O: AddGrokBotAgentSkillResponse,
        kind: MethodKind.Unary
      },
      updateGrokBotAgentSkill: {
        name: "UpdateGrokBotAgentSkill",
        I: UpdateGrokBotAgentSkillRequest,
        O: UpdateGrokBotAgentSkillResponse,
        kind: MethodKind.Unary
      },
      removeGrokBotAgentSkill: {
        name: "RemoveGrokBotAgentSkill",
        I: RemoveGrokBotAgentSkillRequest,
        O: RemoveGrokBotAgentSkillResponse,
        kind: MethodKind.Unary
      },
      getGrokBotAgentPluginFile: {
        name: "GetGrokBotAgentPluginFile",
        I: GetGrokBotAgentPluginFileRequest,
        O: GetGrokBotAgentPluginFileResponse,
        kind: MethodKind.Unary
      },
      beginGrokBotAgentFileUpload: {
        name: "BeginGrokBotAgentFileUpload",
        I: BeginGrokBotAgentFileUploadRequest,
        O: BeginGrokBotAgentFileUploadResponse,
        kind: MethodKind.Unary
      },
      finishGrokBotAgentFileUpload: {
        name: "FinishGrokBotAgentFileUpload",
        I: FinishGrokBotAgentFileUploadRequest,
        O: FinishGrokBotAgentFileUploadResponse,
        kind: MethodKind.Unary
      },
      listGrokBotAgentFiles: {
        name: "ListGrokBotAgentFiles",
        I: ListGrokBotAgentFilesRequest,
        O: ListGrokBotAgentFilesResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotAgentFile: {
        name: "DeleteGrokBotAgentFile",
        I: DeleteGrokBotAgentFileRequest,
        O: DeleteGrokBotAgentFileResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTeamContextSummary: {
        name: "GetGrokBotTeamContextSummary",
        I: GetGrokBotTeamContextSummaryRequest,
        O: GetGrokBotTeamContextSummaryResponse,
        kind: MethodKind.Unary
      },
      listGrokBotUserBotMemories: {
        name: "ListGrokBotUserBotMemories",
        I: ListGrokBotUserBotMemoriesRequest,
        O: ListGrokBotUserBotMemoriesResponse,
        kind: MethodKind.Unary
      },
      promoteGrokBotMemoriesToTeam: {
        name: "PromoteGrokBotMemoriesToTeam",
        I: PromoteGrokBotMemoriesToTeamRequest,
        O: PromoteGrokBotMemoriesToTeamResponse,
        kind: MethodKind.Unary
      },
      createGrokBotTemplate: {
        name: "CreateGrokBotTemplate",
        I: CreateGrokBotTemplateRequest,
        O: CreateGrokBotTemplateResponse,
        kind: MethodKind.Unary
      },
      listGrokBotTemplates: {
        name: "ListGrokBotTemplates",
        I: ListGrokBotTemplatesRequest,
        O: ListGrokBotTemplatesResponse,
        kind: MethodKind.Unary
      },
      deleteGrokBotTemplate: {
        name: "DeleteGrokBotTemplate",
        I: DeleteGrokBotTemplateRequest,
        O: DeleteGrokBotTemplateResponse,
        kind: MethodKind.Unary
      },
      setGrokBotTemplateVisibility: {
        name: "SetGrokBotTemplateVisibility",
        I: SetGrokBotTemplateVisibilityRequest,
        O: SetGrokBotTemplateVisibilityResponse,
        kind: MethodKind.Unary
      },
      activateGrokBotTemplateVersion: {
        name: "ActivateGrokBotTemplateVersion",
        I: ActivateGrokBotTemplateVersionRequest,
        O: ActivateGrokBotTemplateVersionResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTemplateVersion: {
        name: "GetGrokBotTemplateVersion",
        I: GetGrokBotTemplateVersionRequest,
        O: GetGrokBotTemplateVersionResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTemplateForSourceAgent: {
        name: "GetGrokBotTemplateForSourceAgent",
        I: GetGrokBotTemplateForSourceAgentRequest,
        O: GetGrokBotTemplateForSourceAgentResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTemplateExportPolicy: {
        name: "GetGrokBotTemplateExportPolicy",
        I: GetGrokBotTemplateExportPolicyRequest,
        O: GetGrokBotTemplateExportPolicyResponse,
        kind: MethodKind.Unary
      },
      getPublicGrokBotTemplate: {
        name: "GetPublicGrokBotTemplate",
        I: GetPublicGrokBotTemplateRequest,
        O: GetPublicGrokBotTemplateResponse,
        kind: MethodKind.Unary
      },
      listPublicGrokBotMarketplaceListings: {
        name: "ListPublicGrokBotMarketplaceListings",
        I: ListPublicGrokBotMarketplaceListingsRequest,
        O: ListPublicGrokBotMarketplaceListingsResponse,
        kind: MethodKind.Unary
      },
      getPublicGrokBotMarketplaceListing: {
        name: "GetPublicGrokBotMarketplaceListing",
        I: GetPublicGrokBotMarketplaceListingRequest,
        O: GetPublicGrokBotMarketplaceListingResponse,
        kind: MethodKind.Unary
      },
      getGrokBotTemplateImportDetails: {
        name: "GetGrokBotTemplateImportDetails",
        I: GetGrokBotTemplateImportDetailsRequest,
        O: GetGrokBotTemplateImportDetailsResponse,
        kind: MethodKind.Unary
      },
      createGrokBotAgentFromTemplate: {
        name: "CreateGrokBotAgentFromTemplate",
        I: CreateGrokBotAgentFromTemplateRequest,
        O: CreateGrokBotAgentFromTemplateResponse,
        kind: MethodKind.Unary
      },
      sendGrokBotUserMessage: {
        name: "SendGrokBotUserMessage",
        I: SendGrokBotUserMessageRequest,
        O: SendGrokBotUserMessageResponse,
        kind: MethodKind.Unary
      },
      getGrokBotSendStatus: {
        name: "GetGrokBotSendStatus",
        I: GetGrokBotSendStatusRequest,
        O: GetGrokBotSendStatusResponse,
        kind: MethodKind.Unary
      }