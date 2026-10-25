$3i = L({
    "background_composer_connectweb.js"() {
      "use strict";

      E(), Hu(), hr(), W2l(), Mu(), oZr(), sQt = {
        typeName: "aiserver.v1.BackgroundComposerService",
        methods: {
          listBackgroundComposers: {
            name: "ListBackgroundComposers",
            I: izt,
            O: lCi,
            kind: Se.Unary
          },
          listPrBackgroundComposers: {
            name: "ListPrBackgroundComposers",
            I: S4m,
            O: k4m,
            kind: Se.Unary
          },
          pinBackgroundComposers: {
            name: "PinBackgroundComposers",
            I: uKa,
            O: h9m,
            kind: Se.Unary
          },
          unpinBackgroundComposers: {
            name: "UnpinBackgroundComposers",
            I: dKa,
            O: p9m,
            kind: Se.Unary
          },
          attachBackgroundComposer: {
            name: "AttachBackgroundComposer",
            I: P9m,
            O: M9m,
            kind: Se.ServerStreaming
          },
          streamConversation: {
            name: "StreamConversation",
            I: cCi,
            O: LFe,
            kind: Se.ServerStreaming
          },
          getLatestAgentConversationState: {
            name: "GetLatestAgentConversationState",
            I: G9m,
            O: z9m,
            kind: Se.Unary
          },
          getBlobForAgentKV: {
            name: "GetBlobForAgentKV",
            I: Tqe,
            O: V9m,
            kind: Se.Unary
          },
          getConversationPage: {
            name: "GetConversationPage",
            I: K9m,
            O: Y9m,
            kind: Se.Unary
          },
          attachBackgroundComposerLogs: {
            name: "AttachBackgroundComposerLogs",
            I: x9m,
            O: A9m,
            kind: Se.ServerStreaming
          },
          attachAgentStartupTrace: {
            name: "AttachAgentStartupTrace",
            I: w$m,
            O: C$m,
            kind: Se.ServerStreaming
          },
          startBackgroundComposerFromSnapshot: {
            name: "StartBackgroundComposerFromSnapshot",
            I: qot,
            O: oes,
            kind: Se.Unary
          },
          startCloudOnboarding: {
            name: "StartCloudOnboarding",
            I: k9m,
            O: oes,
            kind: Se.Unary
          },
          startChangeMonitorOnboarding: {
            name: "StartChangeMonitorOnboarding",
            I: w9m,
            O: oes,
            kind: Se.Unary
          },
          ensureMainBot: {
            name: "EnsureMainBot",
            I: mKa,
            O: C9m,
            kind: Se.Unary
          },
          startCloudOnboardingHeuristicEnvSetup: {
            name: "StartCloudOnboardingHeuristicEnvSetup",
            I: T9m,
            O: E9m,
            kind: Se.Unary
          },
          forkBackgroundComposer: {
            name: "ForkBackgroundComposer",
            I: fKa,
            O: I9m,
            kind: Se.Unary
          },
          startSideChatBackgroundComposer: {
            name: "StartSideChatBackgroundComposer",
            I: ZJr,
            O: _4m,
            kind: Se.Unary
          },
          listBackgroundComposerChildren: {
            name: "ListBackgroundComposerChildren",
            I: QVa,
            O: b4m,
            kind: Se.Unary
          },
          makePRBackgroundComposer: {
            name: "MakePRBackgroundComposer",
            I: V4m,
            O: K4m,
            kind: Se.Unary
          },
          openPRBackgroundComposer: {
            name: "OpenPRBackgroundComposer",
            I: Y4m,
            O: X4m,
            kind: Se.Unary
          },
          getBackgroundComposerStatus: {
            name: "GetBackgroundComposerStatus",
            I: rBm,
            O: sBm,
            kind: Se.Unary
          },
          addAsyncFollowupBackgroundComposer: {
            name: "AddAsyncFollowupBackgroundComposer",
            I: Eqe,
            O: oBm,
            kind: Se.Unary
          },
          injectBackgroundComposerContext: {
            name: "InjectBackgroundComposerContext",
            I: dCi,
            O: aBm,
            kind: Se.Unary
          },
          submitInteractionResponseBackgroundComposer: {
            name: "SubmitInteractionResponseBackgroundComposer",
            I: hCi,
            O: lBm,
            kind: Se.Unary
          },
          listPendingFollowups: {
            name: "ListPendingFollowups",
            I: les,
            O: uBm,
            kind: Se.Unary
          },
          updatePendingFollowup: {
            name: "UpdatePendingFollowup",
            I: kKa,
            O: dBm,
            kind: Se.Unary
          },
          deletePendingFollowup: {
            name: "DeletePendingFollowup",
            I: wKa,
            O: hBm,
            kind: Se.Unary
          },
          reorderPendingFollowup: {
            name: "ReorderPendingFollowup",
            I: CKa,
            O: pBm,
            kind: Se.Unary
          },
          submitPendingFollowupNow: {
            name: "SubmitPendingFollowupNow",
            I: ces,
            O: mBm,
            kind: Se.Unary
          },
          markFollowupEditing: {
            name: "MarkFollowupEditing",
            I: TKa,
            O: fBm,
            kind: Se.Unary
          },
          getCursorServerUrl: {
            name: "GetCursorServerUrl",
            I: aKa,
            O: W4m,
            kind: Se.Unary
          },
          warmCursorServerDownload: {
            name: "WarmCursorServerDownload",
            I: q4m,
            O: z4m,
            kind: Se.Unary
          },
          preWarmPod: {
            name: "PreWarmPod",
            I: zFm,
            O: VFm,
            kind: Se.Unary
          },
          wakeBackgroundComposer: {
            name: "WakeBackgroundComposer",
            I: KVa,
            O: YVa,
            kind: Se.Unary
          },
          pauseBackgroundComposer: {
            name: "PauseBackgroundComposer",
            I: rKa,
            O: sKa,
            kind: Se.Unary
          },
          cancelBackgroundComposerToolCall: {
            name: "CancelBackgroundComposerToolCall",
            I: N4m,
            O: L4m,
            kind: Se.Unary
          },
          resumeBackgroundComposer: {
            name: "ResumeBackgroundComposer",
            I: $4m,
            O: H4m,
            kind: Se.Unary
          },
          archiveBackgroundComposer: {
            name: "ArchiveBackgroundComposer",
            I: O4m,
            O: F4m,
            kind: Se.Unary
          },
          archiveRepoBackgroundComposers: {
            name: "ArchiveRepoBackgroundComposers",
            I: oKa,
            O: B4m,
            kind: Se.Unary
          },
          deleteBackgroundComposer: {
            name: "DeleteBackgroundComposer",
            I: U4m,
            O: j4m,
            kind: Se.Unary
          },
          getBackgroundComposerInfo: {
            name: "GetBackgroundComposerInfo",
            I: xqe,
            O: AKa,
            kind: Se.Unary
          },
          getBackgroundComposerEnvironmentVersion: {
            name: "GetBackgroundComposerEnvironmentVersion",
            I: qKa,
            O: W7m,
            kind: Se.Unary
          },
          getEnvironmentHistory: {
            name: "GetEnvironmentHistory",
            I: K7m,
            O: Y7m,
            kind: Se.Unary
          },
          getBackgroundComposerTimings: {
            name: "GetBackgroundComposerTimings",
            I: kBm,
            O: ABm,
            kind: Se.Unary
          },
          getBackgroundComposerRepositoryInfo: {
            name: "GetBackgroundComposerRepositoryInfo",
            I: RBm,
            O: PBm,
            kind: Se.Unary
          },
          getMachine: {
            name: "GetMachine",
            I: MBm,
            O: BBm,
            kind: Se.Unary
          },
          listWorkspaceFiles: {
            name: "ListWorkspaceFiles",
            I: UBm,
            O: RKa,
            kind: Se.Unary
          },
          desktopLease: {
            name: "DesktopLease",
            I: PKa,
            O: HBm,
            kind: Se.Unary
          },
          getMachineResourceUsage: {
            name: "GetMachineResourceUsage",
            I: jBm,
            O: H2l,
            kind: Se.Unary
          },
          listDetailedBackgroundComposers: {
            name: "ListDetailedBackgroundComposers",
            I: YCt,
            O: eKa,
            kind: Se.Unary
          },
          listCloudAgentRunsForDashboard: {
            name: "ListCloudAgentRunsForDashboard",
            I: C4m,
            O: T4m,
            kind: Se.Unary
          },
          aggregateCloudAgentRunsForDashboard: {
            name: "AggregateCloudAgentRunsForDashboard",
            I: E4m,
            O: x4m,
            kind: Se.Unary
          },
          getCloudAgentRunForDashboard: {
            name: "GetCloudAgentRunForDashboard",
            I: A4m,
            O: R4m,
            kind: Se.Unary
          },
          listCloudAgentRunEventsForDashboard: {
            name: "ListCloudAgentRunEventsForDashboard",
            I: M4m,
            O: D4m,
            kind: Se.Unary
          },
          listNamedAgents: {
            name: "ListNamedAgents",
            I: J4m,
            O: e9m,
            kind: Se.Unary
          },
          listNamedAgentSessions: {
            name: "ListNamedAgentSessions",
            I: t9m,
            O: n9m,
            kind: Se.Unary
          },
          listEventSubscriptions: {
            name: "ListEventSubscriptions",
            I: nes,
            O: r9m,
            kind: Se.Unary
          },
          closeEventSubscription: {
            name: "CloseEventSubscription",
            I: ies,
            O: s9m,
            kind: Se.Unary
          },
          getGithubAccessTokenForRepos: {
            name: "GetGithubAccessTokenForRepos",
            I: WBm,
            O: GBm,
            kind: Se.Unary
          },
          makeGithubRequest: {
            name: "MakeGithubRequest",
            I: MKa,
            O: zBm,
            kind: Se.Unary
          },
          getBackgroundComposerDiffDetails: {
            name: "GetBackgroundComposerDiffDetails",
            I: m4m,
            O: g4m,
            kind: Se.Unary
          },
          getOptimizedDiffDetails: {
            name: "GetOptimizedDiffDetails",
            I: CIn,
            O: rCi,
            kind: Se.Unary
          },
          getBackgroundComposerChangesHash: {
            name: "GetBackgroundComposerChangesHash",
            I: h4m,
            O: p4m,
            kind: Se.Unary
          },
          getBackgroundComposerPullRequest: {
            name: "GetBackgroundComposerPullRequest",
            I: pCi,
            O: VBm,
            kind: Se.Unary
          },
          refreshGithubAccessTokenInBackgroundComposer: {
            name: "RefreshGithubAccessTokenInBackgroundComposer",
            I: HFm,
            O: WFm,
            kind: Se.Unary
          },
          createBackgroundComposerPod: {
            name: "CreateBackgroundComposerPod",
            I: GFm,
            O: qFm,
            kind: Se.Unary
          },
          attachBackgroundComposerPod: {
            name: "AttachBackgroundComposerPod",
            I: KFm,
            O: YFm,
            kind: Se.ServerStreaming
          },
          createBackgroundComposerPodSnapshot: {
            name: "CreateBackgroundComposerPodSnapshot",
            I: QFm,
            O: ZFm,
            kind: Se.Unary
          },
          changeBackgroundComposerSnapshotVisibility: {
            name: "ChangeBackgroundComposerSnapshotVisibility",
            I: JFm,
            O: e4m,
            kind: Se.Unary
          },
          getBackgroundComposerSnapshotInfo: {
            name: "GetBackgroundComposerSnapshotInfo",
            I: t4m,
            O: n4m,
            kind: Se.Unary
          },
          listBackgroundComposerSnapshotsByBcId: {
            name: "ListBackgroundComposerSnapshotsByBcId",
            I: i4m,
            O: s4m,
            kind: Se.Unary
          },
          listBackgroundComposerSnapshotStatusesByBcIds: {
            name: "ListBackgroundComposerSnapshotStatusesByBcIds",
            I: XVa,
            O: a4m,
            kind: Se.Unary
          },
          getBackgroundComposerSnapshotState: {
            name: "GetBackgroundComposerSnapshotState",
            I: l4m,
            O: c4m,
            kind: Se.Unary
          },
          watchBackgroundComposerSnapshotState: {
            name: "WatchBackgroundComposerSnapshotState",
            I: u4m,
            O: d4m,
            kind: Se.ServerStreaming
          },
          getBackgroundComposerConversation: {
            name: "GetBackgroundComposerConversation",
            I: DKa,
            O: NKa,
            kind: Se.Unary
          },
          renameBackgroundComposer: {
            name: "RenameBackgroundComposer",
            I: B5m,
            O: U5m,
            kind: Se.Unary
          },
          saveCloudAgentVoiceCall: {
            name: "SaveCloudAgentVoiceCall",
            I: AYa,
            O: _Hm,
            kind: Se.Unary
          },
          updateProjectAppearance: {
            name: "UpdateProjectAppearance",
            I: EVa,
            O: j5m,
            kind: Se.Unary
          },
          seedStagedProjects: {
            name: "SeedStagedProjects",
            I: KJr,
            O: $5m,
            kind: Se.Unary
          },
          listStagedProjects: {
            name: "ListStagedProjects",
            I: RVa,
            O: H5m,
            kind: Se.Unary
          },
          dismissStagedProject: {
            name: "DismissStagedProject",
            I: PVa,
            O: W5m,
            kind: Se.Unary
          },
          previewStagedProjects: {
            name: "PreviewStagedProjects",
            I: G5m,
            O: Q5m,
            kind: Se.Unary
          },
          deleteStagedProjects: {
            name: "DeleteStagedProjects",
            I: MVa,
            O: q5m,
            kind: Se.Unary
          },
          publishBackgroundComposerTempRepo: {
            name: "PublishBackgroundComposerTempRepo",
            I: NVa,
            O: Z5m,
            kind: Se.Unary
          },
          reparentBackgroundComposer: {
            name: "ReparentBackgroundComposer",
            I: J5m,
            O: eFm,
            kind: Se.Unary
          },
          setWorkerManager: {
            name: "SetWorkerManager",
            I: tFm,
            O: nFm,
            kind: Se.Unary
          },
          createProjectWorker: {
            name: "CreateProjectWorker",
            I: iFm,
            O: rFm,
            kind: Se.Unary
          },
          joinProject: {
            name: "JoinProject",
            I: LVa,
            O: sFm,
            kind: Se.Unary
          },
          listProjectSessions: {
            name: "ListProjectSessions",
            I: oFm,
            O: cFm,
            kind: Se.Unary
          },
          inviteToProject: {
            name: "InviteToProject",
            I: uFm,
            O: dFm,
            kind: Se.Unary
          },
          listMyProjectInvites: {
            name: "ListMyProjectInvites",
            I: OVa,
            O: pFm,
            kind: Se.Unary
          },
          declineProjectInvite: {
            name: "DeclineProjectInvite",
            I: FVa,
            O: mFm,
            kind: Se.Unary
          },
          removeFromProject: {
            name: "RemoveFromProject",
            I: fFm,
            O: gFm,
            kind: Se.Unary
          },
          getProjectTrackedTasks: {
            name: "GetProjectTrackedTasks",
            I: vFm,
            O: _Fm,
            kind: Se.Unary
          },
          mutateProjectTrackedTasks: {
            name: "MutateProjectTrackedTasks",
            I: xFm,
            O: RFm,
            kind: Se.Unary
          },
          clearWorkerManager: {
            name: "ClearWorkerManager",
            I: UVa,
            O: PFm,
            kind: Se.Unary
          },
          listWorkersForManager: {
            name: "ListWorkersForManager",
            I: jVa,
            O: HVa,
            kind: Se.Unary
          },
          listProjectSubtrees: {
            name: "ListProjectSubtrees",
            I: MFm,
            O: OFm,
            kind: Se.Unary
          },
          streamBackgroundComposerUpdates: {
            name: "StreamBackgroundComposerUpdates",
            I: GVa,
            O: QJr,
            kind: Se.ServerStreaming
          },
          updateBackgroundComposerExperimentalModelOptOut: {
            name: "UpdateBackgroundComposerExperimentalModelOptOut",
            I: VVa,
            O: $Fm,
            kind: Se.Unary
          },
          commitBackgroundComposer: {
            name: "CommitBackgroundComposer",
            I: KBm,
            O: YBm,
            kind: Se.Unary
          },
          setPersonalEnvironmentJson: {
            name: "SetPersonalEnvironmentJson",
            I: mCi,
            O: OKa,
            kind: Se.Unary
          },
          getPersonalEnvironmentJson: {
            name: "GetPersonalEnvironmentJson",
            I: XBm,
            O: QBm,
            kind: Se.Unary
          },
          getEnvironmentJsonCandidates: {
            name: "GetEnvironmentJsonCandidates",
            I: FKa,
            O: ZBm,
            kind: Se.Unary
          },
          listPersonalEnvironments: {
            name: "ListPersonalEnvironments",
            I: BKa,
            O: e7m,
            kind: Se.Unary
          },
          deletePersonalEnvironmentJson: {
            name: "DeletePersonalEnvironmentJson",
            I: t7m,
            O: n7m,
            kind: Se.Unary
          },
          publishEnvironment: {
            name: "PublishEnvironment",
            I: i7m,
            O: r7m,
            kind: Se.Unary
          },
          publishPersonalEnvironment: {
            name: "PublishPersonalEnvironment",
            I: s7m,
            O: o7m,
            kind: Se.Unary
          },
          listTeamEnvironments: {
            name: "ListTeamEnvironments",
            I: a7m,
            O: c7m,
            kind: Se.Unary
          },
          deleteTeamEnvironment: {
            name: "DeleteTeamEnvironment",
            I: X7m,
            O: Q7m,
            kind: Se.Unary
          },
          setTeamEnvironmentJson: {
            name: "SetTeamEnvironmentJson",
            I: fCi,
            O: e8m,
            kind: Se.Unary
          },
          restoreEnvironmentVersion: {
            name: "RestoreEnvironmentVersion",
            I: Z7m,
            O: J7m,
            kind: Se.Unary
          },
          listEnvironments: {
            name: "ListEnvironments",
            I: zot,
            O: UKa,
            kind: Se.Unary
          },
          getEnvironment: {
            name: "GetEnvironment",
            I: ues,
            O: u7m,
            kind: Se.Unary
          },
          renameEnvironment: {
            name: "RenameEnvironment",
            I: d7m,
            O: h7m,
            kind: Se.Unary
          },
          migrateEnvironmentToOrigin: {
            name: "MigrateEnvironmentToOrigin",
            I: p7m,
            O: m7m,
            kind: Se.Unary
          },
          duplicateEnvironment: {
            name: "DuplicateEnvironment",
            I: f7m,
            O: g7m,
            kind: Se.Unary
          },
          listEnvironmentBuilds: {
            name: "ListEnvironmentBuilds",
            I: $Ka,
            O: _7m,
            kind: Se.Unary
          },
          getEnvironmentActiveBuild: {
            name: "GetEnvironmentActiveBuild",
            I: b7m,
            O: y7m,
            kind: Se.Unary
          },
          getEnvironmentPersistentRecurringBuildFailures: {
            name: "GetEnvironmentPersistentRecurringBuildFailures",
            I: S7m,
            O: k7m,
            kind: Se.Unary
          },
          getEnvironmentBuild: {
            name: "GetEnvironmentBuild",
            I: C7m,
            O: T7m,
            kind: Se.Unary
          },
          getEnvironmentBuildConfig: {
            name: "GetEnvironmentBuildConfig",
            I: E7m,
            O: I7m,
            kind: Se.Unary
          },
          updateEnvironmentBuild: {
            name: "UpdateEnvironmentBuild",
            I: x7m,
            O: A7m,
            kind: Se.Unary
          },
          triggerEnvironmentBuild: {
            name: "TriggerEnvironmentBuild",
            I: R7m,
            O: P7m,
            kind: Se.Unary
          },
          attachEnvironmentBuildLog: {
            name: "AttachEnvironmentBuildLog",
            I: M7m,
            O: D7m,
            kind: Se.ServerStreaming
          },
          cancelEnvironmentBuild: {
            name: "CancelEnvironmentBuild",
            I: N7m,
            O: L7m,
            kind: Se.Unary
          },
          getEnvironmentBuildSettings: {
            name: "GetEnvironmentBuildSettings",
            I: O7m,
            O: F7m,
            kind: Se.Unary
          },
          updateEnvironmentBuildSettings: {
            name: "UpdateEnvironmentBuildSettings",
            I: B7m,
            O: U7m,
            kind: Se.Unary
          },
          resolveOrCreateMultiRepoEnvironment: {
            name: "ResolveOrCreateMultiRepoEnvironment",
            I: des,
            O: j7m,
            kind: Se.Unary
          },
          resolveOrCreateDraftEnvironment: {
            name: "ResolveOrCreateDraftEnvironment",
            I: WKa,
            O: $7m,
            kind: Se.Unary
          },
          snapshotAndSaveEnvironment: {
            name: "SnapshotAndSaveEnvironment",
            I: zKa,
            O: n8m,
            kind: Se.Unary
          },
          listReposWithLocalEnvironment: {
            name: "ListReposWithLocalEnvironment",
            I: VKa,
            O: r8m,
            kind: Se.Unary
          },
          markBackgroundComposerRead: {
            name: "MarkBackgroundComposerRead",
            I: s8m,
            O: o8m,
            kind: Se.Unary
          },
          markBackgroundComposerUnread: {
            name: "MarkBackgroundComposerUnread",
            I: a8m,
            O: l8m,
            kind: Se.Unary
          },
          advanceBackgroundComposerReadCursor: {
            name: "AdvanceBackgroundComposerReadCursor",
            I: c8m,
            O: u8m,
            kind: Se.Unary
          },
          notifyBackgroundComposerShown: {
            name: "NotifyBackgroundComposerShown",
            I: O5m,
            O: F5m,
            kind: Se.Unary
          },
          fetchBackgroundComposer: {
            name: "FetchBackgroundComposer",
            I: d8m,
            O: h8m,
            kind: Se.Unary
          },
          getTurnSummaryBackgroundComposer: {
            name: "GetTurnSummaryBackgroundComposer",
            I: KKa,
            O: p8m,
            kind: Se.Unary
          },
          getBackgroundComposerName: {
            name: "GetBackgroundComposerName",
            I: m8m,
            O: f8m,
            kind: Se.Unary
          },
          getBackgroundComposerPrompt: {
            name: "GetBackgroundComposerPrompt",
            I: g8m,
            O: v8m,
            kind: Se.Unary
          },
          readBinaryFile: {
            name: "ReadBinaryFile",
            I: T8m,
            O: E8m,
            kind: Se.Unary
          },
          listBackgroundComposerArtifacts: {
            name: "ListBackgroundComposerArtifacts",
            I: _8m,
            O: y8m,
            kind: Se.Unary
          },
          getBackgroundComposerArtifact: {
            name: "GetBackgroundComposerArtifact",
            I: S8m,
            O: k8m,
            kind: Se.Unary
          },
          getBackgroundComposerArtifactBytes: {
            name: "GetBackgroundComposerArtifactBytes",
            I: w8m,
            O: C8m,
            kind: Se.Unary
          },
          streamBackgroundComposerArtifact: {
            name: "StreamBackgroundComposerArtifact",
            I: I8m,
            O: x8m,
            kind: Se.ServerStreaming
          },
          listSharedBackgroundComposerArtifacts: {
            name: "ListSharedBackgroundComposerArtifacts",
            I: A8m,
            O: R8m,
            kind: Se.Unary
          },
          shareBackgroundComposerArtifact: {
            name: "ShareBackgroundComposerArtifact",
            I: P8m,
            O: M8m,
            kind: Se.Unary
          },
          unshareBackgroundComposerArtifact: {
            name: "UnshareBackgroundComposerArtifact",
            I: D8m,
            O: N8m,
            kind: Se.Unary
          },
          getPublicBackgroundComposerArtifact: {
            name: "GetPublicBackgroundComposerArtifact",
            I: L8m,
            O: O8m,
            kind: Se.Unary
          },
          updateBackgroundComposerUserSettings: {
            name: "UpdateBackgroundComposerUserSettings",
            I: U8m,
            O: j8m,
            kind: Se.Unary
          },
          getBackgroundComposerUserSettings: {
            name: "GetBackgroundComposerUserSettings",
            I: $8m,
            O: H8m,
            kind: Se.Unary
          },
          updateBackgroundComposerEnvironment: {
            name: "UpdateBackgroundComposerEnvironment",
            I: TVa,
            O: N5m,
            kind: Se.Unary
          },
          getRepositoryBranches: {
            name: "GetRepositoryBranches",
            I: gCi,
            O: W8m,
            kind: Se.Unary
          },
          getRepositoryDefaultBranch: {
            name: "GetRepositoryDefaultBranch",
            I: JKa,
            O: q8m,
            kind: Se.Unary
          },
          getPullRequestMergeStatus: {
            name: "GetPullRequestMergeStatus",
            I: fes,
            O: z8m,
            kind: Se.Unary
          },
          getDetailedPullRequestStatus: {
            name: "GetDetailedPullRequestStatus",
            I: eYa,
            O: tYa,
            kind: Se.Unary
          },
          checkPullRequestMergeability: {
            name: "CheckPullRequestMergeability",
            I: ges,
            O: Q8m,
            kind: Se.Unary
          },
          getPullRequestDiscussions: {
            name: "GetPullRequestDiscussions",
            I: nYa,
            O: tUm,
            kind: Se.Unary
          },
          getPullRequestCommits: {
            name: "GetPullRequestCommits",
            I: nUm,
            O: iUm,
            kind: Se.Unary
          },
          getPullRequestTimelineEvents: {
            name: "GetPullRequestTimelineEvents",
            I: rUm,
            O: sUm,
            kind: Se.Unary
          },
          replyToReviewThread: {
            name: "ReplyToReviewThread",
            I: iYa,
            O: lUm,
            kind: Se.Unary
          },
          resolveReviewThread: {
            name: "ResolveReviewThread",
            I: rYa,
            O: cUm,
            kind: Se.Unary
          },
          unresolveReviewThread: {
            name: "UnresolveReviewThread",
            I: sYa,
            O: uUm,
            kind: Se.Unary
          },
          deletePullRequestReviewComment: {
            name: "DeletePullRequestReviewComment",
            I: oYa,
            O: dUm,
            kind: Se.Unary
          },
          addPullRequestReviewComment: {
            name: "AddPullRequestReviewComment",
            I: hUm,
            O: pUm,
            kind: Se.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: bes,
            O: mUm,
            kind: Se.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: aYa,
            O: fUm,
            kind: Se.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: lYa,
            O: gUm,
            kind: Se.Unary
          },
          convertPullRequestFromDraft: {
            name: "ConvertPullRequestFromDraft",
            I: yes,
            O: MUm,
            kind: Se.Unary
          },
          updatePullRequestBranch: {
            name: "UpdatePullRequestBranch",
            I: DUm,
            O: NUm,
            kind: Se.Unary
          },
          registerPushNotificationToken: {
            name: "RegisterPushNotificationToken",
            I: _Um,
            O: bUm,
            kind: Se.Unary
          },
          deletePushNotificationToken: {
            name: "DeletePushNotificationToken",
            I: yUm,
            O: SUm,
            kind: Se.Unary
          },
          resolveOriginAgentApproval: {
            name: "ResolveOriginAgentApproval",
            I: cYa,
            O: kUm,
            kind: Se.Unary
          },
          getOriginAgentApproval: {
            name: "GetOriginAgentApproval",
            I: uYa,
            O: wUm,
            kind: Se.Unary
          },
          syncLiveActivity: {
            name: "SyncLiveActivity",
            I: EUm,
            O: IUm,
            kind: Se.Unary
          },
          deleteLiveActivity: {
            name: "DeleteLiveActivity",
            I: xUm,
            O: AUm,
            kind: Se.Unary
          },
          verifyBackgroundComposerAccess: {
            name: "VerifyBackgroundComposerAccess",
            I: RUm,
            O: PUm,
            kind: Se.Unary
          },
          startSlackStreamingForFollowup: {
            name: "StartSlackStreamingForFollowup",
            I: gBm,
            O: vBm,
            kind: Se.Unary
          },
          startGithubStreamingForFollowup: {
            name: "StartGithubStreamingForFollowup",
            I: _Bm,
            O: bBm,
            kind: Se.Unary
          },
          startLinearStreamingForFollowup: {
            name: "StartLinearStreamingForFollowup",
            I: yBm,
            O: SBm,
            kind: Se.Unary
          },
          getGithubInstallations: {
            name: "GetGithubInstallations",
            I: zqt,
            O: cqa,
            kind: Se.Unary
          },
          fetchAllInstallationRepos: {
            name: "FetchAllInstallationRepos",
            I: Uwi,
            O: hqa,
            kind: Se.Unary
          },
          getBackgroundComposerVmUsage: {
            name: "GetBackgroundComposerVmUsage",
            I: HUm,
            O: WUm,
            kind: Se.Unary
          },
          getCloudAgentDebugDetails: {
            name: "GetCloudAgentDebugDetails",
            I: qUm,
            O: XUm,
            kind: Se.Unary
          },
          getCloudAgentMemoryDbLogs: {
            name: "GetCloudAgentMemoryDbLogs",
            I: vjm,
            O: _jm,
            kind: Se.Unary
          },
          createAgentShare: {
            name: "CreateAgentShare",
            I: yjm,
            O: Sjm,
            kind: Se.Unary
          },
          getAgentSharePreview: {
            name: "GetAgentSharePreview",
            I: kjm,
            O: wjm,
            kind: Se.Unary
          },
          listPrivateWorkers: {
            name: "ListPrivateWorkers",
            I: vYa,
            O: Cjm,
            kind: Se.Unary
          },
          listPrivateWorkerPools: {
            name: "ListPrivateWorkerPools",
            I: Jjm,
            O: e$m,
            kind: Se.Unary
          },
          listPlacementGrants: {
            name: "ListPlacementGrants",
            I: yYa,
            O: a$m,
            kind: Se.Unary
          },
          updatePlacementGrants: {
            name: "UpdatePlacementGrants",
            I: SYa,
            O: l$m,
            kind: Se.Unary
          },
          registerPrivateWorkerPool: {
            name: "RegisterPrivateWorkerPool",
            I: c$m,
            O: u$m,
            kind: Se.Unary
          },
          deregisterPrivateWorkerPool: {
            name: "DeregisterPrivateWorkerPool",
            I: d$m,
            O: h$m,
            kind: Se.Unary
          },
          adminListUserPrivateWorkers: {
            name: "AdminListUserPrivateWorkers",
            I: Tjm,
            O: Ejm,
            kind: Se.Unary
          },
          adminKillBackgroundComposer: {
            name: "AdminKillBackgroundComposer",
            I: Ijm,
            O: xjm,
            kind: Se.Unary
          },
          adminSettleInteraction: {
            name: "AdminSettleInteraction",
            I: Ajm,
            O: Rjm,
            kind: Se.Unary
          },
          adminUnparkFollowups: {
            name: "AdminUnparkFollowups",
            I: Pjm,
            O: Mjm,
            kind: Se.Unary
          },
          adminListActiveBackgroundComposers: {
            name: "AdminListActiveBackgroundComposers",
            I: Njm,
            O: Ljm,
            kind: Se.Unary
          },
          adminKillAllActiveBackgroundComposers: {
            name: "AdminKillAllActiveBackgroundComposers",
            I: Ojm,
            O: Bjm,
            kind: Se.Unary
          },
          listPendingPrivateWorkerRequests: {
            name: "ListPendingPrivateWorkerRequests",
            I: Ujm,
            O: jjm,
            kind: Se.Unary
          },
          streamPendingPrivateWorkerRequests: {
            name: "StreamPendingPrivateWorkerRequests",
            I: Hjm,
            O: Wjm,
            kind: Se.ServerStreaming
          },
          claimPendingPrivateWorkerRequest: {
            name: "ClaimPendingPrivateWorkerRequest",
            I: Gjm,
            O: qjm,
            kind: Se.Unary
          },
          releasePrivateWorkerClaim: {
            name: "ReleasePrivateWorkerClaim",
            I: zjm,
            O: Vjm,
            kind: Se.Unary
          },
          failPrivateWorkerClaim: {
            name: "FailPrivateWorkerClaim",
            I: Kjm,
            O: Yjm,
            kind: Se.Unary
          },
          getPrivateWorkersSummary: {
            name: "GetPrivateWorkersSummary",
            I: p$m,
            O: m$m,
            kind: Se.Unary
          },
          getPrivateWorker: {
            name: "GetPrivateWorker",
            I: _$m,
            O: b$m,
            kind: Se.Unary
          },
          releasePrivateWorker: {
            name: "ReleasePrivateWorker",
            I: kYa,
            O: y$m,
            kind: Se.Unary
          },
          batchRefreshPullRequestStatus: {
            name: "BatchRefreshPullRequestStatus",
            I: S$m,
            O: k$m,
            kind: Se.Unary
          },
          listAgentStores: {
            name: "ListAgentStores",
            I: _$a,
            O: y$a,
            kind: Se.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: S$a,
            O: k$a,
            kind: Se.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: w$a,
            O: C$a,
            kind: Se.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: I$a,
            O: x$a,
            kind: Se.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: T$a,
            O: E$a,
            kind: Se.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: iZr,
            O: A$a,
            kind: Se.Unary
          },
          writeCanvas: {
            name: "WriteCanvas",
            I: I$m,
            O: R$m,
            kind: Se.Unary
          },
          readCanvas: {
            name: "ReadCanvas",
            I: P$m,
            O: N$m,
            kind: Se.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: P$a,
            O: M$a,
            kind: Se.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: D$a,
            O: N$a,
            kind: Se.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: L$a,
            O: O$a,
            kind: Se.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: F$a,
            O: B$a,
            kind: Se.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: j$a,
            O: $$a,
            kind: Se.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: H$a,
            O: G$a,
            kind: Se.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: q$a,
            O: z$a,
            kind: Se.Unary
          },
          presignPromptUpload: {
            name: "PresignPromptUpload",
            I: CYa,
            O: O$m,
            kind: Se.Unary
          },
          completePromptUpload: {
            name: "CompletePromptUpload",
            I: TYa,
            O: B$m,
            kind: Se.Unary
          },
          abortPromptUpload: {
            name: "AbortPromptUpload",
            I: EYa,
            O: U$m,
            kind: Se.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: V$a,
            O: K$a,
            kind: Se.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: Y$a,
            O: X$a,
            kind: Se.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: Q$a,
            O: Z$a,
            kind: Se.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: J$a,
            O: eHa,
            kind: Se.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: tHa,
            O: nHa,
            kind: Se.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: iHa,
            O: rHa,
            kind: Se.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: sHa,
            O: oHa,
            kind: Se.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: aHa,
            O: lHa,
            kind: Se.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: cHa,
            O: uHa,
            kind: Se.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: dHa,
            O: hHa,
            kind: Se.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: pHa,
            O: mHa,
            kind: Se.Unary
          },
          provisionSyntheticsServiceAccounts: {
            name: "ProvisionSyntheticsServiceAccounts",
            I: QUm,
            O: JUm,
            kind: Se.Unary
          },
          startCloudAgentLoadTest: {
            name: "StartCloudAgentLoadTest",
            I: tjm,
            O: njm,
            kind: Se.Unary
          },
          ensureModelRoutingLoadTestStarted: {
            name: "EnsureModelRoutingLoadTestStarted",
            I: ijm,
            O: rjm,
            kind: Se.Unary
          },
          cancelModelRoutingLoadTest: {
            name: "CancelModelRoutingLoadTest",
            I: sjm,
            O: ojm,
            kind: Se.Unary
          },
          mintCustomerPrivatelinkProxyToken: {
            name: "MintCustomerPrivatelinkProxyToken",
            I: ajm,
            O: ljm,
            kind: Se.Unary
          },
          listCustomerPrivatelinkAllowedHosts: {
            name: "ListCustomerPrivatelinkAllowedHosts",
            I: cjm,
            O: ujm,
            kind: Se.Unary
          },
          adminListTeamNamedAgents: {
            name: "AdminListTeamNamedAgents",
            I: djm,
            O: mjm,
            kind: Se.Unary
          },
          adminDeleteNamedAgent: {
            name: "AdminDeleteNamedAgent",
            I: fjm,
            O: gjm,
            kind: Se.Unary
          },
          listKeyrings: {
            name: "ListKeyrings",
            I: j$m,
            O: $$m,
            kind: Se.Unary
          },
          getKeyring: {
            name: "GetKeyring",
            I: H$m,
            O: W$m,
            kind: Se.Unary
          },
          createKeyring: {
            name: "CreateKeyring",
            I: G$m,
            O: q$m,
            kind: Se.Unary
          },
          createKeyringFromTeamSecrets: {
            name: "CreateKeyringFromTeamSecrets",
            I: z$m,
            O: V$m,
            kind: Se.Unary
          },
          copyTeamSecretsToKeyring: {
            name: "CopyTeamSecretsToKeyring",
            I: K$m,
            O: Y$m,
            kind: Se.Unary
          },
          renameKeyring: {
            name: "RenameKeyring",
            I: X$m,
            O: Q$m,
            kind: Se.Unary
          },
          deleteKeyring: {
            name: "DeleteKeyring",
            I: Z$m,
            O: J$m,
            kind: Se.Unary
          },
          listKeyringSecrets: {
            name: "ListKeyringSecrets",
            I: tHm,
            O: nHm,
            kind: Se.Unary
          },
          createKeyringSecret: {
            name: "CreateKeyringSecret",
            I: iHm,
            O: rHm,
            kind: Se.Unary
          },
          updateKeyringSecret: {
            name: "UpdateKeyringSecret",
            I: sHm,
            O: oHm,
            kind: Se.Unary
          },
          revokeKeyringSecret: {
            name: "RevokeKeyringSecret",
            I: aHm,
            O: lHm,
            kind: Se.Unary
          },
          listKeyringGrants: {
            name: "ListKeyringGrants",
            I: cHm,
            O: uHm,
            kind: Se.Unary
          },
          grantKeyringPermissions: {
            name: "GrantKeyringPermissions",
            I: dHm,
            O: hHm,
            kind: Se.Unary
          },
          updateKeyringPermissions: {
            name: "UpdateKeyringPermissions",
            I: pHm,
            O: mHm,
            kind: Se.Unary
          },
          revokeKeyringPermissions: {
            name: "RevokeKeyringPermissions",
            I: fHm,
            O: gHm,
            kind: Se.Unary
          }
        }
      };
    }
  })