ensureSandBox: {
            name: "EnsureSandBox",
            I: JPl,
            O: q3i,
            kind: Se.Unary
          },
          ensureSandBoxWindow: {
            name: "EnsureSandBoxWindow",
            I: eMl,
            O: q3i,
            kind: Se.Unary
          },
          recreateSandBox: {
            name: "RecreateSandBox",
            I: tMl,
            O: q9e,
            kind: Se.Unary
          },
          forceRecreateSandBox: {
            name: "ForceRecreateSandBox",
            I: nMl,
            O: q9e,
            kind: Se.Unary
          },
          adminRecreateSandBox: {
            name: "AdminRecreateSandBox",
            I: iMl,
            O: q9e,
            kind: Se.Unary
          },
          adminForceRecreateSandBox: {
            name: "AdminForceRecreateSandBox",
            I: rMl,
            O: q9e,
            kind: Se.Unary
          },
          adminBreakGlassDeleteSandBoxPod: {
            name: "AdminBreakGlassDeleteSandBoxPod",
            I: sMl,
            O: oMl,
            kind: Se.Unary
          },
          presignSandBoxStoreWrites: {
            name: "PresignSandBoxStoreWrites",
            I: $Ml,
            O: HMl,
            kind: Se.Unary
          },
          completeSandBoxStoreMultipartWrites: {
            name: "CompleteSandBoxStoreMultipartWrites",
            I: WMl,
            O: qMl,
            kind: Se.Unary
          },
          commitSandBoxStoreManifest: {
            name: "CommitSandBoxStoreManifest",
            I: zMl,
            O: VMl,
            kind: Se.Unary
          },
          abortSandBoxStoreMultipartWrites: {
            name: "AbortSandBoxStoreMultipartWrites",
            I: KMl,
            O: YMl,
            kind: Se.Unary
          },
          presignSandBoxStoreReads: {
            name: "PresignSandBoxStoreReads",
            I: XMl,
            O: QMl,
            kind: Se.Unary
          },
          statSandBoxStoreObject: {
            name: "StatSandBoxStoreObject",
            I: ZMl,
            O: JMl,
            kind: Se.Unary
          },
          listSandBoxStoreObjects: {
            name: "ListSandBoxStoreObjects",
            I: eDl,
            O: tDl,
            kind: Se.Unary
          },
          adminGetSandBoxStoreStatus: {
            name: "AdminGetSandBoxStoreStatus",
            I: aMl,
            O: nSs,
            kind: Se.Unary
          },
          adminUpdateSandBoxHost: {
            name: "AdminUpdateSandBoxHost",
            I: lMl,
            O: cMl,
            kind: Se.Unary
          },
          adminGetSandBoxHostStatus: {
            name: "AdminGetSandBoxHostStatus",
            I: uMl,
            O: iSs,
            kind: Se.Unary
          },
          adminSnapshotSandBoxStore: {
            name: "AdminSnapshotSandBoxStore",
            I: dMl,
            O: hMl,
            kind: Se.Unary
          },
          adminListSandBoxStoreManifestVersions: {
            name: "AdminListSandBoxStoreManifestVersions",
            I: pMl,
            O: mMl,
            kind: Se.Unary
          },
          adminStatSandBoxStoreObject: {
            name: "AdminStatSandBoxStoreObject",
            I: fMl,
            O: gMl,
            kind: Se.Unary
          },
          adminRestoreSandBoxStoreSnapshot: {
            name: "AdminRestoreSandBoxStoreSnapshot",
            I: vMl,
            O: _Ml,
            kind: Se.Unary
          },
          adminHibernateSandBox: {
            name: "AdminHibernateSandBox",
            I: bMl,
            O: yMl,
            kind: Se.Unary
          },
          adminRefreshSandBoxEgress: {
            name: "AdminRefreshSandBoxEgress",
            I: SMl,
            O: kMl,
            kind: Se.Unary
          },
          adminListSandAgents: {
            name: "AdminListSandAgents",
            I: wMl,
            O: CMl,
            kind: Se.Unary
          },
          adminGetSandAgentTranscriptPage: {
            name: "AdminGetSandAgentTranscriptPage",
            I: TMl,
            O: EMl,
            kind: Se.Unary
          },
          watchSandBoxMigration: {
            name: "WatchSandBoxMigration",
            I: IMl,
            O: qDn,
            kind: Se.ServerStreaming
          },
          adminWatchSandBoxMigration: {
            name: "AdminWatchSandBoxMigration",
            I: xMl,
            O: qDn,
            kind: Se.ServerStreaming
          },
          getSandBoxRunState: {
            name: "GetSandBoxRunState",
            I: AMl,
            O: RMl,
            kind: Se.Unary
          },
          getSandBoxUpgradeSchedule: {
            name: "GetSandBoxUpgradeSchedule",
            I: PMl,
            O: MMl,
            kind: Se.Unary
          },
          scheduleSandBoxUpgrade: {
            name: "ScheduleSandBoxUpgrade",
            I: DMl,
            O: NMl,
            kind: Se.Unary
          },
          cancelSandBoxUpgrade: {
            name: "CancelSandBoxUpgrade",
            I: LMl,
            O: OMl,
            kind: Se.Unary
          },
          rescheduleSandBoxUpgrade: {
            name: "RescheduleSandBoxUpgrade",
            I: FMl,
            O: BMl,
            kind: Se.Unary
          },
          listSandBoxes: {
            name: "ListSandBoxes",
            I: UMl,
            O: jMl,
            kind: Se.Unary
          },
          notifySandAgentTurnFinished: {
            name: "NotifySandAgentTurnFinished",
            I: MPl,
            O: DPl,
            kind: Se.Unary
          },
          listSandSetupManifests: {
            name: "ListSandSetupManifests",
            I: NPl,
            O: LPl,
            kind: Se.Unary
          },
          listTeamSandSetupManifests: {
            name: "ListTeamSandSetupManifests",
            I: OPl,
            O: FPl,
            kind: Se.Unary
          },
          saveTeamSandSetupManifest: {
            name: "SaveTeamSandSetupManifest",
            I: BPl,
            O: UPl,
            kind: Se.Unary
          },
          deleteTeamSandSetupManifest: {
            name: "DeleteTeamSandSetupManifest",
            I: jPl,
            O: $Pl,
            kind: Se.Unary
          },
          listTeamGroupSandSetupManifests: {
            name: "ListTeamGroupSandSetupManifests",
            I: adg,
            O: ldg,
            kind: Se.Unary
          },
          saveTeamGroupSandSetupManifest: {
            name: "SaveTeamGroupSandSetupManifest",
            I: cdg,
            O: udg,
            kind: Se.Unary
          },
          deleteTeamGroupSandSetupManifest: {
            name: "DeleteTeamGroupSandSetupManifest",
            I: ddg,
            O: hdg,
            kind: Se.Unary
          },
          deleteTeamGrokBot: {
            name: "DeleteTeamGrokBot",
            I: ukg,
            O: hkg,
            kind: Se.Unary
          },
          listTeamMemberSandBoxes: {
            name: "ListTeamMemberSandBoxes",
            I: HPl,
            O: WPl,
            kind: Se.Unary
          },
          killTeamMemberSandBox: {
            name: "KillTeamMemberSandBox",
            I: GPl,
            O: qPl,
            kind: Se.Unary
          },
          recreateTeamMemberSandBox: {
            name: "RecreateTeamMemberSandBox",
            I: zPl,
            O: q9e,
            kind: Se.Unary
          },
          getTeamMemberSandBoxMigrationStatus: {
            name: "GetTeamMemberSandBoxMigrationStatus",
            I: VPl,
            O: KPl,
            kind: Se.Unary
          },
          startBulkTeamMemberSandBoxOperation: {
            name: "StartBulkTeamMemberSandBoxOperation",
            I: YPl,
            O: XPl,
            kind: Se.Unary
          },
          getBulkTeamMemberSandBoxOperationStatus: {
            name: "GetBulkTeamMemberSandBoxOperationStatus",
            I: QPl,
            O: ZPl,
            kind: Se.Unary
          },
          mintSandVoiceCallSecret: {
            name: "MintSandVoiceCallSecret",
            I: nDl,
            O: iDl,
            kind: Se.Unary
          },
          beginOnePasswordConnection: {
            name: "BeginOnePasswordConnection",
            I: CPl,
            O: TPl,
            kind: Se.Unary
          },
          completeOnePasswordConnection: {
            name: "CompleteOnePasswordConnection",
            I: EPl,
            O: G9e,
            kind: Se.Unary
          },
          getOnePasswordState: {
            name: "GetOnePasswordState",
            I: IPl,
            O: G9e,
            kind: Se.Unary
          },
          syncOnePasswordConnections: {
            name: "SyncOnePasswordConnections",
            I: xPl,
            O: G9e,
            kind: Se.Unary
          },
          deleteOnePasswordConnection: {
            name: "DeleteOnePasswordConnection",
            I: APl,
            O: G9e,
            kind: Se.Unary
          },
          startOnePasswordOAuth: {
            name: "StartOnePasswordOAuth",
            I: bPl,
            O: yPl,
            kind: Se.Unary
          },
          storeOnePasswordIntegrationKey: {
            name: "StoreOnePasswordIntegrationKey",
            I: SPl,
            O: kPl,
            kind: Se.Unary
          },
          completeOnePasswordOAuth: {
            name: "CompleteOnePasswordOAuth",
            I: wPl,
            O: G9e,
            kind: Se.Unary
          },
          approveOnePasswordCredentialRequest: {
            name: "ApproveOnePasswordCredentialRequest",
            I: RPl,
            O: H3i,
            kind: Se.Unary
          },
          denyOnePasswordCredentialRequest: {
            name: "DenyOnePasswordCredentialRequest",
            I: PPl,
            O: H3i,
            kind: Se.Unary
          },
          commitGrokBotTranscriptEntries: {
            name: "CommitGrokBotTranscriptEntries",
            I: lgg,
            O: cgg,
            kind: Se.Unary
          },
          listGrokBotTranscriptEntries: {
            name: "ListGrokBotTranscriptEntries",
            I: vSs,
            O: TDl,
            kind: Se.Unary
          },
          watchGrokBotTranscripts: {
            name: "WatchGrokBotTranscripts",
            I: vDl,
            O: agg,
            kind: Se.ServerStreaming
          },
          setGrokBotAgentClientState: {
            name: "SetGrokBotAgentClientState",
            I: yDl,
            O: cmg,
            kind: Se.Unary
          },
          listGrokBotAgentStatuses: {
            name: "ListGrokBotAgentStatuses",
            I: umg,
            O: hmg,
            kind: Se.Unary
          },
          listGrokBotAgentSessions: {
            name: "ListGrokBotAgentSessions",
            I: omg,
            O: amg,
            kind: Se.Unary
          },
          readGrokBotAgentAttachmentChunk: {
            name: "ReadGrokBotAgentAttachmentChunk",
            I: pmg,
            O: mmg,
            kind: Se.Unary
          },
          resolveGrokBotAttachmentReads: {
            name: "ResolveGrokBotAttachmentReads",
            I: fmg,
            O: vmg,
            kind: Se.Unary
          },
          readGrokBotGroupChatDocument: {
            name: "ReadGrokBotGroupChatDocument",
            I: _mg,
            O: ymg,
            kind: Se.Unary
          },
          readGrokBotGroupChatCanvas: {
            name: "ReadGrokBotGroupChatCanvas",
            I: Smg,
            O: kmg,
            kind: Se.Unary
          },
          readGrokBotMcpAppDocument: {
            name: "ReadGrokBotMcpAppDocument",
            I: wmg,
            O: Cmg,
            kind: Se.Unary
          },
          uploadGrokBotAgentAttachmentChunk: {
            name: "UploadGrokBotAgentAttachmentChunk",
            I: Tmg,
            O: Emg,
            kind: Se.Unary
          },
          beginGrokBotAttachmentUpload: {
            name: "BeginGrokBotAttachmentUpload",
            I: Img,
            O: xmg,
            kind: Se.Unary
          },
          presignGrokBotAttachmentUploadParts: {
            name: "PresignGrokBotAttachmentUploadParts",
            I: Pmg,
            O: Mmg,
            kind: Se.Unary
          },
          completeGrokBotAttachmentUpload: {
            name: "CompleteGrokBotAttachmentUpload",
            I: Dmg,
            O: Nmg,
            kind: Se.Unary
          },
          abortGrokBotAttachmentUpload: {
            name: "AbortGrokBotAttachmentUpload",
            I: Lmg,
            O: Omg,
            kind: Se.Unary
          },
          reportGrokBotClientPresence: {
            name: "ReportGrokBotClientPresence",
            I: Hmg,
            O: Wmg,
            kind: Se.Unary
          },
          reportGrokBotDesktopActivity: {
            name: "ReportGrokBotDesktopActivity",
            I: Gmg,
            O: qmg,
            kind: Se.Unary
          },
          reportGrokBotNotificationPermission: {
            name: "ReportGrokBotNotificationPermission",
            I: zmg,
            O: Vmg,
            kind: Se.Unary
          },
          reportSandBoxHostState: {
            name: "ReportSandBoxHostState",
            I: Qmg,
            O: Zmg,
            kind: Se.Unary
          },
          listGrokBotAgentAutomations: {
            name: "ListGrokBotAgentAutomations",
            I: Jmg,
            O: efg,
            kind: Se.Unary
          },
          listGrokBotAccountAutomations: {
            name: "ListGrokBotAccountAutomations",
            I: tfg,
            O: ifg,
            kind: Se.Unary
          },
          listGrokBotAgentTodos: {
            name: "ListGrokBotAgentTodos",
            I: ffg,
            O: gfg,
            kind: Se.Unary
          },
          listGrokBotAgentTasks: {
            name: "ListGrokBotAgentTasks",
            I: rfg,
            O: sfg,
            kind: Se.Unary
          },
          listGrokBotSubagents: {
            name: "ListGrokBotSubagents",
            I: afg,
            O: lfg,
            kind: Se.Unary
          },
          markGrokBotAgentTaskDone: {
            name: "MarkGrokBotAgentTaskDone",
            I: cfg,
            O: ufg,
            kind: Se.Unary
          },
          markGrokBotAgentTaskRead: {
            name: "MarkGrokBotAgentTaskRead",
            I: dfg,
            O: hfg,
            kind: Se.Unary
          },
          setGrokBotAgentTaskPinned: {
            name: "SetGrokBotAgentTaskPinned",
            I: pfg,
            O: mfg,
            kind: Se.Unary
          },
          listGrokBotLibraryDocs: {
            name: "ListGrokBotLibraryDocs",
            I: vfg,
            O: bfg,
            kind: Se.Unary
          },
          keepGrokBotTaskList: {
            name: "KeepGrokBotTaskList",
            I: kfg,
            O: wfg,
            kind: Se.Unary
          },
          listGrokBotTasks: {
            name: "ListGrokBotTasks",
            I: Cfg,
            O: Tfg,
            kind: Se.Unary
          },
          dismissGrokBotTask: {
            name: "DismissGrokBotTask",
            I: Efg,
            O: Ifg,
            kind: Se.Unary
          },
          markGrokBotTasksSeen: {
            name: "MarkGrokBotTasksSeen",
            I: xfg,
            O: Afg,
            kind: Se.Unary
          },
          setGrokBotAgentAutomationEnabled: {
            name: "SetGrokBotAgentAutomationEnabled",
            I: Rfg,
            O: Pfg,
            kind: Se.Unary
          },
          deleteGrokBotAgentAutomation: {
            name: "DeleteGrokBotAgentAutomation",
            I: Mfg,
            O: Dfg,
            kind: Se.Unary
          },
          listGrokBotAgentSkills: {
            name: "ListGrokBotAgentSkills",
            I: Nfg,
            O: Ofg,
            kind: Se.Unary
          },
          getGrokBotUserMcpSettings: {
            name: "GetGrokBotUserMcpSettings",
            I: Bfg,
            O: Ufg,
            kind: Se.Unary
          },
          setGrokBotUserMcpSettings: {
            name: "SetGrokBotUserMcpSettings",
            I: jfg,
            O: $fg,
            kind: Se.Unary
          },
          getGrokBotUserRuntimeSettings: {
            name: "GetGrokBotUserRuntimeSettings",
            I: Kfg,
            O: Yfg,
            kind: Se.Unary
          },
          updateGrokBotUserRuntimeSettings: {
            name: "UpdateGrokBotUserRuntimeSettings",
            I: Xfg,
            O: Qfg,
            kind: Se.Unary
          },
          getGrokBotMcpToolPermissions: {
            name: "GetGrokBotMcpToolPermissions",
            I: Wfg,
            O: Gfg,
            kind: Se.Unary
          },
          setGrokBotMcpToolPermissions: {
            name: "SetGrokBotMcpToolPermissions",
            I: qfg,
            O: zfg,
            kind: Se.Unary
          },
          setGrokBotMainAgent: {
            name: "SetGrokBotMainAgent",
            I: Zfg,
            O: Jfg,
            kind: Se.Unary
          },
          ensureGrokBotDefaultMainAgent: {
            name: "EnsureGrokBotDefaultMainAgent",
            I: egg,
            O: tgg,
            kind: Se.Unary
          },
          markGrokBotTermsSeen: {
            name: "MarkGrokBotTermsSeen",
            I: igg,
            O: rgg,
            kind: Se.Unary
          },
          getGrokBotTermsSeen: {
            name: "GetGrokBotTermsSeen",
            I: sgg,
            O: ogg,
            kind: Se.Unary
          },
          createGrokBotAgent: {
            name: "CreateGrokBotAgent",
            I: EDl,
            O: IDl,
            kind: Se.Unary
          },
          createGrokBotTemporalAgent: {
            name: "CreateGrokBotTemporalAgent",
            I: EDl,
            O: IDl,
            kind: Se.Unary
          },
          listGrokBotAgents: {
            name: "ListGrokBotAgents",
            I: xgg,
            O: Agg,
            kind: Se.Unary
          },
          listGrokBotTeamAgents: {
            name: "ListGrokBotTeamAgents",
            I: Rgg,
            O: Dgg,
            kind: Se.Unary
          },
          getGrokBotRuntimeCapabilities: {
            name: "GetGrokBotRuntimeCapabilities",
            I: mSg,
            O: gSg,
            kind: Se.Unary
          },
          listDeletedGrokBotAgentIds: {
            name: "ListDeletedGrokBotAgentIds",
            I: vSg,
            O: _Sg,
            kind: Se.Unary
          },
          ensureGrokBotBoxHarnessMigrationPass: {
            name: "EnsureGrokBotBoxHarnessMigrationPass",
            I: OSg,
            O: BSg,
            kind: Se.Unary
          },
          setGrokBotAgentVisibility: {
            name: "SetGrokBotAgentVisibility",
            I: Ngg,
            O: Lgg,
            kind: Se.Unary
          },
          cloneGrokBotAgentToTeam: {
            name: "CloneGrokBotAgentToTeam",
            I: Ogg,
            O: Fgg,
            kind: Se.Unary
          },
          publishGrokBotAgent: {
            name: "PublishGrokBotAgent",
            I: Bgg,
            O: Ugg,
            kind: Se.Unary
          },
          unpublishGrokBotAgent: {
            name: "UnpublishGrokBotAgent",
            I: jgg,
            O: $gg,
            kind: Se.Unary
          },
          addGrokBotAgentManager: {
            name: "AddGrokBotAgentManager",
            I: Hgg,
            O: Wgg,
            kind: Se.Unary
          },
          removeGrokBotAgentManager: {
            name: "RemoveGrokBotAgentManager",
            I: Ggg,
            O: qgg,
            kind: Se.Unary
          },
          listGrokBotAgentManagers: {
            name: "ListGrokBotAgentManagers",
            I: zgg,
            O: Vgg,
            kind: Se.Unary
          },
          listGrokBotAgentMeetings: {
            name: "ListGrokBotAgentMeetings",
            I: Kgg,
            O: Ygg,
            kind: Se.Unary
          },
          addGrokBotAgentAccessPrincipal: {
            name: "AddGrokBotAgentAccessPrincipal",
            I: Xgg,
            O: Qgg,
            kind: Se.Unary
          },
          removeGrokBotAgentAccessPrincipal: {
            name: "RemoveGrokBotAgentAccessPrincipal",
            I: Zgg,
            O: Jgg,
            kind: Se.Unary
          },
          listGrokBotAgentAccessPrincipals: {
            name: "ListGrokBotAgentAccessPrincipals",
            I: evg,
            O: tvg,
            kind: Se.Unary
          },
          getGrokBotAgentAccess: {
            name: "GetGrokBotAgentAccess",
            I: nvg,
            O: ivg,
            kind: Se.Unary
          },
          updateGrokBotAgentAccess: {
            name: "UpdateGrokBotAgentAccess",
            I: rvg,
            O: svg,
            kind: Se.Unary
          },
          getGrokBotAgentLinkAccess: {
            name: "GetGrokBotAgentLinkAccess",
            I: ovg,
            O: avg,
            kind: Se.Unary
          },
          updateGrokBotAgent: {
            name: "UpdateGrokBotAgent",
            I: lvg,
            O: cvg,
            kind: Se.Unary
          },
          setGrokBotAgentVoice: {
            name: "SetGrokBotAgentVoice",
            I: uvg,
            O: dvg,
            kind: Se.Unary
          },
          setGrokBotAgentDraftingDisabled: {
            name: "SetGrokBotAgentDraftingDisabled",
            I: hvg,
            O: pvg,
            kind: Se.Unary
          },
          deleteGrokBotAgent: {
            name: "DeleteGrokBotAgent",
            I: mvg,
            O: fvg,
            kind: Se.Unary
          },
          listGrokBotSecrets: {
            name: "ListGrokBotSecrets",
            I: gvg,
            O: vvg,
            kind: Se.Unary
          },
          putGrokBotSecret: {
            name: "PutGrokBotSecret",
            I: _vg,
            O: bvg,
            kind: Se.Unary
          },
          deleteGrokBotSecret: {
            name: "DeleteGrokBotSecret",
            I: yvg,
            O: Svg,
            kind: Se.Unary
          },
          listGrokBotVaultCredentials: {
            name: "ListGrokBotVaultCredentials",
            I: Ivg,
            O: xvg,
            kind: Se.Unary
          },
          putGrokBotVaultCredential: {
            name: "PutGrokBotVaultCredential",
            I: Avg,
            O: Rvg,
            kind: Se.Unary
          },
          updateGrokBotVaultCard: {
            name: "UpdateGrokBotVaultCard",
            I: wvg,
            O: Cvg,
            kind: Se.Unary
          },
          createGrokBotVaultCard: {
            name: "CreateGrokBotVaultCard",
            I: Tvg,
            O: Evg,
            kind: Se.Unary
          },
          deleteGrokBotVaultCredential: {
            name: "DeleteGrokBotVaultCredential",
            I: Pvg,
            O: Mvg,
            kind: Se.Unary
          },
          createGrokBotEmailInbox: {
            name: "CreateGrokBotEmailInbox",
            I: Dvg,
            O: Nvg,
            kind: Se.Unary
          },
          listGrokBotEmailInboxes: {
            name: "ListGrokBotEmailInboxes",
            I: Lvg,
            O: Ovg,
            kind: Se.Unary
          },
          checkGrokBotEmailAddressAvailability: {
            name: "CheckGrokBotEmailAddressAvailability",
            I: Fvg,
            O: Uvg,
            kind: Se.Unary
          },
          deleteGrokBotEmailInbox: {
            name: "DeleteGrokBotEmailInbox",
            I: jvg,
            O: $vg,
            kind: Se.Unary
          },
          sendGrokBotEmail: {
            name: "SendGrokBotEmail",
            I: Hvg,
            O: Wvg,
            kind: Se.Unary
          },
          searchGrokBotEmailThreads: {
            name: "SearchGrokBotEmailThreads",
            I: qvg,
            O: Kvg,
            kind: Se.Unary
          },
          readGrokBotEmailThread: {
            name: "ReadGrokBotEmailThread",
            I: Yvg,
            O: Qvg,
            kind: Se.Unary
          },
          readGrokBotEmailAttachment: {
            name: "ReadGrokBotEmailAttachment",
            I: Zvg,
            O: e_g,
            kind: Se.Unary
          },
          getGrokBotAgentPlugins: {
            name: "GetGrokBotAgentPlugins",
            I: t_g,
            O: n_g,
            kind: Se.Unary
          },
          setGrokBotAgentPlugins: {
            name: "SetGrokBotAgentPlugins",
            I: o_g,
            O: a_g,
            kind: Se.Unary
          },
          setGrokBotAgentPluginVariables: {
            name: "SetGrokBotAgentPluginVariables",
            I: l_g,
            O: c_g,
            kind: Se.Unary
          },
          updateGrokBotAgentMarketplace: {
            name: "UpdateGrokBotAgentMarketplace",
            I: u_g,
            O: d_g,
            kind: Se.Unary
          },
          addGrokBotAgentSkill: {
            name: "AddGrokBotAgentSkill",
            I: h_g,
            O: p_g,
            kind: Se.Unary
          },
          updateGrokBotAgentSkill: {
            name: "UpdateGrokBotAgentSkill",
            I: m_g,
            O: f_g,
            kind: Se.Unary
          },
          removeGrokBotAgentSkill: {
            name: "RemoveGrokBotAgentSkill",
            I: g_g,
            O: v_g,
            kind: Se.Unary
          },
          getGrokBotAgentPluginFile: {
            name: "GetGrokBotAgentPluginFile",
            I: E_g,
            O: I_g,
            kind: Se.Unary
          },
          beginGrokBotAgentFileUpload: {
            name: "BeginGrokBotAgentFileUpload",
            I: x_g,
            O: A_g,
            kind: Se.Unary
          },
          finishGrokBotAgentFileUpload: {
            name: "FinishGrokBotAgentFileUpload",
            I: R_g,
            O: P_g,
            kind: Se.Unary
          },
          listGrokBotAgentFiles: {
            name: "ListGrokBotAgentFiles",
            I: M_g,
            O: D_g,
            kind: Se.Unary
          },
          deleteGrokBotAgentFile: {
            name: "DeleteGrokBotAgentFile",
            I: N_g,
            O: L_g,
            kind: Se.Unary
          },
          getGrokBotTeamContextSummary: {
            name: "GetGrokBotTeamContextSummary",
            I: y_g,
            O: S_g,
            kind: Se.Unary
          },
          listGrokBotUserBotMemories: {
            name: "ListGrokBotUserBotMemories",
            I: k_g,
            O: w_g,
            kind: Se.Unary
          },
          promoteGrokBotMemoriesToTeam: {
            name: "PromoteGrokBotMemoriesToTeam",
            I: C_g,
            O: T_g,
            kind: Se.Unary
          },
          createGrokBotTemplate: {
            name: "CreateGrokBotTemplate",
            I: B_g,
            O: U_g,
            kind: Se.Unary
          },
          listGrokBotTemplates: {
            name: "ListGrokBotTemplates",
            I: j_g,
            O: $_g,
            kind: Se.Unary
          },
          deleteGrokBotTemplate: {
            name: "DeleteGrokBotTemplate",
            I: H_g,
            O: W_g,
            kind: Se.Unary
          },
          setGrokBotTemplateVisibility: {
            name: "SetGrokBotTemplateVisibility",
            I: G_g,
            O: q_g,
            kind: Se.Unary
          },
          activateGrokBotTemplateVersion: {
            name: "ActivateGrokBotTemplateVersion",
            I: z_g,
            O: V_g,
            kind: Se.Unary
          },
          getGrokBotTemplateVersion: {
            name: "GetGrokBotTemplateVersion",
            I: K_g,
            O: Y_g,
            kind: Se.Unary
          },
          getGrokBotTemplateForSourceAgent: {
            name: "GetGrokBotTemplateForSourceAgent",
            I: X_g,
            O: Q_g,
            kind: Se.Unary
          },
          getGrokBotTemplateExportPolicy: {
            name: "GetGrokBotTemplateExportPolicy",
            I: Z_g,
            O: J_g,
            kind: Se.Unary
          },
          getPublicGrokBotTemplate: {
            name: "GetPublicGrokBotTemplate",
            I: ebg,
            O: tbg,
            kind: Se.Unary
          },
          listPublicGrokBotMarketplaceListings: {
            name: "ListPublicGrokBotMarketplaceListings",
            I: ppg,
            O: mpg,
            kind: Se.Unary
          },
          getPublicGrokBotMarketplaceListing: {
            name: "GetPublicGrokBotMarketplaceListing",
            I: fpg,
            O: gpg,
            kind: Se.Unary
          },
          getGrokBotTemplateImportDetails: {
            name: "GetGrokBotTemplateImportDetails",
            I: nbg,
            O: ibg,
            kind: Se.Unary
          },
          createGrokBotAgentFromTemplate: {
            name: "CreateGrokBotAgentFromTemplate",
            I: rbg,
            O: sbg,
            kind: Se.Unary
          },
          sendGrokBotUserMessage: {
            name: "SendGrokBotUserMessage",
            I: NDl,
            O: obg,
            kind: Se.Unary
          },
          getGrokBotSendStatus: {
            name: "GetGrokBotSendStatus",
            I: LDl,
            O: hbg,
            kind: Se.Unary
          },
          startGrokBotImagePrecaption: {
            name: "StartGrokBotImagePrecaption",
            I: abg,
            O: lbg,
            kind: Se.Unary
          },
          getGrokBotCloudAgentWatchers: {
            name: "GetGrokBotCloudAgentWatchers",
            I: cbg,
            O: dbg,
            kind: Se.Unary
          },
          interruptGrokBotAgentRun: {
            name: "InterruptGrokBotAgentRun",
            I: ODl,
            O: pbg,
            kind: Se.Unary
          },
          startFreshGrokBotConversation: {
            name: "StartFreshGrokBotConversation",
            I: mbg,
            O: fbg,
            kind: Se.Unary
          },
          rollBackGrokBotConversation: {
            name: "RollBackGrokBotConversation",
            I: gbg,
            O: vbg,
            kind: Se.Unary
          },
          respondGrokBotWidget: {
            name: "RespondGrokBotWidget",
            I: _bg,
            O: bbg,
            kind: Se.Unary
          },
          submitGrokBotSecret: {
            name: "SubmitGrokBotSecret",
            I: ybg,
            O: Sbg,
            kind: Se.Unary
          },
          resolveGrokBotCredentialRequest: {
            name: "ResolveGrokBotCredentialRequest",
            I: kbg,
            O: wbg,
            kind: Se.Unary
          },
          dismissGrokBotWidget: {
            name: "DismissGrokBotWidget",
            I: Cbg,
            O: Tbg,
            kind: Se.Unary
          },
          submitGrokBotUserForm: {
            name: "SubmitGrokBotUserForm",
            I: Ebg,
            O: Ibg,
            kind: Se.Unary
          },
          dismissGrokBotUserForm: {
            name: "DismissGrokBotUserForm",
            I: xbg,
            O: Abg,
            kind: Se.Unary
          },
          sendGrokBotDraft: {
            name: "SendGrokBotDraft",
            I: Dbg,
            O: Nbg,
            kind: Se.Unary
          },
          discardGrokBotDraft: {
            name: "DiscardGrokBotDraft",
            I: Lbg,
            O: Obg,
            kind: Se.Unary
          },
          reactToGrokBotMessage: {
            name: "ReactToGrokBotMessage",
            I: Fbg,
            O: Bbg,
            kind: Se.Unary
          },
          voteGrokBotFeedback: {
            name: "VoteGrokBotFeedback",
            I: Ubg,
            O: jbg,
            kind: Se.Unary
          },
          sendGrokBotAgentMessage: {
            name: "SendGrokBotAgentMessage",
            I: $bg,
            O: Hbg,
            kind: Se.Unary
          },
          resolveGrokBotAutoReviewApproval: {
            name: "ResolveGrokBotAutoReviewApproval",
            I: Wbg,
            O: zbg,
            kind: Se.Unary
          },
          resolveGrokBotLocalToolPermission: {
            name: "ResolveGrokBotLocalToolPermission",
            I: Vbg,
            O: Kbg,
            kind: Se.Unary
          },
          resolveGrokBotConnectorGrant: {
            name: "ResolveGrokBotConnectorGrant",
            I: Ybg,
            O: Xbg,
            kind: Se.Unary
          },
          clearGrokBotConnectorAlwaysAllow: {
            name: "ClearGrokBotConnectorAlwaysAllow",
            I: Qbg,
            O: Zbg,
            kind: Se.Unary
          },
          raiseGrokBotVirtualCard: {
            name: "RaiseGrokBotVirtualCard",
            I: Jbg,
            O: eyg,
            kind: Se.Unary
          },
          resolveGrokBotVirtualCardApproval: {
            name: "ResolveGrokBotVirtualCardApproval",
            I: tyg,
            O: iyg,
            kind: Se.Unary
          },
          listGrokBotStripeLinkPaymentMethods: {
            name: "ListGrokBotStripeLinkPaymentMethods",
            I: ryg,
            O: oyg,
            kind: Se.Unary
          },
          startPasskeyEnrollment: {
            name: "StartPasskeyEnrollment",
            I: ayg,
            O: lyg,
            kind: Se.Unary
          },
          verifyPasskeyEnrollmentCode: {
            name: "VerifyPasskeyEnrollmentCode",
            I: cyg,
            O: uyg,
            kind: Se.Unary
          },
          beginPasskeyRegistration: {
            name: "BeginPasskeyRegistration",
            I: dyg,
            O: hyg,
            kind: Se.Unary
          },
          finishPasskeyRegistration: {
            name: "FinishPasskeyRegistration",
            I: pyg,
            O: myg,
            kind: Se.Unary
          },
          getPasskeyCeremony: {
            name: "GetPasskeyCeremony",
            I: fyg,
            O: vyg,
            kind: Se.Unary
          },
          getPasskeyCeremonyStatus: {
            name: "GetPasskeyCeremonyStatus",
            I: _yg,
            O: byg,
            kind: Se.Unary
          },
          listPasskeys: {
            name: "ListPasskeys",
            I: yyg,
            O: kyg,
            kind: Se.Unary
          },
          revokePasskey: {
            name: "RevokePasskey",
            I: wyg,
            O: Cyg,
            kind: Se.Unary
          },
          beginGrokBotSpendApproval: {
            name: "BeginGrokBotSpendApproval",
            I: Tyg,
            O: Eyg,
            kind: Se.Unary
          },
          finishGrokBotSpendApprovalAssertion: {
            name: "FinishGrokBotSpendApprovalAssertion",
            I: Iyg,
            O: Ayg,
            kind: Se.Unary
          },
          issueGrokBotUserComputerCredential: {
            name: "IssueGrokBotUserComputerCredential",
            I: Zyg,
            O: Jyg,
            kind: Se.Unary
          },
          watchGrokBotUserComputerRequests: {
            name: "WatchGrokBotUserComputerRequests",
            I: e1g,
            O: t1g,
            kind: Se.ServerStreaming
          },
          pollGrokBotUserComputerRequests: {
            name: "PollGrokBotUserComputerRequests",
            I: s1g,
            O: a1g,
            kind: Se.Unary
          },
          submitGrokBotUserComputerResponses: {
            name: "SubmitGrokBotUserComputerResponses",
            I: l1g,
            O: c1g,
            kind: Se.Unary
          },
          listGrokBotUserComputers: {
            name: "ListGrokBotUserComputers",
            I: u1g,
            O: d1g,
            kind: Se.Unary
          },
          pullGrokBotMeetings: {
            name: "PullGrokBotMeetings",
            I: h1g,
            O: p1g,
            kind: Se.Unary
          },
          reportGrokBotMeetings: {
            name: "ReportGrokBotMeetings",
            I: m1g,
            O: f1g,
            kind: Se.Unary
          },
          listGrokBotServerMeetings: {
            name: "ListGrokBotServerMeetings",
            I: g1g,
            O: b1g,
            kind: Se.Unary
          },
          leaveGrokBotServerMeeting: {
            name: "LeaveGrokBotServerMeeting",
            I: y1g,
            O: S1g,
            kind: Se.Unary
          },
          getGrokBotMeetingRecord: {
            name: "GetGrokBotMeetingRecord",
            I: k1g,
            O: C1g,
            kind: Se.Unary
          },
          openGrokBotUserComputerRequest: {
            name: "OpenGrokBotUserComputerRequest",
            I: T1g,
            O: BDl,
            kind: Se.ServerStreaming
          },
          cancelGrokBotUserComputerRequest: {
            name: "CancelGrokBotUserComputerRequest",
            I: E1g,
            O: I1g,
            kind: Se.Unary
          }