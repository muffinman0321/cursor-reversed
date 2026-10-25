const iJ = $e.makeEnum("agent.v1.ResourceScope", [{
      no: 0,
      name: "RESOURCE_SCOPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESOURCE_SCOPE_POD_VM",
      localName: "POD_VM"
    }, {
      no: 2,
      name: "RESOURCE_SCOPE_CONTAINER",
      localName: "CONTAINER"
    }, {
      no: 3,
      name: "RESOURCE_SCOPE_HOST",
      localName: "HOST"
    }]),
    mJ = $e.makeEnum("agent.v1.ResourcePressure", [{
      no: 0,
      name: "RESOURCE_PRESSURE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESOURCE_PRESSURE_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "RESOURCE_PRESSURE_HIGH",
      localName: "HIGH"
    }]),
    lJ = $e.makeMessageType("agent.v1.ResourceLimits", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(iJ)
    }, {
      no: 2,
      name: "memory_limit_bytes",
      kind: "scalar",
      T: 4
    }, {
      no: 3,
      name: "cpu_limit_mcores",
      kind: "scalar",
      T: 13
    }, {
      no: 4,
      name: "disk_limit_bytes",
      kind: "scalar",
      T: 4
    }, {
      no: 5,
      name: "workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "display_label",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    dJ = $e.makeMessageType("agent.v1.ResourceSample", () => [{
      no: 1,
      name: "sampled_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "memory_used_bytes",
      kind: "scalar",
      T: 4
    }, {
      no: 3,
      name: "memory_available_bytes",
      kind: "scalar",
      T: 4
    }, {
      no: 4,
      name: "cpu_used_mcores",
      kind: "scalar",
      T: 13
    }, {
      no: 5,
      name: "disk_used_bytes",
      kind: "scalar",
      T: 4
    }, {
      no: 6,
      name: "pressure",
      kind: "enum",
      T: $e.getEnumType(mJ)
    }]),
    cJ = $e.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
      no: 1,
      name: "limits",
      kind: "message",
      T: lJ
    }, {
      no: 2,
      name: "current",
      kind: "message",
      T: dJ
    }, {
      no: 3,
      name: "history",
      kind: "message",
      T: dJ,
      repeated: !0
    }, {
      no: 4,
      name: "next_cursor",
      kind: "scalar",
      T: 9
    }]),
    TJ = {
      typeName: "aiserver.v1.BackgroundComposerService",
      methods: {
        listBackgroundComposers: {
          name: "ListBackgroundComposers",
          I: gU,
          O: HU,
          kind: ze.Unary
        },
        listPrBackgroundComposers: {
          name: "ListPrBackgroundComposers",
          I: Pb,
          O: Db,
          kind: ze.Unary
        },
        pinBackgroundComposers: {
          name: "PinBackgroundComposers",
          I: JU,
          O: KU,
          kind: ze.Unary
        },
        unpinBackgroundComposers: {
          name: "UnpinBackgroundComposers",
          I: WU,
          O: jU,
          kind: ze.Unary
        },
        attachBackgroundComposer: {
          name: "AttachBackgroundComposer",
          I: fL,
          O: yL,
          kind: ze.ServerStreaming
        },
        streamConversation: {
          name: "StreamConversation",
          I: SL,
          O: hL,
          kind: ze.ServerStreaming
        },
        getLatestAgentConversationState: {
          name: "GetLatestAgentConversationState",
          I: YL,
          O: KL,
          kind: ze.Unary
        },
        getBlobForAgentKV: {
          name: "GetBlobForAgentKV",
          I: WL,
          O: jL,
          kind: ze.Unary
        },
        getConversationPage: {
          name: "GetConversationPage",
          I: HL,
          O: XL,
          kind: ze.Unary
        },
        attachBackgroundComposerLogs: {
          name: "AttachBackgroundComposerLogs",
          I: EL,
          O: vL,
          kind: ze.ServerStreaming
        },
        attachAgentStartupTrace: {
          name: "AttachAgentStartupTrace",
          I: nY,
          O: oY,
          kind: ze.ServerStreaming
        },
        startBackgroundComposerFromSnapshot: {
          name: "StartBackgroundComposerFromSnapshot",
          I: sL,
          O: lL,
          kind: ze.Unary
        },
        startCloudOnboarding: {
          name: "StartCloudOnboarding",
          I: dL,
          O: lL,
          kind: ze.Unary
        },
        startChangeMonitorOnboarding: {
          name: "StartChangeMonitorOnboarding",
          I: cL,
          O: lL,
          kind: ze.Unary
        },
        ensureMainBot: {
          name: "EnsureMainBot",
          I: TL,
          O: _L,
          kind: ze.Unary
        },
        startCloudOnboardingHeuristicEnvSetup: {
          name: "StartCloudOnboardingHeuristicEnvSetup",
          I: pL,
          O: kL,
          kind: ze.Unary
        },
        forkBackgroundComposer: {
          name: "ForkBackgroundComposer",
          I: uL,
          O: gL,
          kind: ze.Unary
        },
        startSideChatBackgroundComposer: {
          name: "StartSideChatBackgroundComposer",
          I: Rb,
          O: Ib,
          kind: ze.Unary
        },
        listBackgroundComposerChildren: {
          name: "ListBackgroundComposerChildren",
          I: Ob,
          O: Ab,
          kind: ze.Unary
        },
        makePRBackgroundComposer: {
          name: "MakePRBackgroundComposer",
          I: _U,
          O: pU,
          kind: ze.Unary
        },
        openPRBackgroundComposer: {
          name: "OpenPRBackgroundComposer",
          I: kU,
          O: uU,
          kind: ze.Unary
        },
        getBackgroundComposerStatus: {
          name: "GetBackgroundComposerStatus",
          I: rF,
          O: iF,
          kind: ze.Unary
        },
        addAsyncFollowupBackgroundComposer: {
          name: "AddAsyncFollowupBackgroundComposer",
          I: mF,
          O: lF,
          kind: ze.Unary
        },
        injectBackgroundComposerContext: {
          name: "InjectBackgroundComposerContext",
          I: dF,
          O: cF,
          kind: ze.Unary
        },
        submitInteractionResponseBackgroundComposer: {
          name: "SubmitInteractionResponseBackgroundComposer",
          I: _F,
          O: pF,
          kind: ze.Unary
        },
        listPendingFollowups: {
          name: "ListPendingFollowups",
          I: uF,
          O: EF,
          kind: ze.Unary
        },
        updatePendingFollowup: {
          name: "UpdatePendingFollowup",
          I: vF,
          O: NF,
          kind: ze.Unary
        },
        deletePendingFollowup: {
          name: "DeletePendingFollowup",
          I: fF,
          O: yF,
          kind: ze.Unary
        },
        reorderPendingFollowup: {
          name: "ReorderPendingFollowup",
          I: SF,
          O: RF,
          kind: ze.Unary
        },
        submitPendingFollowupNow: {
          name: "SubmitPendingFollowupNow",
          I: IF,
          O: OF,
          kind: ze.Unary
        },
        markFollowupEditing: {
          name: "MarkFollowupEditing",
          I: AF,
          O: CF,
          kind: ze.Unary
        },
        getCursorServerUrl: {
          name: "GetCursorServerUrl",
          I: mU,
          O: lU,
          kind: ze.Unary
        },
        warmCursorServerDownload: {
          name: "WarmCursorServerDownload",
          I: cU,
          O: TU,
          kind: ze.Unary
        },
        preWarmPod: {
          name: "PreWarmPod",
          I: HD,
          O: XD,
          kind: ze.Unary
        },
        wakeBackgroundComposer: {
          name: "WakeBackgroundComposer",
          I: $D,
          O: QD,
          kind: ze.Unary
        },
        pauseBackgroundComposer: {
          name: "PauseBackgroundComposer",
          I: Xb,
          O: $b,
          kind: ze.Unary
        },
        cancelBackgroundComposerToolCall: {
          name: "CancelBackgroundComposerToolCall",
          I: Qb,
          O: zb,
          kind: ze.Unary
        },
        resumeBackgroundComposer: {
          name: "ResumeBackgroundComposer",
          I: rU,
          O: iU,
          kind: ze.Unary
        },
        archiveBackgroundComposer: {
          name: "ArchiveBackgroundComposer",
          I: Zb,
          O: eU,
          kind: ze.Unary
        },
        archiveRepoBackgroundComposers: {
          name: "ArchiveRepoBackgroundComposers",
          I: aU,
          O: oU,
          kind: ze.Unary
        },
        deleteBackgroundComposer: {
          name: "DeleteBackgroundComposer",
          I: sU,
          O: tU,
          kind: ze.Unary
        },
        getBackgroundComposerInfo: {
          name: "GetBackgroundComposerInfo",
          I: LF,
          O: jF,
          kind: ze.Unary
        },
        getBackgroundComposerEnvironmentVersion: {
          name: "GetBackgroundComposerEnvironmentVersion",
          I: PB,
          O: DB,
          kind: ze.Unary
        },
        getEnvironmentHistory: {
          name: "GetEnvironmentHistory",
          I: BB,
          O: GB,
          kind: ze.Unary
        },
        getBackgroundComposerTimings: {
          name: "GetBackgroundComposerTimings",
          I: FF,
          O: HF,
          kind: ze.Unary
        },
        getBackgroundComposerRepositoryInfo: {
          name: "GetBackgroundComposerRepositoryInfo",
          I: XF,
          O: $F,
          kind: ze.Unary
        },
        getMachine: {
          name: "GetMachine",
          I: QF,
          O: ow,
          kind: ze.Unary
        },
        listWorkspaceFiles: {
          name: "ListWorkspaceFiles",
          I: sw,
          O: tw,
          kind: ze.Unary
        },
        desktopLease: {
          name: "DesktopLease",
          I: iw,
          O: mw,
          kind: ze.Unary
        },
        getMachineResourceUsage: {
          name: "GetMachineResourceUsage",
          I: rw,
          O: cJ,
          kind: ze.Unary
        },
        listDetailedBackgroundComposers: {
          name: "ListDetailedBackgroundComposers",
          I: bb,
          O: Ub,
          kind: ze.Unary
        },
        listCloudAgentRunsForDashboard: {
          name: "ListCloudAgentRunsForDashboard",
          I: Bb,
          O: xb,
          kind: ze.Unary
        },
        aggregateCloudAgentRunsForDashboard: {
          name: "AggregateCloudAgentRunsForDashboard",
          I: Vb,
          O: Yb,
          kind: ze.Unary
        },
        getCloudAgentRunForDashboard: {
          name: "GetCloudAgentRunForDashboard",
          I: Jb,
          O: Kb,
          kind: ze.Unary
        },
        listCloudAgentRunEventsForDashboard: {
          name: "ListCloudAgentRunEventsForDashboard",
          I: jb,
          O: Hb,
          kind: ze.Unary
        },
        listNamedAgents: {
          name: "ListNamedAgents",
          I: IU,
          O: OU,
          kind: ze.Unary
        },
        listNamedAgentSessions: {
          name: "ListNamedAgentSessions",
          I: AU,
          O: CU,
          kind: ze.Unary
        },
        listEventSubscriptions: {
          name: "ListEventSubscriptions",
          I: MU,
          O: PU,
          kind: ze.Unary
        },
        closeEventSubscription: {
          name: "CloseEventSubscription",
          I: DU,
          O: bU,
          kind: ze.Unary
        },
        getGithubAccessTokenForRepos: {
          name: "GetGithubAccessTokenForRepos",
          I: lw,
          O: dw,
          kind: ze.Unary
        },
        makeGithubRequest: {
          name: "MakeGithubRequest",
          I: Tw,
          O: _w,
          kind: ze.Unary
        },
        getBackgroundComposerDiffDetails: {
          name: "GetBackgroundComposerDiffDetails",
          I: Nb,
          O: yb,
          kind: ze.Unary
        },
        getOptimizedDiffDetails: {
          name: "GetOptimizedDiffDetails",
          I: aP,
          O: nP,
          kind: ze.Unary
        },
        getBackgroundComposerChangesHash: {
          name: "GetBackgroundComposerChangesHash",
          I: Eb,
          O: vb,
          kind: ze.Unary
        },
        getBackgroundComposerPullRequest: {
          name: "GetBackgroundComposerPullRequest",
          I: uw,
          O: gw,
          kind: ze.Unary
        },
        refreshGithubAccessTokenInBackgroundComposer: {
          name: "RefreshGithubAccessTokenInBackgroundComposer",
          I: JD,
          O: KD,
          kind: ze.Unary
        },
        createBackgroundComposerPod: {
          name: "CreateBackgroundComposerPod",
          I: WD,
          O: jD,
          kind: ze.Unary
        },
        attachBackgroundComposerPod: {
          name: "AttachBackgroundComposerPod",
          I: zD,
          O: ZD,
          kind: ze.ServerStreaming
        },
        createBackgroundComposerPodSnapshot: {
          name: "CreateBackgroundComposerPodSnapshot",
          I: ab,
          O: nb,
          kind: ze.Unary
        },
        changeBackgroundComposerSnapshotVisibility: {
          name: "ChangeBackgroundComposerSnapshotVisibility",
          I: ob,
          O: tb,
          kind: ze.Unary
        },
        getBackgroundComposerSnapshotInfo: {
          name: "GetBackgroundComposerSnapshotInfo",
          I: rb,
          O: ib,
          kind: ze.Unary
        },
        listBackgroundComposerSnapshotsByBcId: {
          name: "ListBackgroundComposerSnapshotsByBcId",
          I: mb,
          O: db,
          kind: ze.Unary
        },
        listBackgroundComposerSnapshotStatusesByBcIds: {
          name: "ListBackgroundComposerSnapshotStatusesByBcIds",
          I: cb,
          O: _b,
          kind: ze.Unary
        },
        getBackgroundComposerSnapshotState: {
          name: "GetBackgroundComposerSnapshotState",
          I: pb,
          O: kb,
          kind: ze.Unary
        },
        watchBackgroundComposerSnapshotState: {
          name: "WatchBackgroundComposerSnapshotState",
          I: ub,
          O: gb,
          kind: ze.ServerStreaming
        },
        getBackgroundComposerConversation: {
          name: "GetBackgroundComposerConversation",
          I: pw,
          O: kw,
          kind: ze.Unary
        },
        renameBackgroundComposer: {
          name: "RenameBackgroundComposer",
          I: rP,
          O: iP,
          kind: ze.Unary
        },
        saveCloudAgentVoiceCall: {
          name: "SaveCloudAgentVoiceCall",
          I: tJ,
          O: rJ,
          kind: ze.Unary
        },
        updateProjectAppearance: {
          name: "UpdateProjectAppearance",
          I: dP,
          O: cP,
          kind: ze.Unary
        },
        seedStagedProjects: {
          name: "SeedStagedProjects",
          I: gP,
          O: EP,
          kind: ze.Unary
        },
        listStagedProjects: {
          name: "ListStagedProjects",
          I: NP,
          O: fP,
          kind: ze.Unary
        },
        dismissStagedProject: {
          name: "DismissStagedProject",
          I: yP,
          O: SP,
          kind: ze.Unary
        },
        previewStagedProjects: {
          name: "PreviewStagedProjects",
          I: RP,
          O: LP,
          kind: ze.Unary
        },
        deleteStagedProjects: {
          name: "DeleteStagedProjects",
          I: IP,
          O: OP,
          kind: ze.Unary
        },
        publishBackgroundComposerTempRepo: {
          name: "PublishBackgroundComposerTempRepo",
          I: wP,
          O: GP,
          kind: ze.Unary
        },
        reparentBackgroundComposer: {
          name: "ReparentBackgroundComposer",
          I: xP,
          O: VP,
          kind: ze.Unary
        },
        setWorkerManager: {
          name: "SetWorkerManager",
          I: qP,
          O: YP,
          kind: ze.Unary
        },
        createProjectWorker: {
          name: "CreateProjectWorker",
          I: JP,
          O: KP,
          kind: ze.Unary
        },
        joinProject: {
          name: "JoinProject",
          I: WP,
          O: jP,
          kind: ze.Unary
        },
        listProjectSessions: {
          name: "ListProjectSessions",
          I: HP,
          O: QP,
          kind: ze.Unary
        },
        inviteToProject: {
          name: "InviteToProject",
          I: zP,
          O: ZP,
          kind: ze.Unary
        },
        listMyProjectInvites: {
          name: "ListMyProjectInvites",
          I: eD,
          O: nD,
          kind: ze.Unary
        },
        declineProjectInvite: {
          name: "DeclineProjectInvite",
          I: oD,
          O: sD,
          kind: ze.Unary
        },
        removeFromProject: {
          name: "RemoveFromProject",
          I: tD,
          O: rD,
          kind: ze.Unary
        },
        getProjectTrackedTasks: {
          name: "GetProjectTrackedTasks",
          I: iD,
          O: mD,
          kind: ze.Unary
        },
        mutateProjectTrackedTasks: {
          name: "MutateProjectTrackedTasks",
          I: vD,
          O: fD,
          kind: ze.Unary
        },
        clearWorkerManager: {
          name: "ClearWorkerManager",
          I: yD,
          O: SD,
          kind: ze.Unary
        },
        listWorkersForManager: {
          name: "ListWorkersForManager",
          I: RD,
          O: OD,
          kind: ze.Unary
        },
        listProjectSubtrees: {
          name: "ListProjectSubtrees",
          I: AD,
          O: PD,
          kind: ze.Unary
        },
        streamBackgroundComposerUpdates: {
          name: "StreamBackgroundComposerUpdates",
          I: wD,
          O: BD,
          kind: ze.ServerStreaming
        },
        updateBackgroundComposerExperimentalModelOptOut: {
          name: "UpdateBackgroundComposerExperimentalModelOptOut",
          I: qD,
          O: YD,
          kind: ze.Unary
        },
        commitBackgroundComposer: {
          name: "CommitBackgroundComposer",
          I: Ew,
          O: vw,
          kind: ze.Unary
        },
        setPersonalEnvironmentJson: {
          name: "SetPersonalEnvironmentJson",
          I: yw,
          O: Sw,
          kind: ze.Unary
        },
        getPersonalEnvironmentJson: {
          name: "GetPersonalEnvironmentJson",
          I: Rw,
          O: Iw,
          kind: ze.Unary
        },
        getEnvironmentJsonCandidates: {
          name: "GetEnvironmentJsonCandidates",
          I: Ow,
          O: Aw,
          kind: ze.Unary
        },
        listPersonalEnvironments: {
          name: "ListPersonalEnvironments",
          I: Cw,
          O: Mw,
          kind: ze.Unary
        },
        deletePersonalEnvironmentJson: {
          name: "DeletePersonalEnvironmentJson",
          I: Pw,
          O: Dw,
          kind: ze.Unary
        },
        publishEnvironment: {
          name: "PublishEnvironment",
          I: bw,
          O: Uw,
          kind: ze.Unary
        },
        publishPersonalEnvironment: {
          name: "PublishPersonalEnvironment",
          I: Lw,
          O: Fw,
          kind: ze.Unary
        },
        listTeamEnvironments: {
          name: "ListTeamEnvironments",
          I: ww,
          O: Gw,
          kind: ze.Unary
        },
        deleteTeamEnvironment: {
          name: "DeleteTeamEnvironment",
          I: xB,
          O: VB,
          kind: ze.Unary
        },
        setTeamEnvironmentJson: {
          name: "SetTeamEnvironmentJson",
          I: JB,
          O: KB,
          kind: ze.Unary
        },
        restoreEnvironmentVersion: {
          name: "RestoreEnvironmentVersion",
          I: qB,
          O: YB,
          kind: ze.Unary
        },
        listEnvironments: {
          name: "ListEnvironments",
          I: xw,
          O: qw,
          kind: ze.Unary
        },
        getEnvironment: {
          name: "GetEnvironment",
          I: Yw,
          O: Jw,
          kind: ze.Unary
        },
        renameEnvironment: {
          name: "RenameEnvironment",
          I: Kw,
          O: Ww,
          kind: ze.Unary
        },
        migrateEnvironmentToOrigin: {
          name: "MigrateEnvironmentToOrigin",
          I: jw,
          O: Hw,
          kind: ze.Unary
        },
        duplicateEnvironment: {
          name: "DuplicateEnvironment",
          I: Xw,
          O: $w,
          kind: ze.Unary
        },
        listEnvironmentBuilds: {
          name: "ListEnvironmentBuilds",
          I: eB,
          O: aB,
          kind: ze.Unary
        },
        getEnvironmentActiveBuild: {
          name: "GetEnvironmentActiveBuild",
          I: nB,
          O: oB,
          kind: ze.Unary
        },
        getEnvironmentPersistentRecurringBuildFailures: {
          name: "GetEnvironmentPersistentRecurringBuildFailures",
          I: sB,
          O: tB,
          kind: ze.Unary
        },
        getEnvironmentBuild: {
          name: "GetEnvironmentBuild",
          I: iB,
          O: mB,
          kind: ze.Unary
        },
        getEnvironmentBuildConfig: {
          name: "GetEnvironmentBuildConfig",
          I: lB,
          O: dB,
          kind: ze.Unary
        },
        updateEnvironmentBuild: {
          name: "UpdateEnvironmentBuild",
          I: cB,
          O: TB,
          kind: ze.Unary
        },
        triggerEnvironmentBuild: {
          name: "TriggerEnvironmentBuild",
          I: _B,
          O: pB,
          kind: ze.Unary
        },
        attachEnvironmentBuildLog: {
          name: "AttachEnvironmentBuildLog",
          I: kB,
          O: uB,
          kind: ze.ServerStreaming
        },
        cancelEnvironmentBuild: {
          name: "CancelEnvironmentBuild",
          I: gB,
          O: EB,
          kind: ze.Unary
        },
        getEnvironmentBuildSettings: {
          name: "GetEnvironmentBuildSettings",
          I: NB,
          O: fB,
          kind: ze.Unary
        },
        updateEnvironmentBuildSettings: {
          name: "UpdateEnvironmentBuildSettings",
          I: yB,
          O: SB,
          kind: ze.Unary
        },
        resolveOrCreateMultiRepoEnvironment: {
          name: "ResolveOrCreateMultiRepoEnvironment",
          I: RB,
          O: IB,
          kind: ze.Unary
        },
        resolveOrCreateDraftEnvironment: {
          name: "ResolveOrCreateDraftEnvironment",
          I: OB,
          O: AB,
          kind: ze.Unary
        },
        snapshotAndSaveEnvironment: {
          name: "SnapshotAndSaveEnvironment",
          I: WB,
          O: XB,
          kind: ze.Unary
        },
        listReposWithLocalEnvironment: {
          name: "ListReposWithLocalEnvironment",
          I: $B,
          O: zB,
          kind: ze.Unary
        },
        markBackgroundComposerRead: {
          name: "MarkBackgroundComposerRead",
          I: ZB,
          O: eG,
          kind: ze.Unary
        },
        markBackgroundComposerUnread: {
          name: "MarkBackgroundComposerUnread",
          I: aG,
          O: nG,
          kind: ze.Unary
        },
        advanceBackgroundComposerReadCursor: {
          name: "AdvanceBackgroundComposerReadCursor",
          I: oG,
          O: sG,
          kind: ze.Unary
        },
        notifyBackgroundComposerShown: {
          name: "NotifyBackgroundComposerShown",
          I: sP,
          O: tP,
          kind: ze.Unary
        },
        fetchBackgroundComposer: {
          name: "FetchBackgroundComposer",
          I: tG,
          O: rG,
          kind: ze.Unary
        },
        getTurnSummaryBackgroundComposer: {
          name: "GetTurnSummaryBackgroundComposer",
          I: iG,
          O: mG,
          kind: ze.Unary
        },
        getBackgroundComposerName: {
          name: "GetBackgroundComposerName",
          I: lG,
          O: dG,
          kind: ze.Unary
        },
        getBackgroundComposerPrompt: {
          name: "GetBackgroundComposerPrompt",
          I: cG,
          O: TG,
          kind: ze.Unary
        },
        readBinaryFile: {
          name: "ReadBinaryFile",
          I: NG,
          O: fG,
          kind: ze.Unary
        },
        listBackgroundComposerArtifacts: {
          name: "ListBackgroundComposerArtifacts",
          I: _G,
          O: kG,
          kind: ze.Unary
        },
        getBackgroundComposerArtifact: {
          name: "GetBackgroundComposerArtifact",
          I: uG,
          O: gG,
          kind: ze.Unary
        },
        getBackgroundComposerArtifactBytes: {
          name: "GetBackgroundComposerArtifactBytes",
          I: EG,
          O: vG,
          kind: ze.Unary
        },
        streamBackgroundComposerArtifact: {
          name: "StreamBackgroundComposerArtifact",
          I: yG,
          O: SG,
          kind: ze.ServerStreaming
        },
        listSharedBackgroundComposerArtifacts: {
          name: "ListSharedBackgroundComposerArtifacts",
          I: IG,
          O: OG,
          kind: ze.Unary
        },
        shareBackgroundComposerArtifact: {
          name: "ShareBackgroundComposerArtifact",
          I: AG,
          O: CG,
          kind: ze.Unary
        },
        unshareBackgroundComposerArtifact: {
          name: "UnshareBackgroundComposerArtifact",
          I: hG,
          O: MG,
          kind: ze.Unary
        },
        getPublicBackgroundComposerArtifact: {
          name: "GetPublicBackgroundComposerArtifact",
          I: PG,
          O: DG,
          kind: ze.Unary
        },
        updateBackgroundComposerUserSettings: {
          name: "UpdateBackgroundComposerUserSettings",
          I: GG,
          O: xG,
          kind: ze.Unary
        },
        getBackgroundComposerUserSettings: {
          name: "GetBackgroundComposerUserSettings",
          I: VG,
          O: qG,
          kind: ze.Unary
        },
        updateBackgroundComposerEnvironment: {
          name: "UpdateBackgroundComposerEnvironment",
          I: ZM,
          O: eP,
          kind: ze.Unary
        },
        getRepositoryBranches: {
          name: "GetRepositoryBranches",
          I: YG,
          O: JG,
          kind: ze.Unary
        },
        getRepositoryDefaultBranch: {
          name: "GetRepositoryDefaultBranch",
          I: WG,
          O: jG,
          kind: ze.Unary
        },
        getPullRequestMergeStatus: {
          name: "GetPullRequestMergeStatus",
          I: HG,
          O: XG,
          kind: ze.Unary
        },
        getDetailedPullRequestStatus: {
          name: "GetDetailedPullRequestStatus",
          I: $G,
          O: ZG,
          kind: ze.Unary
        },
        checkPullRequestMergeability: {
          name: "CheckPullRequestMergeability",
          I: nx,
          O: ox,
          kind: ze.Unary
        },
        getPullRequestDiscussions: {
          name: "GetPullRequestDiscussions",
          I: lx,
          O: dx,
          kind: ze.Unary
        },
        getPullRequestCommits: {
          name: "GetPullRequestCommits",
          I: cx,
          O: Tx,
          kind: ze.Unary
        },
        getPullRequestTimelineEvents: {
          name: "GetPullRequestTimelineEvents",
          I: _x,
          O: px,
          kind: ze.Unary
        },
        replyToReviewThread: {
          name: "ReplyToReviewThread",
          I: gx,
          O: Ex,
          kind: ze.Unary
        },
        resolveReviewThread: {
          name: "ResolveReviewThread",
          I: vx,
          O: Nx,
          kind: ze.Unary
        },
        unresolveReviewThread: {
          name: "UnresolveReviewThread",
          I: fx,
          O: yx,
          kind: ze.Unary
        },
        deletePullRequestReviewComment: {
          name: "DeletePullRequestReviewComment",
          I: Sx,
          O: Rx,
          kind: ze.Unary
        },
        addPullRequestReviewComment: {
          name: "AddPullRequestReviewComment",
          I: Ix,
          O: Ox,
          kind: ze.Unary
        },
        mergePullRequest: {
          name: "MergePullRequest",
          I: Ax,
          O: Cx,
          kind: ze.Unary
        },
        enablePullRequestAutoMerge: {
          name: "EnablePullRequestAutoMerge",
          I: hx,
          O: Mx,
          kind: ze.Unary
        },
        disablePullRequestAutoMerge: {
          name: "DisablePullRequestAutoMerge",
          I: Px,
          O: Dx,
          kind: ze.Unary
        },
        convertPullRequestFromDraft: {
          name: "ConvertPullRequestFromDraft",
          I: $x,
          O: Qx,
          kind: ze.Unary
        },
        updatePullRequestBranch: {
          name: "UpdatePullRequestBranch",
          I: zx,
          O: Zx,
          kind: ze.Unary
        },
        registerPushNotificationToken: {
          name: "RegisterPushNotificationToken",
          I: Ux,
          O: Lx,
          kind: ze.Unary
        },
        deletePushNotificationToken: {
          name: "DeletePushNotificationToken",
          I: Fx,
          O: wx,
          kind: ze.Unary
        },
        resolveOriginAgentApproval: {
          name: "ResolveOriginAgentApproval",
          I: Bx,
          O: Gx,
          kind: ze.Unary
        },
        getOriginAgentApproval: {
          name: "GetOriginAgentApproval",
          I: xx,
          O: Vx,
          kind: ze.Unary
        },
        syncLiveActivity: {
          name: "SyncLiveActivity",
          I: Jx,
          O: Kx,
          kind: ze.Unary
        },
        deleteLiveActivity: {
          name: "DeleteLiveActivity",
          I: Wx,
          O: jx,
          kind: ze.Unary
        },
        verifyBackgroundComposerAccess: {
          name: "VerifyBackgroundComposerAccess",
          I: Hx,
          O: Xx,
          kind: ze.Unary
        },
        startSlackStreamingForFollowup: {
          name: "StartSlackStreamingForFollowup",
          I: hF,
          O: MF,
          kind: ze.Unary
        },
        startGithubStreamingForFollowup: {
          name: "StartGithubStreamingForFollowup",
          I: PF,
          O: DF,
          kind: ze.Unary
        },
        startLinearStreamingForFollowup: {
          name: "StartLinearStreamingForFollowup",
          I: bF,
          O: UF,
          kind: ze.Unary
        },
        getGithubInstallations: {
          name: "GetGithubInstallations",
          I: _h,
          O: Eh,
          kind: ze.Unary
        },
        fetchAllInstallationRepos: {
          name: "FetchAllInstallationRepos",
          I: Sh,
          O: Rh,
          kind: ze.Unary
        },
        getBackgroundComposerVmUsage: {
          name: "GetBackgroundComposerVmUsage",
          I: cV,
          O: TV,
          kind: ze.Unary
        },
        getCloudAgentDebugDetails: {
          name: "GetCloudAgentDebugDetails",
          I: pV,
          O: vV,
          kind: ze.Unary
        },
        getCloudAgentMemoryDbLogs: {
          name: "GetCloudAgentMemoryDbLogs",
          I: xV,
          O: VV,
          kind: ze.Unary
        },
        createAgentShare: {
          name: "CreateAgentShare",
          I: YV,
          O: JV,
          kind: ze.Unary
        },
        getAgentSharePreview: {
          name: "GetAgentSharePreview",
          I: KV,
          O: WV,
          kind: ze.Unary
        },
        listPrivateWorkers: {
          name: "ListPrivateWorkers",
          I: jV,
          O: HV,
          kind: ze.Unary
        },
        listPrivateWorkerPools: {
          name: "ListPrivateWorkerPools",
          I: Oq,
          O: Aq,
          kind: ze.Unary
        },
        listPlacementGrants: {
          name: "ListPlacementGrants",
          I: Fq,
          O: wq,
          kind: ze.Unary
        },
        updatePlacementGrants: {
          name: "UpdatePlacementGrants",
          I: Bq,
          O: Gq,
          kind: ze.Unary
        },
        registerPrivateWorkerPool: {
          name: "RegisterPrivateWorkerPool",
          I: xq,
          O: Vq,
          kind: ze.Unary
        },
        deregisterPrivateWorkerPool: {
          name: "DeregisterPrivateWorkerPool",
          I: qq,
          O: Yq,
          kind: ze.Unary
        },
        adminListUserPrivateWorkers: {
          name: "AdminListUserPrivateWorkers",
          I: XV,
          O: $V,
          kind: ze.Unary
        },
        adminKillBackgroundComposer: {
          name: "AdminKillBackgroundComposer",
          I: QV,
          O: zV,
          kind: ze.Unary
        },
        adminSettleInteraction: {
          name: "AdminSettleInteraction",
          I: ZV,
          O: eq,
          kind: ze.Unary
        },
        adminUnparkFollowups: {
          name: "AdminUnparkFollowups",
          I: aq,
          O: nq,
          kind: ze.Unary
        },
        adminListActiveBackgroundComposers: {
          name: "AdminListActiveBackgroundComposers",
          I: sq,
          O: tq,
          kind: ze.Unary
        },
        adminKillAllActiveBackgroundComposers: {
          name: "AdminKillAllActiveBackgroundComposers",
          I: rq,
          O: mq,
          kind: ze.Unary
        },
        listPendingPrivateWorkerRequests: {
          name: "ListPendingPrivateWorkerRequests",
          I: lq,
          O: dq,
          kind: ze.Unary
        },
        streamPendingPrivateWorkerRequests: {
          name: "StreamPendingPrivateWorkerRequests",
          I: _q,
          O: pq,
          kind: ze.ServerStreaming
        },
        claimPendingPrivateWorkerRequest: {
          name: "ClaimPendingPrivateWorkerRequest",
          I: kq,
          O: uq,
          kind: ze.Unary
        },
        releasePrivateWorkerClaim: {
          name: "ReleasePrivateWorkerClaim",
          I: gq,
          O: Eq,
          kind: ze.Unary
        },
        failPrivateWorkerClaim: {
          name: "FailPrivateWorkerClaim",
          I: vq,
          O: Nq,
          kind: ze.Unary
        },
        getPrivateWorkersSummary: {
          name: "GetPrivateWorkersSummary",
          I: Kq,
          O: Wq,
          kind: ze.Unary
        },
        getPrivateWorker: {
          name: "GetPrivateWorker",
          I: $q,
          O: Qq,
          kind: ze.Unary
        },
        releasePrivateWorker: {
          name: "ReleasePrivateWorker",
          I: zq,
          O: Zq,
          kind: ze.Unary
        },
        batchRefreshPullRequestStatus: {
          name: "BatchRefreshPullRequestStatus",
          I: eY,
          O: aY,
          kind: ze.Unary
        },
        listAgentStores: {
          name: "ListAgentStores",
          I: TA,
          O: uA,
          kind: ze.Unary
        },
        listAgentStoreEntries: {
          name: "ListAgentStoreEntries",
          I: gA,
          O: vA,
          kind: ze.Unary
        },
        readAgentStoreFile: {
          name: "ReadAgentStoreFile",
          I: NA,
          O: fA,
          kind: ze.Unary
        },
        writeAgentStoreDocument: {
          name: "WriteAgentStoreDocument",
          I: IA,
          O: OA,
          kind: ze.Unary
        },
        setAgentStoreDocumentVisibility: {
          name: "SetAgentStoreDocumentVisibility",
          I: SA,
          O: RA,
          kind: ze.Unary
        },
        mintAgentStoreToken: {
          name: "MintAgentStoreToken",
          I: AA,
          O: CA,
          kind: ze.Unary
        },
        writeCanvas: {
          name: "WriteCanvas",
          I: iY,
          O: dY,
          kind: ze.Unary
        },
        readCanvas: {
          name: "ReadCanvas",
          I: cY,
          O: pY,
          kind: ze.Unary
        },
        listAgentStoreFiles: {
          name: "ListAgentStoreFiles",
          I: MA,
          O: PA,
          kind: ze.Unary
        },
        listAgentStoreDirectory: {
          name: "ListAgentStoreDirectory",
          I: bA,
          O: UA,
          kind: ze.Unary
        },
        checkAgentStoreVersions: {
          name: "CheckAgentStoreVersions",
          I: LA,
          O: wA,
          kind: ze.Unary
        },
        presignAgentStoreReads: {
          name: "PresignAgentStoreReads",
          I: VA,
          O: qA,
          kind: ze.Unary
        },
        presignAgentStoreWrites: {
          name: "PresignAgentStoreWrites",
          I: QA,
          O: zA,
          kind: ze.Unary
        },
        completeAgentStoreMultipartWrites: {
          name: "CompleteAgentStoreMultipartWrites",
          I: aC,
          O: tC,
          kind: ze.Unary
        },
        abortAgentStoreMultipartWrites: {
          name: "AbortAgentStoreMultipartWrites",
          I: iC,
          O: dC,
          kind: ze.Unary
        },
        presignPromptUpload: {
          name: "PresignPromptUpload",
          I: uY,
          O: gY,
          kind: ze.Unary
        },
        completePromptUpload: {
          name: "CompletePromptUpload",
          I: vY,
          O: NY,
          kind: ze.Unary
        },
        abortPromptUpload: {
          name: "AbortPromptUpload",
          I: fY,
          O: yY,
          kind: ze.Unary
        },
        acquireAgentStoreFileLock: {
          name: "AcquireAgentStoreFileLock",
          I: TC,
          O: _C,
          kind: ze.Unary
        },
        renewAgentStoreFileLock: {
          name: "RenewAgentStoreFileLock",
          I: pC,
          O: kC,
          kind: ze.Unary
        },
        releaseAgentStoreFileLock: {
          name: "ReleaseAgentStoreFileLock",
          I: uC,
          O: gC,
          kind: ze.Unary
        },
        getAgentStoreFileLock: {
          name: "GetAgentStoreFileLock",
          I: EC,
          O: vC,
          kind: ze.Unary
        },
        deleteAgentStoreFiles: {
          name: "DeleteAgentStoreFiles",
          I: yC,
          O: SC,
          kind: ze.Unary
        },
        rmdirAgentStore: {
          name: "RmdirAgentStore",
          I: RC,
          O: IC,
          kind: ze.Unary
        },
        undeleteAgentStoreFiles: {
          name: "UndeleteAgentStoreFiles",
          I: CC,
          O: hC,
          kind: ze.Unary
        },
        listAgentStoreTombstones: {
          name: "ListAgentStoreTombstones",
          I: MC,
          O: PC,
          kind: ze.Unary
        },
        shareAgentStore: {
          name: "ShareAgentStore",
          I: bC,
          O: UC,
          kind: ze.Unary
        },
        unshareAgentStore: {
          name: "UnshareAgentStore",
          I: LC,
          O: FC,
          kind: ze.Unary
        },
        listSharedAgentStores: {
          name: "ListSharedAgentStores",
          I: wC,
          O: GC,
          kind: ze.Unary
        },
        provisionSyntheticsServiceAccounts: {
          name: "ProvisionSyntheticsServiceAccounts",
          I: NV,
          O: yV,
          kind: ze.Unary
        },
        startCloudAgentLoadTest: {
          name: "StartCloudAgentLoadTest",
          I: RV,
          O: IV,
          kind: ze.Unary
        },
        ensureModelRoutingLoadTestStarted: {
          name: "EnsureModelRoutingLoadTestStarted",
          I: OV,
          O: AV,
          kind: ze.Unary
        },
        cancelModelRoutingLoadTest: {
          name: "CancelModelRoutingLoadTest",
          I: CV,
          O: hV,
          kind: ze.Unary
        },
        mintCustomerPrivatelinkProxyToken: {
          name: "MintCustomerPrivatelinkProxyToken",
          I: MV,
          O: PV,
          kind: ze.Unary
        },
        listCustomerPrivatelinkAllowedHosts: {
          name: "ListCustomerPrivatelinkAllowedHosts",
          I: DV,
          O: bV,
          kind: ze.Unary
        },
        adminListTeamNamedAgents: {
          name: "AdminListTeamNamedAgents",
          I: UV,
          O: wV,
          kind: ze.Unary
        },
        adminDeleteNamedAgent: {
          name: "AdminDeleteNamedAgent",
          I: BV,
          O: GV,
          kind: ze.Unary
        },
        listKeyrings: {
          name: "ListKeyrings",
          I: RY,
          O: IY,
          kind: ze.Unary
        },
        getKeyring: {
          name: "GetKeyring",
          I: OY,
          O: AY,
          kind: ze.Unary
        },
        createKeyring: {
          name: "CreateKeyring",
          I: CY,
          O: hY,
          kind: ze.Unary
        },
        createKeyringFromTeamSecrets: {
          name: "CreateKeyringFromTeamSecrets",
          I: MY,
          O: PY,
          kind: ze.Unary
        },
        copyTeamSecretsToKeyring: {
          name: "CopyTeamSecretsToKeyring",
          I: DY,
          O: bY,
          kind: ze.Unary
        },
        renameKeyring: {
          name: "RenameKeyring",
          I: UY,
          O: LY,
          kind: ze.Unary
        },
        deleteKeyring: {
          name: "DeleteKeyring",
          I: FY,
          O: wY,
          kind: ze.Unary
        },
        listKeyringSecrets: {
          name: "ListKeyringSecrets",
          I: GY,
          O: xY,
          kind: ze.Unary
        },
        createKeyringSecret: {
          name: "CreateKeyringSecret",
          I: VY,
          O: qY,
          kind: ze.Unary
        },
        updateKeyringSecret: {
          name: "UpdateKeyringSecret",
          I: YY,
          O: JY,
          kind: ze.Unary
        },
        revokeKeyringSecret: {
          name: "RevokeKeyringSecret",
          I: KY,
          O: WY,
          kind: ze.Unary
        },
        listKeyringGrants: {
          name: "ListKeyringGrants",
          I: HY,
          O: XY,
          kind: ze.Unary
        },
        grantKeyringPermissions: {
          name: "GrantKeyringPermissions",
          I: $Y,
          O: QY,
          kind: ze.Unary
        },
        updateKeyringPermissions: {
          name: "UpdateKeyringPermissions",
          I: zY,
          O: ZY,
          kind: ze.Unary
        },
        revokeKeyringPermissions: {
          name: "RevokeKeyringPermissions",
          I: eJ,
          O: aJ,
          kind: ze.Unary
        }
      }
    },
    _J = require("vscode");