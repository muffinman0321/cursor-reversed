G3a = {
    typeName: "aiserver.v1.GrokBotService",
    methods: {
      ensureSandBox: {
        name: "EnsureSandBox",
        I: moe,
        O: NC,
        kind: c.Unary
      },
      ensureSandBoxWindow: {
        name: "EnsureSandBoxWindow",
        I: coe,
        O: NC,
        kind: c.Unary
      },
      recreateSandBox: {
        name: "RecreateSandBox",
        I: doe,
        O: ro,
        kind: c.Unary
      },
      forceRecreateSandBox: {
        name: "ForceRecreateSandBox",
        I: uoe,
        O: ro,
        kind: c.Unary
      },
      adminRecreateSandBox: {
        name: "AdminRecreateSandBox",
        I: poe,
        O: ro,
        kind: c.Unary
      },
      adminForceRecreateSandBox: {
        name: "AdminForceRecreateSandBox",
        I: _oe,
        O: ro,
        kind: c.Unary
      },
      adminBreakGlassDeleteSandBoxPod: {
        name: "AdminBreakGlassDeleteSandBoxPod",
        I: Toe,
        O: goe,
        kind: c.Unary
      },
      presignSandBoxStoreWrites: {
        name: "PresignSandBoxStoreWrites",
        I: Joe,
        O: Qoe,
        kind: c.Unary
      },
      completeSandBoxStoreMultipartWrites: {
        name: "CompleteSandBoxStoreMultipartWrites",
        I: Zoe,
        O: nie,
        kind: c.Unary
      },
      commitSandBoxStoreManifest: {
        name: "CommitSandBoxStoreManifest",
        I: aie,
        O: tie,
        kind: c.Unary
      },
      abortSandBoxStoreMultipartWrites: {
        name: "AbortSandBoxStoreMultipartWrites",
        I: rie,
        O: sie,
        kind: c.Unary
      },
      presignSandBoxStoreReads: {
        name: "PresignSandBoxStoreReads",
        I: oie,
        O: iie,
        kind: c.Unary
      },
      statSandBoxStoreObject: {
        name: "StatSandBoxStoreObject",
        I: lie,
        O: mie,
        kind: c.Unary
      },
      listSandBoxStoreObjects: {
        name: "ListSandBoxStoreObjects",
        I: cie,
        O: die,
        kind: c.Unary
      },
      adminGetSandBoxStoreStatus: {
        name: "AdminGetSandBoxStoreStatus",
        I: koe,
        O: e0,
        kind: c.Unary
      },
      adminUpdateSandBoxHost: {
        name: "AdminUpdateSandBoxHost",
        I: voe,
        O: hoe,
        kind: c.Unary
      },
      adminGetSandBoxHostStatus: {
        name: "AdminGetSandBoxHostStatus",
        I: foe,
        O: n0,
        kind: c.Unary
      },
      adminSnapshotSandBoxStore: {
        name: "AdminSnapshotSandBoxStore",
        I: Eoe,
        O: Roe,
        kind: c.Unary
      },
      adminListSandBoxStoreManifestVersions: {
        name: "AdminListSandBoxStoreManifestVersions",
        I: Soe,
        O: yoe,
        kind: c.Unary
      },
      adminStatSandBoxStoreObject: {
        name: "AdminStatSandBoxStoreObject",
        I: Coe,
        O: Ioe,
        kind: c.Unary
      },
      adminRestoreSandBoxStoreSnapshot: {
        name: "AdminRestoreSandBoxStoreSnapshot",
        I: Aoe,
        O: Noe,
        kind: c.Unary
      },
      adminHibernateSandBox: {
        name: "AdminHibernateSandBox",
        I: Moe,
        O: Ooe,
        kind: c.Unary
      },
      adminRefreshSandBoxEgress: {
        name: "AdminRefreshSandBoxEgress",
        I: Poe,
        O: boe,
        kind: c.Unary
      },
      adminListSandAgents: {
        name: "AdminListSandAgents",
        I: Doe,
        O: Uoe,
        kind: c.Unary
      },
      adminGetSandAgentTranscriptPage: {
        name: "AdminGetSandAgentTranscriptPage",
        I: woe,
        O: Loe,
        kind: c.Unary
      },
      watchSandBoxMigration: {
        name: "WatchSandBoxMigration",
        I: Goe,
        O: Ng,
        kind: c.ServerStreaming
      },
      adminWatchSandBoxMigration: {
        name: "AdminWatchSandBoxMigration",
        I: xoe,
        O: Ng,
        kind: c.ServerStreaming
      },
      getSandBoxRunState: {
        name: "GetSandBoxRunState",
        I: Boe,
        O: Foe,
        kind: c.Unary
      },
      getSandBoxUpgradeSchedule: {
        name: "GetSandBoxUpgradeSchedule",
        I: qoe,
        O: Hoe,
        kind: c.Unary
      },
      scheduleSandBoxUpgrade: {
        name: "ScheduleSandBoxUpgrade",
        I: Voe,
        O: Woe,
        kind: c.Unary
      },
      cancelSandBoxUpgrade: {
        name: "CancelSandBoxUpgrade",
        I: Koe,
        O: $oe,
        kind: c.Unary
      },
      rescheduleSandBoxUpgrade: {
        name: "RescheduleSandBoxUpgrade",
        I: zoe,
        O: Yoe,
        kind: c.Unary
      },
      listSandBoxes: {
        name: "ListSandBoxes",
        I: joe,
        O: Xoe,
        kind: c.Unary
      },
      notifySandAgentTurnFinished: {
        name: "NotifySandAgentTurnFinished",
        I: Hse,
        O: Vse,
        kind: c.Unary
      },
      listSandSetupManifests: {
        name: "ListSandSetupManifests",
        I: Wse,
        O: Kse,
        kind: c.Unary
      },
      listTeamSandSetupManifests: {
        name: "ListTeamSandSetupManifests",
        I: $se,
        O: zse,
        kind: c.Unary
      },
      saveTeamSandSetupManifest: {
        name: "SaveTeamSandSetupManifest",
        I: Yse,
        O: jse,
        kind: c.Unary
      },
      deleteTeamSandSetupManifest: {
        name: "DeleteTeamSandSetupManifest",
        I: Xse,
        O: Jse,
        kind: c.Unary
      },
      listTeamGroupSandSetupManifests: {
        name: "ListTeamGroupSandSetupManifests",
        I: sMa,
        O: oMa,
        kind: c.Unary
      },
      saveTeamGroupSandSetupManifest: {
        name: "SaveTeamGroupSandSetupManifest",
        I: iMa,
        O: lMa,
        kind: c.Unary
      },
      deleteTeamGroupSandSetupManifest: {
        name: "DeleteTeamGroupSandSetupManifest",
        I: mMa,
        O: cMa,
        kind: c.Unary
      },
      deleteTeamGrokBot: {
        name: "DeleteTeamGrokBot",
        I: v2a,
        O: f2a,
        kind: c.Unary
      },
      listTeamMemberSandBoxes: {
        name: "ListTeamMemberSandBoxes",
        I: Qse,
        O: Zse,
        kind: c.Unary
      },
      killTeamMemberSandBox: {
        name: "KillTeamMemberSandBox",
        I: eoe,
        O: noe,
        kind: c.Unary
      },
      recreateTeamMemberSandBox: {
        name: "RecreateTeamMemberSandBox",
        I: aoe,
        O: ro,
        kind: c.Unary
      },
      getTeamMemberSandBoxMigrationStatus: {
        name: "GetTeamMemberSandBoxMigrationStatus",
        I: toe,
        O: roe,
        kind: c.Unary
      },
      startBulkTeamMemberSandBoxOperation: {
        name: "StartBulkTeamMemberSandBoxOperation",
        I: soe,
        O: ooe,
        kind: c.Unary
      },
      getBulkTeamMemberSandBoxOperationStatus: {
        name: "GetBulkTeamMemberSandBoxOperationStatus",
        I: ioe,
        O: loe,
        kind: c.Unary
      },
      mintSandVoiceCallSecret: {
        name: "MintSandVoiceCallSecret",
        I: uie,
        O: pie,
        kind: c.Unary
      },
      beginOnePasswordConnection: {
        name: "BeginOnePasswordConnection",
        I: Use,
        O: wse,
        kind: c.Unary
      },
      completeOnePasswordConnection: {
        name: "CompleteOnePasswordConnection",
        I: Lse,
        O: to,
        kind: c.Unary
      },
      getOnePasswordState: {
        name: "GetOnePasswordState",
        I: Gse,
        O: to,
        kind: c.Unary
      },
      syncOnePasswordConnections: {
        name: "SyncOnePasswordConnections",
        I: xse,
        O: to,
        kind: c.Unary
      },
      deleteOnePasswordConnection: {
        name: "DeleteOnePasswordConnection",
        I: Bse,
        O: to,
        kind: c.Unary
      },
      startOnePasswordOAuth: {
        name: "StartOnePasswordOAuth",
        I: Mse,
        O: Ose,
        kind: c.Unary
      },
      storeOnePasswordIntegrationKey: {
        name: "StoreOnePasswordIntegrationKey",
        I: Pse,
        O: bse,
        kind: c.Unary
      },
      completeOnePasswordOAuth: {
        name: "CompleteOnePasswordOAuth",
        I: Dse,
        O: to,
        kind: c.Unary
      },
      approveOnePasswordCredentialRequest: {
        name: "ApproveOnePasswordCredentialRequest",
        I: Fse,
        O: CC,
        kind: c.Unary
      },
      denyOnePasswordCredentialRequest: {
        name: "DenyOnePasswordCredentialRequest",
        I: qse,
        O: CC,
        kind: c.Unary
      },
      commitGrokBotTranscriptEntries: {
        name: "CommitGrokBotTranscriptEntries",
        I: u9a,
        O: p9a,
        kind: c.Unary
      },
      listGrokBotTranscriptEntries: {
        name: "ListGrokBotTranscriptEntries",
        I: T9a,
        O: bie,
        kind: c.Unary
      },
      watchGrokBotTranscripts: {
        name: "WatchGrokBotTranscripts",
        I: $Pa,
        O: d9a,
        kind: c.ServerStreaming
      },
      setGrokBotAgentClientState: {
        name: "SetGrokBotAgentClientState",
        I: uba,
        O: pba,
        kind: c.Unary
      },
      listGrokBotAgentStatuses: {
        name: "ListGrokBotAgentStatuses",
        I: _ba,
        O: gba,
        kind: c.Unary
      },
      listGrokBotAgentSessions: {
        name: "ListGrokBotAgentSessions",
        I: mba,
        O: cba,
        kind: c.Unary
      },
      readGrokBotAgentAttachmentChunk: {
        name: "ReadGrokBotAgentAttachmentChunk",
        I: kba,
        O: vba,
        kind: c.Unary
      },
      resolveGrokBotAttachmentReads: {
        name: "ResolveGrokBotAttachmentReads",
        I: hba,
        O: Eba,
        kind: c.Unary
      },
      readGrokBotGroupChatDocument: {
        name: "ReadGrokBotGroupChatDocument",
        I: Rba,
        O: yba,
        kind: c.Unary
      },
      readGrokBotGroupChatCanvas: {
        name: "ReadGrokBotGroupChatCanvas",
        I: Cba,
        O: Iba,
        kind: c.Unary
      },
      readGrokBotMcpAppDocument: {
        name: "ReadGrokBotMcpAppDocument",
        I: Aba,
        O: Nba,
        kind: c.Unary
      },
      uploadGrokBotAgentAttachmentChunk: {
        name: "UploadGrokBotAgentAttachmentChunk",
        I: Mba,
        O: Oba,
        kind: c.Unary
      },
      beginGrokBotAttachmentUpload: {
        name: "BeginGrokBotAttachmentUpload",
        I: Pba,
        O: bba,
        kind: c.Unary
      },
      presignGrokBotAttachmentUploadParts: {
        name: "PresignGrokBotAttachmentUploadParts",
        I: wba,
        O: Lba,
        kind: c.Unary
      },
      completeGrokBotAttachmentUpload: {
        name: "CompleteGrokBotAttachmentUpload",
        I: Gba,
        O: xba,
        kind: c.Unary
      },
      abortGrokBotAttachmentUpload: {
        name: "AbortGrokBotAttachmentUpload",
        I: Bba,
        O: Fba,
        kind: c.Unary
      },
      reportGrokBotClientPresence: {
        name: "ReportGrokBotClientPresence",
        I: $ba,
        O: zba,
        kind: c.Unary
      },
      reportGrokBotDesktopActivity: {
        name: "ReportGrokBotDesktopActivity",
        I: Yba,
        O: jba,
        kind: c.Unary
      },
      reportGrokBotNotificationPermission: {
        name: "ReportGrokBotNotificationPermission",
        I: Xba,
        O: Jba,
        kind: c.Unary
      },
      reportSandBoxHostState: {
        name: "ReportSandBoxHostState",
        I: nDa,
        O: aDa,
        kind: c.Unary
      },
      listGrokBotAgentAutomations: {
        name: "ListGrokBotAgentAutomations",
        I: tDa,
        O: rDa,
        kind: c.Unary
      },
      listGrokBotAccountAutomations: {
        name: "ListGrokBotAccountAutomations",
        I: sDa,
        O: iDa,
        kind: c.Unary
      },
      listGrokBotAgentTodos: {
        name: "ListGrokBotAgentTodos",
        I: hDa,
        O: fDa,
        kind: c.Unary
      },
      listGrokBotAgentTasks: {
        name: "ListGrokBotAgentTasks",
        I: lDa,
        O: mDa,
        kind: c.Unary
      },
      listGrokBotSubagents: {
        name: "ListGrokBotSubagents",
        I: dDa,
        O: uDa,
        kind: c.Unary
      },
      markGrokBotAgentTaskDone: {
        name: "MarkGrokBotAgentTaskDone",
        I: pDa,
        O: _Da,
        kind: c.Unary
      },
      markGrokBotAgentTaskRead: {
        name: "MarkGrokBotAgentTaskRead",
        I: TDa,
        O: gDa,
        kind: c.Unary
      },
      setGrokBotAgentTaskPinned: {
        name: "SetGrokBotAgentTaskPinned",
        I: kDa,
        O: vDa,
        kind: c.Unary
      },
      listGrokBotLibraryDocs: {
        name: "ListGrokBotLibraryDocs",
        I: EDa,
        O: SDa,
        kind: c.Unary
      },
      keepGrokBotTaskList: {
        name: "KeepGrokBotTaskList",
        I: IDa,
        O: ADa,
        kind: c.Unary
      },
      listGrokBotTasks: {
        name: "ListGrokBotTasks",
        I: NDa,
        O: MDa,
        kind: c.Unary
      },
      dismissGrokBotTask: {
        name: "DismissGrokBotTask",
        I: ODa,
        O: PDa,
        kind: c.Unary
      },
      markGrokBotTasksSeen: {
        name: "MarkGrokBotTasksSeen",
        I: bDa,
        O: DDa,
        kind: c.Unary
      },
      setGrokBotAgentAutomationEnabled: {
        name: "SetGrokBotAgentAutomationEnabled",
        I: UDa,
        O: wDa,
        kind: c.Unary
      },
      deleteGrokBotAgentAutomation: {
        name: "DeleteGrokBotAgentAutomation",
        I: LDa,
        O: GDa,
        kind: c.Unary
      },
      listGrokBotAgentSkills: {
        name: "ListGrokBotAgentSkills",
        I: xDa,
        O: FDa,
        kind: c.Unary
      },
      getGrokBotUserMcpSettings: {
        name: "GetGrokBotUserMcpSettings",
        I: HDa,
        O: VDa,
        kind: c.Unary
      },
      setGrokBotUserMcpSettings: {
        name: "SetGrokBotUserMcpSettings",
        I: WDa,
        O: KDa,
        kind: c.Unary
      },
      getGrokBotUserRuntimeSettings: {
        name: "GetGrokBotUserRuntimeSettings",
        I: QDa,
        O: ZDa,
        kind: c.Unary
      },
      updateGrokBotUserRuntimeSettings: {
        name: "UpdateGrokBotUserRuntimeSettings",
        I: e9a,
        O: n9a,
        kind: c.Unary
      },
      getGrokBotMcpToolPermissions: {
        name: "GetGrokBotMcpToolPermissions",
        I: zDa,
        O: YDa,
        kind: c.Unary
      },
      setGrokBotMcpToolPermissions: {
        name: "SetGrokBotMcpToolPermissions",
        I: jDa,
        O: XDa,
        kind: c.Unary
      },
      setGrokBotMainAgent: {
        name: "SetGrokBotMainAgent",
        I: a9a,
        O: t9a,
        kind: c.Unary
      },
      ensureGrokBotDefaultMainAgent: {
        name: "EnsureGrokBotDefaultMainAgent",
        I: r9a,
        O: s9a,
        kind: c.Unary
      },
      markGrokBotTermsSeen: {
        name: "MarkGrokBotTermsSeen",
        I: i9a,
        O: l9a,
        kind: c.Unary
      },
      getGrokBotTermsSeen: {
        name: "GetGrokBotTermsSeen",
        I: m9a,
        O: c9a,
        kind: c.Unary
      },
      createGrokBotAgent: {
        name: "CreateGrokBotAgent",
        I: Die,
        O: Uie,
        kind: c.Unary
      },
      createGrokBotTemporalAgent: {
        name: "CreateGrokBotTemporalAgent",
        I: Die,
        O: Uie,
        kind: c.Unary
      },
      listGrokBotAgents: {
        name: "ListGrokBotAgents",
        I: D9a,
        O: U9a,
        kind: c.Unary
      },
      listGrokBotTeamAgents: {
        name: "ListGrokBotTeamAgents",
        I: w9a,
        O: x9a,
        kind: c.Unary
      },
      getGrokBotRuntimeCapabilities: {
        name: "GetGrokBotRuntimeCapabilities",
        I: Rxa,
        O: yxa,
        kind: c.Unary
      },
      listDeletedGrokBotAgentIds: {
        name: "ListDeletedGrokBotAgentIds",
        I: Cxa,
        O: Ixa,
        kind: c.Unary
      },
      ensureGrokBotBoxHarnessMigrationPass: {
        name: "EnsureGrokBotBoxHarnessMigrationPass",
        I: Wxa,
        O: $xa,
        kind: c.Unary
      },
      setGrokBotAgentVisibility: {
        name: "SetGrokBotAgentVisibility",
        I: B9a,
        O: F9a,
        kind: c.Unary
      },
      cloneGrokBotAgentToTeam: {
        name: "CloneGrokBotAgentToTeam",
        I: q9a,
        O: H9a,
        kind: c.Unary
      },
      publishGrokBotAgent: {
        name: "PublishGrokBotAgent",
        I: V9a,
        O: W9a,
        kind: c.Unary
      },
      unpublishGrokBotAgent: {
        name: "UnpublishGrokBotAgent",
        I: K9a,
        O: $9a,
        kind: c.Unary
      },
      addGrokBotAgentManager: {
        name: "AddGrokBotAgentManager",
        I: z9a,
        O: Y9a,
        kind: c.Unary
      },
      removeGrokBotAgentManager: {
        name: "RemoveGrokBotAgentManager",
        I: j9a,
        O: X9a,
        kind: c.Unary
      },
      listGrokBotAgentManagers: {
        name: "ListGrokBotAgentManagers",
        I: J9a,
        O: Q9a,
        kind: c.Unary
      },
      listGrokBotAgentMeetings: {
        name: "ListGrokBotAgentMeetings",
        I: Z9a,
        O: eUa,
        kind: c.Unary
      },
      addGrokBotAgentAccessPrincipal: {
        name: "AddGrokBotAgentAccessPrincipal",
        I: nUa,
        O: aUa,
        kind: c.Unary
      },
      removeGrokBotAgentAccessPrincipal: {
        name: "RemoveGrokBotAgentAccessPrincipal",
        I: tUa,
        O: rUa,
        kind: c.Unary
      },
      listGrokBotAgentAccessPrincipals: {
        name: "ListGrokBotAgentAccessPrincipals",
        I: sUa,
        O: oUa,
        kind: c.Unary
      },
      getGrokBotAgentAccess: {
        name: "GetGrokBotAgentAccess",
        I: iUa,
        O: lUa,
        kind: c.Unary
      },
      updateGrokBotAgentAccess: {
        name: "UpdateGrokBotAgentAccess",
        I: mUa,
        O: cUa,
        kind: c.Unary
      },
      getGrokBotAgentLinkAccess: {
        name: "GetGrokBotAgentLinkAccess",
        I: dUa,
        O: uUa,
        kind: c.Unary
      },
      updateGrokBotAgent: {
        name: "UpdateGrokBotAgent",
        I: pUa,
        O: _Ua,
        kind: c.Unary
      },
      setGrokBotAgentVoice: {
        name: "SetGrokBotAgentVoice",
        I: TUa,
        O: gUa,
        kind: c.Unary
      },
      setGrokBotAgentDraftingDisabled: {
        name: "SetGrokBotAgentDraftingDisabled",
        I: kUa,
        O: vUa,
        kind: c.Unary
      },
      deleteGrokBotAgent: {
        name: "DeleteGrokBotAgent",
        I: hUa,
        O: fUa,
        kind: c.Unary
      },
      listGrokBotSecrets: {
        name: "ListGrokBotSecrets",
        I: EUa,
        O: RUa,
        kind: c.Unary
      },
      putGrokBotSecret: {
        name: "PutGrokBotSecret",
        I: SUa,
        O: yUa,
        kind: c.Unary
      },
      deleteGrokBotSecret: {
        name: "DeleteGrokBotSecret",
        I: CUa,
        O: IUa,
        kind: c.Unary
      },
      listGrokBotVaultCredentials: {
        name: "ListGrokBotVaultCredentials",
        I: bUa,
        O: DUa,
        kind: c.Unary
      },
      putGrokBotVaultCredential: {
        name: "PutGrokBotVaultCredential",
        I: UUa,
        O: wUa,
        kind: c.Unary
      },
      updateGrokBotVaultCard: {
        name: "UpdateGrokBotVaultCard",
        I: NUa,
        O: MUa,
        kind: c.Unary
      },
      createGrokBotVaultCard: {
        name: "CreateGrokBotVaultCard",
        I: OUa,
        O: PUa,
        kind: c.Unary
      },
      deleteGrokBotVaultCredential: {
        name: "DeleteGrokBotVaultCredential",
        I: LUa,
        O: GUa,
        kind: c.Unary
      },
      createGrokBotEmailInbox: {
        name: "CreateGrokBotEmailInbox",
        I: xUa,
        O: BUa,
        kind: c.Unary
      },
      listGrokBotEmailInboxes: {
        name: "ListGrokBotEmailInboxes",
        I: FUa,
        O: qUa,
        kind: c.Unary
      },
      checkGrokBotEmailAddressAvailability: {
        name: "CheckGrokBotEmailAddressAvailability",
        I: HUa,
        O: WUa,
        kind: c.Unary
      },
      deleteGrokBotEmailInbox: {
        name: "DeleteGrokBotEmailInbox",
        I: KUa,
        O: $Ua,
        kind: c.Unary
      },
      sendGrokBotEmail: {
        name: "SendGrokBotEmail",
        I: zUa,
        O: YUa,
        kind: c.Unary
      },
      searchGrokBotEmailThreads: {
        name: "SearchGrokBotEmailThreads",
        I: XUa,
        O: ZUa,
        kind: c.Unary
      },
      readGrokBotEmailThread: {
        name: "ReadGrokBotEmailThread",
        I: ewa,
        O: awa,
        kind: c.Unary
      },
      readGrokBotEmailAttachment: {
        name: "ReadGrokBotEmailAttachment",
        I: twa,
        O: swa,
        kind: c.Unary
      },
      getGrokBotAgentPlugins: {
        name: "GetGrokBotAgentPlugins",
        I: owa,
        O: iwa,
        kind: c.Unary
      },
      setGrokBotAgentPlugins: {
        name: "SetGrokBotAgentPlugins",
        I: dwa,
        O: uwa,
        kind: c.Unary
      },
      setGrokBotAgentPluginVariables: {
        name: "SetGrokBotAgentPluginVariables",
        I: pwa,
        O: _wa,
        kind: c.Unary
      },
      updateGrokBotAgentMarketplace: {
        name: "UpdateGrokBotAgentMarketplace",
        I: Twa,
        O: gwa,
        kind: c.Unary
      },
      addGrokBotAgentSkill: {
        name: "AddGrokBotAgentSkill",
        I: kwa,
        O: vwa,
        kind: c.Unary
      },
      updateGrokBotAgentSkill: {
        name: "UpdateGrokBotAgentSkill",
        I: hwa,
        O: fwa,
        kind: c.Unary
      },
      removeGrokBotAgentSkill: {
        name: "RemoveGrokBotAgentSkill",
        I: Ewa,
        O: Rwa,
        kind: c.Unary
      },
      getGrokBotAgentPluginFile: {
        name: "GetGrokBotAgentPluginFile",
        I: Pwa,
        O: bwa,
        kind: c.Unary
      },
      beginGrokBotAgentFileUpload: {
        name: "BeginGrokBotAgentFileUpload",
        I: Dwa,
        O: Uwa,
        kind: c.Unary
      },
      finishGrokBotAgentFileUpload: {
        name: "FinishGrokBotAgentFileUpload",
        I: wwa,
        O: Lwa,
        kind: c.Unary
      },
      listGrokBotAgentFiles: {
        name: "ListGrokBotAgentFiles",
        I: Gwa,
        O: xwa,
        kind: c.Unary
      },
      deleteGrokBotAgentFile: {
        name: "DeleteGrokBotAgentFile",
        I: Bwa,
        O: Fwa,
        kind: c.Unary
      },
      getGrokBotTeamContextSummary: {
        name: "GetGrokBotTeamContextSummary",
        I: Cwa,
        O: Iwa,
        kind: c.Unary
      },
      listGrokBotUserBotMemories: {
        name: "ListGrokBotUserBotMemories",
        I: Awa,
        O: Nwa,
        kind: c.Unary
      },
      promoteGrokBotMemoriesToTeam: {
        name: "PromoteGrokBotMemoriesToTeam",
        I: Mwa,
        O: Owa,
        kind: c.Unary
      },
      createGrokBotTemplate: {
        name: "CreateGrokBotTemplate",
        I: Vwa,
        O: Wwa,
        kind: c.Unary
      },
      listGrokBotTemplates: {
        name: "ListGrokBotTemplates",
        I: Kwa,
        O: $wa,
        kind: c.Unary
      },
      deleteGrokBotTemplate: {
        name: "DeleteGrokBotTemplate",
        I: zwa,
        O: Ywa,
        kind: c.Unary
      },
      setGrokBotTemplateVisibility: {
        name: "SetGrokBotTemplateVisibility",
        I: jwa,
        O: Xwa,
        kind: c.Unary
      },
      activateGrokBotTemplateVersion: {
        name: "ActivateGrokBotTemplateVersion",
        I: Jwa,
        O: Qwa,
        kind: c.Unary
      },
      getGrokBotTemplateVersion: {
        name: "GetGrokBotTemplateVersion",
        I: Zwa,
        O: eLa,
        kind: c.Unary
      },
      getGrokBotTemplateForSourceAgent: {
        name: "GetGrokBotTemplateForSourceAgent",
        I: nLa,
        O: aLa,
        kind: c.Unary
      },
      getGrokBotTemplateExportPolicy: {
        name: "GetGrokBotTemplateExportPolicy",
        I: tLa,
        O: rLa,
        kind: c.Unary
      },
      getPublicGrokBotTemplate: {
        name: "GetPublicGrokBotTemplate",
        I: sLa,
        O: oLa,
        kind: c.Unary
      },
      listPublicGrokBotMarketplaceListings: {
        name: "ListPublicGrokBotMarketplaceListings",
        I: TPa,
        O: gPa,
        kind: c.Unary
      },
      getPublicGrokBotMarketplaceListing: {
        name: "GetPublicGrokBotMarketplaceListing",
        I: kPa,
        O: vPa,
        kind: c.Unary
      },
      getGrokBotTemplateImportDetails: {
        name: "GetGrokBotTemplateImportDetails",
        I: iLa,
        O: lLa,
        kind: c.Unary
      },
      createGrokBotAgentFromTemplate: {
        name: "CreateGrokBotAgentFromTemplate",
        I: mLa,
        O: cLa,
        kind: c.Unary
      },
      sendGrokBotUserMessage: {
        name: "SendGrokBotUserMessage",
        I: dLa,
        O: uLa,
        kind: c.Unary
      },
      getGrokBotSendStatus: {
        name: "GetGrokBotSendStatus",
        I: pLa,
        O: hLa,
        kind: c.Unary
      },
      startGrokBotImagePrecaption: {
        name: "StartGrokBotImagePrecaption",
        I: _La,
        O: TLa,
        kind: c.Unary
      },
      getGrokBotCloudAgentWatchers: {
        name: "GetGrokBotCloudAgentWatchers",
        I: gLa,
        O: vLa,
        kind: c.Unary
      },
      interruptGrokBotAgentRun: {
        name: "InterruptGrokBotAgentRun",
        I: fLa,
        O: ELa,
        kind: c.Unary
      },
      startFreshGrokBotConversation: {
        name: "StartFreshGrokBotConversation",
        I: RLa,
        O: SLa,
        kind: c.Unary
      },
      rollBackGrokBotConversation: {
        name: "RollBackGrokBotConversation",
        I: yLa,
        O: CLa,
        kind: c.Unary
      },
      respondGrokBotWidget: {
        name: "RespondGrokBotWidget",
        I: ILa,
        O: ALa,
        kind: c.Unary
      },
      submitGrokBotSecret: {
        name: "SubmitGrokBotSecret",
        I: NLa,
        O: MLa,
        kind: c.Unary
      },
      resolveGrokBotCredentialRequest: {
        name: "ResolveGrokBotCredentialRequest",
        I: OLa,
        O: PLa,
        kind: c.Unary
      },
      dismissGrokBotWidget: {
        name: "DismissGrokBotWidget",
        I: bLa,
        O: DLa,
        kind: c.Unary
      },
      submitGrokBotUserForm: {
        name: "SubmitGrokBotUserForm",
        I: ULa,
        O: wLa,
        kind: c.Unary
      },
      dismissGrokBotUserForm: {
        name: "DismissGrokBotUserForm",
        I: LLa,
        O: GLa,
        kind: c.Unary
      },
      sendGrokBotDraft: {
        name: "SendGrokBotDraft",
        I: qLa,
        O: HLa,
        kind: c.Unary
      },
      discardGrokBotDraft: {
        name: "DiscardGrokBotDraft",
        I: VLa,
        O: WLa,
        kind: c.Unary
      },
      reactToGrokBotMessage: {
        name: "ReactToGrokBotMessage",
        I: KLa,
        O: $La,
        kind: c.Unary
      },
      voteGrokBotFeedback: {
        name: "VoteGrokBotFeedback",
        I: zLa,
        O: YLa,
        kind: c.Unary
      },
      sendGrokBotAgentMessage: {
        name: "SendGrokBotAgentMessage",
        I: jLa,
        O: XLa,
        kind: c.Unary
      },
      resolveGrokBotAutoReviewApproval: {
        name: "ResolveGrokBotAutoReviewApproval",
        I: JLa,
        O: e0a,
        kind: c.Unary
      },
      resolveGrokBotLocalToolPermission: {
        name: "ResolveGrokBotLocalToolPermission",
        I: n0a,
        O: a0a,
        kind: c.Unary
      },
      resolveGrokBotConnectorGrant: {
        name: "ResolveGrokBotConnectorGrant",
        I: t0a,
        O: r0a,
        kind: c.Unary
      },
      clearGrokBotConnectorAlwaysAllow: {
        name: "ClearGrokBotConnectorAlwaysAllow",
        I: s0a,
        O: o0a,
        kind: c.Unary
      },
      raiseGrokBotVirtualCard: {
        name: "RaiseGrokBotVirtualCard",
        I: i0a,
        O: l0a,
        kind: c.Unary
      },
      resolveGrokBotVirtualCardApproval: {
        name: "ResolveGrokBotVirtualCardApproval",
        I: m0a,
        O: d0a,
        kind: c.Unary
      },
      listGrokBotStripeLinkPaymentMethods: {
        name: "ListGrokBotStripeLinkPaymentMethods",
        I: u0a,
        O: _0a,
        kind: c.Unary
      },
      startPasskeyEnrollment: {
        name: "StartPasskeyEnrollment",
        I: T0a,
        O: g0a,
        kind: c.Unary
      },
      verifyPasskeyEnrollmentCode: {
        name: "VerifyPasskeyEnrollmentCode",
        I: k0a,
        O: v0a,
        kind: c.Unary
      },
      beginPasskeyRegistration: {
        name: "BeginPasskeyRegistration",
        I: h0a,
        O: f0a,
        kind: c.Unary
      },
      finishPasskeyRegistration: {
        name: "FinishPasskeyRegistration",
        I: E0a,
        O: R0a,
        kind: c.Unary
      },
      getPasskeyCeremony: {
        name: "GetPasskeyCeremony",
        I: S0a,
        O: C0a,
        kind: c.Unary
      },
      getPasskeyCeremonyStatus: {
        name: "GetPasskeyCeremonyStatus",
        I: I0a,
        O: A0a,
        kind: c.Unary
      },
      listPasskeys: {
        name: "ListPasskeys",
        I: N0a,
        O: O0a,
        kind: c.Unary
      },
      revokePasskey: {
        name: "RevokePasskey",
        I: P0a,
        O: b0a,
        kind: c.Unary
      },
      beginGrokBotSpendApproval: {
        name: "BeginGrokBotSpendApproval",
        I: D0a,
        O: U0a,
        kind: c.Unary
      },
      finishGrokBotSpendApprovalAssertion: {
        name: "FinishGrokBotSpendApprovalAssertion",
        I: w0a,
        O: G0a,
        kind: c.Unary
      },
      issueGrokBotUserComputerCredential: {
        name: "IssueGrokBotUserComputerCredential",
        I: oGa,
        O: iGa,
        kind: c.Unary
      },
      watchGrokBotUserComputerRequests: {
        name: "WatchGrokBotUserComputerRequests",
        I: lGa,
        O: mGa,
        kind: c.ServerStreaming
      },
      pollGrokBotUserComputerRequests: {
        name: "PollGrokBotUserComputerRequests",
        I: pGa,
        O: TGa,
        kind: c.Unary
      },
      submitGrokBotUserComputerResponses: {
        name: "SubmitGrokBotUserComputerResponses",
        I: gGa,
        O: kGa,
        kind: c.Unary
      },
      listGrokBotUserComputers: {
        name: "ListGrokBotUserComputers",
        I: vGa,
        O: hGa,
        kind: c.Unary
      },
      pullGrokBotMeetings: {
        name: "PullGrokBotMeetings",
        I: fGa,
        O: EGa,
        kind: c.Unary
      },
      reportGrokBotMeetings: {
        name: "ReportGrokBotMeetings",
        I: RGa,
        O: SGa,
        kind: c.Unary
      },
      listGrokBotServerMeetings: {
        name: "ListGrokBotServerMeetings",
        I: yGa,
        O: AGa,
        kind: c.Unary
      },
      leaveGrokBotServerMeeting: {
        name: "LeaveGrokBotServerMeeting",
        I: NGa,
        O: MGa,
        kind: c.Unary
      },
      getGrokBotMeetingRecord: {
        name: "GetGrokBotMeetingRecord",
        I: OGa,
        O: bGa,
        kind: c.Unary
      },
      openGrokBotUserComputerRequest: {
        name: "OpenGrokBotUserComputerRequest",
        I: DGa,
        O: Hie,
        kind: c.ServerStreaming
      },
      cancelGrokBotUserComputerRequest: {
        name: "CancelGrokBotUserComputerRequest",
        I: UGa,
        O: wGa,
        kind: c.Unary
      },
      endGrokBotBoxHandoff: {
        name: "EndGrokBotBoxHandoff",
        I: LGa,
        O: GGa,
        kind: c.Unary
      },
      requestGrokBotRoomMemberTurn: {
        name: "RequestGrokBotRoomMemberTurn",
        I: HGa,
        O: VGa,
        kind: c.Unary
      },
      cancelGrokBotRoomMemberTurn: {
        name: "CancelGrokBotRoomMemberTurn",
        I: WGa,
        O: KGa,
        kind: c.Unary
      },
      deliverGrokBotRoomMemberTurnResult: {
        name: "DeliverGrokBotRoomMemberTurnResult",
        I: zGa,
        O: YGa,
        kind: c.Unary
      },
      createGrokBotRoom: {
        name: "CreateGrokBotRoom",
        I: v9a,
        O: h9a,
        kind: c.Unary
      },
      setGrokBotRoomMembers: {
        name: "SetGrokBotRoomMembers",
        I: f9a,
        O: E9a,
        kind: c.Unary
      },
      addGrokBotRoomPeople: {
        name: "AddGrokBotRoomPeople",
        I: M9a,
        O: O9a,
        kind: c.Unary
      },
      removeGrokBotRoomPeople: {
        name: "RemoveGrokBotRoomPeople",
        I: P9a,
        O: b9a,
        kind: c.Unary
      },
      ensureGrokBotPullRequestChat: {
        name: "EnsureGrokBotPullRequestChat",
        I: R9a,
        O: C9a,
        kind: c.Unary
      },
      listGrokBotPullRequestChatEntries: {
        name: "ListGrokBotPullRequestChatEntries",
        I: I9a,
        O: bie,
        kind: c.Unary
      },
      sendGrokBotPullRequestChatMessage: {
        name: "SendGrokBotPullRequestChatMessage",
        I: A9a,
        O: N9a,
        kind: c.Unary
      },
      getGrokBotSlackInstallState: {
        name: "GetGrokBotSlackInstallState",
        I: jGa,
        O: XGa,
        kind: c.Unary
      },
      startGrokBotSlackConnect: {
        name: "StartGrokBotSlackConnect",
        I: nxa,
        O: axa,
        kind: c.Unary
      },
      installGrokBotSlackApp: {
        name: "InstallGrokBotSlackApp",
        I: txa,
        O: rxa,
        kind: c.Unary
      },
      reinstallGrokBotSlackApp: {
        name: "ReinstallGrokBotSlackApp",
        I: sxa,
        O: oxa,
        kind: c.Unary
      },
      uninstallGrokBotSlackApp: {
        name: "UninstallGrokBotSlackApp",
        I: ixa,
        O: lxa,
        kind: c.Unary
      },
      getGrokBotTeamsInstallState: {
        name: "GetGrokBotTeamsInstallState",
        I: cxa,
        O: dxa,
        kind: c.Unary
      },
      startGrokBotTeamsConnect: {
        name: "StartGrokBotTeamsConnect",
        I: uxa,
        O: pxa,
        kind: c.Unary
      },
      installGrokBotTeamsApp: {
        name: "InstallGrokBotTeamsApp",
        I: _xa,
        O: Txa,
        kind: c.Unary
      },
      reinstallGrokBotTeamsApp: {
        name: "ReinstallGrokBotTeamsApp",
        I: gxa,
        O: kxa,
        kind: c.Unary
      },
      uninstallGrokBotTeamsApp: {
        name: "UninstallGrokBotTeamsApp",
        I: vxa,
        O: hxa,
        kind: c.Unary
      },
      addGrokBotTeamsAppToTeam: {
        name: "AddGrokBotTeamsAppToTeam",
        I: fxa,
        O: Exa,
        kind: c.Unary
      },
      createGrokBotMarketplaceListingInternal: {
        name: "CreateGrokBotMarketplaceListingInternal",
        I: hPa,
        O: Pg,
        kind: c.Unary
      },
      listGrokBotMarketplaceListingsInternal: {
        name: "ListGrokBotMarketplaceListingsInternal",
        I: fPa,
        O: EPa,
        kind: c.Unary
      },
      getGrokBotMarketplaceListingInternal: {
        name: "GetGrokBotMarketplaceListingInternal",
        I: RPa,
        O: Pg,
        kind: c.Unary
      },
      updateGrokBotMarketplaceListingInternal: {
        name: "UpdateGrokBotMarketplaceListingInternal",
        I: SPa,
        O: Pg,
        kind: c.Unary
      },
      setGrokBotMarketplaceListingStatusInternal: {
        name: "SetGrokBotMarketplaceListingStatusInternal",
        I: FPa,
        O: Pg,
        kind: c.Unary
      },
      presignGrokBotMarketplaceImageUploadInternal: {
        name: "PresignGrokBotMarketplaceImageUploadInternal",
        I: qPa,
        O: yie,
        kind: c.Unary
      },
      createGrokBotMarketplaceCreatorInternal: {
        name: "CreateGrokBotMarketplaceCreatorInternal",
        I: yPa,
        O: PC,
        kind: c.Unary
      },
      listGrokBotMarketplaceCreatorsInternal: {
        name: "ListGrokBotMarketplaceCreatorsInternal",
        I: CPa,
        O: IPa,
        kind: c.Unary
      },
      getGrokBotMarketplaceCreatorInternal: {
        name: "GetGrokBotMarketplaceCreatorInternal",
        I: APa,
        O: PC,
        kind: c.Unary
      },
      updateGrokBotMarketplaceCreatorInternal: {
        name: "UpdateGrokBotMarketplaceCreatorInternal",
        I: NPa,
        O: PC,
        kind: c.Unary
      },
      presignGrokBotMarketplaceCreatorProfileUploadInternal: {
        name: "PresignGrokBotMarketplaceCreatorProfileUploadInternal",
        I: HPa,
        O: yie,
        kind: c.Unary
      },
      previewGrokBotMarketplaceSourceInternal: {
        name: "PreviewGrokBotMarketplaceSourceInternal",
        I: VPa,
        O: WPa,
        kind: c.Unary
      },
      createGrokBotMarketplaceCategoryInternal: {
        name: "CreateGrokBotMarketplaceCategoryInternal",
        I: MPa,
        O: bg,
        kind: c.Unary
      },
      listGrokBotMarketplaceCategoriesInternal: {
        name: "ListGrokBotMarketplaceCategoriesInternal",
        I: OPa,
        O: PPa,
        kind: c.Unary
      },
      getGrokBotMarketplaceCategoryInternal: {
        name: "GetGrokBotMarketplaceCategoryInternal",
        I: bPa,
        O: bg,
        kind: c.Unary
      },
      updateGrokBotMarketplaceCategoryInternal: {
        name: "UpdateGrokBotMarketplaceCategoryInternal",
        I: DPa,
        O: bg,
        kind: c.Unary
      },
      getGrokBotMarketplaceListingTemplateInternal: {
        name: "GetGrokBotMarketplaceListingTemplateInternal",
        I: UPa,
        O: Sie,
        kind: c.Unary
      },
      getGrokBotMarketplaceListingSourceTemplateInternal: {
        name: "GetGrokBotMarketplaceListingSourceTemplateInternal",
        I: wPa,
        O: LPa,
        kind: c.Unary
      },
      deleteGrokBotMarketplaceListingInternal: {
        name: "DeleteGrokBotMarketplaceListingInternal",
        I: GPa,
        O: xPa,
        kind: c.Unary
      },
      updateGrokBotMarketplaceListingTemplateInternal: {
        name: "UpdateGrokBotMarketplaceListingTemplateInternal",
        I: BPa,
        O: Sie,
        kind: c.Unary
      },
      getGrokBotTemplateForOperatorInternal: {
        name: "GetGrokBotTemplateForOperatorInternal",
        I: qwa,
        O: Fie,
        kind: c.Unary
      },
      setGrokBotTemplateCreatorAttributionInternal: {
        name: "SetGrokBotTemplateCreatorAttributionInternal",
        I: Hwa,
        O: Fie,
        kind: c.Unary
      },
      getGrokBotHarnessMigrationStatusInternal: {
        name: "GetGrokBotHarnessMigrationStatusInternal",
        I: Axa,
        O: Dxa,
        kind: c.Unary
      },
      clearGrokBotHarnessMigrationHoldInternal: {
        name: "ClearGrokBotHarnessMigrationHoldInternal",
        I: Uxa,
        O: wxa,
        kind: c.Unary
      },
      previewInternalPrimaryBotMigration: {
        name: "PreviewInternalPrimaryBotMigration",
        I: Lxa,
        O: Bxa,
        kind: c.Unary
      },
      executeInternalPrimaryBotMigration: {
        name: "ExecuteInternalPrimaryBotMigration",
        I: Fxa,
        O: Vxa,
        kind: c.Unary
      },
      listGrokBotUserFormVaultEntries: {
        name: "ListGrokBotUserFormVaultEntries",
        I: zxa,
        O: Yxa,
        kind: c.Unary
      },
      upsertGrokBotUserFormVaultEntry: {
        name: "UpsertGrokBotUserFormVaultEntry",
        I: jxa,
        O: Xxa,
        kind: c.Unary
      },
      deleteGrokBotUserFormVaultEntry: {
        name: "DeleteGrokBotUserFormVaultEntry",
        I: Jxa,
        O: Qxa,
        kind: c.Unary
      },
      listGrokBotUserFormVaultKeys: {
        name: "ListGrokBotUserFormVaultKeys",
        I: e2a,
        O: n2a,
        kind: c.Unary
      },
      publishGrokBotUserSkillsSnapshot: {
        name: "PublishGrokBotUserSkillsSnapshot",
        I: f3a,
        O: E3a,
        kind: c.Unary
      },
      invalidateGrokBotUserSkillsCache: {
        name: "InvalidateGrokBotUserSkillsCache",
        I: y3a,
        O: C3a,
        kind: c.Unary
      },
      getGrokBotOnePasswordExtensionDownload: {
        name: "GetGrokBotOnePasswordExtensionDownload",
        I: R3a,
        O: S3a,
        kind: c.Unary
      },
      adminListGrokBotSessionBoxes: {
        name: "AdminListGrokBotSessionBoxes",
        I: rPa,
        O: sPa,
        kind: c.Unary
      },
      adminGetGrokBotSessionBox: {
        name: "AdminGetGrokBotSessionBox",
        I: oPa,
        O: iPa,
        kind: c.Unary
      },
      adminReapGrokBotSessionBoxNow: {
        name: "AdminReapGrokBotSessionBoxNow",
        I: lPa,
        O: mPa,
        kind: c.Unary
      },
      adminHibernateGrokBotSessionBox: {
        name: "AdminHibernateGrokBotSessionBox",
        I: cPa,
        O: dPa,
        kind: c.Unary
      },
      adminForceDeleteGrokBotSessionBox: {
        name: "AdminForceDeleteGrokBotSessionBox",
        I: uPa,
        O: pPa,
        kind: c.Unary
      },
      adminGetGrokBotAgentDefinition: {
        name: "AdminGetGrokBotAgentDefinition",
        I: s2a,
        O: o2a,
        kind: c.Unary
      },
      adminListGrokBotTeamAgents: {
        name: "AdminListGrokBotTeamAgents",
        I: u2a,
        O: p2a,
        kind: c.Unary
      },
      adminDeleteGrokBotAgent: {
        name: "AdminDeleteGrokBotAgent",
        I: E2a,
        O: R2a,
        kind: c.Unary
      },
      adminRetryGrokBotSlackAppRemoval: {
        name: "AdminRetryGrokBotSlackAppRemoval",
        I: S2a,
        O: y2a,
        kind: c.Unary
      },
      adminGetGrokBotTeamAgentSharedState: {
        name: "AdminGetGrokBotTeamAgentSharedState",
        I: C2a,
        O: I2a,
        kind: c.Unary
      },
      adminListGrokBotEmailInboxes: {
        name: "AdminListGrokBotEmailInboxes",
        I: A2a,
        O: M2a,
        kind: c.Unary
      },
      adminListGrokBotEmailMessages: {
        name: "AdminListGrokBotEmailMessages",
        I: O2a,
        O: b2a,
        kind: c.Unary
      },
      adminSendGrokBotTestEmail: {
        name: "AdminSendGrokBotTestEmail",
        I: D2a,
        O: U2a,
        kind: c.Unary
      },
      adminGetGrokBotEmailSendingState: {
        name: "AdminGetGrokBotEmailSendingState",
        I: w2a,
        O: nle,
        kind: c.Unary
      },
      adminSetGrokBotEmailSendingState: {
        name: "AdminSetGrokBotEmailSendingState",
        I: G2a,
        O: nle,
        kind: c.Unary
      },
      adminGetGrokBotEmailLimits: {
        name: "AdminGetGrokBotEmailLimits",
        I: x2a,
        O: ale,
        kind: c.Unary
      },
      adminSetGrokBotEmailThresholds: {
        name: "AdminSetGrokBotEmailThresholds",
        I: F2a,
        O: ale,
        kind: c.Unary
      },
      adminListGrokBotEmailSuppressions: {
        name: "AdminListGrokBotEmailSuppressions",
        I: q2a,
        O: H2a,
        kind: c.Unary
      },
      adminAddGrokBotEmailSuppression: {
        name: "AdminAddGrokBotEmailSuppression",
        I: V2a,
        O: W2a,
        kind: c.Unary
      },
      adminRemoveGrokBotEmailSuppressions: {
        name: "AdminRemoveGrokBotEmailSuppressions",
        I: K2a,
        O: $2a,
        kind: c.Unary
      },
      adminLookupGrokBotMeetings: {
        name: "AdminLookupGrokBotMeetings",
        I: z2a,
        O: Q2a,
        kind: c.Unary
      },
      adminLookupGrokBotMeetingsByAgent: {
        name: "AdminLookupGrokBotMeetingsByAgent",
        I: Z2a,
        O: n3a,
        kind: c.Unary
      },
      adminGetGrokBotMeetingJoinConsent: {
        name: "AdminGetGrokBotMeetingJoinConsent",
        I: Y2a,
        O: j2a,
        kind: c.Unary
      },
      adminGetGrokBotMeetingTranscript: {
        name: "AdminGetGrokBotMeetingTranscript",
        I: a3a,
        O: t3a,
        kind: c.Unary
      },
      adminMintGrokBotMeetingAvatarLinks: {
        name: "AdminMintGrokBotMeetingAvatarLinks",
        I: m3a,
        O: u3a,
        kind: c.Unary
      },
      adminGetGrokBotMeetingSummaryVersions: {
        name: "AdminGetGrokBotMeetingSummaryVersions",
        I: p3a,
        O: T3a,
        kind: c.Unary
      },
      getGrokBotEgressPolicy: {
        name: "GetGrokBotEgressPolicy",
        I: a2a,
        O: r2a,
        kind: c.Unary
      },
      voiceCallHarnessSession: {
        name: "VoiceCallHarnessSession",
        I: I3a,
        O: P3a,
        kind: c.Unary
      },
      voiceCallHarnessTool: {
        name: "VoiceCallHarnessTool",
        I: D3a,
        O: U3a,
        kind: c.Unary
      },
      createGrokBotChangelogInternal: {
        name: "CreateGrokBotChangelogInternal",
        I: XOa,
        O: Og,
        kind: c.Unary
      },
      listGrokBotChangelogsInternal: {
        name: "ListGrokBotChangelogsInternal",
        I: JOa,
        O: QOa,
        kind: c.Unary
      },
      getGrokBotChangelogInternal: {
        name: "GetGrokBotChangelogInternal",
        I: ZOa,
        O: Og,
        kind: c.Unary
      },
      updateGrokBotChangelogInternal: {
        name: "UpdateGrokBotChangelogInternal",
        I: ePa,
        O: Og,
        kind: c.Unary
      },
      setGrokBotChangelogStatusInternal: {
        name: "SetGrokBotChangelogStatusInternal",
        I: nPa,
        O: Og,
        kind: c.Unary
      },
      ensureGrokBotCursorMainBot: {
        name: "EnsureGrokBotCursorMainBot",
        I: w3a,
        O: L3a,
        kind: c.Unary
      }
    }
  }