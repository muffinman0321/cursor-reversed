var rGn = {
  typeName: "aiserver.v1.BackgroundComposerService",
  methods: {
    listBackgroundComposers: {
      name: "ListBackgroundComposers",
      I: Rjt,
      O: WOn,
      kind: se.Unary
    },
    listPrBackgroundComposers: {
      name: "ListPrBackgroundComposers",
      I: Q8d,
      O: J8d,
      kind: se.Unary
    },
    pinBackgroundComposers: {
      name: "PinBackgroundComposers",
      I: Qdo,
      O: q7d,
      kind: se.Unary
    },
    unpinBackgroundComposers: {
      name: "UnpinBackgroundComposers",
      I: Jdo,
      O: z7d,
      kind: se.Unary
    },
    attachBackgroundComposer: {
      name: "AttachBackgroundComposer",
      I: p$d,
      O: m$d,
      kind: se.ServerStreaming
    },
    streamConversation: {
      name: "StreamConversation",
      I: GOn,
      O: mTe,
      kind: se.ServerStreaming
    },
    getLatestAgentConversationState: {
      name: "GetLatestAgentConversationState",
      I: E$d,
      O: x$d,
      kind: se.Unary
    },
    getBlobForAgentKV: {
      name: "GetBlobForAgentKV",
      I: LLe,
      O: A$d,
      kind: se.Unary
    },
    getConversationPage: {
      name: "GetConversationPage",
      I: R$d,
      O: M$d,
      kind: se.Unary
    },
    attachBackgroundComposerLogs: {
      name: "AttachBackgroundComposerLogs",
      I: u$d,
      O: d$d,
      kind: se.ServerStreaming
    },
    attachAgentStartupTrace: {
      name: "AttachAgentStartupTrace",
      I: yqd,
      O: Sqd,
      kind: se.ServerStreaming
    },
    startBackgroundComposerFromSnapshot: {
      name: "StartBackgroundComposerFromSnapshot",
      I: K8e,
      O: Kqi,
      kind: se.Unary
    },
    startCloudOnboarding: {
      name: "StartCloudOnboarding",
      I: i$d,
      O: Kqi,
      kind: se.Unary
    },
    startChangeMonitorOnboarding: {
      name: "StartChangeMonitorOnboarding",
      I: r$d,
      O: Kqi,
      kind: se.Unary
    },
    ensureMainBot: {
      name: "EnsureMainBot",
      I: s$d,
      O: o$d,
      kind: se.Unary
    },
    startCloudOnboardingHeuristicEnvSetup: {
      name: "StartCloudOnboardingHeuristicEnvSetup",
      I: a$d,
      O: c$d,
      kind: se.Unary
    },
    forkBackgroundComposer: {
      name: "ForkBackgroundComposer",
      I: nho,
      O: l$d,
      kind: se.Unary
    },
    startSideChatBackgroundComposer: {
      name: "StartSideChatBackgroundComposer",
      I: jqi,
      O: Y8d,
      kind: se.Unary
    },
    listBackgroundComposerChildren: {
      name: "ListBackgroundComposerChildren",
      I: Udo,
      O: X8d,
      kind: se.Unary
    },
    makePRBackgroundComposer: {
      name: "MakePRBackgroundComposer",
      I: T7d,
      O: E7d,
      kind: se.Unary
    },
    openPRBackgroundComposer: {
      name: "OpenPRBackgroundComposer",
      I: I7d,
      O: x7d,
      kind: se.Unary
    },
    getBackgroundComposerStatus: {
      name: "GetBackgroundComposerStatus",
      I: $$d,
      O: H$d,
      kind: se.Unary
    },
    addAsyncFollowupBackgroundComposer: {
      name: "AddAsyncFollowupBackgroundComposer",
      I: NLe,
      O: W$d,
      kind: se.Unary
    },
    injectBackgroundComposerContext: {
      name: "InjectBackgroundComposerContext",
      I: VOn,
      O: G$d,
      kind: se.Unary
    },
    submitInteractionResponseBackgroundComposer: {
      name: "SubmitInteractionResponseBackgroundComposer",
      I: qOn,
      O: j$d,
      kind: se.Unary
    },
    listPendingFollowups: {
      name: "ListPendingFollowups",
      I: Xqi,
      O: q$d,
      kind: se.Unary
    },
    updatePendingFollowup: {
      name: "UpdatePendingFollowup",
      I: lho,
      O: z$d,
      kind: se.Unary
    },
    deletePendingFollowup: {
      name: "DeletePendingFollowup",
      I: uho,
      O: K$d,
      kind: se.Unary
    },
    reorderPendingFollowup: {
      name: "ReorderPendingFollowup",
      I: dho,
      O: Y$d,
      kind: se.Unary
    },
    submitPendingFollowupNow: {
      name: "SubmitPendingFollowupNow",
      I: Zqi,
      O: X$d,
      kind: se.Unary
    },
    markFollowupEditing: {
      name: "MarkFollowupEditing",
      I: hho,
      O: Z$d,
      kind: se.Unary
    },
    getCursorServerUrl: {
      name: "GetCursorServerUrl",
      I: Ydo,
      O: S7d,
      kind: se.Unary
    },
    warmCursorServerDownload: {
      name: "WarmCursorServerDownload",
      I: w7d,
      O: C7d,
      kind: se.Unary
    },
    preWarmPod: {
      name: "PreWarmPod",
      I: k8d,
      O: w8d,
      kind: se.Unary
    },
    wakeBackgroundComposer: {
      name: "WakeBackgroundComposer",
      I: Fdo,
      O: Bdo,
      kind: se.Unary
    },
    pauseBackgroundComposer: {
      name: "PauseBackgroundComposer",
      I: qdo,
      O: zdo,
      kind: se.Unary
    },
    cancelBackgroundComposerToolCall: {
      name: "CancelBackgroundComposerToolCall",
      I: d7d,
      O: h7d,
      kind: se.Unary
    },
    resumeBackgroundComposer: {
      name: "ResumeBackgroundComposer",
      I: b7d,
      O: y7d,
      kind: se.Unary
    },
    archiveBackgroundComposer: {
      name: "ArchiveBackgroundComposer",
      I: p7d,
      O: m7d,
      kind: se.Unary
    },
    archiveRepoBackgroundComposers: {
      name: "ArchiveRepoBackgroundComposers",
      I: Kdo,
      O: f7d,
      kind: se.Unary
    },
    deleteBackgroundComposer: {
      name: "DeleteBackgroundComposer",
      I: v7d,
      O: _7d,
      kind: se.Unary
    },
    getBackgroundComposerInfo: {
      name: "GetBackgroundComposerInfo",
      I: Y8e,
      O: fho,
      kind: se.Unary
    },
    getBackgroundComposerEnvironmentVersion: {
      name: "GetBackgroundComposerEnvironmentVersion",
      I: DWd,
      O: PWd,
      kind: se.Unary
    },
    getEnvironmentHistory: {
      name: "GetEnvironmentHistory",
      I: BWd,
      O: UWd,
      kind: se.Unary
    },
    getBackgroundComposerTimings: {
      name: "GetBackgroundComposerTimings",
      I: rHd,
      O: dHd,
      kind: se.Unary
    },
    getBackgroundComposerRepositoryInfo: {
      name: "GetBackgroundComposerRepositoryInfo",
      I: hHd,
      O: pHd,
      kind: se.Unary
    },
    getMachine: {
      name: "GetMachine",
      I: mHd,
      O: yHd,
      kind: se.Unary
    },
    listWorkspaceFiles: {
      name: "ListWorkspaceFiles",
      I: SHd,
      O: vho,
      kind: se.Unary
    },
    desktopLease: {
      name: "DesktopLease",
      I: wHd,
      O: CHd,
      kind: se.Unary
    },
    getMachineResourceUsage: {
      name: "GetMachineResourceUsage",
      I: kHd,
      O: Z9p,
      kind: se.Unary
    },
    listDetailedBackgroundComposers: {
      name: "ListDetailedBackgroundComposers",
      I: Btt,
      O: Wdo,
      kind: se.Unary
    },
    listCloudAgentRunsForDashboard: {
      name: "ListCloudAgentRunsForDashboard",
      I: t7d,
      O: n7d,
      kind: se.Unary
    },
    aggregateCloudAgentRunsForDashboard: {
      name: "AggregateCloudAgentRunsForDashboard",
      I: i7d,
      O: s7d,
      kind: se.Unary
    },
    getCloudAgentRunForDashboard: {
      name: "GetCloudAgentRunForDashboard",
      I: o7d,
      O: a7d,
      kind: se.Unary
    },
    listCloudAgentRunEventsForDashboard: {
      name: "ListCloudAgentRunEventsForDashboard",
      I: l7d,
      O: u7d,
      kind: se.Unary
    },
    listNamedAgents: {
      name: "ListNamedAgents",
      I: M7d,
      O: D7d,
      kind: se.Unary
    },
    listNamedAgentSessions: {
      name: "ListNamedAgentSessions",
      I: P7d,
      O: L7d,
      kind: se.Unary
    },
    listEventSubscriptions: {
      name: "ListEventSubscriptions",
      I: O7d,
      O: F7d,
      kind: se.Unary
    },
    closeEventSubscription: {
      name: "CloseEventSubscription",
      I: B7d,
      O: U7d,
      kind: se.Unary
    },
    getGithubAccessTokenForRepos: {
      name: "GetGithubAccessTokenForRepos",
      I: THd,
      O: EHd,
      kind: se.Unary
    },
    makeGithubRequest: {
      name: "MakeGithubRequest",
      I: _ho,
      O: xHd,
      kind: se.Unary
    },
    getBackgroundComposerDiffDetails: {
      name: "GetBackgroundComposerDiffDetails",
      I: V8d,
      O: z8d,
      kind: se.Unary
    },
    getOptimizedDiffDetails: {
      name: "GetOptimizedDiffDetails",
      I: UOn,
      O: $On,
      kind: se.Unary
    },
    getBackgroundComposerChangesHash: {
      name: "GetBackgroundComposerChangesHash",
      I: G8d,
      O: j8d,
      kind: se.Unary
    },
    getBackgroundComposerPullRequest: {
      name: "GetBackgroundComposerPullRequest",
      I: zOn,
      O: RHd,
      kind: se.Unary
    },
    refreshGithubAccessTokenInBackgroundComposer: {
      name: "RefreshGithubAccessTokenInBackgroundComposer",
      I: _8d,
      O: b8d,
      kind: se.Unary
    },
    createBackgroundComposerPod: {
      name: "CreateBackgroundComposerPod",
      I: y8d,
      O: S8d,
      kind: se.Unary
    },
    attachBackgroundComposerPod: {
      name: "AttachBackgroundComposerPod",
      I: C8d,
      O: T8d,
      kind: se.ServerStreaming
    },
    createBackgroundComposerPodSnapshot: {
      name: "CreateBackgroundComposerPodSnapshot",
      I: I8d,
      O: x8d,
      kind: se.Unary
    },
    changeBackgroundComposerSnapshotVisibility: {
      name: "ChangeBackgroundComposerSnapshotVisibility",
      I: A8d,
      O: R8d,
      kind: se.Unary
    },
    getBackgroundComposerSnapshotInfo: {
      name: "GetBackgroundComposerSnapshotInfo",
      I: M8d,
      O: D8d,
      kind: se.Unary
    },
    listBackgroundComposerSnapshotsByBcId: {
      name: "ListBackgroundComposerSnapshotsByBcId",
      I: P8d,
      O: N8d,
      kind: se.Unary
    },
    listBackgroundComposerSnapshotStatusesByBcIds: {
      name: "ListBackgroundComposerSnapshotStatusesByBcIds",
      I: O8d,
      O: B8d,
      kind: se.Unary
    },
    getBackgroundComposerSnapshotState: {
      name: "GetBackgroundComposerSnapshotState",
      I: U8d,
      O: $8d,
      kind: se.Unary
    },
    watchBackgroundComposerSnapshotState: {
      name: "WatchBackgroundComposerSnapshotState",
      I: H8d,
      O: W8d,
      kind: se.ServerStreaming
    },
    getBackgroundComposerConversation: {
      name: "GetBackgroundComposerConversation",
      I: AHd,
      O: bho,
      kind: se.Unary
    },
    renameBackgroundComposer: {
      name: "RenameBackgroundComposer",
      I: Q4d,
      O: J4d,
      kind: se.Unary
    },
    saveCloudAgentVoiceCall: {
      name: "SaveCloudAgentVoiceCall",
      I: spo,
      O: gzd,
      kind: se.Unary
    },
    updateProjectAppearance: {
      name: "UpdateProjectAppearance",
      I: wdo,
      O: eUd,
      kind: se.Unary
    },
    seedStagedProjects: {
      name: "SeedStagedProjects",
      I: rUd,
      O: sUd,
      kind: se.Unary
    },
    listStagedProjects: {
      name: "ListStagedProjects",
      I: aUd,
      O: cUd,
      kind: se.Unary
    },
    dismissStagedProject: {
      name: "DismissStagedProject",
      I: lUd,
      O: uUd,
      kind: se.Unary
    },
    previewStagedProjects: {
      name: "PreviewStagedProjects",
      I: dUd,
      O: kUd,
      kind: se.Unary
    },
    deleteStagedProjects: {
      name: "DeleteStagedProjects",
      I: hUd,
      O: pUd,
      kind: se.Unary
    },
    publishBackgroundComposerTempRepo: {
      name: "PublishBackgroundComposerTempRepo",
      I: CUd,
      O: TUd,
      kind: se.Unary
    },
    reparentBackgroundComposer: {
      name: "ReparentBackgroundComposer",
      I: EUd,
      O: IUd,
      kind: se.Unary
    },
    setWorkerManager: {
      name: "SetWorkerManager",
      I: xUd,
      O: AUd,
      kind: se.Unary
    },
    createProjectWorker: {
      name: "CreateProjectWorker",
      I: RUd,
      O: MUd,
      kind: se.Unary
    },
    joinProject: {
      name: "JoinProject",
      I: DUd,
      O: PUd,
      kind: se.Unary
    },
    listProjectSessions: {
      name: "ListProjectSessions",
      I: LUd,
      O: FUd,
      kind: se.Unary
    },
    inviteToProject: {
      name: "InviteToProject",
      I: BUd,
      O: UUd,
      kind: se.Unary
    },
    listMyProjectInvites: {
      name: "ListMyProjectInvites",
      I: $Ud,
      O: WUd,
      kind: se.Unary
    },
    declineProjectInvite: {
      name: "DeclineProjectInvite",
      I: GUd,
      O: jUd,
      kind: se.Unary
    },
    removeFromProject: {
      name: "RemoveFromProject",
      I: VUd,
      O: qUd,
      kind: se.Unary
    },
    getProjectTrackedTasks: {
      name: "GetProjectTrackedTasks",
      I: zUd,
      O: KUd,
      kind: se.Unary
    },
    mutateProjectTrackedTasks: {
      name: "MutateProjectTrackedTasks",
      I: r8d,
      O: o8d,
      kind: se.Unary
    },
    clearWorkerManager: {
      name: "ClearWorkerManager",
      I: xdo,
      O: a8d,
      kind: se.Unary
    },
    listWorkersForManager: {
      name: "ListWorkersForManager",
      I: Ado,
      O: Mdo,
      kind: se.Unary
    },
    listProjectSubtrees: {
      name: "ListProjectSubtrees",
      I: c8d,
      O: h8d,
      kind: se.Unary
    },
    streamBackgroundComposerUpdates: {
      name: "StreamBackgroundComposerUpdates",
      I: Pdo,
      O: Gqi,
      kind: se.ServerStreaming
    },
    updateBackgroundComposerExperimentalModelOptOut: {
      name: "UpdateBackgroundComposerExperimentalModelOptOut",
      I: Odo,
      O: v8d,
      kind: se.Unary
    },
    commitBackgroundComposer: {
      name: "CommitBackgroundComposer",
      I: MHd,
      O: DHd,
      kind: se.Unary
    },
    setPersonalEnvironmentJson: {
      name: "SetPersonalEnvironmentJson",
      I: Sho,
      O: kho,
      kind: se.Unary
    },
    getPersonalEnvironmentJson: {
      name: "GetPersonalEnvironmentJson",
      I: LHd,
      O: NHd,
      kind: se.Unary
    },
    getEnvironmentJsonCandidates: {
      name: "GetEnvironmentJsonCandidates",
      I: OHd,
      O: FHd,
      kind: se.Unary
    },
    listPersonalEnvironments: {
      name: "ListPersonalEnvironments",
      I: BHd,
      O: $Hd,
      kind: se.Unary
    },
    deletePersonalEnvironmentJson: {
      name: "DeletePersonalEnvironmentJson",
      I: HHd,
      O: WHd,
      kind: se.Unary
    },
    publishEnvironment: {
      name: "PublishEnvironment",
      I: GHd,
      O: jHd,
      kind: se.Unary
    },
    publishPersonalEnvironment: {
      name: "PublishPersonalEnvironment",
      I: VHd,
      O: qHd,
      kind: se.Unary
    },
    listTeamEnvironments: {
      name: "ListTeamEnvironments",
      I: zHd,
      O: YHd,
      kind: se.Unary
    },
    deleteTeamEnvironment: {
      name: "DeleteTeamEnvironment",
      I: $Wd,
      O: HWd,
      kind: se.Unary
    },
    setTeamEnvironmentJson: {
      name: "SetTeamEnvironmentJson",
      I: Iho,
      O: jWd,
      kind: se.Unary
    },
    restoreEnvironmentVersion: {
      name: "RestoreEnvironmentVersion",
      I: WWd,
      O: GWd,
      kind: se.Unary
    },
    listEnvironments: {
      name: "ListEnvironments",
      I: wCt,
      O: who,
      kind: se.Unary
    },
    getEnvironment: {
      name: "GetEnvironment",
      I: XHd,
      O: ZHd,
      kind: se.Unary
    },
    renameEnvironment: {
      name: "RenameEnvironment",
      I: QHd,
      O: JHd,
      kind: se.Unary
    },
    migrateEnvironmentToOrigin: {
      name: "MigrateEnvironmentToOrigin",
      I: eWd,
      O: tWd,
      kind: se.Unary
    },
    duplicateEnvironment: {
      name: "DuplicateEnvironment",
      I: nWd,
      O: iWd,
      kind: se.Unary
    },
    listEnvironmentBuilds: {
      name: "ListEnvironmentBuilds",
      I: sWd,
      O: oWd,
      kind: se.Unary
    },
    getEnvironmentActiveBuild: {
      name: "GetEnvironmentActiveBuild",
      I: aWd,
      O: cWd,
      kind: se.Unary
    },
    getEnvironmentPersistentRecurringBuildFailures: {
      name: "GetEnvironmentPersistentRecurringBuildFailures",
      I: lWd,
      O: uWd,
      kind: se.Unary
    },
    getEnvironmentBuild: {
      name: "GetEnvironmentBuild",
      I: hWd,
      O: pWd,
      kind: se.Unary
    },
    getEnvironmentBuildConfig: {
      name: "GetEnvironmentBuildConfig",
      I: mWd,
      O: gWd,
      kind: se.Unary
    },
    updateEnvironmentBuild: {
      name: "UpdateEnvironmentBuild",
      I: fWd,
      O: vWd,
      kind: se.Unary
    },
    triggerEnvironmentBuild: {
      name: "TriggerEnvironmentBuild",
      I: _Wd,
      O: bWd,
      kind: se.Unary
    },
    attachEnvironmentBuildLog: {
      name: "AttachEnvironmentBuildLog",
      I: yWd,
      O: SWd,
      kind: se.ServerStreaming
    },
    cancelEnvironmentBuild: {
      name: "CancelEnvironmentBuild",
      I: kWd,
      O: wWd,
      kind: se.Unary
    },
    getEnvironmentBuildSettings: {
      name: "GetEnvironmentBuildSettings",
      I: CWd,
      O: TWd,
      kind: se.Unary
    },
    updateEnvironmentBuildSettings: {
      name: "UpdateEnvironmentBuildSettings",
      I: EWd,
      O: IWd,
      kind: se.Unary
    },
    resolveOrCreateMultiRepoEnvironment: {
      name: "ResolveOrCreateMultiRepoEnvironment",
      I: Qqi,
      O: xWd,
      kind: se.Unary
    },
    resolveOrCreateDraftEnvironment: {
      name: "ResolveOrCreateDraftEnvironment",
      I: AWd,
      O: RWd,
      kind: se.Unary
    },
    snapshotAndSaveEnvironment: {
      name: "SnapshotAndSaveEnvironment",
      I: VWd,
      O: KWd,
      kind: se.Unary
    },
    listReposWithLocalEnvironment: {
      name: "ListReposWithLocalEnvironment",
      I: YWd,
      O: ZWd,
      kind: se.Unary
    },
    markBackgroundComposerRead: {
      name: "MarkBackgroundComposerRead",
      I: QWd,
      O: JWd,
      kind: se.Unary
    },
    markBackgroundComposerUnread: {
      name: "MarkBackgroundComposerUnread",
      I: eGd,
      O: tGd,
      kind: se.Unary
    },
    advanceBackgroundComposerReadCursor: {
      name: "AdvanceBackgroundComposerReadCursor",
      I: nGd,
      O: iGd,
      kind: se.Unary
    },
    notifyBackgroundComposerShown: {
      name: "NotifyBackgroundComposerShown",
      I: X4d,
      O: Z4d,
      kind: se.Unary
    },
    fetchBackgroundComposer: {
      name: "FetchBackgroundComposer",
      I: rGd,
      O: sGd,
      kind: se.Unary
    },
    getTurnSummaryBackgroundComposer: {
      name: "GetTurnSummaryBackgroundComposer",
      I: xho,
      O: oGd,
      kind: se.Unary
    },
    getBackgroundComposerName: {
      name: "GetBackgroundComposerName",
      I: aGd,
      O: cGd,
      kind: se.Unary
    },
    getBackgroundComposerPrompt: {
      name: "GetBackgroundComposerPrompt",
      I: lGd,
      O: uGd,
      kind: se.Unary
    },
    readBinaryFile: {
      name: "ReadBinaryFile",
      I: _Gd,
      O: bGd,
      kind: se.Unary
    },
    listBackgroundComposerArtifacts: {
      name: "ListBackgroundComposerArtifacts",
      I: dGd,
      O: pGd,
      kind: se.Unary
    },
    getBackgroundComposerArtifact: {
      name: "GetBackgroundComposerArtifact",
      I: mGd,
      O: gGd,
      kind: se.Unary
    },
    getBackgroundComposerArtifactBytes: {
      name: "GetBackgroundComposerArtifactBytes",
      I: fGd,
      O: vGd,
      kind: se.Unary
    },
    streamBackgroundComposerArtifact: {
      name: "StreamBackgroundComposerArtifact",
      I: yGd,
      O: SGd,
      kind: se.ServerStreaming
    },
    listSharedBackgroundComposerArtifacts: {
      name: "ListSharedBackgroundComposerArtifacts",
      I: kGd,
      O: wGd,
      kind: se.Unary
    },
    shareBackgroundComposerArtifact: {
      name: "ShareBackgroundComposerArtifact",
      I: CGd,
      O: TGd,
      kind: se.Unary
    },
    unshareBackgroundComposerArtifact: {
      name: "UnshareBackgroundComposerArtifact",
      I: EGd,
      O: IGd,
      kind: se.Unary
    },
    getPublicBackgroundComposerArtifact: {
      name: "GetPublicBackgroundComposerArtifact",
      I: xGd,
      O: AGd,
      kind: se.Unary
    },
    updateBackgroundComposerUserSettings: {
      name: "UpdateBackgroundComposerUserSettings",
      I: DGd,
      O: PGd,
      kind: se.Unary
    },
    getBackgroundComposerUserSettings: {
      name: "GetBackgroundComposerUserSettings",
      I: LGd,
      O: NGd,
      kind: se.Unary
    },
    updateBackgroundComposerEnvironment: {
      name: "UpdateBackgroundComposerEnvironment",
      I: z4d,
      O: K4d,
      kind: se.Unary
    },
    getRepositoryBranches: {
      name: "GetRepositoryBranches",
      I: KOn,
      O: OGd,
      kind: se.Unary
    },
    getRepositoryDefaultBranch: {
      name: "GetRepositoryDefaultBranch",
      I: Pho,
      O: BGd,
      kind: se.Unary
    },
    getPullRequestMergeStatus: {
      name: "GetPullRequestMergeStatus",
      I: tzi,
      O: UGd,
      kind: se.Unary
    },
    getDetailedPullRequestStatus: {
      name: "GetDetailedPullRequestStatus",
      I: Lho,
      O: Nho,
      kind: se.Unary
    },
    checkPullRequestMergeability: {
      name: "CheckPullRequestMergeability",
      I: nzi,
      O: jGd,
      kind: se.Unary
    },
    getPullRequestDiscussions: {
      name: "GetPullRequestDiscussions",
      I: Oho,
      O: KGd,
      kind: se.Unary
    },
    getPullRequestCommits: {
      name: "GetPullRequestCommits",
      I: YGd,
      O: XGd,
      kind: se.Unary
    },
    getPullRequestTimelineEvents: {
      name: "GetPullRequestTimelineEvents",
      I: ZGd,
      O: QGd,
      kind: se.Unary
    },
    replyToReviewThread: {
      name: "ReplyToReviewThread",
      I: Fho,
      O: tjd,
      kind: se.Unary
    },
    resolveReviewThread: {
      name: "ResolveReviewThread",
      I: Bho,
      O: njd,
      kind: se.Unary
    },
    unresolveReviewThread: {
      name: "UnresolveReviewThread",
      I: Uho,
      O: ijd,
      kind: se.Unary
    },
    deletePullRequestReviewComment: {
      name: "DeletePullRequestReviewComment",
      I: $ho,
      O: rjd,
      kind: se.Unary
    },
    addPullRequestReviewComment: {
      name: "AddPullRequestReviewComment",
      I: sjd,
      O: ojd,
      kind: se.Unary
    },
    mergePullRequest: {
      name: "MergePullRequest",
      I: szi,
      O: ajd,
      kind: se.Unary
    },
    enablePullRequestAutoMerge: {
      name: "EnablePullRequestAutoMerge",
      I: Hho,
      O: cjd,
      kind: se.Unary
    },
    disablePullRequestAutoMerge: {
      name: "DisablePullRequestAutoMerge",
      I: Who,
      O: ljd,
      kind: se.Unary
    },
    convertPullRequestFromDraft: {
      name: "ConvertPullRequestFromDraft",
      I: ozi,
      O: Tjd,
      kind: se.Unary
    },
    updatePullRequestBranch: {
      name: "UpdatePullRequestBranch",
      I: Ejd,
      O: Ijd,
      kind: se.Unary
    },
    registerPushNotificationToken: {
      name: "RegisterPushNotificationToken",
      I: djd,
      O: hjd,
      kind: se.Unary
    },
    deletePushNotificationToken: {
      name: "DeletePushNotificationToken",
      I: pjd,
      O: mjd,
      kind: se.Unary
    },
    resolveOriginAgentApproval: {
      name: "ResolveOriginAgentApproval",
      I: Gho,
      O: gjd,
      kind: se.Unary
    },
    getOriginAgentApproval: {
      name: "GetOriginAgentApproval",
      I: jho,
      O: fjd,
      kind: se.Unary
    },
    syncLiveActivity: {
      name: "SyncLiveActivity",
      I: bjd,
      O: yjd,
      kind: se.Unary
    },
    deleteLiveActivity: {
      name: "DeleteLiveActivity",
      I: Sjd,
      O: kjd,
      kind: se.Unary
    },
    verifyBackgroundComposerAccess: {
      name: "VerifyBackgroundComposerAccess",
      I: wjd,
      O: Cjd,
      kind: se.Unary
    },
    startSlackStreamingForFollowup: {
      name: "StartSlackStreamingForFollowup",
      I: Q$d,
      O: J$d,
      kind: se.Unary
    },
    startGithubStreamingForFollowup: {
      name: "StartGithubStreamingForFollowup",
      I: eHd,
      O: tHd,
      kind: se.Unary
    },
    startLinearStreamingForFollowup: {
      name: "StartLinearStreamingForFollowup",
      I: nHd,
      O: iHd,
      kind: se.Unary
    },
    getGithubInstallations: {
      name: "GetGithubInstallations",
      I: jVi,
      O: ulo,
      kind: se.Unary
    },
    fetchAllInstallationRepos: {
      name: "FetchAllInstallationRepos",
      I: qVi,
      O: mlo,
      kind: se.Unary
    },
    getBackgroundComposerVmUsage: {
      name: "GetBackgroundComposerVmUsage",
      I: Njd,
      O: Ojd,
      kind: se.Unary
    },
    getCloudAgentDebugDetails: {
      name: "GetCloudAgentDebugDetails",
      I: Bjd,
      O: Gjd,
      kind: se.Unary
    },
    getCloudAgentMemoryDbLogs: {
      name: "GetCloudAgentMemoryDbLogs",
      I: uVd,
      O: dVd,
      kind: se.Unary
    },
    createAgentShare: {
      name: "CreateAgentShare",
      I: pVd,
      O: mVd,
      kind: se.Unary
    },
    getAgentSharePreview: {
      name: "GetAgentSharePreview",
      I: gVd,
      O: fVd,
      kind: se.Unary
    },
    listPrivateWorkers: {
      name: "ListPrivateWorkers",
      I: vVd,
      O: _Vd,
      kind: se.Unary
    },
    listPrivateWorkerPools: {
      name: "ListPrivateWorkerPools",
      I: zVd,
      O: KVd,
      kind: se.Unary
    },
    listPlacementGrants: {
      name: "ListPlacementGrants",
      I: tqd,
      O: nqd,
      kind: se.Unary
    },
    updatePlacementGrants: {
      name: "UpdatePlacementGrants",
      I: iqd,
      O: rqd,
      kind: se.Unary
    },
    registerPrivateWorkerPool: {
      name: "RegisterPrivateWorkerPool",
      I: sqd,
      O: oqd,
      kind: se.Unary
    },
    deregisterPrivateWorkerPool: {
      name: "DeregisterPrivateWorkerPool",
      I: aqd,
      O: cqd,
      kind: se.Unary
    },
    adminListUserPrivateWorkers: {
      name: "AdminListUserPrivateWorkers",
      I: bVd,
      O: yVd,
      kind: se.Unary
    },
    adminKillBackgroundComposer: {
      name: "AdminKillBackgroundComposer",
      I: SVd,
      O: kVd,
      kind: se.Unary
    },
    adminSettleInteraction: {
      name: "AdminSettleInteraction",
      I: wVd,
      O: CVd,
      kind: se.Unary
    },
    adminUnparkFollowups: {
      name: "AdminUnparkFollowups",
      I: TVd,
      O: EVd,
      kind: se.Unary
    },
    adminListActiveBackgroundComposers: {
      name: "AdminListActiveBackgroundComposers",
      I: xVd,
      O: AVd,
      kind: se.Unary
    },
    adminKillAllActiveBackgroundComposers: {
      name: "AdminKillAllActiveBackgroundComposers",
      I: RVd,
      O: DVd,
      kind: se.Unary
    },
    listPendingPrivateWorkerRequests: {
      name: "ListPendingPrivateWorkerRequests",
      I: PVd,
      O: LVd,
      kind: se.Unary
    },
    streamPendingPrivateWorkerRequests: {
      name: "StreamPendingPrivateWorkerRequests",
      I: OVd,
      O: FVd,
      kind: se.ServerStreaming
    },
    claimPendingPrivateWorkerRequest: {
      name: "ClaimPendingPrivateWorkerRequest",
      I: BVd,
      O: UVd,
      kind: se.Unary
    },
    releasePrivateWorkerClaim: {
      name: "ReleasePrivateWorkerClaim",
      I: $Vd,
      O: HVd,
      kind: se.Unary
    },
    failPrivateWorkerClaim: {
      name: "FailPrivateWorkerClaim",
      I: WVd,
      O: GVd,
      kind: se.Unary
    },
    getPrivateWorkersSummary: {
      name: "GetPrivateWorkersSummary",
      I: lqd,
      O: uqd,
      kind: se.Unary
    },
    getPrivateWorker: {
      name: "GetPrivateWorker",
      I: mqd,
      O: gqd,
      kind: se.Unary
    },
    releasePrivateWorker: {
      name: "ReleasePrivateWorker",
      I: fqd,
      O: vqd,
      kind: se.Unary
    },
    batchRefreshPullRequestStatus: {
      name: "BatchRefreshPullRequestStatus",
      I: _qd,
      O: bqd,
      kind: se.Unary
    },
    listAgentStores: {
      name: "ListAgentStores",
      I: kso,
      O: Cso,
      kind: se.Unary
    },
    listAgentStoreEntries: {
      name: "ListAgentStoreEntries",
      I: Tso,
      O: Eso,
      kind: se.Unary
    },
    readAgentStoreFile: {
      name: "ReadAgentStoreFile",
      I: Iso,
      O: xso,
      kind: se.Unary
    },
    writeAgentStoreDocument: {
      name: "WriteAgentStoreDocument",
      I: Mso,
      O: Dso,
      kind: se.Unary
    },
    setAgentStoreDocumentVisibility: {
      name: "SetAgentStoreDocumentVisibility",
      I: Aso,
      O: Rso,
      kind: se.Unary
    },
    mintAgentStoreToken: {
      name: "MintAgentStoreToken",
      I: Pso,
      O: Lso,
      kind: se.Unary
    },
    writeCanvas: {
      name: "WriteCanvas",
      I: Cqd,
      O: Iqd,
      kind: se.Unary
    },
    readCanvas: {
      name: "ReadCanvas",
      I: xqd,
      O: Mqd,
      kind: se.Unary
    },
    listAgentStoreFiles: {
      name: "ListAgentStoreFiles",
      I: Oso,
      O: Fso,
      kind: se.Unary
    },
    listAgentStoreDirectory: {
      name: "ListAgentStoreDirectory",
      I: Bso,
      O: Uso,
      kind: se.Unary
    },
    checkAgentStoreVersions: {
      name: "CheckAgentStoreVersions",
      I: $so,
      O: Hso,
      kind: se.Unary
    },
    presignAgentStoreReads: {
      name: "PresignAgentStoreReads",
      I: Wso,
      O: Gso,
      kind: se.Unary
    },
    presignAgentStoreWrites: {
      name: "PresignAgentStoreWrites",
      I: Vso,
      O: qso,
      kind: se.Unary
    },
    completeAgentStoreMultipartWrites: {
      name: "CompleteAgentStoreMultipartWrites",
      I: zso,
      O: Yso,
      kind: se.Unary
    },
    abortAgentStoreMultipartWrites: {
      name: "AbortAgentStoreMultipartWrites",
      I: Xso,
      O: Zso,
      kind: se.Unary
    },
    presignPromptUpload: {
      name: "PresignPromptUpload",
      I: epo,
      O: Pqd,
      kind: se.Unary
    },
    completePromptUpload: {
      name: "CompletePromptUpload",
      I: tpo,
      O: Nqd,
      kind: se.Unary
    },
    abortPromptUpload: {
      name: "AbortPromptUpload",
      I: npo,
      O: Oqd,
      kind: se.Unary
    },
    acquireAgentStoreFileLock: {
      name: "AcquireAgentStoreFileLock",
      I: Qso,
      O: Jso,
      kind: se.Unary
    },
    renewAgentStoreFileLock: {
      name: "RenewAgentStoreFileLock",
      I: eoo,
      O: too,
      kind: se.Unary
    },
    releaseAgentStoreFileLock: {
      name: "ReleaseAgentStoreFileLock",
      I: noo,
      O: ioo,
      kind: se.Unary
    },
    getAgentStoreFileLock: {
      name: "GetAgentStoreFileLock",
      I: roo,
      O: soo,
      kind: se.Unary
    },
    deleteAgentStoreFiles: {
      name: "DeleteAgentStoreFiles",
      I: ooo,
      O: aoo,
      kind: se.Unary
    },
    rmdirAgentStore: {
      name: "RmdirAgentStore",
      I: coo,
      O: loo,
      kind: se.Unary
    },
    undeleteAgentStoreFiles: {
      name: "UndeleteAgentStoreFiles",
      I: uoo,
      O: doo,
      kind: se.Unary
    },
    listAgentStoreTombstones: {
      name: "ListAgentStoreTombstones",
      I: hoo,
      O: poo,
      kind: se.Unary
    },
    shareAgentStore: {
      name: "ShareAgentStore",
      I: moo,
      O: goo,
      kind: se.Unary
    },
    unshareAgentStore: {
      name: "UnshareAgentStore",
      I: foo,
      O: voo,
      kind: se.Unary
    },
    listSharedAgentStores: {
      name: "ListSharedAgentStores",
      I: _oo,
      O: boo,
      kind: se.Unary
    },
    provisionSyntheticsServiceAccounts: {
      name: "ProvisionSyntheticsServiceAccounts",
      I: jjd,
      O: qjd,
      kind: se.Unary
    },
    startCloudAgentLoadTest: {
      name: "StartCloudAgentLoadTest",
      I: Kjd,
      O: Yjd,
      kind: se.Unary
    },
    ensureModelRoutingLoadTestStarted: {
      name: "EnsureModelRoutingLoadTestStarted",
      I: Xjd,
      O: Zjd,
      kind: se.Unary
    },
    cancelModelRoutingLoadTest: {
      name: "CancelModelRoutingLoadTest",
      I: Qjd,
      O: Jjd,
      kind: se.Unary
    },
    mintCustomerPrivatelinkProxyToken: {
      name: "MintCustomerPrivatelinkProxyToken",
      I: eVd,
      O: tVd,
      kind: se.Unary
    },
    listCustomerPrivatelinkAllowedHosts: {
      name: "ListCustomerPrivatelinkAllowedHosts",
      I: nVd,
      O: iVd,
      kind: se.Unary
    },
    adminListTeamNamedAgents: {
      name: "AdminListTeamNamedAgents",
      I: rVd,
      O: aVd,
      kind: se.Unary
    },
    adminDeleteNamedAgent: {
      name: "AdminDeleteNamedAgent",
      I: cVd,
      O: lVd,
      kind: se.Unary
    },
    listKeyrings: {
      name: "ListKeyrings",
      I: Fqd,
      O: Bqd,
      kind: se.Unary
    },
    getKeyring: {
      name: "GetKeyring",
      I: Uqd,
      O: $qd,
      kind: se.Unary
    },
    createKeyring: {
      name: "CreateKeyring",
      I: Hqd,
      O: Wqd,
      kind: se.Unary
    },
    createKeyringFromTeamSecrets: {
      name: "CreateKeyringFromTeamSecrets",
      I: Gqd,
      O: jqd,
      kind: se.Unary
    },
    copyTeamSecretsToKeyring: {
      name: "CopyTeamSecretsToKeyring",
      I: Vqd,
      O: qqd,
      kind: se.Unary
    },
    renameKeyring: {
      name: "RenameKeyring",
      I: zqd,
      O: Kqd,
      kind: se.Unary
    },
    deleteKeyring: {
      name: "DeleteKeyring",
      I: Yqd,
      O: Xqd,
      kind: se.Unary
    },
    listKeyringSecrets: {
      name: "ListKeyringSecrets",
      I: Qqd,
      O: Jqd,
      kind: se.Unary
    },
    createKeyringSecret: {
      name: "CreateKeyringSecret",
      I: ezd,
      O: tzd,
      kind: se.Unary
    },
    updateKeyringSecret: {
      name: "UpdateKeyringSecret",
      I: nzd,
      O: izd,
      kind: se.Unary
    },
    revokeKeyringSecret: {
      name: "RevokeKeyringSecret",
      I: rzd,
      O: szd,
      kind: se.Unary
    },
    listKeyringGrants: {
      name: "ListKeyringGrants",
      I: ozd,
      O: azd,
      kind: se.Unary
    },
    grantKeyringPermissions: {
      name: "GrantKeyringPermissions",
      I: czd,
      O: lzd,
      kind: se.Unary
    },
    updateKeyringPermissions: {
      name: "UpdateKeyringPermissions",
      I: uzd,
      O: dzd,
      kind: se.Unary
    },
    revokeKeyringPermissions: {
      name: "RevokeKeyringPermissions",
      I: hzd,
      O: pzd,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var cjb = S.makeMessageType("aiserver.v1.GetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ljb = S.makeMessageType("aiserver.v1.GetTeamTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Mr,
    opt: !0
  }]),
  ujb = S.makeMessageType("aiserver.v1.SetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Mr,
    opt: !0
  }]),
  djb = S.makeMessageType("aiserver.v1.SetTeamTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  hjb = S.makeMessageType("aiserver.v1.GetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  pjb = S.makeMessageType("aiserver.v1.GetProUserTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Mr,
    opt: !0
  }]),
  mjb = S.makeMessageType("aiserver.v1.SetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Mr,
    opt: !0
  }]),
  gjb = S.makeMessageType("aiserver.v1.SetProUserTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  fjb = S.makeMessageType("aiserver.v1.GetRepoNodeIdRequest", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }]),
  vjb = S.makeMessageType("aiserver.v1.GetRepoNodeIdResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }]);
yi();
var _jb = {
  typeName: "aiserver.v1.BugbotAdminService",
  methods: {
    getTeamTrialEnd: {
      name: "GetTeamTrialEnd",
      I: cjb,
      O: ljb,
      kind: se.Unary
    },
    setTeamTrialEnd: {
      name: "SetTeamTrialEnd",
      I: ujb,
      O: djb,
      kind: se.Unary
    },
    getProUserTrialEnd: {
      name: "GetProUserTrialEnd",
      I: hjb,
      O: pjb,
      kind: se.Unary
    },
    setProUserTrialEnd: {
      name: "SetProUserTrialEnd",
      I: mjb,
      O: gjb,
      kind: se.Unary
    },
    getRepoNodeId: {
      name: "GetRepoNodeId",
      I: fjb,
      O: vjb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();