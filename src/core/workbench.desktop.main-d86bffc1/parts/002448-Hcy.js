Hcy = {
    typeName: "aiserver.v1.GrokBotService",
    methods: {
      ensureSandBox: {
        name: "EnsureSandBox",
        I: nUp,
        O: dbr,
        kind: se.Unary
      },
      ensureSandBoxWindow: {
        name: "EnsureSandBoxWindow",
        I: iUp,
        O: dbr,
        kind: se.Unary
      },
      recreateSandBox: {
        name: "RecreateSandBox",
        I: rUp,
        O: fOe,
        kind: se.Unary
      },
      forceRecreateSandBox: {
        name: "ForceRecreateSandBox",
        I: sUp,
        O: fOe,
        kind: se.Unary
      },
      adminRecreateSandBox: {
        name: "AdminRecreateSandBox",
        I: oUp,
        O: fOe,
        kind: se.Unary
      },
      adminForceRecreateSandBox: {
        name: "AdminForceRecreateSandBox",
        I: aUp,
        O: fOe,
        kind: se.Unary
      },
      adminBreakGlassDeleteSandBoxPod: {
        name: "AdminBreakGlassDeleteSandBoxPod",
        I: cUp,
        O: lUp,
        kind: se.Unary
      },
      presignSandBoxStoreWrites: {
        name: "PresignSandBoxStoreWrites",
        I: jUp,
        O: VUp,
        kind: se.Unary
      },
      completeSandBoxStoreMultipartWrites: {
        name: "CompleteSandBoxStoreMultipartWrites",
        I: qUp,
        O: KUp,
        kind: se.Unary
      },
      commitSandBoxStoreManifest: {
        name: "CommitSandBoxStoreManifest",
        I: YUp,
        O: XUp,
        kind: se.Unary
      },
      abortSandBoxStoreMultipartWrites: {
        name: "AbortSandBoxStoreMultipartWrites",
        I: ZUp,
        O: QUp,
        kind: se.Unary
      },
      presignSandBoxStoreReads: {
        name: "PresignSandBoxStoreReads",
        I: JUp,
        O: e8p,
        kind: se.Unary
      },
      statSandBoxStoreObject: {
        name: "StatSandBoxStoreObject",
        I: t8p,
        O: n8p,
        kind: se.Unary
      },
      listSandBoxStoreObjects: {
        name: "ListSandBoxStoreObjects",
        I: i8p,
        O: r8p,
        kind: se.Unary
      },
      adminGetSandBoxStoreStatus: {
        name: "AdminGetSandBoxStoreStatus",
        I: uUp,
        O: NJo,
        kind: se.Unary
      },
      adminUpdateSandBoxHost: {
        name: "AdminUpdateSandBoxHost",
        I: dUp,
        O: hUp,
        kind: se.Unary
      },
      adminGetSandBoxHostStatus: {
        name: "AdminGetSandBoxHostStatus",
        I: pUp,
        O: OJo,
        kind: se.Unary
      },
      adminSnapshotSandBoxStore: {
        name: "AdminSnapshotSandBoxStore",
        I: mUp,
        O: gUp,
        kind: se.Unary
      },
      adminListSandBoxStoreManifestVersions: {
        name: "AdminListSandBoxStoreManifestVersions",
        I: fUp,
        O: vUp,
        kind: se.Unary
      },
      adminStatSandBoxStoreObject: {
        name: "AdminStatSandBoxStoreObject",
        I: _Up,
        O: bUp,
        kind: se.Unary
      },
      adminRestoreSandBoxStoreSnapshot: {
        name: "AdminRestoreSandBoxStoreSnapshot",
        I: yUp,
        O: SUp,
        kind: se.Unary
      },
      adminHibernateSandBox: {
        name: "AdminHibernateSandBox",
        I: kUp,
        O: wUp,
        kind: se.Unary
      },
      adminRefreshSandBoxEgress: {
        name: "AdminRefreshSandBoxEgress",
        I: CUp,
        O: TUp,
        kind: se.Unary
      },
      adminListSandAgents: {
        name: "AdminListSandAgents",
        I: EUp,
        O: IUp,
        kind: se.Unary
      },
      adminGetSandAgentTranscriptPage: {
        name: "AdminGetSandAgentTranscriptPage",
        I: xUp,
        O: AUp,
        kind: se.Unary
      },
      watchSandBoxMigration: {
        name: "WatchSandBoxMigration",
        I: RUp,
        O: sGn,
        kind: se.ServerStreaming
      },
      adminWatchSandBoxMigration: {
        name: "AdminWatchSandBoxMigration",
        I: MUp,
        O: sGn,
        kind: se.ServerStreaming
      },
      getSandBoxRunState: {
        name: "GetSandBoxRunState",
        I: DUp,
        O: PUp,
        kind: se.Unary
      },
      getSandBoxUpgradeSchedule: {
        name: "GetSandBoxUpgradeSchedule",
        I: LUp,
        O: NUp,
        kind: se.Unary
      },
      scheduleSandBoxUpgrade: {
        name: "ScheduleSandBoxUpgrade",
        I: OUp,
        O: FUp,
        kind: se.Unary
      },
      cancelSandBoxUpgrade: {
        name: "CancelSandBoxUpgrade",
        I: BUp,
        O: UUp,
        kind: se.Unary
      },
      rescheduleSandBoxUpgrade: {
        name: "RescheduleSandBoxUpgrade",
        I: $Up,
        O: HUp,
        kind: se.Unary
      },
      listSandBoxes: {
        name: "ListSandBoxes",
        I: WUp,
        O: GUp,
        kind: se.Unary
      },
      notifySandAgentTurnFinished: {
        name: "NotifySandAgentTurnFinished",
        I: N4p,
        O: O4p,
        kind: se.Unary
      },
      listSandSetupManifests: {
        name: "ListSandSetupManifests",
        I: F4p,
        O: B4p,
        kind: se.Unary
      },
      listTeamSandSetupManifests: {
        name: "ListTeamSandSetupManifests",
        I: U4p,
        O: $4p,
        kind: se.Unary
      },
      saveTeamSandSetupManifest: {
        name: "SaveTeamSandSetupManifest",
        I: H4p,
        O: W4p,
        kind: se.Unary
      },
      deleteTeamSandSetupManifest: {
        name: "DeleteTeamSandSetupManifest",
        I: G4p,
        O: j4p,
        kind: se.Unary
      },
      listTeamGroupSandSetupManifests: {
        name: "ListTeamGroupSandSetupManifests",
        I: cYb,
        O: lYb,
        kind: se.Unary
      },
      saveTeamGroupSandSetupManifest: {
        name: "SaveTeamGroupSandSetupManifest",
        I: uYb,
        O: dYb,
        kind: se.Unary
      },
      deleteTeamGroupSandSetupManifest: {
        name: "DeleteTeamGroupSandSetupManifest",
        I: hYb,
        O: pYb,
        kind: se.Unary
      },
      deleteTeamGrokBot: {
        name: "DeleteTeamGrokBot",
        I: kay,
        O: Cay,
        kind: se.Unary
      },
      listTeamMemberSandBoxes: {
        name: "ListTeamMemberSandBoxes",
        I: V4p,
        O: q4p,
        kind: se.Unary
      },
      killTeamMemberSandBox: {
        name: "KillTeamMemberSandBox",
        I: z4p,
        O: K4p,
        kind: se.Unary
      },
      recreateTeamMemberSandBox: {
        name: "RecreateTeamMemberSandBox",
        I: Y4p,
        O: fOe,
        kind: se.Unary
      },
      getTeamMemberSandBoxMigrationStatus: {
        name: "GetTeamMemberSandBoxMigrationStatus",
        I: X4p,
        O: Z4p,
        kind: se.Unary
      },
      startBulkTeamMemberSandBoxOperation: {
        name: "StartBulkTeamMemberSandBoxOperation",
        I: Q4p,
        O: J4p,
        kind: se.Unary
      },
      getBulkTeamMemberSandBoxOperationStatus: {
        name: "GetBulkTeamMemberSandBoxOperationStatus",
        I: eUp,
        O: tUp,
        kind: se.Unary
      },
      mintSandVoiceCallSecret: {
        name: "MintSandVoiceCallSecret",
        I: s8p,
        O: o8p,
        kind: se.Unary
      },
      beginOnePasswordConnection: {
        name: "BeginOnePasswordConnection",
        I: I4p,
        O: x4p,
        kind: se.Unary
      },
      completeOnePasswordConnection: {
        name: "CompleteOnePasswordConnection",
        I: A4p,
        O: gOe,
        kind: se.Unary
      },
      getOnePasswordState: {
        name: "GetOnePasswordState",
        I: R4p,
        O: gOe,
        kind: se.Unary
      },
      syncOnePasswordConnections: {
        name: "SyncOnePasswordConnections",
        I: M4p,
        O: gOe,
        kind: se.Unary
      },
      deleteOnePasswordConnection: {
        name: "DeleteOnePasswordConnection",
        I: D4p,
        O: gOe,
        kind: se.Unary
      },
      startOnePasswordOAuth: {
        name: "StartOnePasswordOAuth",
        I: k4p,
        O: w4p,
        kind: se.Unary
      },
      storeOnePasswordIntegrationKey: {
        name: "StoreOnePasswordIntegrationKey",
        I: C4p,
        O: T4p,
        kind: se.Unary
      },
      completeOnePasswordOAuth: {
        name: "CompleteOnePasswordOAuth",
        I: E4p,
        O: gOe,
        kind: se.Unary
      },
      approveOnePasswordCredentialRequest: {
        name: "ApproveOnePasswordCredentialRequest",
        I: P4p,
        O: cbr,
        kind: se.Unary
      },
      denyOnePasswordCredentialRequest: {
        name: "DenyOnePasswordCredentialRequest",
        I: L4p,
        O: cbr,
        kind: se.Unary
      },
      commitGrokBotTranscriptEntries: {
        name: "CommitGrokBotTranscriptEntries",
        I: gey,
        O: fey,
        kind: se.Unary
      },
      listGrokBotTranscriptEntries: {
        name: "ListGrokBotTranscriptEntries",
        I: _ey,
        O: T8p,
        kind: se.Unary
      },
      watchGrokBotTranscripts: {
        name: "WatchGrokBotTranscripts",
        I: YZb,
        O: mey,
        kind: se.ServerStreaming
      },
      setGrokBotAgentClientState: {
        name: "SetGrokBotAgentClientState",
        I: gQb,
        O: fQb,
        kind: se.Unary
      },
      listGrokBotAgentStatuses: {
        name: "ListGrokBotAgentStatuses",
        I: vQb,
        O: bQb,
        kind: se.Unary
      },
      listGrokBotAgentSessions: {
        name: "ListGrokBotAgentSessions",
        I: hQb,
        O: pQb,
        kind: se.Unary
      },
      readGrokBotAgentAttachmentChunk: {
        name: "ReadGrokBotAgentAttachmentChunk",
        I: yQb,
        O: SQb,
        kind: se.Unary
      },
      resolveGrokBotAttachmentReads: {
        name: "ResolveGrokBotAttachmentReads",
        I: kQb,
        O: CQb,
        kind: se.Unary
      },
      readGrokBotGroupChatDocument: {
        name: "ReadGrokBotGroupChatDocument",
        I: TQb,
        O: IQb,
        kind: se.Unary
      },
      readGrokBotGroupChatCanvas: {
        name: "ReadGrokBotGroupChatCanvas",
        I: xQb,
        O: AQb,
        kind: se.Unary
      },
      readGrokBotMcpAppDocument: {
        name: "ReadGrokBotMcpAppDocument",
        I: RQb,
        O: MQb,
        kind: se.Unary
      },
      uploadGrokBotAgentAttachmentChunk: {
        name: "UploadGrokBotAgentAttachmentChunk",
        I: DQb,
        O: PQb,
        kind: se.Unary
      },
      beginGrokBotAttachmentUpload: {
        name: "BeginGrokBotAttachmentUpload",
        I: LQb,
        O: NQb,
        kind: se.Unary
      },
      presignGrokBotAttachmentUploadParts: {
        name: "PresignGrokBotAttachmentUploadParts",
        I: BQb,
        O: UQb,
        kind: se.Unary
      },
      completeGrokBotAttachmentUpload: {
        name: "CompleteGrokBotAttachmentUpload",
        I: $Qb,
        O: HQb,
        kind: se.Unary
      },
      abortGrokBotAttachmentUpload: {
        name: "AbortGrokBotAttachmentUpload",
        I: WQb,
        O: GQb,
        kind: se.Unary
      },
      reportGrokBotClientPresence: {
        name: "ReportGrokBotClientPresence",
        I: YQb,
        O: XQb,
        kind: se.Unary
      },
      reportGrokBotDesktopActivity: {
        name: "ReportGrokBotDesktopActivity",
        I: ZQb,
        O: QQb,
        kind: se.Unary
      },
      reportGrokBotNotificationPermission: {
        name: "ReportGrokBotNotificationPermission",
        I: JQb,
        O: eJb,
        kind: se.Unary
      },
      reportSandBoxHostState: {
        name: "ReportSandBoxHostState",
        I: rJb,
        O: sJb,
        kind: se.Unary
      },
      listGrokBotAgentAutomations: {
        name: "ListGrokBotAgentAutomations",
        I: oJb,
        O: aJb,
        kind: se.Unary
      },
      listGrokBotAccountAutomations: {
        name: "ListGrokBotAccountAutomations",
        I: cJb,
        O: uJb,
        kind: se.Unary
      },
      listGrokBotAgentTodos: {
        name: "ListGrokBotAgentTodos",
        I: kJb,
        O: wJb,
        kind: se.Unary
      },
      listGrokBotAgentTasks: {
        name: "ListGrokBotAgentTasks",
        I: dJb,
        O: hJb,
        kind: se.Unary
      },
      listGrokBotSubagents: {
        name: "ListGrokBotSubagents",
        I: mJb,
        O: gJb,
        kind: se.Unary
      },
      markGrokBotAgentTaskDone: {
        name: "MarkGrokBotAgentTaskDone",
        I: fJb,
        O: vJb,
        kind: se.Unary
      },
      markGrokBotAgentTaskRead: {
        name: "MarkGrokBotAgentTaskRead",
        I: _Jb,
        O: bJb,
        kind: se.Unary
      },
      setGrokBotAgentTaskPinned: {
        name: "SetGrokBotAgentTaskPinned",
        I: yJb,
        O: SJb,
        kind: se.Unary
      },
      listGrokBotLibraryDocs: {
        name: "ListGrokBotLibraryDocs",
        I: CJb,
        O: EJb,
        kind: se.Unary
      },
      keepGrokBotTaskList: {
        name: "KeepGrokBotTaskList",
        I: AJb,
        O: RJb,
        kind: se.Unary
      },
      listGrokBotTasks: {
        name: "ListGrokBotTasks",
        I: MJb,
        O: DJb,
        kind: se.Unary
      },
      dismissGrokBotTask: {
        name: "DismissGrokBotTask",
        I: PJb,
        O: LJb,
        kind: se.Unary
      },
      markGrokBotTasksSeen: {
        name: "MarkGrokBotTasksSeen",
        I: NJb,
        O: OJb,
        kind: se.Unary
      },
      setGrokBotAgentAutomationEnabled: {
        name: "SetGrokBotAgentAutomationEnabled",
        I: FJb,
        O: BJb,
        kind: se.Unary
      },
      deleteGrokBotAgentAutomation: {
        name: "DeleteGrokBotAgentAutomation",
        I: UJb,
        O: $Jb,
        kind: se.Unary
      },
      listGrokBotAgentSkills: {
        name: "ListGrokBotAgentSkills",
        I: HJb,
        O: GJb,
        kind: se.Unary
      },
      getGrokBotUserMcpSettings: {
        name: "GetGrokBotUserMcpSettings",
        I: VJb,
        O: qJb,
        kind: se.Unary
      },
      setGrokBotUserMcpSettings: {
        name: "SetGrokBotUserMcpSettings",
        I: zJb,
        O: KJb,
        kind: se.Unary
      },
      getGrokBotUserRuntimeSettings: {
        name: "GetGrokBotUserRuntimeSettings",
        I: tey,
        O: ney,
        kind: se.Unary
      },
      updateGrokBotUserRuntimeSettings: {
        name: "UpdateGrokBotUserRuntimeSettings",
        I: iey,
        O: rey,
        kind: se.Unary
      },
      getGrokBotMcpToolPermissions: {
        name: "GetGrokBotMcpToolPermissions",
        I: XJb,
        O: ZJb,
        kind: se.Unary
      },
      setGrokBotMcpToolPermissions: {
        name: "SetGrokBotMcpToolPermissions",
        I: QJb,
        O: JJb,
        kind: se.Unary
      },
      setGrokBotMainAgent: {
        name: "SetGrokBotMainAgent",
        I: sey,
        O: oey,
        kind: se.Unary
      },
      ensureGrokBotDefaultMainAgent: {
        name: "EnsureGrokBotDefaultMainAgent",
        I: aey,
        O: cey,
        kind: se.Unary
      },
      markGrokBotTermsSeen: {
        name: "MarkGrokBotTermsSeen",
        I: uey,
        O: dey,
        kind: se.Unary
      },
      getGrokBotTermsSeen: {
        name: "GetGrokBotTermsSeen",
        I: hey,
        O: pey,
        kind: se.Unary
      },
      createGrokBotAgent: {
        name: "CreateGrokBotAgent",
        I: E8p,
        O: I8p,
        kind: se.Unary
      },
      createGrokBotTemporalAgent: {
        name: "CreateGrokBotTemporalAgent",
        I: E8p,
        O: I8p,
        kind: se.Unary
      },
      listGrokBotAgents: {
        name: "ListGrokBotAgents",
        I: Oey,
        O: Fey,
        kind: se.Unary
      },
      listGrokBotTeamAgents: {
        name: "ListGrokBotTeamAgents",
        I: Bey,
        O: Hey,
        kind: se.Unary
      },
      getGrokBotRuntimeCapabilities: {
        name: "GetGrokBotRuntimeCapabilities",
        I: Eoy,
        O: xoy,
        kind: se.Unary
      },
      listDeletedGrokBotAgentIds: {
        name: "ListDeletedGrokBotAgentIds",
        I: Aoy,
        O: Roy,
        kind: se.Unary
      },
      ensureGrokBotBoxHarnessMigrationPass: {
        name: "EnsureGrokBotBoxHarnessMigrationPass",
        I: Koy,
        O: Xoy,
        kind: se.Unary
      },
      setGrokBotAgentVisibility: {
        name: "SetGrokBotAgentVisibility",
        I: Wey,
        O: Gey,
        kind: se.Unary
      },
      cloneGrokBotAgentToTeam: {
        name: "CloneGrokBotAgentToTeam",
        I: jey,
        O: Vey,
        kind: se.Unary
      },
      publishGrokBotAgent: {
        name: "PublishGrokBotAgent",
        I: qey,
        O: zey,
        kind: se.Unary
      },
      unpublishGrokBotAgent: {
        name: "UnpublishGrokBotAgent",
        I: Key,
        O: Yey,
        kind: se.Unary
      },
      addGrokBotAgentManager: {
        name: "AddGrokBotAgentManager",
        I: Xey,
        O: Zey,
        kind: se.Unary
      },
      removeGrokBotAgentManager: {
        name: "RemoveGrokBotAgentManager",
        I: Qey,
        O: Jey,
        kind: se.Unary
      },
      listGrokBotAgentManagers: {
        name: "ListGrokBotAgentManagers",
        I: ety,
        O: tty,
        kind: se.Unary
      },
      listGrokBotAgentMeetings: {
        name: "ListGrokBotAgentMeetings",
        I: nty,
        O: ity,
        kind: se.Unary
      },
      addGrokBotAgentAccessPrincipal: {
        name: "AddGrokBotAgentAccessPrincipal",
        I: rty,
        O: sty,
        kind: se.Unary
      },
      removeGrokBotAgentAccessPrincipal: {
        name: "RemoveGrokBotAgentAccessPrincipal",
        I: oty,
        O: aty,
        kind: se.Unary
      },
      listGrokBotAgentAccessPrincipals: {
        name: "ListGrokBotAgentAccessPrincipals",
        I: cty,
        O: lty,
        kind: se.Unary
      },
      getGrokBotAgentAccess: {
        name: "GetGrokBotAgentAccess",
        I: uty,
        O: dty,
        kind: se.Unary
      },
      updateGrokBotAgentAccess: {
        name: "UpdateGrokBotAgentAccess",
        I: hty,
        O: pty,
        kind: se.Unary
      },
      getGrokBotAgentLinkAccess: {
        name: "GetGrokBotAgentLinkAccess",
        I: mty,
        O: gty,
        kind: se.Unary
      },
      updateGrokBotAgent: {
        name: "UpdateGrokBotAgent",
        I: fty,
        O: vty,
        kind: se.Unary
      },
      setGrokBotAgentVoice: {
        name: "SetGrokBotAgentVoice",
        I: _ty,
        O: bty,
        kind: se.Unary
      },
      setGrokBotAgentDraftingDisabled: {
        name: "SetGrokBotAgentDraftingDisabled",
        I: yty,
        O: Sty,
        kind: se.Unary
      },
      deleteGrokBotAgent: {
        name: "DeleteGrokBotAgent",
        I: kty,
        O: wty,
        kind: se.Unary
      },
      listGrokBotSecrets: {
        name: "ListGrokBotSecrets",
        I: Cty,
        O: Tty,
        kind: se.Unary
      },
      putGrokBotSecret: {
        name: "PutGrokBotSecret",
        I: Ety,
        O: Ity,
        kind: se.Unary
      },
      deleteGrokBotSecret: {
        name: "DeleteGrokBotSecret",
        I: xty,
        O: Aty,
        kind: se.Unary
      },
      listGrokBotVaultCredentials: {
        name: "ListGrokBotVaultCredentials",
        I: Nty,
        O: Oty,
        kind: se.Unary
      },
      putGrokBotVaultCredential: {
        name: "PutGrokBotVaultCredential",
        I: Fty,
        O: Bty,
        kind: se.Unary
      },
      updateGrokBotVaultCard: {
        name: "UpdateGrokBotVaultCard",
        I: Mty,
        O: Dty,
        kind: se.Unary
      },
      createGrokBotVaultCard: {
        name: "CreateGrokBotVaultCard",
        I: Pty,
        O: Lty,
        kind: se.Unary
      },
      deleteGrokBotVaultCredential: {
        name: "DeleteGrokBotVaultCredential",
        I: Uty,
        O: $ty,
        kind: se.Unary
      },
      createGrokBotEmailInbox: {
        name: "CreateGrokBotEmailInbox",
        I: Hty,
        O: Wty,
        kind: se.Unary
      },
      listGrokBotEmailInboxes: {
        name: "ListGrokBotEmailInboxes",
        I: Gty,
        O: jty,
        kind: se.Unary
      },
      checkGrokBotEmailAddressAvailability: {
        name: "CheckGrokBotEmailAddressAvailability",
        I: Vty,
        O: zty,
        kind: se.Unary
      },
      deleteGrokBotEmailInbox: {
        name: "DeleteGrokBotEmailInbox",
        I: Kty,
        O: Yty,
        kind: se.Unary
      },
      sendGrokBotEmail: {
        name: "SendGrokBotEmail",
        I: Xty,
        O: Zty,
        kind: se.Unary
      },
      searchGrokBotEmailThreads: {
        name: "SearchGrokBotEmailThreads",
        I: Jty,
        O: nny,
        kind: se.Unary
      },
      readGrokBotEmailThread: {
        name: "ReadGrokBotEmailThread",
        I: iny,
        O: sny,
        kind: se.Unary
      },
      readGrokBotEmailAttachment: {
        name: "ReadGrokBotEmailAttachment",
        I: ony,
        O: cny,
        kind: se.Unary
      },
      getGrokBotAgentPlugins: {
        name: "GetGrokBotAgentPlugins",
        I: lny,
        O: uny,
        kind: se.Unary
      },
      setGrokBotAgentPlugins: {
        name: "SetGrokBotAgentPlugins",
        I: mny,
        O: gny,
        kind: se.Unary
      },
      setGrokBotAgentPluginVariables: {
        name: "SetGrokBotAgentPluginVariables",
        I: fny,
        O: vny,
        kind: se.Unary
      },
      updateGrokBotAgentMarketplace: {
        name: "UpdateGrokBotAgentMarketplace",
        I: _ny,
        O: bny,
        kind: se.Unary
      },
      addGrokBotAgentSkill: {
        name: "AddGrokBotAgentSkill",
        I: yny,
        O: Sny,
        kind: se.Unary
      },
      updateGrokBotAgentSkill: {
        name: "UpdateGrokBotAgentSkill",
        I: kny,
        O: wny,
        kind: se.Unary
      },
      removeGrokBotAgentSkill: {
        name: "RemoveGrokBotAgentSkill",
        I: Cny,
        O: Tny,
        kind: se.Unary
      },
      getGrokBotAgentPluginFile: {
        name: "GetGrokBotAgentPluginFile",
        I: Lny,
        O: Nny,
        kind: se.Unary
      },
      beginGrokBotAgentFileUpload: {
        name: "BeginGrokBotAgentFileUpload",
        I: Ony,
        O: Fny,
        kind: se.Unary
      },
      finishGrokBotAgentFileUpload: {
        name: "FinishGrokBotAgentFileUpload",
        I: Bny,
        O: Uny,
        kind: se.Unary
      },
      listGrokBotAgentFiles: {
        name: "ListGrokBotAgentFiles",
        I: $ny,
        O: Hny,
        kind: se.Unary
      },
      deleteGrokBotAgentFile: {
        name: "DeleteGrokBotAgentFile",
        I: Wny,
        O: Gny,
        kind: se.Unary
      },
      getGrokBotTeamContextSummary: {
        name: "GetGrokBotTeamContextSummary",
        I: xny,
        O: Any,
        kind: se.Unary
      },
      listGrokBotUserBotMemories: {
        name: "ListGrokBotUserBotMemories",
        I: Rny,
        O: Mny,
        kind: se.Unary
      },
      promoteGrokBotMemoriesToTeam: {
        name: "PromoteGrokBotMemoriesToTeam",
        I: Dny,
        O: Pny,
        kind: se.Unary
      },
      createGrokBotTemplate: {
        name: "CreateGrokBotTemplate",
        I: qny,
        O: zny,
        kind: se.Unary
      },
      listGrokBotTemplates: {
        name: "ListGrokBotTemplates",
        I: Kny,
        O: Yny,
        kind: se.Unary
      },
      deleteGrokBotTemplate: {
        name: "DeleteGrokBotTemplate",
        I: Xny,
        O: Zny,
        kind: se.Unary
      },
      setGrokBotTemplateVisibility: {
        name: "SetGrokBotTemplateVisibility",
        I: Qny,
        O: Jny,
        kind: se.Unary
      },
      activateGrokBotTemplateVersion: {
        name: "ActivateGrokBotTemplateVersion",
        I: eiy,
        O: tiy,
        kind: se.Unary
      },
      getGrokBotTemplateVersion: {
        name: "GetGrokBotTemplateVersion",
        I: niy,
        O: iiy,
        kind: se.Unary
      },
      getGrokBotTemplateForSourceAgent: {
        name: "GetGrokBotTemplateForSourceAgent",
        I: riy,
        O: siy,
        kind: se.Unary
      },
      getGrokBotTemplateExportPolicy: {
        name: "GetGrokBotTemplateExportPolicy",
        I: oiy,
        O: aiy,
        kind: se.Unary
      },
      getPublicGrokBotTemplate: {
        name: "GetPublicGrokBotTemplate",
        I: ciy,
        O: liy,
        kind: se.Unary
      },
      listPublicGrokBotMarketplaceListings: {
        name: "ListPublicGrokBotMarketplaceListings",
        I: _Zb,
        O: bZb,
        kind: se.Unary
      },
      getPublicGrokBotMarketplaceListing: {
        name: "GetPublicGrokBotMarketplaceListing",
        I: yZb,
        O: SZb,
        kind: se.Unary
      },
      getGrokBotTemplateImportDetails: {
        name: "GetGrokBotTemplateImportDetails",
        I: uiy,
        O: diy,
        kind: se.Unary
      },
      createGrokBotAgentFromTemplate: {
        name: "CreateGrokBotAgentFromTemplate",
        I: hiy,
        O: piy,
        kind: se.Unary
      },
      sendGrokBotUserMessage: {
        name: "SendGrokBotUserMessage",
        I: miy,
        O: giy,
        kind: se.Unary
      },
      getGrokBotSendStatus: {
        name: "GetGrokBotSendStatus",
        I: fiy,
        O: kiy,
        kind: se.Unary
      },
      startGrokBotImagePrecaption: {
        name: "StartGrokBotImagePrecaption",
        I: viy,
        O: _iy,
        kind: se.Unary
      },
      getGrokBotCloudAgentWatchers: {
        name: "GetGrokBotCloudAgentWatchers",
        I: biy,
        O: Siy,
        kind: se.Unary
      },
      interruptGrokBotAgentRun: {
        name: "InterruptGrokBotAgentRun",
        I: wiy,
        O: Ciy,
        kind: se.Unary
      },
      startFreshGrokBotConversation: {
        name: "StartFreshGrokBotConversation",
        I: Tiy,
        O: Eiy,
        kind: se.Unary
      },
      rollBackGrokBotConversation: {
        name: "RollBackGrokBotConversation",
        I: Iiy,
        O: xiy,
        kind: se.Unary
      },
      respondGrokBotWidget: {
        name: "RespondGrokBotWidget",
        I: Aiy,
        O: Riy,
        kind: se.Unary
      },
      submitGrokBotSecret: {
        name: "SubmitGrokBotSecret",
        I: Miy,
        O: Diy,
        kind: se.Unary
      },
      resolveGrokBotCredentialRequest: {
        name: "ResolveGrokBotCredentialRequest",
        I: Piy,
        O: Liy,
        kind: se.Unary
      },
      dismissGrokBotWidget: {
        name: "DismissGrokBotWidget",
        I: Niy,
        O: Oiy,
        kind: se.Unary
      },
      submitGrokBotUserForm: {
        name: "SubmitGrokBotUserForm",
        I: Fiy,
        O: Biy,
        kind: se.Unary
      },
      dismissGrokBotUserForm: {
        name: "DismissGrokBotUserForm",
        I: Uiy,
        O: $iy,
        kind: se.Unary
      },
      sendGrokBotDraft: {
        name: "SendGrokBotDraft",
        I: jiy,
        O: Viy,
        kind: se.Unary
      },
      discardGrokBotDraft: {
        name: "DiscardGrokBotDraft",
        I: qiy,
        O: ziy,
        kind: se.Unary
      },
      reactToGrokBotMessage: {
        name: "ReactToGrokBotMessage",
        I: Kiy,
        O: Yiy,
        kind: se.Unary
      },
      voteGrokBotFeedback: {
        name: "VoteGrokBotFeedback",
        I: Xiy,
        O: Ziy,
        kind: se.Unary
      },
      sendGrokBotAgentMessage: {
        name: "SendGrokBotAgentMessage",
        I: Qiy,
        O: Jiy,
        kind: se.Unary
      },
      resolveGrokBotAutoReviewApproval: {
        name: "ResolveGrokBotAutoReviewApproval",
        I: ery,
        O: rry,
        kind: se.Unary
      },
      resolveGrokBotLocalToolPermission: {
        name: "ResolveGrokBotLocalToolPermission",
        I: sry,
        O: ory,
        kind: se.Unary
      },
      resolveGrokBotConnectorGrant: {
        name: "ResolveGrokBotConnectorGrant",
        I: ary,
        O: cry,
        kind: se.Unary
      },
      clearGrokBotConnectorAlwaysAllow: {
        name: "ClearGrokBotConnectorAlwaysAllow",
        I: lry,
        O: ury,
        kind: se.Unary
      },
      raiseGrokBotVirtualCard: {
        name: "RaiseGrokBotVirtualCard",
        I: dry,
        O: hry,
        kind: se.Unary
      },
      resolveGrokBotVirtualCardApproval: {
        name: "ResolveGrokBotVirtualCardApproval",
        I: pry,
        O: gry,
        kind: se.Unary
      },
      listGrokBotStripeLinkPaymentMethods: {
        name: "ListGrokBotStripeLinkPaymentMethods",
        I: fry,
        O: _ry,
        kind: se.Unary
      },
      startPasskeyEnrollment: {
        name: "StartPasskeyEnrollment",
        I: bry,
        O: yry,
        kind: se.Unary
      },
      verifyPasskeyEnrollmentCode: {
        name: "VerifyPasskeyEnrollmentCode",
        I: Sry,
        O: kry,
        kind: se.Unary
      },
      beginPasskeyRegistration: {
        name: "BeginPasskeyRegistration",
        I: wry,
        O: Cry,
        kind: se.Unary
      },
      finishPasskeyRegistration: {
        name: "FinishPasskeyRegistration",
        I: Try,
        O: Ery,
        kind: se.Unary
      },
      getPasskeyCeremony: {
        name: "GetPasskeyCeremony",
        I: Iry,
        O: Ary,
        kind: se.Unary
      },
      getPasskeyCeremonyStatus: {
        name: "GetPasskeyCeremonyStatus",
        I: Rry,
        O: Mry,
        kind: se.Unary
      },
      listPasskeys: {
        name: "ListPasskeys",
        I: Dry,
        O: Lry,
        kind: se.Unary
      },
      revokePasskey: {
        name: "RevokePasskey",
        I: Nry,
        O: Ory,
        kind: se.Unary
      },
      beginGrokBotSpendApproval: {
        name: "BeginGrokBotSpendApproval",
        I: Fry,
        O: Bry,
        kind: se.Unary
      },
      finishGrokBotSpendApprovalAssertion: {
        name: "FinishGrokBotSpendApprovalAssertion",
        I: Ury,
        O: Hry,
        kind: se.Unary
      },
      issueGrokBotUserComputerCredential: {
        name: "IssueGrokBotUserComputerCredential",
        I: usy,
        O: dsy,
        kind: se.Unary
      },
      watchGrokBotUserComputerRequests: {
        name: "WatchGrokBotUserComputerRequests",
        I: hsy,
        O: psy,
        kind: se.ServerStreaming
      },
      pollGrokBotUserComputerRequests: {
        name: "PollGrokBotUserComputerRequests",
        I: vsy,
        O: bsy,
        kind: se.Unary
      },
      submitGrokBotUserComputerResponses: {
        name: "SubmitGrokBotUserComputerResponses",
        I: ysy,
        O: Ssy,
        kind: se.Unary
      },
      listGrokBotUserComputers: {
        name: "ListGrokBotUserComputers",
        I: ksy,
        O: wsy,
        kind: se.Unary
      },
      pullGrokBotMeetings: {
        name: "PullGrokBotMeetings",
        I: Csy,
        O: Tsy,
        kind: se.Unary
      },
      reportGrokBotMeetings: {
        name: "ReportGrokBotMeetings",
        I: Esy,
        O: Isy,
        kind: se.Unary
      },
      listGrokBotServerMeetings: {
        name: "ListGrokBotServerMeetings",
        I: xsy,
        O: Msy,
        kind: se.Unary
      },
      leaveGrokBotServerMeeting: {
        name: "LeaveGrokBotServerMeeting",
        I: Dsy,
        O: Psy,
        kind: se.Unary
      },
      getGrokBotMeetingRecord: {
        name: "GetGrokBotMeetingRecord",
        I: Lsy,
        O: Osy,
        kind: se.Unary
      },
      openGrokBotUserComputerRequest: {
        name: "OpenGrokBotUserComputerRequest",
        I: Fsy,
        O: N8p,
        kind: se.ServerStreaming
      },
      cancelGrokBotUserComputerRequest: {
        name: "CancelGrokBotUserComputerRequest",
        I: Bsy,
        O: Usy,
        kind: se.Unary
      },
      endGrokBotBoxHandoff: {
        name: "EndGrokBotBoxHandoff",
        I: $sy,
        O: Hsy,
        kind: se.Unary
      },
      requestGrokBotRoomMemberTurn: {
        name: "RequestGrokBotRoomMemberTurn",
        I: qsy,
        O: zsy,
        kind: se.Unary
      },
      cancelGrokBotRoomMemberTurn: {
        name: "CancelGrokBotRoomMemberTurn",
        I: Ksy,
        O: Ysy,
        kind: se.Unary
      },
      deliverGrokBotRoomMemberTurnResult: {
        name: "DeliverGrokBotRoomMemberTurnResult",
        I: Zsy,
        O: Qsy,
        kind: se.Unary
      },
      createGrokBotRoom: {
        name: "CreateGrokBotRoom",
        I: Sey,
        O: key,
        kind: se.Unary
      },
      setGrokBotRoomMembers: {
        name: "SetGrokBotRoomMembers",
        I: wey,
        O: Cey,
        kind: se.Unary
      },
      addGrokBotRoomPeople: {
        name: "AddGrokBotRoomPeople",
        I: Dey,
        O: Pey,
        kind: se.Unary
      },
      removeGrokBotRoomPeople: {
        name: "RemoveGrokBotRoomPeople",
        I: Ley,
        O: Ney,
        kind: se.Unary
      },
      ensureGrokBotPullRequestChat: {
        name: "EnsureGrokBotPullRequestChat",
        I: Tey,
        O: xey,
        kind: se.Unary
      },
      listGrokBotPullRequestChatEntries: {
        name: "ListGrokBotPullRequestChatEntries",
        I: Aey,
        O: T8p,
        kind: se.Unary
      },
      sendGrokBotPullRequestChatMessage: {
        name: "SendGrokBotPullRequestChatMessage",
        I: Rey,
        O: Mey,
        kind: se.Unary
      },
      getGrokBotSlackInstallState: {
        name: "GetGrokBotSlackInstallState",
        I: Jsy,
        O: eoy,
        kind: se.Unary
      },
      startGrokBotSlackConnect: {
        name: "StartGrokBotSlackConnect",
        I: soy,
        O: ooy,
        kind: se.Unary
      },
      installGrokBotSlackApp: {
        name: "InstallGrokBotSlackApp",
        I: aoy,
        O: coy,
        kind: se.Unary
      },
      reinstallGrokBotSlackApp: {
        name: "ReinstallGrokBotSlackApp",
        I: loy,
        O: uoy,
        kind: se.Unary
      },
      uninstallGrokBotSlackApp: {
        name: "UninstallGrokBotSlackApp",
        I: doy,
        O: hoy,
        kind: se.Unary
      },
      getGrokBotTeamsInstallState: {
        name: "GetGrokBotTeamsInstallState",
        I: moy,
        O: goy,
        kind: se.Unary
      },
      startGrokBotTeamsConnect: {
        name: "StartGrokBotTeamsConnect",
        I: foy,
        O: voy,
        kind: se.Unary
      },
      installGrokBotTeamsApp: {
        name: "InstallGrokBotTeamsApp",
        I: _oy,
        O: boy,
        kind: se.Unary
      },
      reinstallGrokBotTeamsApp: {
        name: "ReinstallGrokBotTeamsApp",
        I: yoy,
        O: Soy,
        kind: se.Unary
      },
      uninstallGrokBotTeamsApp: {
        name: "UninstallGrokBotTeamsApp",
        I: koy,
        O: woy,
        kind: se.Unary
      },
      addGrokBotTeamsAppToTeam: {
        name: "AddGrokBotTeamsAppToTeam",
        I: Coy,
        O: Toy,
        kind: se.Unary
      },
      createGrokBotMarketplaceListingInternal: {
        name: "CreateGrokBotMarketplaceListingInternal",
        I: kZb,
        O: cGn,
        kind: se.Unary
      },
      listGrokBotMarketplaceListingsInternal: {
        name: "ListGrokBotMarketplaceListingsInternal",
        I: wZb,
        O: CZb,
        kind: se.Unary
      },
      getGrokBotMarketplaceListingInternal: {
        name: "GetGrokBotMarketplaceListingInternal",
        I: TZb,
        O: cGn,
        kind: se.Unary
      },
      updateGrokBotMarketplaceListingInternal: {
        name: "UpdateGrokBotMarketplaceListingInternal",
        I: EZb,
        O: cGn,
        kind: se.Unary
      },
      setGrokBotMarketplaceListingStatusInternal: {
        name: "SetGrokBotMarketplaceListingStatusInternal",
        I: GZb,
        O: cGn,
        kind: se.Unary
      },
      presignGrokBotMarketplaceImageUploadInternal: {
        name: "PresignGrokBotMarketplaceImageUploadInternal",
        I: jZb,
        O: v8p,
        kind: se.Unary
      },
      createGrokBotMarketplaceCreatorInternal: {
        name: "CreateGrokBotMarketplaceCreatorInternal",
        I: IZb,
        O: mbr,
        kind: se.Unary
      },
      listGrokBotMarketplaceCreatorsInternal: {
        name: "ListGrokBotMarketplaceCreatorsInternal",
        I: xZb,
        O: AZb,
        kind: se.Unary
      },
      getGrokBotMarketplaceCreatorInternal: {
        name: "GetGrokBotMarketplaceCreatorInternal",
        I: RZb,
        O: mbr,
        kind: se.Unary
      },
      updateGrokBotMarketplaceCreatorInternal: {
        name: "UpdateGrokBotMarketplaceCreatorInternal",
        I: MZb,
        O: mbr,
        kind: se.Unary
      },
      presignGrokBotMarketplaceCreatorProfileUploadInternal: {
        name: "PresignGrokBotMarketplaceCreatorProfileUploadInternal",
        I: VZb,
        O: v8p,
        kind: se.Unary
      },
      previewGrokBotMarketplaceSourceInternal: {
        name: "PreviewGrokBotMarketplaceSourceInternal",
        I: qZb,
        O: zZb,
        kind: se.Unary
      },
      createGrokBotMarketplaceCategoryInternal: {
        name: "CreateGrokBotMarketplaceCategoryInternal",
        I: DZb,
        O: lGn,
        kind: se.Unary
      },
      listGrokBotMarketplaceCategoriesInternal: {
        name: "ListGrokBotMarketplaceCategoriesInternal",
        I: PZb,
        O: LZb,
        kind: se.Unary
      },
      getGrokBotMarketplaceCategoryInternal: {
        name: "GetGrokBotMarketplaceCategoryInternal",
        I: NZb,
        O: lGn,
        kind: se.Unary
      },
      updateGrokBotMarketplaceCategoryInternal: {
        name: "UpdateGrokBotMarketplaceCategoryInternal",
        I: OZb,
        O: lGn,
        kind: se.Unary
      },
      getGrokBotMarketplaceListingTemplateInternal: {
        name: "GetGrokBotMarketplaceListingTemplateInternal",
        I: FZb,
        O: f8p,
        kind: se.Unary
      },
      getGrokBotMarketplaceListingSourceTemplateInternal: {
        name: "GetGrokBotMarketplaceListingSourceTemplateInternal",
        I: BZb,
        O: UZb,
        kind: se.Unary
      },
      deleteGrokBotMarketplaceListingInternal: {
        name: "DeleteGrokBotMarketplaceListingInternal",
        I: $Zb,
        O: HZb,
        kind: se.Unary
      },
      updateGrokBotMarketplaceListingTemplateInternal: {
        name: "UpdateGrokBotMarketplaceListingTemplateInternal",
        I: WZb,
        O: f8p,
        kind: se.Unary
      },
      getGrokBotTemplateForOperatorInternal: {
        name: "GetGrokBotTemplateForOperatorInternal",
        I: jny,
        O: P8p,
        kind: se.Unary
      },
      setGrokBotTemplateCreatorAttributionInternal: {
        name: "SetGrokBotTemplateCreatorAttributionInternal",
        I: Vny,
        O: P8p,
        kind: se.Unary
      },
      getGrokBotHarnessMigrationStatusInternal: {
        name: "GetGrokBotHarnessMigrationStatusInternal",
        I: Moy,
        O: Foy,
        kind: se.Unary
      },
      clearGrokBotHarnessMigrationHoldInternal: {
        name: "ClearGrokBotHarnessMigrationHoldInternal",
        I: Boy,
        O: Uoy,
        kind: se.Unary
      },
      previewInternalPrimaryBotMigration: {
        name: "PreviewInternalPrimaryBotMigration",
        I: $oy,
        O: Goy,
        kind: se.Unary
      },
      executeInternalPrimaryBotMigration: {
        name: "ExecuteInternalPrimaryBotMigration",
        I: joy,
        O: zoy,
        kind: se.Unary
      },
      listGrokBotUserFormVaultEntries: {
        name: "ListGrokBotUserFormVaultEntries",
        I: Zoy,
        O: Qoy,
        kind: se.Unary
      },
      upsertGrokBotUserFormVaultEntry: {
        name: "UpsertGrokBotUserFormVaultEntry",
        I: Joy,
        O: eay,
        kind: se.Unary
      },
      deleteGrokBotUserFormVaultEntry: {
        name: "DeleteGrokBotUserFormVaultEntry",
        I: tay,
        O: nay,
        kind: se.Unary
      },
      listGrokBotUserFormVaultKeys: {
        name: "ListGrokBotUserFormVaultKeys",
        I: ray,
        O: say,
        kind: se.Unary
      },
      publishGrokBotUserSkillsSnapshot: {
        name: "PublishGrokBotUserSkillsSnapshot",
        I: Ccy,
        O: Tcy,
        kind: se.Unary
      },
      invalidateGrokBotUserSkillsCache: {
        name: "InvalidateGrokBotUserSkillsCache",
        I: xcy,
        O: Acy,
        kind: se.Unary
      },
      getGrokBotOnePasswordExtensionDownload: {
        name: "GetGrokBotOnePasswordExtensionDownload",
        I: Ecy,
        O: Icy,
        kind: se.Unary
      },
      adminListGrokBotSessionBoxes: {
        name: "AdminListGrokBotSessionBoxes",
        I: aZb,
        O: cZb,
        kind: se.Unary
      },
      adminGetGrokBotSessionBox: {
        name: "AdminGetGrokBotSessionBox",
        I: lZb,
        O: uZb,
        kind: se.Unary
      },
      adminReapGrokBotSessionBoxNow: {
        name: "AdminReapGrokBotSessionBoxNow",
        I: dZb,
        O: hZb,
        kind: se.Unary
      },
      adminHibernateGrokBotSessionBox: {
        name: "AdminHibernateGrokBotSessionBox",
        I: pZb,
        O: mZb,
        kind: se.Unary
      },
      adminForceDeleteGrokBotSessionBox: {
        name: "AdminForceDeleteGrokBotSessionBox",
        I: gZb,
        O: fZb,
        kind: se.Unary
      },
      adminGetGrokBotAgentDefinition: {
        name: "AdminGetGrokBotAgentDefinition",
        I: lay,
        O: uay,
        kind: se.Unary
      },
      adminListGrokBotTeamAgents: {
        name: "AdminListGrokBotTeamAgents",
        I: fay,
        O: vay,
        kind: se.Unary
      },
      adminDeleteGrokBotAgent: {
        name: "AdminDeleteGrokBotAgent",
        I: Tay,
        O: Eay,
        kind: se.Unary
      },
      adminRetryGrokBotSlackAppRemoval: {
        name: "AdminRetryGrokBotSlackAppRemoval",
        I: Iay,
        O: xay,
        kind: se.Unary
      },
      adminGetGrokBotTeamAgentSharedState: {
        name: "AdminGetGrokBotTeamAgentSharedState",
        I: Aay,
        O: Ray,
        kind: se.Unary
      },
      adminListGrokBotEmailInboxes: {
        name: "AdminListGrokBotEmailInboxes",
        I: May,
        O: Pay,
        kind: se.Unary
      },
      adminListGrokBotEmailMessages: {
        name: "AdminListGrokBotEmailMessages",
        I: Lay,
        O: Oay,
        kind: se.Unary
      },
      adminSendGrokBotTestEmail: {
        name: "AdminSendGrokBotTestEmail",
        I: Fay,
        O: Bay,
        kind: se.Unary
      },
      adminGetGrokBotEmailSendingState: {
        name: "AdminGetGrokBotEmailSendingState",
        I: Uay,
        O: K8p,
        kind: se.Unary
      },
      adminSetGrokBotEmailSendingState: {
        name: "AdminSetGrokBotEmailSendingState",
        I: Hay,
        O: K8p,
        kind: se.Unary
      },
      adminGetGrokBotEmailLimits: {
        name: "AdminGetGrokBotEmailLimits",
        I: Way,
        O: Y8p,
        kind: se.Unary
      },
      adminSetGrokBotEmailThresholds: {
        name: "AdminSetGrokBotEmailThresholds",
        I: jay,
        O: Y8p,
        kind: se.Unary
      },
      adminListGrokBotEmailSuppressions: {
        name: "AdminListGrokBotEmailSuppressions",
        I: Vay,
        O: qay,
        kind: se.Unary
      },
      adminAddGrokBotEmailSuppression: {
        name: "AdminAddGrokBotEmailSuppression",
        I: zay,
        O: Kay,
        kind: se.Unary
      },
      adminRemoveGrokBotEmailSuppressions: {
        name: "AdminRemoveGrokBotEmailSuppressions",
        I: Yay,
        O: Xay,
        kind: se.Unary
      },
      adminLookupGrokBotMeetings: {
        name: "AdminLookupGrokBotMeetings",
        I: Zay,
        O: ncy,
        kind: se.Unary
      },
      adminLookupGrokBotMeetingsByAgent: {
        name: "AdminLookupGrokBotMeetingsByAgent",
        I: icy,
        O: scy,
        kind: se.Unary
      },
      adminGetGrokBotMeetingJoinConsent: {
        name: "AdminGetGrokBotMeetingJoinConsent",
        I: Qay,
        O: Jay,
        kind: se.Unary
      },
      adminGetGrokBotMeetingTranscript: {
        name: "AdminGetGrokBotMeetingTranscript",
        I: ocy,
        O: acy,
        kind: se.Unary
      },
      adminMintGrokBotMeetingAvatarLinks: {
        name: "AdminMintGrokBotMeetingAvatarLinks",
        I: pcy,
        O: fcy,
        kind: se.Unary
      },
      adminGetGrokBotMeetingSummaryVersions: {
        name: "AdminGetGrokBotMeetingSummaryVersions",
        I: vcy,
        O: bcy,
        kind: se.Unary
      },
      getGrokBotEgressPolicy: {
        name: "GetGrokBotEgressPolicy",
        I: oay,
        O: cay,
        kind: se.Unary
      },
      voiceCallHarnessSession: {
        name: "VoiceCallHarnessSession",
        I: Rcy,
        O: Ncy,
        kind: se.Unary
      },
      voiceCallHarnessTool: {
        name: "VoiceCallHarnessTool",
        I: Fcy,
        O: Bcy,
        kind: se.Unary
      },
      createGrokBotChangelogInternal: {
        name: "CreateGrokBotChangelogInternal",
        I: JXb,
        O: aGn,
        kind: se.Unary
      },
      listGrokBotChangelogsInternal: {
        name: "ListGrokBotChangelogsInternal",
        I: eZb,
        O: tZb,
        kind: se.Unary
      },
      getGrokBotChangelogInternal: {
        name: "GetGrokBotChangelogInternal",
        I: nZb,
        O: aGn,
        kind: se.Unary
      },
      updateGrokBotChangelogInternal: {
        name: "UpdateGrokBotChangelogInternal",
        I: iZb,
        O: aGn,
        kind: se.Unary
      },
      setGrokBotChangelogStatusInternal: {
        name: "SetGrokBotChangelogStatusInternal",
        I: rZb,
        O: aGn,
        kind: se.Unary
      },
      ensureGrokBotCursorMainBot: {
        name: "EnsureGrokBotCursorMainBot",
        I: Ucy,
        O: $cy,
        kind: se.Unary
      }
    }
  }