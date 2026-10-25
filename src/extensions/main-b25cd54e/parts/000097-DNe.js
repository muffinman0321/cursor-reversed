DNe = {
      typeName: "aiserver.v1.BackgroundComposerService",
      methods: {
        listBackgroundComposers: {
          name: "ListBackgroundComposers",
          I: B_e,
          O: uke,
          kind: Ze.Unary
        },
        listPrBackgroundComposers: {
          name: "ListPrBackgroundComposers",
          I: Zpe,
          O: e_e,
          kind: Ze.Unary
        },
        pinBackgroundComposers: {
          name: "PinBackgroundComposers",
          I: Tke,
          O: pke,
          kind: Ze.Unary
        },
        unpinBackgroundComposers: {
          name: "UnpinBackgroundComposers",
          I: _ke,
          O: kke,
          kind: Ze.Unary
        },
        attachBackgroundComposer: {
          name: "AttachBackgroundComposer",
          I: Kke,
          O: Yke,
          kind: Ze.ServerStreaming
        },
        streamConversation: {
          name: "StreamConversation",
          I: jke,
          O: $ke,
          kind: Ze.ServerStreaming
        },
        getLatestAgentConversationState: {
          name: "GetLatestAgentConversationState",
          I: cue,
          O: pue,
          kind: Ze.Unary
        },
        getBlobForAgentKV: {
          name: "GetBlobForAgentKV",
          I: _ue,
          O: kue,
          kind: Ze.Unary
        },
        getConversationPage: {
          name: "GetConversationPage",
          I: uue,
          O: gue,
          kind: Ze.Unary
        },
        attachBackgroundComposerLogs: {
          name: "AttachBackgroundComposerLogs",
          I: qke,
          O: xke,
          kind: Ze.ServerStreaming
        },
        attachAgentStartupTrace: {
          name: "AttachAgentStartupTrace",
          I: NIe,
          O: fIe,
          kind: Ze.ServerStreaming
        },
        startBackgroundComposerFromSnapshot: {
          name: "StartBackgroundComposerFromSnapshot",
          I: Oke,
          O: bke,
          kind: Ze.Unary
        },
        startCloudOnboarding: {
          name: "StartCloudOnboarding",
          I: Uke,
          O: bke,
          kind: Ze.Unary
        },
        startChangeMonitorOnboarding: {
          name: "StartChangeMonitorOnboarding",
          I: Pke,
          O: bke,
          kind: Ze.Unary
        },
        ensureMainBot: {
          name: "EnsureMainBot",
          I: Dke,
          O: Lke,
          kind: Ze.Unary
        },
        startCloudOnboardingHeuristicEnvSetup: {
          name: "StartCloudOnboardingHeuristicEnvSetup",
          I: Gke,
          O: wke,
          kind: Ze.Unary
        },
        forkBackgroundComposer: {
          name: "ForkBackgroundComposer",
          I: Fke,
          O: Bke,
          kind: Ze.Unary
        },
        startSideChatBackgroundComposer: {
          name: "StartSideChatBackgroundComposer",
          I: Wpe,
          O: Hpe,
          kind: Ze.Unary
        },
        listBackgroundComposerChildren: {
          name: "ListBackgroundComposerChildren",
          I: Jpe,
          O: zpe,
          kind: Ze.Unary
        },
        makePRBackgroundComposer: {
          name: "MakePRBackgroundComposer",
          I: L_e,
          O: G_e,
          kind: Ze.Unary
        },
        openPRBackgroundComposer: {
          name: "OpenPRBackgroundComposer",
          I: w_e,
          O: F_e,
          kind: Ze.Unary
        },
        getBackgroundComposerStatus: {
          name: "GetBackgroundComposerStatus",
          I: Aue,
          O: Mue,
          kind: Ze.Unary
        },
        addAsyncFollowupBackgroundComposer: {
          name: "AddAsyncFollowupBackgroundComposer",
          I: Cue,
          O: bue,
          kind: Ze.Unary
        },
        injectBackgroundComposerContext: {
          name: "InjectBackgroundComposerContext",
          I: Uue,
          O: Pue,
          kind: Ze.Unary
        },
        submitInteractionResponseBackgroundComposer: {
          name: "SubmitInteractionResponseBackgroundComposer",
          I: Lue,
          O: Gue,
          kind: Ze.Unary
        },
        listPendingFollowups: {
          name: "ListPendingFollowups",
          I: Fue,
          O: que,
          kind: Ze.Unary
        },
        updatePendingFollowup: {
          name: "UpdatePendingFollowup",
          I: xue,
          O: Vue,
          kind: Ze.Unary
        },
        deletePendingFollowup: {
          name: "DeletePendingFollowup",
          I: Kue,
          O: Yue,
          kind: Ze.Unary
        },
        reorderPendingFollowup: {
          name: "ReorderPendingFollowup",
          I: jue,
          O: Wue,
          kind: Ze.Unary
        },
        submitPendingFollowupNow: {
          name: "SubmitPendingFollowupNow",
          I: Hue,
          O: Jue,
          kind: Ze.Unary
        },
        markFollowupEditing: {
          name: "MarkFollowupEditing",
          I: zue,
          O: Xue,
          kind: Ze.Unary
        },
        getCursorServerUrl: {
          name: "GetCursorServerUrl",
          I: C_e,
          O: b_e,
          kind: Ze.Unary
        },
        warmCursorServerDownload: {
          name: "WarmCursorServerDownload",
          I: P_e,
          O: D_e,
          kind: Ze.Unary
        },
        preWarmPod: {
          name: "PreWarmPod",
          I: upe,
          O: gpe,
          kind: Ze.Unary
        },
        wakeBackgroundComposer: {
          name: "WakeBackgroundComposer",
          I: Epe,
          O: vpe,
          kind: Ze.Unary
        },
        pauseBackgroundComposer: {
          name: "PauseBackgroundComposer",
          I: g_e,
          O: E_e,
          kind: Ze.Unary
        },
        cancelBackgroundComposerToolCall: {
          name: "CancelBackgroundComposerToolCall",
          I: v_e,
          O: y_e,
          kind: Ze.Unary
        },
        resumeBackgroundComposer: {
          name: "ResumeBackgroundComposer",
          I: A_e,
          O: M_e,
          kind: Ze.Unary
        },
        archiveBackgroundComposer: {
          name: "ArchiveBackgroundComposer",
          I: S_e,
          O: R_e,
          kind: Ze.Unary
        },
        archiveRepoBackgroundComposers: {
          name: "ArchiveRepoBackgroundComposers",
          I: I_e,
          O: f_e,
          kind: Ze.Unary
        },
        deleteBackgroundComposer: {
          name: "DeleteBackgroundComposer",
          I: O_e,
          O: h_e,
          kind: Ze.Unary
        },
        getBackgroundComposerInfo: {
          name: "GetBackgroundComposerInfo",
          I: sge,
          O: kge,
          kind: Ze.Unary
        },
        getBackgroundComposerEnvironmentVersion: {
          name: "GetBackgroundComposerEnvironmentVersion",
          I: ZEe,
          O: eve,
          kind: Ze.Unary
        },
        getEnvironmentHistory: {
          name: "GetEnvironmentHistory",
          I: tve,
          O: ive,
          kind: Ze.Unary
        },
        getBackgroundComposerTimings: {
          name: "GetBackgroundComposerTimings",
          I: oge,
          O: uge,
          kind: Ze.Unary
        },
        getBackgroundComposerRepositoryInfo: {
          name: "GetBackgroundComposerRepositoryInfo",
          I: gge,
          O: Ege,
          kind: Ze.Unary
        },
        getMachine: {
          name: "GetMachine",
          I: vge,
          O: fge,
          kind: Ze.Unary
        },
        listWorkspaceFiles: {
          name: "ListWorkspaceFiles",
          I: Oge,
          O: hge,
          kind: Ze.Unary
        },
        desktopLease: {
          name: "DesktopLease",
          I: Mge,
          O: Cge,
          kind: Ze.Unary
        },
        getMachineResourceUsage: {
          name: "GetMachineResourceUsage",
          I: Age,
          O: PNe,
          kind: Ze.Unary
        },
        listDetailedBackgroundComposers: {
          name: "ListDetailedBackgroundComposers",
          I: a_e,
          O: n_e,
          kind: Ze.Unary
        },
        listCloudAgentRunsForDashboard: {
          name: "ListCloudAgentRunsForDashboard",
          I: t_e,
          O: m_e,
          kind: Ze.Unary
        },
        aggregateCloudAgentRunsForDashboard: {
          name: "AggregateCloudAgentRunsForDashboard",
          I: l_e,
          O: c_e,
          kind: Ze.Unary
        },
        getCloudAgentRunForDashboard: {
          name: "GetCloudAgentRunForDashboard",
          I: T_e,
          O: p_e,
          kind: Ze.Unary
        },
        listCloudAgentRunEventsForDashboard: {
          name: "ListCloudAgentRunEventsForDashboard",
          I: k_e,
          O: u_e,
          kind: Ze.Unary
        },
        listNamedAgents: {
          name: "ListNamedAgents",
          I: H_e,
          O: J_e,
          kind: Ze.Unary
        },
        listNamedAgentSessions: {
          name: "ListNamedAgentSessions",
          I: z_e,
          O: X_e,
          kind: Ze.Unary
        },
        listEventSubscriptions: {
          name: "ListEventSubscriptions",
          I: Q_e,
          O: Z_e,
          kind: Ze.Unary
        },
        closeEventSubscription: {
          name: "CloseEventSubscription",
          I: eke,
          O: ake,
          kind: Ze.Unary
        },
        getGithubAccessTokenForRepos: {
          name: "GetGithubAccessTokenForRepos",
          I: bge,
          O: Uge,
          kind: Ze.Unary
        },
        makeGithubRequest: {
          name: "MakeGithubRequest",
          I: Dge,
          O: Lge,
          kind: Ze.Unary
        },
        getBackgroundComposerDiffDetails: {
          name: "GetBackgroundComposerDiffDetails",
          I: Vpe,
          O: Ype,
          kind: Ze.Unary
        },
        getOptimizedDiffDetails: {
          name: "GetOptimizedDiffDetails",
          I: Ice,
          O: Nce,
          kind: Ze.Unary
        },
        getBackgroundComposerChangesHash: {
          name: "GetBackgroundComposerChangesHash",
          I: qpe,
          O: xpe,
          kind: Ze.Unary
        },
        getBackgroundComposerPullRequest: {
          name: "GetBackgroundComposerPullRequest",
          I: Fge,
          O: Bge,
          kind: Ze.Unary
        },
        refreshGithubAccessTokenInBackgroundComposer: {
          name: "RefreshGithubAccessTokenInBackgroundComposer",
          I: Tpe,
          O: ppe,
          kind: Ze.Unary
        },
        createBackgroundComposerPod: {
          name: "CreateBackgroundComposerPod",
          I: _pe,
          O: kpe,
          kind: Ze.Unary
        },
        attachBackgroundComposerPod: {
          name: "AttachBackgroundComposerPod",
          I: ype,
          O: Spe,
          kind: Ze.ServerStreaming
        },
        createBackgroundComposerPodSnapshot: {
          name: "CreateBackgroundComposerPodSnapshot",
          I: Ipe,
          O: Npe,
          kind: Ze.Unary
        },
        changeBackgroundComposerSnapshotVisibility: {
          name: "ChangeBackgroundComposerSnapshotVisibility",
          I: fpe,
          O: hpe,
          kind: Ze.Unary
        },
        getBackgroundComposerSnapshotInfo: {
          name: "GetBackgroundComposerSnapshotInfo",
          I: Ape,
          O: Mpe,
          kind: Ze.Unary
        },
        listBackgroundComposerSnapshotsByBcId: {
          name: "ListBackgroundComposerSnapshotsByBcId",
          I: Cpe,
          O: Upe,
          kind: Ze.Unary
        },
        listBackgroundComposerSnapshotStatusesByBcIds: {
          name: "ListBackgroundComposerSnapshotStatusesByBcIds",
          I: Ppe,
          O: Lpe,
          kind: Ze.Unary
        },
        getBackgroundComposerSnapshotState: {
          name: "GetBackgroundComposerSnapshotState",
          I: Gpe,
          O: wpe,
          kind: Ze.Unary
        },
        watchBackgroundComposerSnapshotState: {
          name: "WatchBackgroundComposerSnapshotState",
          I: Fpe,
          O: Bpe,
          kind: Ze.ServerStreaming
        },
        getBackgroundComposerConversation: {
          name: "GetBackgroundComposerConversation",
          I: Gge,
          O: wge,
          kind: Ze.Unary
        },
        renameBackgroundComposer: {
          name: "RenameBackgroundComposer",
          I: Ace,
          O: Mce,
          kind: Ze.Unary
        },
        saveCloudAgentVoiceCall: {
          name: "SaveCloudAgentVoiceCall",
          I: hNe,
          O: ANe,
          kind: Ze.Unary
        },
        updateProjectAppearance: {
          name: "UpdateProjectAppearance",
          I: Uce,
          O: Pce,
          kind: Ze.Unary
        },
        seedStagedProjects: {
          name: "SeedStagedProjects",
          I: Bce,
          O: qce,
          kind: Ze.Unary
        },
        listStagedProjects: {
          name: "ListStagedProjects",
          I: Vce,
          O: Kce,
          kind: Ze.Unary
        },
        dismissStagedProject: {
          name: "DismissStagedProject",
          I: Yce,
          O: jce,
          kind: Ze.Unary
        },
        previewStagedProjects: {
          name: "PreviewStagedProjects",
          I: Wce,
          O: sTe,
          kind: Ze.Unary
        },
        deleteStagedProjects: {
          name: "DeleteStagedProjects",
          I: Hce,
          O: Jce,
          kind: Ze.Unary
        },
        publishBackgroundComposerTempRepo: {
          name: "PublishBackgroundComposerTempRepo",
          I: rTe,
          O: iTe,
          kind: Ze.Unary
        },
        reparentBackgroundComposer: {
          name: "ReparentBackgroundComposer",
          I: mTe,
          O: lTe,
          kind: Ze.Unary
        },
        setWorkerManager: {
          name: "SetWorkerManager",
          I: dTe,
          O: cTe,
          kind: Ze.Unary
        },
        createProjectWorker: {
          name: "CreateProjectWorker",
          I: TTe,
          O: pTe,
          kind: Ze.Unary
        },
        joinProject: {
          name: "JoinProject",
          I: _Te,
          O: kTe,
          kind: Ze.Unary
        },
        listProjectSessions: {
          name: "ListProjectSessions",
          I: uTe,
          O: vTe,
          kind: Ze.Unary
        },
        inviteToProject: {
          name: "InviteToProject",
          I: yTe,
          O: STe,
          kind: Ze.Unary
        },
        listMyProjectInvites: {
          name: "ListMyProjectInvites",
          I: RTe,
          O: NTe,
          kind: Ze.Unary
        },
        declineProjectInvite: {
          name: "DeclineProjectInvite",
          I: fTe,
          O: OTe,
          kind: Ze.Unary
        },
        removeFromProject: {
          name: "RemoveFromProject",
          I: hTe,
          O: ATe,
          kind: Ze.Unary
        },
        getProjectTrackedTasks: {
          name: "GetProjectTrackedTasks",
          I: MTe,
          O: CTe,
          kind: Ze.Unary
        },
        mutateProjectTrackedTasks: {
          name: "MutateProjectTrackedTasks",
          I: xTe,
          O: KTe,
          kind: Ze.Unary
        },
        clearWorkerManager: {
          name: "ClearWorkerManager",
          I: YTe,
          O: jTe,
          kind: Ze.Unary
        },
        listWorkersForManager: {
          name: "ListWorkersForManager",
          I: WTe,
          O: JTe,
          kind: Ze.Unary
        },
        listProjectSubtrees: {
          name: "ListProjectSubtrees",
          I: zTe,
          O: ZTe,
          kind: Ze.Unary
        },
        streamBackgroundComposerUpdates: {
          name: "StreamBackgroundComposerUpdates",
          I: rpe,
          O: tpe,
          kind: Ze.ServerStreaming
        },
        updateBackgroundComposerExperimentalModelOptOut: {
          name: "UpdateBackgroundComposerExperimentalModelOptOut",
          I: dpe,
          O: cpe,
          kind: Ze.Unary
        },
        commitBackgroundComposer: {
          name: "CommitBackgroundComposer",
          I: qge,
          O: xge,
          kind: Ze.Unary
        },
        setPersonalEnvironmentJson: {
          name: "SetPersonalEnvironmentJson",
          I: Yge,
          O: jge,
          kind: Ze.Unary
        },
        getPersonalEnvironmentJson: {
          name: "GetPersonalEnvironmentJson",
          I: Wge,
          O: Hge,
          kind: Ze.Unary
        },
        getEnvironmentJsonCandidates: {
          name: "GetEnvironmentJsonCandidates",
          I: Jge,
          O: zge,
          kind: Ze.Unary
        },
        listPersonalEnvironments: {
          name: "ListPersonalEnvironments",
          I: Xge,
          O: Qge,
          kind: Ze.Unary
        },
        deletePersonalEnvironmentJson: {
          name: "DeletePersonalEnvironmentJson",
          I: Zge,
          O: eEe,
          kind: Ze.Unary
        },
        publishEnvironment: {
          name: "PublishEnvironment",
          I: aEe,
          O: nEe,
          kind: Ze.Unary
        },
        publishPersonalEnvironment: {
          name: "PublishPersonalEnvironment",
          I: sEe,
          O: oEe,
          kind: Ze.Unary
        },
        listTeamEnvironments: {
          name: "ListTeamEnvironments",
          I: rEe,
          O: iEe,
          kind: Ze.Unary
        },
        deleteTeamEnvironment: {
          name: "DeleteTeamEnvironment",
          I: mve,
          O: lve,
          kind: Ze.Unary
        },
        setTeamEnvironmentJson: {
          name: "SetTeamEnvironmentJson",
          I: Tve,
          O: pve,
          kind: Ze.Unary
        },
        restoreEnvironmentVersion: {
          name: "RestoreEnvironmentVersion",
          I: dve,
          O: cve,
          kind: Ze.Unary
        },
        listEnvironments: {
          name: "ListEnvironments",
          I: mEe,
          O: dEe,
          kind: Ze.Unary
        },
        getEnvironment: {
          name: "GetEnvironment",
          I: cEe,
          O: TEe,
          kind: Ze.Unary
        },
        renameEnvironment: {
          name: "RenameEnvironment",
          I: pEe,
          O: _Ee,
          kind: Ze.Unary
        },
        migrateEnvironmentToOrigin: {
          name: "MigrateEnvironmentToOrigin",
          I: kEe,
          O: uEe,
          kind: Ze.Unary
        },
        duplicateEnvironment: {
          name: "DuplicateEnvironment",
          I: gEe,
          O: EEe,
          kind: Ze.Unary
        },
        listEnvironmentBuilds: {
          name: "ListEnvironmentBuilds",
          I: REe,
          O: IEe,
          kind: Ze.Unary
        },
        getEnvironmentActiveBuild: {
          name: "GetEnvironmentActiveBuild",
          I: NEe,
          O: fEe,
          kind: Ze.Unary
        },
        getEnvironmentPersistentRecurringBuildFailures: {
          name: "GetEnvironmentPersistentRecurringBuildFailures",
          I: OEe,
          O: hEe,
          kind: Ze.Unary
        },
        getEnvironmentBuild: {
          name: "GetEnvironmentBuild",
          I: MEe,
          O: CEe,
          kind: Ze.Unary
        },
        getEnvironmentBuildConfig: {
          name: "GetEnvironmentBuildConfig",
          I: bEe,
          O: UEe,
          kind: Ze.Unary
        },
        updateEnvironmentBuild: {
          name: "UpdateEnvironmentBuild",
          I: PEe,
          O: DEe,
          kind: Ze.Unary
        },
        triggerEnvironmentBuild: {
          name: "TriggerEnvironmentBuild",
          I: LEe,
          O: GEe,
          kind: Ze.Unary
        },
        attachEnvironmentBuildLog: {
          name: "AttachEnvironmentBuildLog",
          I: wEe,
          O: FEe,
          kind: Ze.ServerStreaming
        },
        cancelEnvironmentBuild: {
          name: "CancelEnvironmentBuild",
          I: BEe,
          O: qEe,
          kind: Ze.Unary
        },
        getEnvironmentBuildSettings: {
          name: "GetEnvironmentBuildSettings",
          I: VEe,
          O: KEe,
          kind: Ze.Unary
        },
        updateEnvironmentBuildSettings: {
          name: "UpdateEnvironmentBuildSettings",
          I: YEe,
          O: jEe,
          kind: Ze.Unary
        },
        resolveOrCreateMultiRepoEnvironment: {
          name: "ResolveOrCreateMultiRepoEnvironment",
          I: WEe,
          O: HEe,
          kind: Ze.Unary
        },
        resolveOrCreateDraftEnvironment: {
          name: "ResolveOrCreateDraftEnvironment",
          I: JEe,
          O: zEe,
          kind: Ze.Unary
        },
        snapshotAndSaveEnvironment: {
          name: "SnapshotAndSaveEnvironment",
          I: _ve,
          O: gve,
          kind: Ze.Unary
        },
        listReposWithLocalEnvironment: {
          name: "ListReposWithLocalEnvironment",
          I: Eve,
          O: yve,
          kind: Ze.Unary
        },
        markBackgroundComposerRead: {
          name: "MarkBackgroundComposerRead",
          I: Sve,
          O: Rve,
          kind: Ze.Unary
        },
        markBackgroundComposerUnread: {
          name: "MarkBackgroundComposerUnread",
          I: Ive,
          O: Nve,
          kind: Ze.Unary
        },
        advanceBackgroundComposerReadCursor: {
          name: "AdvanceBackgroundComposerReadCursor",
          I: fve,
          O: Ove,
          kind: Ze.Unary
        },
        notifyBackgroundComposerShown: {
          name: "NotifyBackgroundComposerShown",
          I: Oce,
          O: hce,
          kind: Ze.Unary
        },
        fetchBackgroundComposer: {
          name: "FetchBackgroundComposer",
          I: hve,
          O: Ave,
          kind: Ze.Unary
        },
        getTurnSummaryBackgroundComposer: {
          name: "GetTurnSummaryBackgroundComposer",
          I: Mve,
          O: Cve,
          kind: Ze.Unary
        },
        getBackgroundComposerName: {
          name: "GetBackgroundComposerName",
          I: bve,
          O: Uve,
          kind: Ze.Unary
        },
        getBackgroundComposerPrompt: {
          name: "GetBackgroundComposerPrompt",
          I: Pve,
          O: Dve,
          kind: Ze.Unary
        },
        readBinaryFile: {
          name: "ReadBinaryFile",
          I: Vve,
          O: Kve,
          kind: Ze.Unary
        },
        listBackgroundComposerArtifacts: {
          name: "ListBackgroundComposerArtifacts",
          I: Lve,
          O: wve,
          kind: Ze.Unary
        },
        getBackgroundComposerArtifact: {
          name: "GetBackgroundComposerArtifact",
          I: Fve,
          O: Bve,
          kind: Ze.Unary
        },
        getBackgroundComposerArtifactBytes: {
          name: "GetBackgroundComposerArtifactBytes",
          I: qve,
          O: xve,
          kind: Ze.Unary
        },
        streamBackgroundComposerArtifact: {
          name: "StreamBackgroundComposerArtifact",
          I: Yve,
          O: jve,
          kind: Ze.ServerStreaming
        },
        listSharedBackgroundComposerArtifacts: {
          name: "ListSharedBackgroundComposerArtifacts",
          I: Hve,
          O: Jve,
          kind: Ze.Unary
        },
        shareBackgroundComposerArtifact: {
          name: "ShareBackgroundComposerArtifact",
          I: zve,
          O: Xve,
          kind: Ze.Unary
        },
        unshareBackgroundComposerArtifact: {
          name: "UnshareBackgroundComposerArtifact",
          I: $ve,
          O: Qve,
          kind: Ze.Unary
        },
        getPublicBackgroundComposerArtifact: {
          name: "GetPublicBackgroundComposerArtifact",
          I: Zve,
          O: eye,
          kind: Ze.Unary
        },
        updateBackgroundComposerUserSettings: {
          name: "UpdateBackgroundComposerUserSettings",
          I: iye,
          O: mye,
          kind: Ze.Unary
        },
        getBackgroundComposerUserSettings: {
          name: "GetBackgroundComposerUserSettings",
          I: lye,
          O: dye,
          kind: Ze.Unary
        },
        updateBackgroundComposerEnvironment: {
          name: "UpdateBackgroundComposerEnvironment",
          I: Sce,
          O: Rce,
          kind: Ze.Unary
        },
        getRepositoryBranches: {
          name: "GetRepositoryBranches",
          I: cye,
          O: Tye,
          kind: Ze.Unary
        },
        getRepositoryDefaultBranch: {
          name: "GetRepositoryDefaultBranch",
          I: _ye,
          O: kye,
          kind: Ze.Unary
        },
        getPullRequestMergeStatus: {
          name: "GetPullRequestMergeStatus",
          I: uye,
          O: gye,
          kind: Ze.Unary
        },
        getDetailedPullRequestStatus: {
          name: "GetDetailedPullRequestStatus",
          I: Eye,
          O: Sye,
          kind: Ze.Unary
        },
        checkPullRequestMergeability: {
          name: "CheckPullRequestMergeability",
          I: Nye,
          O: fye,
          kind: Ze.Unary
        },
        getPullRequestDiscussions: {
          name: "GetPullRequestDiscussions",
          I: bye,
          O: Uye,
          kind: Ze.Unary
        },
        getPullRequestCommits: {
          name: "GetPullRequestCommits",
          I: Pye,
          O: Dye,
          kind: Ze.Unary
        },
        getPullRequestTimelineEvents: {
          name: "GetPullRequestTimelineEvents",
          I: Lye,
          O: Gye,
          kind: Ze.Unary
        },
        replyToReviewThread: {
          name: "ReplyToReviewThread",
          I: Bye,
          O: qye,
          kind: Ze.Unary
        },
        resolveReviewThread: {
          name: "ResolveReviewThread",
          I: xye,
          O: Vye,
          kind: Ze.Unary
        },
        unresolveReviewThread: {
          name: "UnresolveReviewThread",
          I: Kye,
          O: Yye,
          kind: Ze.Unary
        },
        deletePullRequestReviewComment: {
          name: "DeletePullRequestReviewComment",
          I: jye,
          O: Wye,
          kind: Ze.Unary
        },
        addPullRequestReviewComment: {
          name: "AddPullRequestReviewComment",
          I: Hye,
          O: Jye,
          kind: Ze.Unary
        },
        mergePullRequest: {
          name: "MergePullRequest",
          I: zye,
          O: Xye,
          kind: Ze.Unary
        },
        enablePullRequestAutoMerge: {
          name: "EnablePullRequestAutoMerge",
          I: $ye,
          O: Qye,
          kind: Ze.Unary
        },
        disablePullRequestAutoMerge: {
          name: "DisablePullRequestAutoMerge",
          I: Zye,
          O: eSe,
          kind: Ze.Unary
        },
        convertPullRequestFromDraft: {
          name: "ConvertPullRequestFromDraft",
          I: ESe,
          O: vSe,
          kind: Ze.Unary
        },
        updatePullRequestBranch: {
          name: "UpdatePullRequestBranch",
          I: ySe,
          O: SSe,
          kind: Ze.Unary
        },
        registerPushNotificationToken: {
          name: "RegisterPushNotificationToken",
          I: nSe,
          O: sSe,
          kind: Ze.Unary
        },
        deletePushNotificationToken: {
          name: "DeletePushNotificationToken",
          I: oSe,
          O: rSe,
          kind: Ze.Unary
        },
        resolveOriginAgentApproval: {
          name: "ResolveOriginAgentApproval",
          I: tSe,
          O: iSe,
          kind: Ze.Unary
        },
        getOriginAgentApproval: {
          name: "GetOriginAgentApproval",
          I: mSe,
          O: lSe,
          kind: Ze.Unary
        },
        syncLiveActivity: {
          name: "SyncLiveActivity",
          I: TSe,
          O: pSe,
          kind: Ze.Unary
        },
        deleteLiveActivity: {
          name: "DeleteLiveActivity",
          I: _Se,
          O: kSe,
          kind: Ze.Unary
        },
        verifyBackgroundComposerAccess: {
          name: "VerifyBackgroundComposerAccess",
          I: uSe,
          O: gSe,
          kind: Ze.Unary
        },
        startSlackStreamingForFollowup: {
          name: "StartSlackStreamingForFollowup",
          I: $ue,
          O: Que,
          kind: Ze.Unary
        },
        startGithubStreamingForFollowup: {
          name: "StartGithubStreamingForFollowup",
          I: Zue,
          O: ege,
          kind: Ze.Unary
        },
        startLinearStreamingForFollowup: {
          name: "StartLinearStreamingForFollowup",
          I: age,
          O: nge,
          kind: Ze.Unary
        },
        getGithubInstallations: {
          name: "GetGithubInstallations",
          I: M0,
          O: V0,
          kind: Ze.Unary
        },
        fetchAllInstallationRepos: {
          name: "FetchAllInstallationRepos",
          I: I9,
          O: N9,
          kind: Ze.Unary
        },
        getBackgroundComposerVmUsage: {
          name: "GetBackgroundComposerVmUsage",
          I: PSe,
          O: DSe,
          kind: Ze.Unary
        },
        getCloudAgentDebugDetails: {
          name: "GetCloudAgentDebugDetails",
          I: GSe,
          O: xSe,
          kind: Ze.Unary
        },
        getCloudAgentMemoryDbLogs: {
          name: "GetCloudAgentMemoryDbLogs",
          I: mRe,
          O: lRe,
          kind: Ze.Unary
        },
        createAgentShare: {
          name: "CreateAgentShare",
          I: cRe,
          O: TRe,
          kind: Ze.Unary
        },
        getAgentSharePreview: {
          name: "GetAgentSharePreview",
          I: pRe,
          O: _Re,
          kind: Ze.Unary
        },
        listPrivateWorkers: {
          name: "ListPrivateWorkers",
          I: kRe,
          O: uRe,
          kind: Ze.Unary
        },
        listPrivateWorkerPools: {
          name: "ListPrivateWorkerPools",
          I: JRe,
          O: zRe,
          kind: Ze.Unary
        },
        listPlacementGrants: {
          name: "ListPlacementGrants",
          I: oIe,
          O: rIe,
          kind: Ze.Unary
        },
        updatePlacementGrants: {
          name: "UpdatePlacementGrants",
          I: tIe,
          O: iIe,
          kind: Ze.Unary
        },
        registerPrivateWorkerPool: {
          name: "RegisterPrivateWorkerPool",
          I: mIe,
          O: lIe,
          kind: Ze.Unary
        },
        deregisterPrivateWorkerPool: {
          name: "DeregisterPrivateWorkerPool",
          I: dIe,
          O: cIe,
          kind: Ze.Unary
        },
        adminListUserPrivateWorkers: {
          name: "AdminListUserPrivateWorkers",
          I: gRe,
          O: ERe,
          kind: Ze.Unary
        },
        adminKillBackgroundComposer: {
          name: "AdminKillBackgroundComposer",
          I: vRe,
          O: yRe,
          kind: Ze.Unary
        },
        adminSettleInteraction: {
          name: "AdminSettleInteraction",
          I: SRe,
          O: RRe,
          kind: Ze.Unary
        },
        adminUnparkFollowups: {
          name: "AdminUnparkFollowups",
          I: IRe,
          O: NRe,
          kind: Ze.Unary
        },
        adminListActiveBackgroundComposers: {
          name: "AdminListActiveBackgroundComposers",
          I: ORe,
          O: hRe,
          kind: Ze.Unary
        },
        adminKillAllActiveBackgroundComposers: {
          name: "AdminKillAllActiveBackgroundComposers",
          I: ARe,
          O: CRe,
          kind: Ze.Unary
        },
        listPendingPrivateWorkerRequests: {
          name: "ListPendingPrivateWorkerRequests",
          I: bRe,
          O: URe,
          kind: Ze.Unary
        },
        streamPendingPrivateWorkerRequests: {
          name: "StreamPendingPrivateWorkerRequests",
          I: LRe,
          O: GRe,
          kind: Ze.ServerStreaming
        },
        claimPendingPrivateWorkerRequest: {
          name: "ClaimPendingPrivateWorkerRequest",
          I: wRe,
          O: FRe,
          kind: Ze.Unary
        },
        releasePrivateWorkerClaim: {
          name: "ReleasePrivateWorkerClaim",
          I: BRe,
          O: qRe,
          kind: Ze.Unary
        },
        failPrivateWorkerClaim: {
          name: "FailPrivateWorkerClaim",
          I: xRe,
          O: VRe,
          kind: Ze.Unary
        },
        getPrivateWorkersSummary: {
          name: "GetPrivateWorkersSummary",
          I: pIe,
          O: _Ie,
          kind: Ze.Unary
        },
        getPrivateWorker: {
          name: "GetPrivateWorker",
          I: EIe,
          O: vIe,
          kind: Ze.Unary
        },
        releasePrivateWorker: {
          name: "ReleasePrivateWorker",
          I: yIe,
          O: SIe,
          kind: Ze.Unary
        },
        batchRefreshPullRequestStatus: {
          name: "BatchRefreshPullRequestStatus",
          I: RIe,
          O: IIe,
          kind: Ze.Unary
        },
        listAgentStores: {
          name: "ListAgentStores",
          I: Qh,
          O: nA,
          kind: Ze.Unary
        },
        listAgentStoreEntries: {
          name: "ListAgentStoreEntries",
          I: sA,
          O: rA,
          kind: Ze.Unary
        },
        readAgentStoreFile: {
          name: "ReadAgentStoreFile",
          I: tA,
          O: iA,
          kind: Ze.Unary
        },
        writeAgentStoreDocument: {
          name: "WriteAgentStoreDocument",
          I: cA,
          O: TA,
          kind: Ze.Unary
        },
        setAgentStoreDocumentVisibility: {
          name: "SetAgentStoreDocumentVisibility",
          I: lA,
          O: dA,
          kind: Ze.Unary
        },
        mintAgentStoreToken: {
          name: "MintAgentStoreToken",
          I: pA,
          O: _A,
          kind: Ze.Unary
        },
        writeCanvas: {
          name: "WriteCanvas",
          I: MIe,
          O: UIe,
          kind: Ze.Unary
        },
        readCanvas: {
          name: "ReadCanvas",
          I: PIe,
          O: GIe,
          kind: Ze.Unary
        },
        listAgentStoreFiles: {
          name: "ListAgentStoreFiles",
          I: uA,
          O: gA,
          kind: Ze.Unary
        },
        listAgentStoreDirectory: {
          name: "ListAgentStoreDirectory",
          I: vA,
          O: yA,
          kind: Ze.Unary
        },
        checkAgentStoreVersions: {
          name: "CheckAgentStoreVersions",
          I: SA,
          O: IA,
          kind: Ze.Unary
        },
        presignAgentStoreReads: {
          name: "PresignAgentStoreReads",
          I: hA,
          O: AA,
          kind: Ze.Unary
        },
        presignAgentStoreWrites: {
          name: "PresignAgentStoreWrites",
          I: wA,
          O: FA,
          kind: Ze.Unary
        },
        completeAgentStoreMultipartWrites: {
          name: "CompleteAgentStoreMultipartWrites",
          I: xA,
          O: jA,
          kind: Ze.Unary
        },
        abortAgentStoreMultipartWrites: {
          name: "AbortAgentStoreMultipartWrites",
          I: HA,
          O: XA,
          kind: Ze.Unary
        },
        presignPromptUpload: {
          name: "PresignPromptUpload",
          I: FIe,
          O: BIe,
          kind: Ze.Unary
        },
        completePromptUpload: {
          name: "CompletePromptUpload",
          I: xIe,
          O: VIe,
          kind: Ze.Unary
        },
        abortPromptUpload: {
          name: "AbortPromptUpload",
          I: KIe,
          O: YIe,
          kind: Ze.Unary
        },
        acquireAgentStoreFileLock: {
          name: "AcquireAgentStoreFileLock",
          I: QA,
          O: ZA,
          kind: Ze.Unary
        },
        renewAgentStoreFileLock: {
          name: "RenewAgentStoreFileLock",
          I: eM,
          O: aM,
          kind: Ze.Unary
        },
        releaseAgentStoreFileLock: {
          name: "ReleaseAgentStoreFileLock",
          I: nM,
          O: sM,
          kind: Ze.Unary
        },
        getAgentStoreFileLock: {
          name: "GetAgentStoreFileLock",
          I: oM,
          O: rM,
          kind: Ze.Unary
        },
        deleteAgentStoreFiles: {
          name: "DeleteAgentStoreFiles",
          I: mM,
          O: lM,
          kind: Ze.Unary
        },
        rmdirAgentStore: {
          name: "RmdirAgentStore",
          I: dM,
          O: cM,
          kind: Ze.Unary
        },
        undeleteAgentStoreFiles: {
          name: "UndeleteAgentStoreFiles",
          I: _M,
          O: kM,
          kind: Ze.Unary
        },
        listAgentStoreTombstones: {
          name: "ListAgentStoreTombstones",
          I: uM,
          O: gM,
          kind: Ze.Unary
        },
        shareAgentStore: {
          name: "ShareAgentStore",
          I: vM,
          O: yM,
          kind: Ze.Unary
        },
        unshareAgentStore: {
          name: "UnshareAgentStore",
          I: SM,
          O: RM,
          kind: Ze.Unary
        },
        listSharedAgentStores: {
          name: "ListSharedAgentStores",
          I: IM,
          O: fM,
          kind: Ze.Unary
        },
        provisionSyntheticsServiceAccounts: {
          name: "ProvisionSyntheticsServiceAccounts",
          I: VSe,
          O: YSe,
          kind: Ze.Unary
        },
        startCloudAgentLoadTest: {
          name: "StartCloudAgentLoadTest",
          I: WSe,
          O: HSe,
          kind: Ze.Unary
        },
        ensureModelRoutingLoadTestStarted: {
          name: "EnsureModelRoutingLoadTestStarted",
          I: JSe,
          O: zSe,
          kind: Ze.Unary
        },
        cancelModelRoutingLoadTest: {
          name: "CancelModelRoutingLoadTest",
          I: XSe,
          O: $Se,
          kind: Ze.Unary
        },
        mintCustomerPrivatelinkProxyToken: {
          name: "MintCustomerPrivatelinkProxyToken",
          I: QSe,
          O: ZSe,
          kind: Ze.Unary
        },
        listCustomerPrivatelinkAllowedHosts: {
          name: "ListCustomerPrivatelinkAllowedHosts",
          I: eRe,
          O: aRe,
          kind: Ze.Unary
        },
        adminListTeamNamedAgents: {
          name: "AdminListTeamNamedAgents",
          I: nRe,
          O: rRe,
          kind: Ze.Unary
        },
        adminDeleteNamedAgent: {
          name: "AdminDeleteNamedAgent",
          I: tRe,
          O: iRe,
          kind: Ze.Unary
        },
        listKeyrings: {
          name: "ListKeyrings",
          I: WIe,
          O: HIe,
          kind: Ze.Unary
        },
        getKeyring: {
          name: "GetKeyring",
          I: JIe,
          O: zIe,
          kind: Ze.Unary
        },
        createKeyring: {
          name: "CreateKeyring",
          I: XIe,
          O: $Ie,
          kind: Ze.Unary
        },
        createKeyringFromTeamSecrets: {
          name: "CreateKeyringFromTeamSecrets",
          I: QIe,
          O: ZIe,
          kind: Ze.Unary
        },
        copyTeamSecretsToKeyring: {
          name: "CopyTeamSecretsToKeyring",
          I: eNe,
          O: aNe,
          kind: Ze.Unary
        },
        renameKeyring: {
          name: "RenameKeyring",
          I: nNe,
          O: sNe,
          kind: Ze.Unary
        },
        deleteKeyring: {
          name: "DeleteKeyring",
          I: oNe,
          O: rNe,
          kind: Ze.Unary
        },
        listKeyringSecrets: {
          name: "ListKeyringSecrets",
          I: iNe,
          O: mNe,
          kind: Ze.Unary
        },
        createKeyringSecret: {
          name: "CreateKeyringSecret",
          I: lNe,
          O: dNe,
          kind: Ze.Unary
        },
        updateKeyringSecret: {
          name: "UpdateKeyringSecret",
          I: cNe,
          O: TNe,
          kind: Ze.Unary
        },
        revokeKeyringSecret: {
          name: "RevokeKeyringSecret",
          I: pNe,
          O: _Ne,
          kind: Ze.Unary
        },
        listKeyringGrants: {
          name: "ListKeyringGrants",
          I: uNe,
          O: gNe,
          kind: Ze.Unary
        },
        grantKeyringPermissions: {
          name: "GrantKeyringPermissions",
          I: ENe,
          O: vNe,
          kind: Ze.Unary
        },
        updateKeyringPermissions: {
          name: "UpdateKeyringPermissions",
          I: yNe,
          O: SNe,
          kind: Ze.Unary
        },
        revokeKeyringPermissions: {
          name: "RevokeKeyringPermissions",
          I: RNe,
          O: INe,
          kind: Ze.Unary
        }
      }
    }