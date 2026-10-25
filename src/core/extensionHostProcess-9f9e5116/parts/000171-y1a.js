y1a = {
    typeName: "aiserver.v1.BackgroundComposerService",
    methods: {
      listBackgroundComposers: {
        name: "ListBackgroundComposers",
        I: MTa,
        O: Ere,
        kind: c.Unary
      },
      listPrBackgroundComposers: {
        name: "ListPrBackgroundComposers",
        I: $_a,
        O: z_a,
        kind: c.Unary
      },
      pinBackgroundComposers: {
        name: "PinBackgroundComposers",
        I: jTa,
        O: XTa,
        kind: c.Unary
      },
      unpinBackgroundComposers: {
        name: "UnpinBackgroundComposers",
        I: JTa,
        O: QTa,
        kind: c.Unary
      },
      attachBackgroundComposer: {
        name: "AttachBackgroundComposer",
        I: hga,
        O: fga,
        kind: c.ServerStreaming
      },
      streamConversation: {
        name: "StreamConversation",
        I: Ega,
        O: yre,
        kind: c.ServerStreaming
      },
      getLatestAgentConversationState: {
        name: "GetLatestAgentConversationState",
        I: Bga,
        O: qga,
        kind: c.Unary
      },
      getBlobForAgentKV: {
        name: "GetBlobForAgentKV",
        I: Hga,
        O: Vga,
        kind: c.Unary
      },
      getConversationPage: {
        name: "GetConversationPage",
        I: Wga,
        O: Kga,
        kind: c.Unary
      },
      attachBackgroundComposerLogs: {
        name: "AttachBackgroundComposerLogs",
        I: gga,
        O: kga,
        kind: c.ServerStreaming
      },
      attachAgentStartupTrace: {
        name: "AttachAgentStartupTrace",
        I: SSa,
        O: ySa,
        kind: c.ServerStreaming
      },
      startBackgroundComposerFromSnapshot: {
        name: "StartBackgroundComposerFromSnapshot",
        I: Ig,
        O: LL,
        kind: c.Unary
      },
      startCloudOnboarding: {
        name: "StartCloudOnboarding",
        I: lga,
        O: LL,
        kind: c.Unary
      },
      startChangeMonitorOnboarding: {
        name: "StartChangeMonitorOnboarding",
        I: mga,
        O: LL,
        kind: c.Unary
      },
      ensureMainBot: {
        name: "EnsureMainBot",
        I: cga,
        O: dga,
        kind: c.Unary
      },
      startCloudOnboardingHeuristicEnvSetup: {
        name: "StartCloudOnboardingHeuristicEnvSetup",
        I: uga,
        O: pga,
        kind: c.Unary
      },
      forkBackgroundComposer: {
        name: "ForkBackgroundComposer",
        I: _ga,
        O: Tga,
        kind: c.Unary
      },
      startSideChatBackgroundComposer: {
        name: "StartSideChatBackgroundComposer",
        I: q_a,
        O: H_a,
        kind: c.Unary
      },
      listBackgroundComposerChildren: {
        name: "ListBackgroundComposerChildren",
        I: V_a,
        O: W_a,
        kind: c.Unary
      },
      makePRBackgroundComposer: {
        name: "MakePRBackgroundComposer",
        I: CTa,
        O: ITa,
        kind: c.Unary
      },
      openPRBackgroundComposer: {
        name: "OpenPRBackgroundComposer",
        I: ATa,
        O: NTa,
        kind: c.Unary
      },
      getBackgroundComposerStatus: {
        name: "GetBackgroundComposerStatus",
        I: eka,
        O: nka,
        kind: c.Unary
      },
      addAsyncFollowupBackgroundComposer: {
        name: "AddAsyncFollowupBackgroundComposer",
        I: aka,
        O: tka,
        kind: c.Unary
      },
      injectBackgroundComposerContext: {
        name: "InjectBackgroundComposerContext",
        I: rka,
        O: ska,
        kind: c.Unary
      },
      submitInteractionResponseBackgroundComposer: {
        name: "SubmitInteractionResponseBackgroundComposer",
        I: ika,
        O: lka,
        kind: c.Unary
      },
      listPendingFollowups: {
        name: "ListPendingFollowups",
        I: cka,
        O: uka,
        kind: c.Unary
      },
      updatePendingFollowup: {
        name: "UpdatePendingFollowup",
        I: pka,
        O: _ka,
        kind: c.Unary
      },
      deletePendingFollowup: {
        name: "DeletePendingFollowup",
        I: Tka,
        O: gka,
        kind: c.Unary
      },
      reorderPendingFollowup: {
        name: "ReorderPendingFollowup",
        I: kka,
        O: vka,
        kind: c.Unary
      },
      submitPendingFollowupNow: {
        name: "SubmitPendingFollowupNow",
        I: hka,
        O: fka,
        kind: c.Unary
      },
      markFollowupEditing: {
        name: "MarkFollowupEditing",
        I: Eka,
        O: Rka,
        kind: c.Unary
      },
      getCursorServerUrl: {
        name: "GetCursorServerUrl",
        I: fTa,
        O: ETa,
        kind: c.Unary
      },
      warmCursorServerDownload: {
        name: "WarmCursorServerDownload",
        I: STa,
        O: yTa,
        kind: c.Unary
      },
      preWarmPod: {
        name: "PreWarmPod",
        I: u_a,
        O: p_a,
        kind: c.Unary
      },
      wakeBackgroundComposer: {
        name: "WakeBackgroundComposer",
        I: __a,
        O: T_a,
        kind: c.Unary
      },
      pauseBackgroundComposer: {
        name: "PauseBackgroundComposer",
        I: iTa,
        O: lTa,
        kind: c.Unary
      },
      cancelBackgroundComposerToolCall: {
        name: "CancelBackgroundComposerToolCall",
        I: mTa,
        O: cTa,
        kind: c.Unary
      },
      resumeBackgroundComposer: {
        name: "ResumeBackgroundComposer",
        I: vTa,
        O: hTa,
        kind: c.Unary
      },
      archiveBackgroundComposer: {
        name: "ArchiveBackgroundComposer",
        I: dTa,
        O: uTa,
        kind: c.Unary
      },
      archiveRepoBackgroundComposers: {
        name: "ArchiveRepoBackgroundComposers",
        I: pTa,
        O: TTa,
        kind: c.Unary
      },
      deleteBackgroundComposer: {
        name: "DeleteBackgroundComposer",
        I: gTa,
        O: kTa,
        kind: c.Unary
      },
      getBackgroundComposerInfo: {
        name: "GetBackgroundComposerInfo",
        I: Mka,
        O: xka,
        kind: c.Unary
      },
      getBackgroundComposerEnvironmentVersion: {
        name: "GetBackgroundComposerEnvironmentVersion",
        I: Tha,
        O: gha,
        kind: c.Unary
      },
      getEnvironmentHistory: {
        name: "GetEnvironmentHistory",
        I: Eha,
        O: Rha,
        kind: c.Unary
      },
      getBackgroundComposerTimings: {
        name: "GetBackgroundComposerTimings",
        I: Oka,
        O: Bka,
        kind: c.Unary
      },
      getBackgroundComposerRepositoryInfo: {
        name: "GetBackgroundComposerRepositoryInfo",
        I: Fka,
        O: qka,
        kind: c.Unary
      },
      getMachine: {
        name: "GetMachine",
        I: Hka,
        O: Yka,
        kind: c.Unary
      },
      listWorkspaceFiles: {
        name: "ListWorkspaceFiles",
        I: jka,
        O: Xka,
        kind: c.Unary
      },
      desktopLease: {
        name: "DesktopLease",
        I: Qka,
        O: Zka,
        kind: c.Unary
      },
      getMachineResourceUsage: {
        name: "GetMachineResourceUsage",
        I: Jka,
        O: OX,
        kind: c.Unary
      },
      listDetailedBackgroundComposers: {
        name: "ListDetailedBackgroundComposers",
        I: Y_a,
        O: j_a,
        kind: c.Unary
      },
      listCloudAgentRunsForDashboard: {
        name: "ListCloudAgentRunsForDashboard",
        I: J_a,
        O: Q_a,
        kind: c.Unary
      },
      aggregateCloudAgentRunsForDashboard: {
        name: "AggregateCloudAgentRunsForDashboard",
        I: Z_a,
        O: nTa,
        kind: c.Unary
      },
      getCloudAgentRunForDashboard: {
        name: "GetCloudAgentRunForDashboard",
        I: aTa,
        O: tTa,
        kind: c.Unary
      },
      listCloudAgentRunEventsForDashboard: {
        name: "ListCloudAgentRunEventsForDashboard",
        I: sTa,
        O: oTa,
        kind: c.Unary
      },
      listNamedAgents: {
        name: "ListNamedAgents",
        I: UTa,
        O: wTa,
        kind: c.Unary
      },
      listNamedAgentSessions: {
        name: "ListNamedAgentSessions",
        I: LTa,
        O: GTa,
        kind: c.Unary
      },
      listEventSubscriptions: {
        name: "ListEventSubscriptions",
        I: BTa,
        O: FTa,
        kind: c.Unary
      },
      closeEventSubscription: {
        name: "CloseEventSubscription",
        I: qTa,
        O: HTa,
        kind: c.Unary
      },
      getGithubAccessTokenForRepos: {
        name: "GetGithubAccessTokenForRepos",
        I: eva,
        O: nva,
        kind: c.Unary
      },
      makeGithubRequest: {
        name: "MakeGithubRequest",
        I: tva,
        O: rva,
        kind: c.Unary
      },
      getBackgroundComposerDiffDetails: {
        name: "GetBackgroundComposerDiffDetails",
        I: G_a,
        O: B_a,
        kind: c.Unary
      },
      getOptimizedDiffDetails: {
        name: "GetOptimizedDiffDetails",
        I: Iua,
        O: Aua,
        kind: c.Unary
      },
      getBackgroundComposerChangesHash: {
        name: "GetBackgroundComposerChangesHash",
        I: w_a,
        O: L_a,
        kind: c.Unary
      },
      getBackgroundComposerPullRequest: {
        name: "GetBackgroundComposerPullRequest",
        I: iva,
        O: lva,
        kind: c.Unary
      },
      refreshGithubAccessTokenInBackgroundComposer: {
        name: "RefreshGithubAccessTokenInBackgroundComposer",
        I: l_a,
        O: m_a,
        kind: c.Unary
      },
      createBackgroundComposerPod: {
        name: "CreateBackgroundComposerPod",
        I: c_a,
        O: d_a,
        kind: c.Unary
      },
      attachBackgroundComposerPod: {
        name: "AttachBackgroundComposerPod",
        I: g_a,
        O: k_a,
        kind: c.ServerStreaming
      },
      createBackgroundComposerPodSnapshot: {
        name: "CreateBackgroundComposerPodSnapshot",
        I: h_a,
        O: f_a,
        kind: c.Unary
      },
      changeBackgroundComposerSnapshotVisibility: {
        name: "ChangeBackgroundComposerSnapshotVisibility",
        I: E_a,
        O: R_a,
        kind: c.Unary
      },
      getBackgroundComposerSnapshotInfo: {
        name: "GetBackgroundComposerSnapshotInfo",
        I: S_a,
        O: y_a,
        kind: c.Unary
      },
      listBackgroundComposerSnapshotsByBcId: {
        name: "ListBackgroundComposerSnapshotsByBcId",
        I: C_a,
        O: A_a,
        kind: c.Unary
      },
      listBackgroundComposerSnapshotStatusesByBcIds: {
        name: "ListBackgroundComposerSnapshotStatusesByBcIds",
        I: N_a,
        O: O_a,
        kind: c.Unary
      },
      getBackgroundComposerSnapshotState: {
        name: "GetBackgroundComposerSnapshotState",
        I: P_a,
        O: b_a,
        kind: c.Unary
      },
      watchBackgroundComposerSnapshotState: {
        name: "WatchBackgroundComposerSnapshotState",
        I: D_a,
        O: U_a,
        kind: c.ServerStreaming
      },
      getBackgroundComposerConversation: {
        name: "GetBackgroundComposerConversation",
        I: sva,
        O: ova,
        kind: c.Unary
      },
      renameBackgroundComposer: {
        name: "RenameBackgroundComposer",
        I: Pua,
        O: bua,
        kind: c.Unary
      },
      saveCloudAgentVoiceCall: {
        name: "SaveCloudAgentVoiceCall",
        I: R1a,
        O: S1a,
        kind: c.Unary
      },
      updateProjectAppearance: {
        name: "UpdateProjectAppearance",
        I: Dua,
        O: Uua,
        kind: c.Unary
      },
      seedStagedProjects: {
        name: "SeedStagedProjects",
        I: xua,
        O: Bua,
        kind: c.Unary
      },
      listStagedProjects: {
        name: "ListStagedProjects",
        I: qua,
        O: Hua,
        kind: c.Unary
      },
      dismissStagedProject: {
        name: "DismissStagedProject",
        I: Vua,
        O: Wua,
        kind: c.Unary
      },
      previewStagedProjects: {
        name: "PreviewStagedProjects",
        I: Kua,
        O: apa,
        kind: c.Unary
      },
      deleteStagedProjects: {
        name: "DeleteStagedProjects",
        I: $ua,
        O: zua,
        kind: c.Unary
      },
      publishBackgroundComposerTempRepo: {
        name: "PublishBackgroundComposerTempRepo",
        I: rpa,
        O: spa,
        kind: c.Unary
      },
      reparentBackgroundComposer: {
        name: "ReparentBackgroundComposer",
        I: opa,
        O: ipa,
        kind: c.Unary
      },
      setWorkerManager: {
        name: "SetWorkerManager",
        I: lpa,
        O: mpa,
        kind: c.Unary
      },
      createProjectWorker: {
        name: "CreateProjectWorker",
        I: cpa,
        O: dpa,
        kind: c.Unary
      },
      joinProject: {
        name: "JoinProject",
        I: upa,
        O: ppa,
        kind: c.Unary
      },
      listProjectSessions: {
        name: "ListProjectSessions",
        I: _pa,
        O: kpa,
        kind: c.Unary
      },
      inviteToProject: {
        name: "InviteToProject",
        I: vpa,
        O: hpa,
        kind: c.Unary
      },
      listMyProjectInvites: {
        name: "ListMyProjectInvites",
        I: fpa,
        O: Rpa,
        kind: c.Unary
      },
      declineProjectInvite: {
        name: "DeclineProjectInvite",
        I: Spa,
        O: ypa,
        kind: c.Unary
      },
      removeFromProject: {
        name: "RemoveFromProject",
        I: Cpa,
        O: Ipa,
        kind: c.Unary
      },
      getProjectTrackedTasks: {
        name: "GetProjectTrackedTasks",
        I: Apa,
        O: Npa,
        kind: c.Unary
      },
      mutateProjectTrackedTasks: {
        name: "MutateProjectTrackedTasks",
        I: xpa,
        O: Fpa,
        kind: c.Unary
      },
      clearWorkerManager: {
        name: "ClearWorkerManager",
        I: qpa,
        O: Hpa,
        kind: c.Unary
      },
      listWorkersForManager: {
        name: "ListWorkersForManager",
        I: Vpa,
        O: Kpa,
        kind: c.Unary
      },
      listProjectSubtrees: {
        name: "ListProjectSubtrees",
        I: $pa,
        O: Xpa,
        kind: c.Unary
      },
      streamBackgroundComposerUpdates: {
        name: "StreamBackgroundComposerUpdates",
        I: n_a,
        O: a_a,
        kind: c.ServerStreaming
      },
      updateBackgroundComposerExperimentalModelOptOut: {
        name: "UpdateBackgroundComposerExperimentalModelOptOut",
        I: o_a,
        O: i_a,
        kind: c.Unary
      },
      commitBackgroundComposer: {
        name: "CommitBackgroundComposer",
        I: mva,
        O: cva,
        kind: c.Unary
      },
      setPersonalEnvironmentJson: {
        name: "SetPersonalEnvironmentJson",
        I: uva,
        O: pva,
        kind: c.Unary
      },
      getPersonalEnvironmentJson: {
        name: "GetPersonalEnvironmentJson",
        I: _va,
        O: Tva,
        kind: c.Unary
      },
      getEnvironmentJsonCandidates: {
        name: "GetEnvironmentJsonCandidates",
        I: gva,
        O: kva,
        kind: c.Unary
      },
      listPersonalEnvironments: {
        name: "ListPersonalEnvironments",
        I: vva,
        O: fva,
        kind: c.Unary
      },
      deletePersonalEnvironmentJson: {
        name: "DeletePersonalEnvironmentJson",
        I: Eva,
        O: Rva,
        kind: c.Unary
      },
      publishEnvironment: {
        name: "PublishEnvironment",
        I: Sva,
        O: yva,
        kind: c.Unary
      },
      publishPersonalEnvironment: {
        name: "PublishPersonalEnvironment",
        I: Cva,
        O: Iva,
        kind: c.Unary
      },
      listTeamEnvironments: {
        name: "ListTeamEnvironments",
        I: Ava,
        O: Mva,
        kind: c.Unary
      },
      deleteTeamEnvironment: {
        name: "DeleteTeamEnvironment",
        I: Sha,
        O: yha,
        kind: c.Unary
      },
      setTeamEnvironmentJson: {
        name: "SetTeamEnvironmentJson",
        I: Aha,
        O: Nha,
        kind: c.Unary
      },
      restoreEnvironmentVersion: {
        name: "RestoreEnvironmentVersion",
        I: Cha,
        O: Iha,
        kind: c.Unary
      },
      listEnvironments: {
        name: "ListEnvironments",
        I: Ova,
        O: Pva,
        kind: c.Unary
      },
      getEnvironment: {
        name: "GetEnvironment",
        I: bva,
        O: Dva,
        kind: c.Unary
      },
      renameEnvironment: {
        name: "RenameEnvironment",
        I: Uva,
        O: wva,
        kind: c.Unary
      },
      migrateEnvironmentToOrigin: {
        name: "MigrateEnvironmentToOrigin",
        I: Lva,
        O: Gva,
        kind: c.Unary
      },
      duplicateEnvironment: {
        name: "DuplicateEnvironment",
        I: xva,
        O: Bva,
        kind: c.Unary
      },
      listEnvironmentBuilds: {
        name: "ListEnvironmentBuilds",
        I: qva,
        O: Hva,
        kind: c.Unary
      },
      getEnvironmentActiveBuild: {
        name: "GetEnvironmentActiveBuild",
        I: Vva,
        O: Wva,
        kind: c.Unary
      },
      getEnvironmentPersistentRecurringBuildFailures: {
        name: "GetEnvironmentPersistentRecurringBuildFailures",
        I: Kva,
        O: $va,
        kind: c.Unary
      },
      getEnvironmentBuild: {
        name: "GetEnvironmentBuild",
        I: Yva,
        O: jva,
        kind: c.Unary
      },
      getEnvironmentBuildConfig: {
        name: "GetEnvironmentBuildConfig",
        I: Xva,
        O: Jva,
        kind: c.Unary
      },
      updateEnvironmentBuild: {
        name: "UpdateEnvironmentBuild",
        I: Qva,
        O: Zva,
        kind: c.Unary
      },
      triggerEnvironmentBuild: {
        name: "TriggerEnvironmentBuild",
        I: eha,
        O: nha,
        kind: c.Unary
      },
      attachEnvironmentBuildLog: {
        name: "AttachEnvironmentBuildLog",
        I: aha,
        O: tha,
        kind: c.ServerStreaming
      },
      cancelEnvironmentBuild: {
        name: "CancelEnvironmentBuild",
        I: rha,
        O: sha,
        kind: c.Unary
      },
      getEnvironmentBuildSettings: {
        name: "GetEnvironmentBuildSettings",
        I: oha,
        O: iha,
        kind: c.Unary
      },
      updateEnvironmentBuildSettings: {
        name: "UpdateEnvironmentBuildSettings",
        I: lha,
        O: mha,
        kind: c.Unary
      },
      resolveOrCreateMultiRepoEnvironment: {
        name: "ResolveOrCreateMultiRepoEnvironment",
        I: cha,
        O: dha,
        kind: c.Unary
      },
      resolveOrCreateDraftEnvironment: {
        name: "ResolveOrCreateDraftEnvironment",
        I: uha,
        O: pha,
        kind: c.Unary
      },
      snapshotAndSaveEnvironment: {
        name: "SnapshotAndSaveEnvironment",
        I: Mha,
        O: bha,
        kind: c.Unary
      },
      listReposWithLocalEnvironment: {
        name: "ListReposWithLocalEnvironment",
        I: Dha,
        O: wha,
        kind: c.Unary
      },
      markBackgroundComposerRead: {
        name: "MarkBackgroundComposerRead",
        I: Lha,
        O: Gha,
        kind: c.Unary
      },
      markBackgroundComposerUnread: {
        name: "MarkBackgroundComposerUnread",
        I: xha,
        O: Bha,
        kind: c.Unary
      },
      advanceBackgroundComposerReadCursor: {
        name: "AdvanceBackgroundComposerReadCursor",
        I: Fha,
        O: qha,
        kind: c.Unary
      },
      notifyBackgroundComposerShown: {
        name: "NotifyBackgroundComposerShown",
        I: Mua,
        O: Oua,
        kind: c.Unary
      },
      fetchBackgroundComposer: {
        name: "FetchBackgroundComposer",
        I: Hha,
        O: Vha,
        kind: c.Unary
      },
      getTurnSummaryBackgroundComposer: {
        name: "GetTurnSummaryBackgroundComposer",
        I: Wha,
        O: Kha,
        kind: c.Unary
      },
      getBackgroundComposerName: {
        name: "GetBackgroundComposerName",
        I: $ha,
        O: zha,
        kind: c.Unary
      },
      getBackgroundComposerPrompt: {
        name: "GetBackgroundComposerPrompt",
        I: Yha,
        O: jha,
        kind: c.Unary
      },
      readBinaryFile: {
        name: "ReadBinaryFile",
        I: tfa,
        O: rfa,
        kind: c.Unary
      },
      listBackgroundComposerArtifacts: {
        name: "ListBackgroundComposerArtifacts",
        I: Xha,
        O: Qha,
        kind: c.Unary
      },
      getBackgroundComposerArtifact: {
        name: "GetBackgroundComposerArtifact",
        I: Zha,
        O: efa,
        kind: c.Unary
      },
      getBackgroundComposerArtifactBytes: {
        name: "GetBackgroundComposerArtifactBytes",
        I: nfa,
        O: afa,
        kind: c.Unary
      },
      streamBackgroundComposerArtifact: {
        name: "StreamBackgroundComposerArtifact",
        I: sfa,
        O: ofa,
        kind: c.ServerStreaming
      },
      listSharedBackgroundComposerArtifacts: {
        name: "ListSharedBackgroundComposerArtifacts",
        I: ifa,
        O: lfa,
        kind: c.Unary
      },
      shareBackgroundComposerArtifact: {
        name: "ShareBackgroundComposerArtifact",
        I: mfa,
        O: cfa,
        kind: c.Unary
      },
      unshareBackgroundComposerArtifact: {
        name: "UnshareBackgroundComposerArtifact",
        I: dfa,
        O: ufa,
        kind: c.Unary
      },
      getPublicBackgroundComposerArtifact: {
        name: "GetPublicBackgroundComposerArtifact",
        I: pfa,
        O: _fa,
        kind: c.Unary
      },
      updateBackgroundComposerUserSettings: {
        name: "UpdateBackgroundComposerUserSettings",
        I: kfa,
        O: vfa,
        kind: c.Unary
      },
      getBackgroundComposerUserSettings: {
        name: "GetBackgroundComposerUserSettings",
        I: hfa,
        O: ffa,
        kind: c.Unary
      },
      updateBackgroundComposerEnvironment: {
        name: "UpdateBackgroundComposerEnvironment",
        I: yua,
        O: Cua,
        kind: c.Unary
      },
      getRepositoryBranches: {
        name: "GetRepositoryBranches",
        I: Efa,
        O: Rfa,
        kind: c.Unary
      },
      getRepositoryDefaultBranch: {
        name: "GetRepositoryDefaultBranch",
        I: yfa,
        O: Cfa,
        kind: c.Unary
      },
      getPullRequestMergeStatus: {
        name: "GetPullRequestMergeStatus",
        I: Ifa,
        O: Afa,
        kind: c.Unary
      },
      getDetailedPullRequestStatus: {
        name: "GetDetailedPullRequestStatus",
        I: Nfa,
        O: xre,
        kind: c.Unary
      },
      checkPullRequestMergeability: {
        name: "CheckPullRequestMergeability",
        I: Dfa,
        O: Ufa,
        kind: c.Unary
      },
      getPullRequestDiscussions: {
        name: "GetPullRequestDiscussions",
        I: xfa,
        O: Bfa,
        kind: c.Unary
      },
      getPullRequestCommits: {
        name: "GetPullRequestCommits",
        I: Ffa,
        O: qfa,
        kind: c.Unary
      },
      getPullRequestTimelineEvents: {
        name: "GetPullRequestTimelineEvents",
        I: Hfa,
        O: Vfa,
        kind: c.Unary
      },
      replyToReviewThread: {
        name: "ReplyToReviewThread",
        I: $fa,
        O: zfa,
        kind: c.Unary
      },
      resolveReviewThread: {
        name: "ResolveReviewThread",
        I: Yfa,
        O: jfa,
        kind: c.Unary
      },
      unresolveReviewThread: {
        name: "UnresolveReviewThread",
        I: Xfa,
        O: Jfa,
        kind: c.Unary
      },
      deletePullRequestReviewComment: {
        name: "DeletePullRequestReviewComment",
        I: Qfa,
        O: Zfa,
        kind: c.Unary
      },
      addPullRequestReviewComment: {
        name: "AddPullRequestReviewComment",
        I: eEa,
        O: nEa,
        kind: c.Unary
      },
      mergePullRequest: {
        name: "MergePullRequest",
        I: aEa,
        O: tEa,
        kind: c.Unary
      },
      enablePullRequestAutoMerge: {
        name: "EnablePullRequestAutoMerge",
        I: rEa,
        O: sEa,
        kind: c.Unary
      },
      disablePullRequestAutoMerge: {
        name: "DisablePullRequestAutoMerge",
        I: oEa,
        O: iEa,
        kind: c.Unary
      },
      convertPullRequestFromDraft: {
        name: "ConvertPullRequestFromDraft",
        I: CEa,
        O: IEa,
        kind: c.Unary
      },
      updatePullRequestBranch: {
        name: "UpdatePullRequestBranch",
        I: AEa,
        O: NEa,
        kind: c.Unary
      },
      registerPushNotificationToken: {
        name: "RegisterPushNotificationToken",
        I: mEa,
        O: cEa,
        kind: c.Unary
      },
      deletePushNotificationToken: {
        name: "DeletePushNotificationToken",
        I: dEa,
        O: uEa,
        kind: c.Unary
      },
      resolveOriginAgentApproval: {
        name: "ResolveOriginAgentApproval",
        I: pEa,
        O: _Ea,
        kind: c.Unary
      },
      getOriginAgentApproval: {
        name: "GetOriginAgentApproval",
        I: TEa,
        O: gEa,
        kind: c.Unary
      },
      syncLiveActivity: {
        name: "SyncLiveActivity",
        I: hEa,
        O: fEa,
        kind: c.Unary
      },
      deleteLiveActivity: {
        name: "DeleteLiveActivity",
        I: EEa,
        O: REa,
        kind: c.Unary
      },
      verifyBackgroundComposerAccess: {
        name: "VerifyBackgroundComposerAccess",
        I: SEa,
        O: yEa,
        kind: c.Unary
      },
      startSlackStreamingForFollowup: {
        name: "StartSlackStreamingForFollowup",
        I: Ska,
        O: yka,
        kind: c.Unary
      },
      startGithubStreamingForFollowup: {
        name: "StartGithubStreamingForFollowup",
        I: Cka,
        O: Ika,
        kind: c.Unary
      },
      startLinearStreamingForFollowup: {
        name: "StartLinearStreamingForFollowup",
        I: Aka,
        O: Nka,
        kind: c.Unary
      },
      getGithubInstallations: {
        name: "GetGithubInstallations",
        I: wae,
        O: Lae,
        kind: c.Unary
      },
      fetchAllInstallationRepos: {
        name: "FetchAllInstallationRepos",
        I: Bae,
        O: Fae,
        kind: c.Unary
      },
      getBackgroundComposerVmUsage: {
        name: "GetBackgroundComposerVmUsage",
        I: GEa,
        O: xEa,
        kind: c.Unary
      },
      getCloudAgentDebugDetails: {
        name: "GetCloudAgentDebugDetails",
        I: FEa,
        O: KEa,
        kind: c.Unary
      },
      getCloudAgentMemoryDbLogs: {
        name: "GetCloudAgentMemoryDbLogs",
        I: uRa,
        O: pRa,
        kind: c.Unary
      },
      createAgentShare: {
        name: "CreateAgentShare",
        I: TRa,
        O: gRa,
        kind: c.Unary
      },
      getAgentSharePreview: {
        name: "GetAgentSharePreview",
        I: kRa,
        O: vRa,
        kind: c.Unary
      },
      listPrivateWorkers: {
        name: "ListPrivateWorkers",
        I: hRa,
        O: fRa,
        kind: c.Unary
      },
      listPrivateWorkerPools: {
        name: "ListPrivateWorkerPools",
        I: jRa,
        O: XRa,
        kind: c.Unary
      },
      listPlacementGrants: {
        name: "ListPlacementGrants",
        I: tSa,
        O: rSa,
        kind: c.Unary
      },
      updatePlacementGrants: {
        name: "UpdatePlacementGrants",
        I: sSa,
        O: oSa,
        kind: c.Unary
      },
      registerPrivateWorkerPool: {
        name: "RegisterPrivateWorkerPool",
        I: iSa,
        O: lSa,
        kind: c.Unary
      },
      deregisterPrivateWorkerPool: {
        name: "DeregisterPrivateWorkerPool",
        I: mSa,
        O: cSa,
        kind: c.Unary
      },
      adminListUserPrivateWorkers: {
        name: "AdminListUserPrivateWorkers",
        I: ERa,
        O: RRa,
        kind: c.Unary
      },
      adminKillBackgroundComposer: {
        name: "AdminKillBackgroundComposer",
        I: SRa,
        O: yRa,
        kind: c.Unary
      },
      adminSettleInteraction: {
        name: "AdminSettleInteraction",
        I: CRa,
        O: IRa,
        kind: c.Unary
      },
      adminUnparkFollowups: {
        name: "AdminUnparkFollowups",
        I: ARa,
        O: NRa,
        kind: c.Unary
      },
      adminListActiveBackgroundComposers: {
        name: "AdminListActiveBackgroundComposers",
        I: ORa,
        O: PRa,
        kind: c.Unary
      },
      adminKillAllActiveBackgroundComposers: {
        name: "AdminKillAllActiveBackgroundComposers",
        I: bRa,
        O: URa,
        kind: c.Unary
      },
      listPendingPrivateWorkerRequests: {
        name: "ListPendingPrivateWorkerRequests",
        I: wRa,
        O: LRa,
        kind: c.Unary
      },
      streamPendingPrivateWorkerRequests: {
        name: "StreamPendingPrivateWorkerRequests",
        I: xRa,
        O: BRa,
        kind: c.ServerStreaming
      },
      claimPendingPrivateWorkerRequest: {
        name: "ClaimPendingPrivateWorkerRequest",
        I: FRa,
        O: qRa,
        kind: c.Unary
      },
      releasePrivateWorkerClaim: {
        name: "ReleasePrivateWorkerClaim",
        I: HRa,
        O: VRa,
        kind: c.Unary
      },
      failPrivateWorkerClaim: {
        name: "FailPrivateWorkerClaim",
        I: WRa,
        O: KRa,
        kind: c.Unary
      },
      getPrivateWorkersSummary: {
        name: "GetPrivateWorkersSummary",
        I: uSa,
        O: pSa,
        kind: c.Unary
      },
      getPrivateWorker: {
        name: "GetPrivateWorker",
        I: kSa,
        O: vSa,
        kind: c.Unary
      },
      releasePrivateWorker: {
        name: "ReleasePrivateWorker",
        I: hSa,
        O: fSa,
        kind: c.Unary
      },
      batchRefreshPullRequestStatus: {
        name: "BatchRefreshPullRequestStatus",
        I: ESa,
        O: RSa,
        kind: c.Unary
      },
      listAgentStores: {
        name: "ListAgentStores",
        I: WX,
        O: $X,
        kind: c.Unary
      },
      listAgentStoreEntries: {
        name: "ListAgentStoreEntries",
        I: zX,
        O: YX,
        kind: c.Unary
      },
      readAgentStoreFile: {
        name: "ReadAgentStoreFile",
        I: jX,
        O: XX,
        kind: c.Unary
      },
      writeAgentStoreDocument: {
        name: "WriteAgentStoreDocument",
        I: ZX,
        O: eJ,
        kind: c.Unary
      },
      setAgentStoreDocumentVisibility: {
        name: "SetAgentStoreDocumentVisibility",
        I: JX,
        O: QX,
        kind: c.Unary
      },
      mintAgentStoreToken: {
        name: "MintAgentStoreToken",
        I: nJ,
        O: aJ,
        kind: c.Unary
      },
      writeCanvas: {
        name: "WriteCanvas",
        I: ASa,
        O: OSa,
        kind: c.Unary
      },
      readCanvas: {
        name: "ReadCanvas",
        I: PSa,
        O: USa,
        kind: c.Unary
      },
      listAgentStoreFiles: {
        name: "ListAgentStoreFiles",
        I: rJ,
        O: sJ,
        kind: c.Unary
      },
      listAgentStoreDirectory: {
        name: "ListAgentStoreDirectory",
        I: oJ,
        O: iJ,
        kind: c.Unary
      },
      checkAgentStoreVersions: {
        name: "CheckAgentStoreVersions",
        I: lJ,
        O: mJ,
        kind: c.Unary
      },
      presignAgentStoreReads: {
        name: "PresignAgentStoreReads",
        I: cJ,
        O: dJ,
        kind: c.Unary
      },
      presignAgentStoreWrites: {
        name: "PresignAgentStoreWrites",
        I: pJ,
        O: _J,
        kind: c.Unary
      },
      completeAgentStoreMultipartWrites: {
        name: "CompleteAgentStoreMultipartWrites",
        I: TJ,
        O: kJ,
        kind: c.Unary
      },
      abortAgentStoreMultipartWrites: {
        name: "AbortAgentStoreMultipartWrites",
        I: vJ,
        O: hJ,
        kind: c.Unary
      },
      presignPromptUpload: {
        name: "PresignPromptUpload",
        I: LSa,
        O: GSa,
        kind: c.Unary
      },
      completePromptUpload: {
        name: "CompletePromptUpload",
        I: BSa,
        O: FSa,
        kind: c.Unary
      },
      abortPromptUpload: {
        name: "AbortPromptUpload",
        I: qSa,
        O: HSa,
        kind: c.Unary
      },
      acquireAgentStoreFileLock: {
        name: "AcquireAgentStoreFileLock",
        I: fJ,
        O: EJ,
        kind: c.Unary
      },
      renewAgentStoreFileLock: {
        name: "RenewAgentStoreFileLock",
        I: RJ,
        O: SJ,
        kind: c.Unary
      },
      releaseAgentStoreFileLock: {
        name: "ReleaseAgentStoreFileLock",
        I: yJ,
        O: CJ,
        kind: c.Unary
      },
      getAgentStoreFileLock: {
        name: "GetAgentStoreFileLock",
        I: IJ,
        O: AJ,
        kind: c.Unary
      },
      deleteAgentStoreFiles: {
        name: "DeleteAgentStoreFiles",
        I: NJ,
        O: MJ,
        kind: c.Unary
      },
      rmdirAgentStore: {
        name: "RmdirAgentStore",
        I: OJ,
        O: PJ,
        kind: c.Unary
      },
      undeleteAgentStoreFiles: {
        name: "UndeleteAgentStoreFiles",
        I: bJ,
        O: DJ,
        kind: c.Unary
      },
      listAgentStoreTombstones: {
        name: "ListAgentStoreTombstones",
        I: UJ,
        O: wJ,
        kind: c.Unary
      },
      shareAgentStore: {
        name: "ShareAgentStore",
        I: LJ,
        O: GJ,
        kind: c.Unary
      },
      unshareAgentStore: {
        name: "UnshareAgentStore",
        I: xJ,
        O: BJ,
        kind: c.Unary
      },
      listSharedAgentStores: {
        name: "ListSharedAgentStores",
        I: FJ,
        O: qJ,
        kind: c.Unary
      },
      provisionSyntheticsServiceAccounts: {
        name: "ProvisionSyntheticsServiceAccounts",
        I: $Ea,
        O: YEa,
        kind: c.Unary
      },
      startCloudAgentLoadTest: {
        name: "StartCloudAgentLoadTest",
        I: XEa,
        O: JEa,
        kind: c.Unary
      },
      ensureModelRoutingLoadTestStarted: {
        name: "EnsureModelRoutingLoadTestStarted",
        I: QEa,
        O: ZEa,
        kind: c.Unary
      },
      cancelModelRoutingLoadTest: {
        name: "CancelModelRoutingLoadTest",
        I: eRa,
        O: nRa,
        kind: c.Unary
      },
      mintCustomerPrivatelinkProxyToken: {
        name: "MintCustomerPrivatelinkProxyToken",
        I: aRa,
        O: tRa,
        kind: c.Unary
      },
      listCustomerPrivatelinkAllowedHosts: {
        name: "ListCustomerPrivatelinkAllowedHosts",
        I: rRa,
        O: sRa,
        kind: c.Unary
      },
      adminListTeamNamedAgents: {
        name: "AdminListTeamNamedAgents",
        I: oRa,
        O: mRa,
        kind: c.Unary
      },
      adminDeleteNamedAgent: {
        name: "AdminDeleteNamedAgent",
        I: cRa,
        O: dRa,
        kind: c.Unary
      },
      listKeyrings: {
        name: "ListKeyrings",
        I: VSa,
        O: WSa,
        kind: c.Unary
      },
      getKeyring: {
        name: "GetKeyring",
        I: KSa,
        O: $Sa,
        kind: c.Unary
      },
      createKeyring: {
        name: "CreateKeyring",
        I: zSa,
        O: YSa,
        kind: c.Unary
      },
      createKeyringFromTeamSecrets: {
        name: "CreateKeyringFromTeamSecrets",
        I: jSa,
        O: XSa,
        kind: c.Unary
      },
      copyTeamSecretsToKeyring: {
        name: "CopyTeamSecretsToKeyring",
        I: JSa,
        O: QSa,
        kind: c.Unary
      },
      renameKeyring: {
        name: "RenameKeyring",
        I: ZSa,
        O: e1a,
        kind: c.Unary
      },
      deleteKeyring: {
        name: "DeleteKeyring",
        I: n1a,
        O: a1a,
        kind: c.Unary
      },
      listKeyringSecrets: {
        name: "ListKeyringSecrets",
        I: r1a,
        O: s1a,
        kind: c.Unary
      },
      createKeyringSecret: {
        name: "CreateKeyringSecret",
        I: o1a,
        O: i1a,
        kind: c.Unary
      },
      updateKeyringSecret: {
        name: "UpdateKeyringSecret",
        I: l1a,
        O: m1a,
        kind: c.Unary
      },
      revokeKeyringSecret: {
        name: "RevokeKeyringSecret",
        I: c1a,
        O: d1a,
        kind: c.Unary
      },
      listKeyringGrants: {
        name: "ListKeyringGrants",
        I: u1a,
        O: p1a,
        kind: c.Unary
      },
      grantKeyringPermissions: {
        name: "GrantKeyringPermissions",
        I: _1a,
        O: T1a,
        kind: c.Unary
      },
      updateKeyringPermissions: {
        name: "UpdateKeyringPermissions",
        I: g1a,
        O: k1a,
        kind: c.Unary
      },
      revokeKeyringPermissions: {
        name: "RevokeKeyringPermissions",
        I: v1a,
        O: h1a,
        kind: c.Unary
      }
    }
  }