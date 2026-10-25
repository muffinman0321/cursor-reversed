const r1t = {
        typeName: "aiserver.v1.BackgroundComposerService",
        methods: {
          listBackgroundComposers: {
            name: "ListBackgroundComposers",
            I: sKt,
            O: AKt,
            kind: a.MethodKind.Unary
          },
          listPrBackgroundComposers: {
            name: "ListPrBackgroundComposers",
            I: yzt,
            O: wzt,
            kind: a.MethodKind.Unary
          },
          pinBackgroundComposers: {
            name: "PinBackgroundComposers",
            I: EKt,
            O: RKt,
            kind: a.MethodKind.Unary
          },
          unpinBackgroundComposers: {
            name: "UnpinBackgroundComposers",
            I: CKt,
            O: UKt,
            kind: a.MethodKind.Unary
          },
          attachBackgroundComposer: {
            name: "AttachBackgroundComposer",
            I: ujt,
            O: cjt,
            kind: a.MethodKind.ServerStreaming
          },
          streamConversation: {
            name: "StreamConversation",
            I: ljt,
            O: gjt,
            kind: a.MethodKind.ServerStreaming
          },
          getLatestAgentConversationState: {
            name: "GetLatestAgentConversationState",
            I: xjt,
            O: Rjt,
            kind: a.MethodKind.Unary
          },
          getBlobForAgentKV: {
            name: "GetBlobForAgentKV",
            I: Cjt,
            O: Ujt,
            kind: a.MethodKind.Unary
          },
          getConversationPage: {
            name: "GetConversationPage",
            I: Ajt,
            O: Ojt,
            kind: a.MethodKind.Unary
          },
          attachBackgroundComposerLogs: {
            name: "AttachBackgroundComposerLogs",
            I: ijt,
            O: ojt,
            kind: a.MethodKind.ServerStreaming
          },
          attachAgentStartupTrace: {
            name: "AttachAgentStartupTrace",
            I: GZt,
            O: zZt,
            kind: a.MethodKind.ServerStreaming
          },
          startBackgroundComposerFromSnapshot: {
            name: "StartBackgroundComposerFromSnapshot",
            I: KKt,
            O: QKt,
            kind: a.MethodKind.Unary
          },
          startCloudOnboarding: {
            name: "StartCloudOnboarding",
            I: YKt,
            O: QKt,
            kind: a.MethodKind.Unary
          },
          startChangeMonitorOnboarding: {
            name: "StartChangeMonitorOnboarding",
            I: XKt,
            O: QKt,
            kind: a.MethodKind.Unary
          },
          ensureMainBot: {
            name: "EnsureMainBot",
            I: ZKt,
            O: tjt,
            kind: a.MethodKind.Unary
          },
          startCloudOnboardingHeuristicEnvSetup: {
            name: "StartCloudOnboardingHeuristicEnvSetup",
            I: rjt,
            O: ejt,
            kind: a.MethodKind.Unary
          },
          forkBackgroundComposer: {
            name: "ForkBackgroundComposer",
            I: njt,
            O: sjt,
            kind: a.MethodKind.Unary
          },
          startSideChatBackgroundComposer: {
            name: "StartSideChatBackgroundComposer",
            I: mzt,
            O: dzt,
            kind: a.MethodKind.Unary
          },
          listBackgroundComposerChildren: {
            name: "ListBackgroundComposerChildren",
            I: fzt,
            O: pzt,
            kind: a.MethodKind.Unary
          },
          makePRBackgroundComposer: {
            name: "MakePRBackgroundComposer",
            I: tKt,
            O: rKt,
            kind: a.MethodKind.Unary
          },
          openPRBackgroundComposer: {
            name: "OpenPRBackgroundComposer",
            I: eKt,
            O: nKt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerStatus: {
            name: "GetBackgroundComposerStatus",
            I: Vjt,
            O: Hjt,
            kind: a.MethodKind.Unary
          },
          addAsyncFollowupBackgroundComposer: {
            name: "AddAsyncFollowupBackgroundComposer",
            I: Wjt,
            O: Qjt,
            kind: a.MethodKind.Unary
          },
          injectBackgroundComposerContext: {
            name: "InjectBackgroundComposerContext",
            I: Yjt,
            O: Xjt,
            kind: a.MethodKind.Unary
          },
          submitInteractionResponseBackgroundComposer: {
            name: "SubmitInteractionResponseBackgroundComposer",
            I: tVt,
            O: rVt,
            kind: a.MethodKind.Unary
          },
          listPendingFollowups: {
            name: "ListPendingFollowups",
            I: nVt,
            O: iVt,
            kind: a.MethodKind.Unary
          },
          updatePendingFollowup: {
            name: "UpdatePendingFollowup",
            I: oVt,
            O: aVt,
            kind: a.MethodKind.Unary
          },
          deletePendingFollowup: {
            name: "DeletePendingFollowup",
            I: uVt,
            O: cVt,
            kind: a.MethodKind.Unary
          },
          reorderPendingFollowup: {
            name: "ReorderPendingFollowup",
            I: lVt,
            O: mVt,
            kind: a.MethodKind.Unary
          },
          submitPendingFollowupNow: {
            name: "SubmitPendingFollowupNow",
            I: dVt,
            O: fVt,
            kind: a.MethodKind.Unary
          },
          markFollowupEditing: {
            name: "MarkFollowupEditing",
            I: pVt,
            O: hVt,
            kind: a.MethodKind.Unary
          },
          getCursorServerUrl: {
            name: "GetCursorServerUrl",
            I: Wzt,
            O: Qzt,
            kind: a.MethodKind.Unary
          },
          warmCursorServerDownload: {
            name: "WarmCursorServerDownload",
            I: Xzt,
            O: Zzt,
            kind: a.MethodKind.Unary
          },
          preWarmPod: {
            name: "PreWarmPod",
            I: AGt,
            O: OGt,
            kind: a.MethodKind.Unary
          },
          wakeBackgroundComposer: {
            name: "WakeBackgroundComposer",
            I: NGt,
            O: MGt,
            kind: a.MethodKind.Unary
          },
          pauseBackgroundComposer: {
            name: "PauseBackgroundComposer",
            I: Ozt,
            O: Nzt,
            kind: a.MethodKind.Unary
          },
          cancelBackgroundComposerToolCall: {
            name: "CancelBackgroundComposerToolCall",
            I: Mzt,
            O: $zt,
            kind: a.MethodKind.Unary
          },
          resumeBackgroundComposer: {
            name: "ResumeBackgroundComposer",
            I: Vzt,
            O: Hzt,
            kind: a.MethodKind.Unary
          },
          archiveBackgroundComposer: {
            name: "ArchiveBackgroundComposer",
            I: Dzt,
            O: Fzt,
            kind: a.MethodKind.Unary
          },
          archiveRepoBackgroundComposers: {
            name: "ArchiveRepoBackgroundComposers",
            I: Lzt,
            O: zzt,
            kind: a.MethodKind.Unary
          },
          deleteBackgroundComposer: {
            name: "DeleteBackgroundComposer",
            I: Kzt,
            O: jzt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerInfo: {
            name: "GetBackgroundComposerInfo",
            I: BVt,
            O: UVt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerEnvironmentVersion: {
            name: "GetBackgroundComposerEnvironmentVersion",
            I: yWt,
            O: wWt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentHistory: {
            name: "GetEnvironmentHistory",
            I: vWt,
            O: kWt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerTimings: {
            name: "GetBackgroundComposerTimings",
            I: qVt,
            O: AVt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerRepositoryInfo: {
            name: "GetBackgroundComposerRepositoryInfo",
            I: OVt,
            O: NVt,
            kind: a.MethodKind.Unary
          },
          getMachine: {
            name: "GetMachine",
            I: MVt,
            O: zVt,
            kind: a.MethodKind.Unary
          },
          listWorkspaceFiles: {
            name: "ListWorkspaceFiles",
            I: KVt,
            O: jVt,
            kind: a.MethodKind.Unary
          },
          desktopLease: {
            name: "DesktopLease",
            I: HVt,
            O: WVt,
            kind: a.MethodKind.Unary
          },
          getMachineResourceUsage: {
            name: "GetMachineResourceUsage",
            I: VVt,
            O: t1t,
            kind: a.MethodKind.Unary
          },
          listDetailedBackgroundComposers: {
            name: "ListDetailedBackgroundComposers",
            I: Jzt,
            O: Szt,
            kind: a.MethodKind.Unary
          },
          listCloudAgentRunsForDashboard: {
            name: "ListCloudAgentRunsForDashboard",
            I: vzt,
            O: Pzt,
            kind: a.MethodKind.Unary
          },
          aggregateCloudAgentRunsForDashboard: {
            name: "AggregateCloudAgentRunsForDashboard",
            I: Izt,
            O: xzt,
            kind: a.MethodKind.Unary
          },
          getCloudAgentRunForDashboard: {
            name: "GetCloudAgentRunForDashboard",
            I: Ezt,
            O: Rzt,
            kind: a.MethodKind.Unary
          },
          listCloudAgentRunEventsForDashboard: {
            name: "ListCloudAgentRunEventsForDashboard",
            I: Uzt,
            O: Azt,
            kind: a.MethodKind.Unary
          },
          listNamedAgents: {
            name: "ListNamedAgents",
            I: dKt,
            O: fKt,
            kind: a.MethodKind.Unary
          },
          listNamedAgentSessions: {
            name: "ListNamedAgentSessions",
            I: pKt,
            O: hKt,
            kind: a.MethodKind.Unary
          },
          listEventSubscriptions: {
            name: "ListEventSubscriptions",
            I: _Kt,
            O: yKt,
            kind: a.MethodKind.Unary
          },
          closeEventSubscription: {
            name: "CloseEventSubscription",
            I: wKt,
            O: JKt,
            kind: a.MethodKind.Unary
          },
          getGithubAccessTokenForRepos: {
            name: "GetGithubAccessTokenForRepos",
            I: QVt,
            O: YVt,
            kind: a.MethodKind.Unary
          },
          makeGithubRequest: {
            name: "MakeGithubRequest",
            I: ZVt,
            O: tHt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerDiffDetails: {
            name: "GetBackgroundComposerDiffDetails",
            I: azt,
            O: czt,
            kind: a.MethodKind.Unary
          },
          getOptimizedDiffDetails: {
            name: "GetOptimizedDiffDetails",
            I: LFt,
            O: GFt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerChangesHash: {
            name: "GetBackgroundComposerChangesHash",
            I: izt,
            O: ozt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerPullRequest: {
            name: "GetBackgroundComposerPullRequest",
            I: nHt,
            O: sHt,
            kind: a.MethodKind.Unary
          },
          refreshGithubAccessTokenInBackgroundComposer: {
            name: "RefreshGithubAccessTokenInBackgroundComposer",
            I: EGt,
            O: RGt,
            kind: a.MethodKind.Unary
          },
          createBackgroundComposerPod: {
            name: "CreateBackgroundComposerPod",
            I: CGt,
            O: UGt,
            kind: a.MethodKind.Unary
          },
          attachBackgroundComposerPod: {
            name: "AttachBackgroundComposerPod",
            I: $Gt,
            O: DGt,
            kind: a.MethodKind.ServerStreaming
          },
          createBackgroundComposerPodSnapshot: {
            name: "CreateBackgroundComposerPodSnapshot",
            I: LGt,
            O: GGt,
            kind: a.MethodKind.Unary
          },
          changeBackgroundComposerSnapshotVisibility: {
            name: "ChangeBackgroundComposerSnapshotVisibility",
            I: zGt,
            O: jGt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerSnapshotInfo: {
            name: "GetBackgroundComposerSnapshotInfo",
            I: VGt,
            O: HGt,
            kind: a.MethodKind.Unary
          },
          listBackgroundComposerSnapshotsByBcId: {
            name: "ListBackgroundComposerSnapshotsByBcId",
            I: WGt,
            O: YGt,
            kind: a.MethodKind.Unary
          },
          listBackgroundComposerSnapshotStatusesByBcIds: {
            name: "ListBackgroundComposerSnapshotStatusesByBcIds",
            I: XGt,
            O: tzt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerSnapshotState: {
            name: "GetBackgroundComposerSnapshotState",
            I: rzt,
            O: ezt,
            kind: a.MethodKind.Unary
          },
          watchBackgroundComposerSnapshotState: {
            name: "WatchBackgroundComposerSnapshotState",
            I: nzt,
            O: szt,
            kind: a.MethodKind.ServerStreaming
          },
          getBackgroundComposerConversation: {
            name: "GetBackgroundComposerConversation",
            I: rHt,
            O: eHt,
            kind: a.MethodKind.Unary
          },
          renameBackgroundComposer: {
            name: "RenameBackgroundComposer",
            I: VFt,
            O: HFt,
            kind: a.MethodKind.Unary
          },
          saveCloudAgentVoiceCall: {
            name: "SaveCloudAgentVoiceCall",
            I: j3t,
            O: V3t,
            kind: a.MethodKind.Unary
          },
          updateProjectAppearance: {
            name: "UpdateProjectAppearance",
            I: YFt,
            O: XFt,
            kind: a.MethodKind.Unary
          },
          seedStagedProjects: {
            name: "SeedStagedProjects",
            I: sLt,
            O: iLt,
            kind: a.MethodKind.Unary
          },
          listStagedProjects: {
            name: "ListStagedProjects",
            I: aLt,
            O: uLt,
            kind: a.MethodKind.Unary
          },
          dismissStagedProject: {
            name: "DismissStagedProject",
            I: cLt,
            O: lLt,
            kind: a.MethodKind.Unary
          },
          previewStagedProjects: {
            name: "PreviewStagedProjects",
            I: mLt,
            O: BLt,
            kind: a.MethodKind.Unary
          },
          deleteStagedProjects: {
            name: "DeleteStagedProjects",
            I: dLt,
            O: fLt,
            kind: a.MethodKind.Unary
          },
          publishBackgroundComposerTempRepo: {
            name: "PublishBackgroundComposerTempRepo",
            I: bLt,
            O: kLt,
            kind: a.MethodKind.Unary
          },
          reparentBackgroundComposer: {
            name: "ReparentBackgroundComposer",
            I: PLt,
            O: ILt,
            kind: a.MethodKind.Unary
          },
          setWorkerManager: {
            name: "SetWorkerManager",
            I: TLt,
            O: xLt,
            kind: a.MethodKind.Unary
          },
          createProjectWorker: {
            name: "CreateProjectWorker",
            I: ELt,
            O: RLt,
            kind: a.MethodKind.Unary
          },
          joinProject: {
            name: "JoinProject",
            I: CLt,
            O: ULt,
            kind: a.MethodKind.Unary
          },
          listProjectSessions: {
            name: "ListProjectSessions",
            I: ALt,
            O: MLt,
            kind: a.MethodKind.Unary
          },
          inviteToProject: {
            name: "InviteToProject",
            I: $Lt,
            O: DLt,
            kind: a.MethodKind.Unary
          },
          listMyProjectInvites: {
            name: "ListMyProjectInvites",
            I: FLt,
            O: GLt,
            kind: a.MethodKind.Unary
          },
          declineProjectInvite: {
            name: "DeclineProjectInvite",
            I: zLt,
            O: KLt,
            kind: a.MethodKind.Unary
          },
          removeFromProject: {
            name: "RemoveFromProject",
            I: jLt,
            O: VLt,
            kind: a.MethodKind.Unary
          },
          getProjectTrackedTasks: {
            name: "GetProjectTrackedTasks",
            I: HLt,
            O: WLt,
            kind: a.MethodKind.Unary
          },
          mutateProjectTrackedTasks: {
            name: "MutateProjectTrackedTasks",
            I: oGt,
            O: uGt,
            kind: a.MethodKind.Unary
          },
          clearWorkerManager: {
            name: "ClearWorkerManager",
            I: cGt,
            O: lGt,
            kind: a.MethodKind.Unary
          },
          listWorkersForManager: {
            name: "ListWorkersForManager",
            I: mGt,
            O: fGt,
            kind: a.MethodKind.Unary
          },
          listProjectSubtrees: {
            name: "ListProjectSubtrees",
            I: pGt,
            O: yGt,
            kind: a.MethodKind.Unary
          },
          streamBackgroundComposerUpdates: {
            name: "StreamBackgroundComposerUpdates",
            I: bGt,
            O: vGt,
            kind: a.MethodKind.ServerStreaming
          },
          updateBackgroundComposerExperimentalModelOptOut: {
            name: "UpdateBackgroundComposerExperimentalModelOptOut",
            I: TGt,
            O: xGt,
            kind: a.MethodKind.Unary
          },
          commitBackgroundComposer: {
            name: "CommitBackgroundComposer",
            I: iHt,
            O: oHt,
            kind: a.MethodKind.Unary
          },
          setPersonalEnvironmentJson: {
            name: "SetPersonalEnvironmentJson",
            I: cHt,
            O: lHt,
            kind: a.MethodKind.Unary
          },
          getPersonalEnvironmentJson: {
            name: "GetPersonalEnvironmentJson",
            I: mHt,
            O: dHt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentJsonCandidates: {
            name: "GetEnvironmentJsonCandidates",
            I: fHt,
            O: pHt,
            kind: a.MethodKind.Unary
          },
          listPersonalEnvironments: {
            name: "ListPersonalEnvironments",
            I: hHt,
            O: _Ht,
            kind: a.MethodKind.Unary
          },
          deletePersonalEnvironmentJson: {
            name: "DeletePersonalEnvironmentJson",
            I: yHt,
            O: wHt,
            kind: a.MethodKind.Unary
          },
          publishEnvironment: {
            name: "PublishEnvironment",
            I: JHt,
            O: SHt,
            kind: a.MethodKind.Unary
          },
          publishPersonalEnvironment: {
            name: "PublishPersonalEnvironment",
            I: BHt,
            O: qHt,
            kind: a.MethodKind.Unary
          },
          listTeamEnvironments: {
            name: "ListTeamEnvironments",
            I: bHt,
            O: kHt,
            kind: a.MethodKind.Unary
          },
          deleteTeamEnvironment: {
            name: "DeleteTeamEnvironment",
            I: PWt,
            O: IWt,
            kind: a.MethodKind.Unary
          },
          setTeamEnvironmentJson: {
            name: "SetTeamEnvironmentJson",
            I: EWt,
            O: RWt,
            kind: a.MethodKind.Unary
          },
          restoreEnvironmentVersion: {
            name: "RestoreEnvironmentVersion",
            I: TWt,
            O: xWt,
            kind: a.MethodKind.Unary
          },
          listEnvironments: {
            name: "ListEnvironments",
            I: PHt,
            O: THt,
            kind: a.MethodKind.Unary
          },
          getEnvironment: {
            name: "GetEnvironment",
            I: xHt,
            O: EHt,
            kind: a.MethodKind.Unary
          },
          renameEnvironment: {
            name: "RenameEnvironment",
            I: RHt,
            O: CHt,
            kind: a.MethodKind.Unary
          },
          migrateEnvironmentToOrigin: {
            name: "MigrateEnvironmentToOrigin",
            I: UHt,
            O: AHt,
            kind: a.MethodKind.Unary
          },
          duplicateEnvironment: {
            name: "DuplicateEnvironment",
            I: OHt,
            O: NHt,
            kind: a.MethodKind.Unary
          },
          listEnvironmentBuilds: {
            name: "ListEnvironmentBuilds",
            I: FHt,
            O: LHt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentActiveBuild: {
            name: "GetEnvironmentActiveBuild",
            I: GHt,
            O: zHt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentPersistentRecurringBuildFailures: {
            name: "GetEnvironmentPersistentRecurringBuildFailures",
            I: KHt,
            O: jHt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentBuild: {
            name: "GetEnvironmentBuild",
            I: HHt,
            O: WHt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentBuildConfig: {
            name: "GetEnvironmentBuildConfig",
            I: QHt,
            O: YHt,
            kind: a.MethodKind.Unary
          },
          updateEnvironmentBuild: {
            name: "UpdateEnvironmentBuild",
            I: XHt,
            O: ZHt,
            kind: a.MethodKind.Unary
          },
          triggerEnvironmentBuild: {
            name: "TriggerEnvironmentBuild",
            I: tWt,
            O: rWt,
            kind: a.MethodKind.Unary
          },
          attachEnvironmentBuildLog: {
            name: "AttachEnvironmentBuildLog",
            I: eWt,
            O: nWt,
            kind: a.MethodKind.ServerStreaming
          },
          cancelEnvironmentBuild: {
            name: "CancelEnvironmentBuild",
            I: sWt,
            O: iWt,
            kind: a.MethodKind.Unary
          },
          getEnvironmentBuildSettings: {
            name: "GetEnvironmentBuildSettings",
            I: aWt,
            O: uWt,
            kind: a.MethodKind.Unary
          },
          updateEnvironmentBuildSettings: {
            name: "UpdateEnvironmentBuildSettings",
            I: cWt,
            O: lWt,
            kind: a.MethodKind.Unary
          },
          resolveOrCreateMultiRepoEnvironment: {
            name: "ResolveOrCreateMultiRepoEnvironment",
            I: mWt,
            O: dWt,
            kind: a.MethodKind.Unary
          },
          resolveOrCreateDraftEnvironment: {
            name: "ResolveOrCreateDraftEnvironment",
            I: fWt,
            O: pWt,
            kind: a.MethodKind.Unary
          },
          snapshotAndSaveEnvironment: {
            name: "SnapshotAndSaveEnvironment",
            I: CWt,
            O: OWt,
            kind: a.MethodKind.Unary
          },
          listReposWithLocalEnvironment: {
            name: "ListReposWithLocalEnvironment",
            I: NWt,
            O: $Wt,
            kind: a.MethodKind.Unary
          },
          markBackgroundComposerRead: {
            name: "MarkBackgroundComposerRead",
            I: DWt,
            O: FWt,
            kind: a.MethodKind.Unary
          },
          markBackgroundComposerUnread: {
            name: "MarkBackgroundComposerUnread",
            I: LWt,
            O: GWt,
            kind: a.MethodKind.Unary
          },
          advanceBackgroundComposerReadCursor: {
            name: "AdvanceBackgroundComposerReadCursor",
            I: zWt,
            O: KWt,
            kind: a.MethodKind.Unary
          },
          notifyBackgroundComposerShown: {
            name: "NotifyBackgroundComposerShown",
            I: KFt,
            O: jFt,
            kind: a.MethodKind.Unary
          },
          fetchBackgroundComposer: {
            name: "FetchBackgroundComposer",
            I: jWt,
            O: VWt,
            kind: a.MethodKind.Unary
          },
          getTurnSummaryBackgroundComposer: {
            name: "GetTurnSummaryBackgroundComposer",
            I: HWt,
            O: WWt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerName: {
            name: "GetBackgroundComposerName",
            I: QWt,
            O: YWt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerPrompt: {
            name: "GetBackgroundComposerPrompt",
            I: XWt,
            O: ZWt,
            kind: a.MethodKind.Unary
          },
          readBinaryFile: {
            name: "ReadBinaryFile",
            I: aQt,
            O: uQt,
            kind: a.MethodKind.Unary
          },
          listBackgroundComposerArtifacts: {
            name: "ListBackgroundComposerArtifacts",
            I: tQt,
            O: eQt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerArtifact: {
            name: "GetBackgroundComposerArtifact",
            I: nQt,
            O: sQt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerArtifactBytes: {
            name: "GetBackgroundComposerArtifactBytes",
            I: iQt,
            O: oQt,
            kind: a.MethodKind.Unary
          },
          streamBackgroundComposerArtifact: {
            name: "StreamBackgroundComposerArtifact",
            I: cQt,
            O: lQt,
            kind: a.MethodKind.ServerStreaming
          },
          listSharedBackgroundComposerArtifacts: {
            name: "ListSharedBackgroundComposerArtifacts",
            I: dQt,
            O: fQt,
            kind: a.MethodKind.Unary
          },
          shareBackgroundComposerArtifact: {
            name: "ShareBackgroundComposerArtifact",
            I: pQt,
            O: hQt,
            kind: a.MethodKind.Unary
          },
          unshareBackgroundComposerArtifact: {
            name: "UnshareBackgroundComposerArtifact",
            I: gQt,
            O: _Qt,
            kind: a.MethodKind.Unary
          },
          getPublicBackgroundComposerArtifact: {
            name: "GetPublicBackgroundComposerArtifact",
            I: yQt,
            O: wQt,
            kind: a.MethodKind.Unary
          },
          updateBackgroundComposerUserSettings: {
            name: "UpdateBackgroundComposerUserSettings",
            I: kQt,
            O: PQt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerUserSettings: {
            name: "GetBackgroundComposerUserSettings",
            I: IQt,
            O: TQt,
            kind: a.MethodKind.Unary
          },
          updateBackgroundComposerEnvironment: {
            name: "UpdateBackgroundComposerEnvironment",
            I: DFt,
            O: FFt,
            kind: a.MethodKind.Unary
          },
          getRepositoryBranches: {
            name: "GetRepositoryBranches",
            I: xQt,
            O: EQt,
            kind: a.MethodKind.Unary
          },
          getRepositoryDefaultBranch: {
            name: "GetRepositoryDefaultBranch",
            I: CQt,
            O: UQt,
            kind: a.MethodKind.Unary
          },
          getPullRequestMergeStatus: {
            name: "GetPullRequestMergeStatus",
            I: AQt,
            O: OQt,
            kind: a.MethodKind.Unary
          },
          getDetailedPullRequestStatus: {
            name: "GetDetailedPullRequestStatus",
            I: NQt,
            O: DQt,
            kind: a.MethodKind.Unary
          },
          checkPullRequestMergeability: {
            name: "CheckPullRequestMergeability",
            I: GQt,
            O: zQt,
            kind: a.MethodKind.Unary
          },
          getPullRequestDiscussions: {
            name: "GetPullRequestDiscussions",
            I: QQt,
            O: YQt,
            kind: a.MethodKind.Unary
          },
          getPullRequestCommits: {
            name: "GetPullRequestCommits",
            I: XQt,
            O: ZQt,
            kind: a.MethodKind.Unary
          },
          getPullRequestTimelineEvents: {
            name: "GetPullRequestTimelineEvents",
            I: tYt,
            O: rYt,
            kind: a.MethodKind.Unary
          },
          replyToReviewThread: {
            name: "ReplyToReviewThread",
            I: sYt,
            O: iYt,
            kind: a.MethodKind.Unary
          },
          resolveReviewThread: {
            name: "ResolveReviewThread",
            I: oYt,
            O: aYt,
            kind: a.MethodKind.Unary
          },
          unresolveReviewThread: {
            name: "UnresolveReviewThread",
            I: uYt,
            O: cYt,
            kind: a.MethodKind.Unary
          },
          deletePullRequestReviewComment: {
            name: "DeletePullRequestReviewComment",
            I: lYt,
            O: mYt,
            kind: a.MethodKind.Unary
          },
          addPullRequestReviewComment: {
            name: "AddPullRequestReviewComment",
            I: dYt,
            O: fYt,
            kind: a.MethodKind.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: pYt,
            O: hYt,
            kind: a.MethodKind.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: gYt,
            O: _Yt,
            kind: a.MethodKind.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: yYt,
            O: wYt,
            kind: a.MethodKind.Unary
          },
          convertPullRequestFromDraft: {
            name: "ConvertPullRequestFromDraft",
            I: NYt,
            O: MYt,
            kind: a.MethodKind.Unary
          },
          updatePullRequestBranch: {
            name: "UpdatePullRequestBranch",
            I: $Yt,
            O: DYt,
            kind: a.MethodKind.Unary
          },
          registerPushNotificationToken: {
            name: "RegisterPushNotificationToken",
            I: SYt,
            O: BYt,
            kind: a.MethodKind.Unary
          },
          deletePushNotificationToken: {
            name: "DeletePushNotificationToken",
            I: qYt,
            O: bYt,
            kind: a.MethodKind.Unary
          },
          resolveOriginAgentApproval: {
            name: "ResolveOriginAgentApproval",
            I: vYt,
            O: kYt,
            kind: a.MethodKind.Unary
          },
          getOriginAgentApproval: {
            name: "GetOriginAgentApproval",
            I: PYt,
            O: IYt,
            kind: a.MethodKind.Unary
          },
          syncLiveActivity: {
            name: "SyncLiveActivity",
            I: EYt,
            O: RYt,
            kind: a.MethodKind.Unary
          },
          deleteLiveActivity: {
            name: "DeleteLiveActivity",
            I: CYt,
            O: UYt,
            kind: a.MethodKind.Unary
          },
          verifyBackgroundComposerAccess: {
            name: "VerifyBackgroundComposerAccess",
            I: AYt,
            O: OYt,
            kind: a.MethodKind.Unary
          },
          startSlackStreamingForFollowup: {
            name: "StartSlackStreamingForFollowup",
            I: gVt,
            O: _Vt,
            kind: a.MethodKind.Unary
          },
          startGithubStreamingForFollowup: {
            name: "StartGithubStreamingForFollowup",
            I: yVt,
            O: wVt,
            kind: a.MethodKind.Unary
          },
          startLinearStreamingForFollowup: {
            name: "StartLinearStreamingForFollowup",
            I: JVt,
            O: SVt,
            kind: a.MethodKind.Unary
          },
          getGithubInstallations: {
            name: "GetGithubInstallations",
            I: pJt,
            O: PJt,
            kind: a.MethodKind.Unary
          },
          fetchAllInstallationRepos: {
            name: "FetchAllInstallationRepos",
            I: uSt,
            O: cSt,
            kind: a.MethodKind.Unary
          },
          getBackgroundComposerVmUsage: {
            name: "GetBackgroundComposerVmUsage",
            I: XYt,
            O: ZYt,
            kind: a.MethodKind.Unary
          },
          getCloudAgentDebugDetails: {
            name: "GetCloudAgentDebugDetails",
            I: rXt,
            O: oXt,
            kind: a.MethodKind.Unary
          },
          getCloudAgentMemoryDbLogs: {
            name: "GetCloudAgentMemoryDbLogs",
            I: PXt,
            O: IXt,
            kind: a.MethodKind.Unary
          },
          createAgentShare: {
            name: "CreateAgentShare",
            I: xXt,
            O: EXt,
            kind: a.MethodKind.Unary
          },
          getAgentSharePreview: {
            name: "GetAgentSharePreview",
            I: RXt,
            O: CXt,
            kind: a.MethodKind.Unary
          },
          listPrivateWorkers: {
            name: "ListPrivateWorkers",
            I: UXt,
            O: AXt,
            kind: a.MethodKind.Unary
          },
          listPrivateWorkerPools: {
            name: "ListPrivateWorkerPools",
            I: fZt,
            O: pZt,
            kind: a.MethodKind.Unary
          },
          listPlacementGrants: {
            name: "ListPlacementGrants",
            I: qZt,
            O: bZt,
            kind: a.MethodKind.Unary
          },
          updatePlacementGrants: {
            name: "UpdatePlacementGrants",
            I: vZt,
            O: kZt,
            kind: a.MethodKind.Unary
          },
          registerPrivateWorkerPool: {
            name: "RegisterPrivateWorkerPool",
            I: PZt,
            O: IZt,
            kind: a.MethodKind.Unary
          },
          deregisterPrivateWorkerPool: {
            name: "DeregisterPrivateWorkerPool",
            I: TZt,
            O: xZt,
            kind: a.MethodKind.Unary
          },
          adminListUserPrivateWorkers: {
            name: "AdminListUserPrivateWorkers",
            I: OXt,
            O: NXt,
            kind: a.MethodKind.Unary
          },
          adminKillBackgroundComposer: {
            name: "AdminKillBackgroundComposer",
            I: MXt,
            O: $Xt,
            kind: a.MethodKind.Unary
          },
          adminSettleInteraction: {
            name: "AdminSettleInteraction",
            I: DXt,
            O: FXt,
            kind: a.MethodKind.Unary
          },
          adminUnparkFollowups: {
            name: "AdminUnparkFollowups",
            I: LXt,
            O: GXt,
            kind: a.MethodKind.Unary
          },
          adminListActiveBackgroundComposers: {
            name: "AdminListActiveBackgroundComposers",
            I: KXt,
            O: jXt,
            kind: a.MethodKind.Unary
          },
          adminKillAllActiveBackgroundComposers: {
            name: "AdminKillAllActiveBackgroundComposers",
            I: VXt,
            O: WXt,
            kind: a.MethodKind.Unary
          },
          listPendingPrivateWorkerRequests: {
            name: "ListPendingPrivateWorkerRequests",
            I: QXt,
            O: YXt,
            kind: a.MethodKind.Unary
          },
          streamPendingPrivateWorkerRequests: {
            name: "StreamPendingPrivateWorkerRequests",
            I: tZt,
            O: rZt,
            kind: a.MethodKind.ServerStreaming
          },
          claimPendingPrivateWorkerRequest: {
            name: "ClaimPendingPrivateWorkerRequest",
            I: eZt,
            O: nZt,
            kind: a.MethodKind.Unary
          },
          releasePrivateWorkerClaim: {
            name: "ReleasePrivateWorkerClaim",
            I: sZt,
            O: iZt,
            kind: a.MethodKind.Unary
          },
          failPrivateWorkerClaim: {
            name: "FailPrivateWorkerClaim",
            I: oZt,
            O: aZt,
            kind: a.MethodKind.Unary
          },
          getPrivateWorkersSummary: {
            name: "GetPrivateWorkersSummary",
            I: RZt,
            O: CZt,
            kind: a.MethodKind.Unary
          },
          getPrivateWorker: {
            name: "GetPrivateWorker",
            I: NZt,
            O: MZt,
            kind: a.MethodKind.Unary
          },
          releasePrivateWorker: {
            name: "ReleasePrivateWorker",
            I: $Zt,
            O: DZt,
            kind: a.MethodKind.Unary
          },
          batchRefreshPullRequestStatus: {
            name: "BatchRefreshPullRequestStatus",
            I: FZt,
            O: LZt,
            kind: a.MethodKind.Unary
          },
          listAgentStores: {
            name: "ListAgentStores",
            I: q0,
            O: P0,
            kind: a.MethodKind.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: I0,
            O: x0,
            kind: a.MethodKind.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: E0,
            O: R0,
            kind: a.MethodKind.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: O0,
            O: N0,
            kind: a.MethodKind.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: U0,
            O: A0,
            kind: a.MethodKind.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: M0,
            O: $0,
            kind: a.MethodKind.Unary
          },
          writeCanvas: {
            name: "WriteCanvas",
            I: HZt,
            O: YZt,
            kind: a.MethodKind.Unary
          },
          readCanvas: {
            name: "ReadCanvas",
            I: XZt,
            O: r3t,
            kind: a.MethodKind.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: F0,
            O: L0,
            kind: a.MethodKind.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: z0,
            O: K0,
            kind: a.MethodKind.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: j0,
            O: H0,
            kind: a.MethodKind.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: X0,
            O: Z0,
            kind: a.MethodKind.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: u9,
            O: c9,
            kind: a.MethodKind.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: d9,
            O: g9,
            kind: a.MethodKind.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: y9,
            O: S9,
            kind: a.MethodKind.Unary
          },
          presignPromptUpload: {
            name: "PresignPromptUpload",
            I: n3t,
            O: s3t,
            kind: a.MethodKind.Unary
          },
          completePromptUpload: {
            name: "CompletePromptUpload",
            I: o3t,
            O: a3t,
            kind: a.MethodKind.Unary
          },
          abortPromptUpload: {
            name: "AbortPromptUpload",
            I: u3t,
            O: c3t,
            kind: a.MethodKind.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: q9,
            O: b9,
            kind: a.MethodKind.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: v9,
            O: k9,
            kind: a.MethodKind.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: P9,
            O: I9,
            kind: a.MethodKind.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: T9,
            O: x9,
            kind: a.MethodKind.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: C9,
            O: U9,
            kind: a.MethodKind.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: A9,
            O: O9,
            kind: a.MethodKind.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: $9,
            O: D9,
            kind: a.MethodKind.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: F9,
            O: L9,
            kind: a.MethodKind.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: z9,
            O: K9,
            kind: a.MethodKind.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: j9,
            O: V9,
            kind: a.MethodKind.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: H9,
            O: Q9,
            kind: a.MethodKind.Unary
          },
          provisionSyntheticsServiceAccounts: {
            name: "ProvisionSyntheticsServiceAccounts",
            I: aXt,
            O: cXt,
            kind: a.MethodKind.Unary
          },
          startCloudAgentLoadTest: {
            name: "StartCloudAgentLoadTest",
            I: mXt,
            O: dXt,
            kind: a.MethodKind.Unary
          },
          ensureModelRoutingLoadTestStarted: {
            name: "EnsureModelRoutingLoadTestStarted",
            I: fXt,
            O: pXt,
            kind: a.MethodKind.Unary
          },
          cancelModelRoutingLoadTest: {
            name: "CancelModelRoutingLoadTest",
            I: hXt,
            O: gXt,
            kind: a.MethodKind.Unary
          },
          mintCustomerPrivatelinkProxyToken: {
            name: "MintCustomerPrivatelinkProxyToken",
            I: _Xt,
            O: yXt,
            kind: a.MethodKind.Unary
          },
          listCustomerPrivatelinkAllowedHosts: {
            name: "ListCustomerPrivatelinkAllowedHosts",
            I: wXt,
            O: JXt,
            kind: a.MethodKind.Unary
          },
          adminListTeamNamedAgents: {
            name: "AdminListTeamNamedAgents",
            I: SXt,
            O: bXt,
            kind: a.MethodKind.Unary
          },
          adminDeleteNamedAgent: {
            name: "AdminDeleteNamedAgent",
            I: vXt,
            O: kXt,
            kind: a.MethodKind.Unary
          },
          listKeyrings: {
            name: "ListKeyrings",
            I: m3t,
            O: d3t,
            kind: a.MethodKind.Unary
          },
          getKeyring: {
            name: "GetKeyring",
            I: f3t,
            O: p3t,
            kind: a.MethodKind.Unary
          },
          createKeyring: {
            name: "CreateKeyring",
            I: h3t,
            O: g3t,
            kind: a.MethodKind.Unary
          },
          createKeyringFromTeamSecrets: {
            name: "CreateKeyringFromTeamSecrets",
            I: _3t,
            O: y3t,
            kind: a.MethodKind.Unary
          },
          copyTeamSecretsToKeyring: {
            name: "CopyTeamSecretsToKeyring",
            I: w3t,
            O: J3t,
            kind: a.MethodKind.Unary
          },
          renameKeyring: {
            name: "RenameKeyring",
            I: S3t,
            O: B3t,
            kind: a.MethodKind.Unary
          },
          deleteKeyring: {
            name: "DeleteKeyring",
            I: q3t,
            O: b3t,
            kind: a.MethodKind.Unary
          },
          listKeyringSecrets: {
            name: "ListKeyringSecrets",
            I: k3t,
            O: P3t,
            kind: a.MethodKind.Unary
          },
          createKeyringSecret: {
            name: "CreateKeyringSecret",
            I: I3t,
            O: T3t,
            kind: a.MethodKind.Unary
          },
          updateKeyringSecret: {
            name: "UpdateKeyringSecret",
            I: x3t,
            O: E3t,
            kind: a.MethodKind.Unary
          },
          revokeKeyringSecret: {
            name: "RevokeKeyringSecret",
            I: R3t,
            O: C3t,
            kind: a.MethodKind.Unary
          },
          listKeyringGrants: {
            name: "ListKeyringGrants",
            I: A3t,
            O: O3t,
            kind: a.MethodKind.Unary
          },
          grantKeyringPermissions: {
            name: "GrantKeyringPermissions",
            I: N3t,
            O: M3t,
            kind: a.MethodKind.Unary
          },
          updateKeyringPermissions: {
            name: "UpdateKeyringPermissions",
            I: $3t,
            O: D3t,
            kind: a.MethodKind.Unary
          },
          revokeKeyringPermissions: {
            name: "RevokeKeyringPermissions",
            I: F3t,
            O: L3t,
            kind: a.MethodKind.Unary
          }
        }
      },
      e1t = {
        typeName: "aiserver.v1.ChatService",
        methods: {
          streamUnifiedChat: {
            name: "StreamUnifiedChat",
            I: TO,
            O: FO,
            kind: a.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithTools: {
            name: "StreamUnifiedChatWithTools",
            I: sO,
            O: uO,
            kind: a.MethodKind.BiDiStreaming
          },
          streamUnifiedChatWithToolsSSE: {
            name: "StreamUnifiedChatWithToolsSSE",
            I: PT,
            O: uO,
            kind: a.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsPoll: {
            name: "StreamUnifiedChatWithToolsPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsIdempotent: {
            name: "StreamUnifiedChatWithToolsIdempotent",
            I: cO,
            O: mO,
            kind: a.MethodKind.BiDiStreaming
          },
          streamUnifiedChatWithToolsIdempotentSSE: {
            name: "StreamUnifiedChatWithToolsIdempotentSSE",
            I: PT,
            O: mO,
            kind: a.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsIdempotentPoll: {
            name: "StreamUnifiedChatWithToolsIdempotentPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          },
          getConversationSummary: {
            name: "GetConversationSummary",
            I: TO,
            O: dO,
            kind: a.MethodKind.Unary
          },
          streamSpeculativeSummaries: {
            name: "StreamSpeculativeSummaries",
            I: TO,
            O: dO,
            kind: a.MethodKind.ServerStreaming
          },
          warmStreamUnifiedChatWithTools: {
            name: "WarmStreamUnifiedChatWithTools",
            I: TO,
            O: QN,
            kind: a.MethodKind.Unary
          },
          getPromptDryRun: {
            name: "GetPromptDryRun",
            I: TO,
            O: tM,
            kind: a.MethodKind.Unary
          },
          streamFullFileCmdK: {
            name: "StreamFullFileCmdK",
            I: TO,
            O: uO,
            kind: a.MethodKind.ServerStreaming
          },
          warmFullFileCmdK: {
            name: "WarmFullFileCmdK",
            I: TO,
            O: QN,
            kind: a.MethodKind.Unary
          },
          convertOALToNAL: {
            name: "ConvertOALToNAL",
            I: BM,
            O: qM,
            kind: a.MethodKind.Unary
          }
        }
      },
      n1t = (a.MethodKind.ServerStreaming, "aiserver.v1.CmdKService"),
      s1t = (a.MethodKind.ServerStreaming, a.MethodKind.ServerStreaming, a.MethodKind.Unary, a.MethodKind.ServerStreaming, a.MethodKind.Unary, a.MethodKind.ServerStreaming, "aiserver.v1.");