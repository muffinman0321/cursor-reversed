const te = {
        typeName: "aiserver.v1.BackgroundComposerService",
        methods: {
          listBackgroundComposers: {
            name: "ListBackgroundComposers",
            I: G.D3X,
            O: G.Lgg,
            kind: $.MethodKind.Unary
          },
          listPrBackgroundComposers: {
            name: "ListPrBackgroundComposers",
            I: G.Xmo,
            O: G.TXq,
            kind: $.MethodKind.Unary
          },
          pinBackgroundComposers: {
            name: "PinBackgroundComposers",
            I: G.CqU,
            O: G.wR3,
            kind: $.MethodKind.Unary
          },
          unpinBackgroundComposers: {
            name: "UnpinBackgroundComposers",
            I: G.rzE,
            O: G.FVE,
            kind: $.MethodKind.Unary
          },
          attachBackgroundComposer: {
            name: "AttachBackgroundComposer",
            I: G.R3$,
            O: G.RkD,
            kind: $.MethodKind.ServerStreaming
          },
          streamConversation: {
            name: "StreamConversation",
            I: G.D23,
            O: G.HNK,
            kind: $.MethodKind.ServerStreaming
          },
          getLatestAgentConversationState: {
            name: "GetLatestAgentConversationState",
            I: G.Ww7,
            O: G.OCy,
            kind: $.MethodKind.Unary
          },
          getBlobForAgentKV: {
            name: "GetBlobForAgentKV",
            I: G.Wt4,
            O: G.KVC,
            kind: $.MethodKind.Unary
          },
          getConversationPage: {
            name: "GetConversationPage",
            I: G.gTv,
            O: G.IDA,
            kind: $.MethodKind.Unary
          },
          attachBackgroundComposerLogs: {
            name: "AttachBackgroundComposerLogs",
            I: G.ok9,
            O: G.uZB,
            kind: $.MethodKind.ServerStreaming
          },
          attachAgentStartupTrace: {
            name: "AttachAgentStartupTrace",
            I: G.UlU,
            O: G.sR0,
            kind: $.MethodKind.ServerStreaming
          },
          startBackgroundComposerFromSnapshot: {
            name: "StartBackgroundComposerFromSnapshot",
            I: G.IU4,
            O: G.Uc$,
            kind: $.MethodKind.Unary
          },
          startCloudOnboarding: {
            name: "StartCloudOnboarding",
            I: G.OzJ,
            O: G.Uc$,
            kind: $.MethodKind.Unary
          },
          startChangeMonitorOnboarding: {
            name: "StartChangeMonitorOnboarding",
            I: G.txy,
            O: G.Uc$,
            kind: $.MethodKind.Unary
          },
          ensureMainBot: {
            name: "EnsureMainBot",
            I: G.yGL,
            O: G.C4z,
            kind: $.MethodKind.Unary
          },
          startCloudOnboardingHeuristicEnvSetup: {
            name: "StartCloudOnboardingHeuristicEnvSetup",
            I: G.yEn,
            O: G.ScJ,
            kind: $.MethodKind.Unary
          },
          forkBackgroundComposer: {
            name: "ForkBackgroundComposer",
            I: G.sDv,
            O: G.EHS,
            kind: $.MethodKind.Unary
          },
          startSideChatBackgroundComposer: {
            name: "StartSideChatBackgroundComposer",
            I: G.$50,
            O: G.x1k,
            kind: $.MethodKind.Unary
          },
          listBackgroundComposerChildren: {
            name: "ListBackgroundComposerChildren",
            I: G.r$A,
            O: G.Nn7,
            kind: $.MethodKind.Unary
          },
          makePRBackgroundComposer: {
            name: "MakePRBackgroundComposer",
            I: G.w17,
            O: G.eAP,
            kind: $.MethodKind.Unary
          },
          openPRBackgroundComposer: {
            name: "OpenPRBackgroundComposer",
            I: G.WZ5,
            O: G._3r,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerStatus: {
            name: "GetBackgroundComposerStatus",
            I: G.SUj,
            O: G.M9t,
            kind: $.MethodKind.Unary
          },
          addAsyncFollowupBackgroundComposer: {
            name: "AddAsyncFollowupBackgroundComposer",
            I: G.FFs,
            O: G.FE5,
            kind: $.MethodKind.Unary
          },
          injectBackgroundComposerContext: {
            name: "InjectBackgroundComposerContext",
            I: G.oSm,
            O: G.Sv6,
            kind: $.MethodKind.Unary
          },
          submitInteractionResponseBackgroundComposer: {
            name: "SubmitInteractionResponseBackgroundComposer",
            I: G.jeP,
            O: G.$5K,
            kind: $.MethodKind.Unary
          },
          listPendingFollowups: {
            name: "ListPendingFollowups",
            I: G.oQP,
            O: G.c_Y,
            kind: $.MethodKind.Unary
          },
          updatePendingFollowup: {
            name: "UpdatePendingFollowup",
            I: G.Sgj,
            O: G.k$2,
            kind: $.MethodKind.Unary
          },
          deletePendingFollowup: {
            name: "DeletePendingFollowup",
            I: G.AIj,
            O: G.o6Z,
            kind: $.MethodKind.Unary
          },
          reorderPendingFollowup: {
            name: "ReorderPendingFollowup",
            I: G.wP9,
            O: G.E$E,
            kind: $.MethodKind.Unary
          },
          submitPendingFollowupNow: {
            name: "SubmitPendingFollowupNow",
            I: G.$te,
            O: G.pxd,
            kind: $.MethodKind.Unary
          },
          markFollowupEditing: {
            name: "MarkFollowupEditing",
            I: G.XLg,
            O: G.NxT,
            kind: $.MethodKind.Unary
          },
          getCursorServerUrl: {
            name: "GetCursorServerUrl",
            I: G.OUA,
            O: G.Q9S,
            kind: $.MethodKind.Unary
          },
          warmCursorServerDownload: {
            name: "WarmCursorServerDownload",
            I: G.SX,
            O: G.I63,
            kind: $.MethodKind.Unary
          },
          preWarmPod: {
            name: "PreWarmPod",
            I: G.FLZ,
            O: G.x8R,
            kind: $.MethodKind.Unary
          },
          wakeBackgroundComposer: {
            name: "WakeBackgroundComposer",
            I: G.oXL,
            O: G.wF7,
            kind: $.MethodKind.Unary
          },
          pauseBackgroundComposer: {
            name: "PauseBackgroundComposer",
            I: G.O6D,
            O: G.aWc,
            kind: $.MethodKind.Unary
          },
          cancelBackgroundComposerToolCall: {
            name: "CancelBackgroundComposerToolCall",
            I: G._in,
            O: G.WOU,
            kind: $.MethodKind.Unary
          },
          resumeBackgroundComposer: {
            name: "ResumeBackgroundComposer",
            I: G.Htf,
            O: G.NbP,
            kind: $.MethodKind.Unary
          },
          archiveBackgroundComposer: {
            name: "ArchiveBackgroundComposer",
            I: G.wj9,
            O: G.CYG,
            kind: $.MethodKind.Unary
          },
          archiveRepoBackgroundComposers: {
            name: "ArchiveRepoBackgroundComposers",
            I: G.BCP,
            O: G.Vf5,
            kind: $.MethodKind.Unary
          },
          deleteBackgroundComposer: {
            name: "DeleteBackgroundComposer",
            I: G.jNw,
            O: G.vCd,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerInfo: {
            name: "GetBackgroundComposerInfo",
            I: G.Y_J,
            O: G.C1Z,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerEnvironmentVersion: {
            name: "GetBackgroundComposerEnvironmentVersion",
            I: G.RH3,
            O: G.j7u,
            kind: $.MethodKind.Unary
          },
          getEnvironmentHistory: {
            name: "GetEnvironmentHistory",
            I: G.rhe,
            O: G.RVb,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerTimings: {
            name: "GetBackgroundComposerTimings",
            I: G.LNj,
            O: G.plY,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerRepositoryInfo: {
            name: "GetBackgroundComposerRepositoryInfo",
            I: G.M4E,
            O: G.s83,
            kind: $.MethodKind.Unary
          },
          getMachine: {
            name: "GetMachine",
            I: G.BIY,
            O: G.zWh,
            kind: $.MethodKind.Unary
          },
          listWorkspaceFiles: {
            name: "ListWorkspaceFiles",
            I: G.Y2v,
            O: G.Cnl,
            kind: $.MethodKind.Unary
          },
          desktopLease: {
            name: "DesktopLease",
            I: G.IYi,
            O: G.oUQ,
            kind: $.MethodKind.Unary
          },
          getMachineResourceUsage: {
            name: "GetMachineResourceUsage",
            I: G.yu1,
            O: Z,
            kind: $.MethodKind.Unary
          },
          listDetailedBackgroundComposers: {
            name: "ListDetailedBackgroundComposers",
            I: G.tUz,
            O: G.VF_,
            kind: $.MethodKind.Unary
          },
          listCloudAgentRunsForDashboard: {
            name: "ListCloudAgentRunsForDashboard",
            I: G.Buh,
            O: G.DiD,
            kind: $.MethodKind.Unary
          },
          aggregateCloudAgentRunsForDashboard: {
            name: "AggregateCloudAgentRunsForDashboard",
            I: G.O7b,
            O: G._RQ,
            kind: $.MethodKind.Unary
          },
          getCloudAgentRunForDashboard: {
            name: "GetCloudAgentRunForDashboard",
            I: G.oNB,
            O: G.i_b,
            kind: $.MethodKind.Unary
          },
          listCloudAgentRunEventsForDashboard: {
            name: "ListCloudAgentRunEventsForDashboard",
            I: G.h_J,
            O: G.VHt,
            kind: $.MethodKind.Unary
          },
          listNamedAgents: {
            name: "ListNamedAgents",
            I: G.F8D,
            O: G.fUo,
            kind: $.MethodKind.Unary
          },
          listNamedAgentSessions: {
            name: "ListNamedAgentSessions",
            I: G.Vpr,
            O: G.rR8,
            kind: $.MethodKind.Unary
          },
          listEventSubscriptions: {
            name: "ListEventSubscriptions",
            I: G.YXu,
            O: G.oLL,
            kind: $.MethodKind.Unary
          },
          closeEventSubscription: {
            name: "CloseEventSubscription",
            I: G.jhQ,
            O: G.Hk1,
            kind: $.MethodKind.Unary
          },
          getGithubAccessTokenForRepos: {
            name: "GetGithubAccessTokenForRepos",
            I: G.IlY,
            O: G.ERi,
            kind: $.MethodKind.Unary
          },
          makeGithubRequest: {
            name: "MakeGithubRequest",
            I: G.cgv,
            O: G.W3_,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerDiffDetails: {
            name: "GetBackgroundComposerDiffDetails",
            I: G.n93,
            O: G.Vzb,
            kind: $.MethodKind.Unary
          },
          getOptimizedDiffDetails: {
            name: "GetOptimizedDiffDetails",
            I: G.WMw,
            O: G.WGk,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerChangesHash: {
            name: "GetBackgroundComposerChangesHash",
            I: G.fob,
            O: G.Fw9,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerPullRequest: {
            name: "GetBackgroundComposerPullRequest",
            I: G.mSm,
            O: G.ayY,
            kind: $.MethodKind.Unary
          },
          refreshGithubAccessTokenInBackgroundComposer: {
            name: "RefreshGithubAccessTokenInBackgroundComposer",
            I: G.iqf,
            O: G.a6F,
            kind: $.MethodKind.Unary
          },
          createBackgroundComposerPod: {
            name: "CreateBackgroundComposerPod",
            I: G.vSW,
            O: G.BE6,
            kind: $.MethodKind.Unary
          },
          attachBackgroundComposerPod: {
            name: "AttachBackgroundComposerPod",
            I: G.QkZ,
            O: G.QWd,
            kind: $.MethodKind.ServerStreaming
          },
          createBackgroundComposerPodSnapshot: {
            name: "CreateBackgroundComposerPodSnapshot",
            I: G.JHC,
            O: G.bJ8,
            kind: $.MethodKind.Unary
          },
          changeBackgroundComposerSnapshotVisibility: {
            name: "ChangeBackgroundComposerSnapshotVisibility",
            I: G.W0U,
            O: G.Ql7,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerSnapshotInfo: {
            name: "GetBackgroundComposerSnapshotInfo",
            I: G.iHR,
            O: G.K1R,
            kind: $.MethodKind.Unary
          },
          listBackgroundComposerSnapshotsByBcId: {
            name: "ListBackgroundComposerSnapshotsByBcId",
            I: G.mOw,
            O: G.Af5,
            kind: $.MethodKind.Unary
          },
          listBackgroundComposerSnapshotStatusesByBcIds: {
            name: "ListBackgroundComposerSnapshotStatusesByBcIds",
            I: G.G4v,
            O: G.e4W,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerSnapshotState: {
            name: "GetBackgroundComposerSnapshotState",
            I: G.RT7,
            O: G.zxZ,
            kind: $.MethodKind.Unary
          },
          watchBackgroundComposerSnapshotState: {
            name: "WatchBackgroundComposerSnapshotState",
            I: G.yu$,
            O: G.Mfv,
            kind: $.MethodKind.ServerStreaming
          },
          getBackgroundComposerConversation: {
            name: "GetBackgroundComposerConversation",
            I: G.JTH,
            O: G.rVE,
            kind: $.MethodKind.Unary
          },
          renameBackgroundComposer: {
            name: "RenameBackgroundComposer",
            I: G.M_M,
            O: G.SNB,
            kind: $.MethodKind.Unary
          },
          saveCloudAgentVoiceCall: {
            name: "SaveCloudAgentVoiceCall",
            I: G.DFD,
            O: G.FhA,
            kind: $.MethodKind.Unary
          },
          updateProjectAppearance: {
            name: "UpdateProjectAppearance",
            I: G.ULg,
            O: G.CY3,
            kind: $.MethodKind.Unary
          },
          seedStagedProjects: {
            name: "SeedStagedProjects",
            I: G.FAs,
            O: G.$OW,
            kind: $.MethodKind.Unary
          },
          listStagedProjects: {
            name: "ListStagedProjects",
            I: G.Iw0,
            O: G.C19,
            kind: $.MethodKind.Unary
          },
          dismissStagedProject: {
            name: "DismissStagedProject",
            I: G.VPh,
            O: G.VCP,
            kind: $.MethodKind.Unary
          },
          previewStagedProjects: {
            name: "PreviewStagedProjects",
            I: G.KoR,
            O: G._01,
            kind: $.MethodKind.Unary
          },
          deleteStagedProjects: {
            name: "DeleteStagedProjects",
            I: G.lJm,
            O: G.$Fb,
            kind: $.MethodKind.Unary
          },
          publishBackgroundComposerTempRepo: {
            name: "PublishBackgroundComposerTempRepo",
            I: G.vvP,
            O: G.xPH,
            kind: $.MethodKind.Unary
          },
          reparentBackgroundComposer: {
            name: "ReparentBackgroundComposer",
            I: G.jif,
            O: G.hAr,
            kind: $.MethodKind.Unary
          },
          setWorkerManager: {
            name: "SetWorkerManager",
            I: G.By2,
            O: G.$aD,
            kind: $.MethodKind.Unary
          },
          createProjectWorker: {
            name: "CreateProjectWorker",
            I: G.x_A,
            O: G.RFI,
            kind: $.MethodKind.Unary
          },
          joinProject: {
            name: "JoinProject",
            I: G.jEB,
            O: G.VGI,
            kind: $.MethodKind.Unary
          },
          listProjectSessions: {
            name: "ListProjectSessions",
            I: G.wt8,
            O: G.iwb,
            kind: $.MethodKind.Unary
          },
          inviteToProject: {
            name: "InviteToProject",
            I: G.Z$j,
            O: G.vhN,
            kind: $.MethodKind.Unary
          },
          listMyProjectInvites: {
            name: "ListMyProjectInvites",
            I: G.xLg,
            O: G.LZ3,
            kind: $.MethodKind.Unary
          },
          declineProjectInvite: {
            name: "DeclineProjectInvite",
            I: G.mKq,
            O: G.kXh,
            kind: $.MethodKind.Unary
          },
          removeFromProject: {
            name: "RemoveFromProject",
            I: G.R5Y,
            O: G.vHs,
            kind: $.MethodKind.Unary
          },
          getProjectTrackedTasks: {
            name: "GetProjectTrackedTasks",
            I: G.bDC,
            O: G.tfh,
            kind: $.MethodKind.Unary
          },
          mutateProjectTrackedTasks: {
            name: "MutateProjectTrackedTasks",
            I: G.HhH,
            O: G.bwD,
            kind: $.MethodKind.Unary
          },
          clearWorkerManager: {
            name: "ClearWorkerManager",
            I: G.QhE,
            O: G.Y1$,
            kind: $.MethodKind.Unary
          },
          listWorkersForManager: {
            name: "ListWorkersForManager",
            I: G.R1T,
            O: G.Ph9,
            kind: $.MethodKind.Unary
          },
          listProjectSubtrees: {
            name: "ListProjectSubtrees",
            I: G.goT,
            O: G.m3n,
            kind: $.MethodKind.Unary
          },
          streamBackgroundComposerUpdates: {
            name: "StreamBackgroundComposerUpdates",
            I: G.mGK,
            O: G.wJN,
            kind: $.MethodKind.ServerStreaming
          },
          updateBackgroundComposerExperimentalModelOptOut: {
            name: "UpdateBackgroundComposerExperimentalModelOptOut",
            I: G.vE8,
            O: G.jpr,
            kind: $.MethodKind.Unary
          },
          commitBackgroundComposer: {
            name: "CommitBackgroundComposer",
            I: G.HAL,
            O: G.xKX,
            kind: $.MethodKind.Unary
          },
          setPersonalEnvironmentJson: {
            name: "SetPersonalEnvironmentJson",
            I: G.dzi,
            O: G.jFM,
            kind: $.MethodKind.Unary
          },
          getPersonalEnvironmentJson: {
            name: "GetPersonalEnvironmentJson",
            I: G.Hsh,
            O: G.tIW,
            kind: $.MethodKind.Unary
          },
          getEnvironmentJsonCandidates: {
            name: "GetEnvironmentJsonCandidates",
            I: G.xY2,
            O: G.llv,
            kind: $.MethodKind.Unary
          },
          listPersonalEnvironments: {
            name: "ListPersonalEnvironments",
            I: G.eol,
            O: G.g53,
            kind: $.MethodKind.Unary
          },
          deletePersonalEnvironmentJson: {
            name: "DeletePersonalEnvironmentJson",
            I: G._lu,
            O: G.Cvk,
            kind: $.MethodKind.Unary
          },
          publishEnvironment: {
            name: "PublishEnvironment",
            I: G.k4t,
            O: G.kAu,
            kind: $.MethodKind.Unary
          },
          publishPersonalEnvironment: {
            name: "PublishPersonalEnvironment",
            I: G.g2F,
            O: G._Js,
            kind: $.MethodKind.Unary
          },
          listTeamEnvironments: {
            name: "ListTeamEnvironments",
            I: G.d9E,
            O: G.rpb,
            kind: $.MethodKind.Unary
          },
          deleteTeamEnvironment: {
            name: "DeleteTeamEnvironment",
            I: G.LtT,
            O: G.JHS,
            kind: $.MethodKind.Unary
          },
          setTeamEnvironmentJson: {
            name: "SetTeamEnvironmentJson",
            I: G.Q6X,
            O: G.Mgd,
            kind: $.MethodKind.Unary
          },
          restoreEnvironmentVersion: {
            name: "RestoreEnvironmentVersion",
            I: G.Vbg,
            O: G.d29,
            kind: $.MethodKind.Unary
          },
          listEnvironments: {
            name: "ListEnvironments",
            I: G.Cwe,
            O: G.A$2,
            kind: $.MethodKind.Unary
          },
          getEnvironment: {
            name: "GetEnvironment",
            I: G.pgg,
            O: G.$KW,
            kind: $.MethodKind.Unary
          },
          renameEnvironment: {
            name: "RenameEnvironment",
            I: G.JAJ,
            O: G.V7U,
            kind: $.MethodKind.Unary
          },
          migrateEnvironmentToOrigin: {
            name: "MigrateEnvironmentToOrigin",
            I: G.Ppp,
            O: G.fSg,
            kind: $.MethodKind.Unary
          },
          duplicateEnvironment: {
            name: "DuplicateEnvironment",
            I: G.cRl,
            O: G.GiL,
            kind: $.MethodKind.Unary
          },
          listEnvironmentBuilds: {
            name: "ListEnvironmentBuilds",
            I: G.KwZ,
            O: G.c3J,
            kind: $.MethodKind.Unary
          },
          getEnvironmentActiveBuild: {
            name: "GetEnvironmentActiveBuild",
            I: G.nqG,
            O: G.Xfg,
            kind: $.MethodKind.Unary
          },
          getEnvironmentPersistentRecurringBuildFailures: {
            name: "GetEnvironmentPersistentRecurringBuildFailures",
            I: G.YNC,
            O: G.kfr,
            kind: $.MethodKind.Unary
          },
          getEnvironmentBuild: {
            name: "GetEnvironmentBuild",
            I: G.VgC,
            O: G.rQh,
            kind: $.MethodKind.Unary
          },
          getEnvironmentBuildConfig: {
            name: "GetEnvironmentBuildConfig",
            I: G.$2f,
            O: G.leV,
            kind: $.MethodKind.Unary
          },
          updateEnvironmentBuild: {
            name: "UpdateEnvironmentBuild",
            I: G.eqt,
            O: G.oRi,
            kind: $.MethodKind.Unary
          },
          triggerEnvironmentBuild: {
            name: "TriggerEnvironmentBuild",
            I: G.D7y,
            O: G.tTg,
            kind: $.MethodKind.Unary
          },
          attachEnvironmentBuildLog: {
            name: "AttachEnvironmentBuildLog",
            I: G.mmt,
            O: G.iSl,
            kind: $.MethodKind.ServerStreaming
          },
          cancelEnvironmentBuild: {
            name: "CancelEnvironmentBuild",
            I: G.XXX,
            O: G.ZzM,
            kind: $.MethodKind.Unary
          },
          getEnvironmentBuildSettings: {
            name: "GetEnvironmentBuildSettings",
            I: G.Ctm,
            O: G.I4r,
            kind: $.MethodKind.Unary
          },
          updateEnvironmentBuildSettings: {
            name: "UpdateEnvironmentBuildSettings",
            I: G.nk$,
            O: G.xQ,
            kind: $.MethodKind.Unary
          },
          resolveOrCreateMultiRepoEnvironment: {
            name: "ResolveOrCreateMultiRepoEnvironment",
            I: G.fTZ,
            O: G.LKF,
            kind: $.MethodKind.Unary
          },
          resolveOrCreateDraftEnvironment: {
            name: "ResolveOrCreateDraftEnvironment",
            I: G.DuM,
            O: G.brK,
            kind: $.MethodKind.Unary
          },
          snapshotAndSaveEnvironment: {
            name: "SnapshotAndSaveEnvironment",
            I: G.jnd,
            O: G.Dkj,
            kind: $.MethodKind.Unary
          },
          listReposWithLocalEnvironment: {
            name: "ListReposWithLocalEnvironment",
            I: G.T_4,
            O: G.XVt,
            kind: $.MethodKind.Unary
          },
          markBackgroundComposerRead: {
            name: "MarkBackgroundComposerRead",
            I: G.FZx,
            O: G.t8V,
            kind: $.MethodKind.Unary
          },
          markBackgroundComposerUnread: {
            name: "MarkBackgroundComposerUnread",
            I: G.qfW,
            O: G.WZT,
            kind: $.MethodKind.Unary
          },
          advanceBackgroundComposerReadCursor: {
            name: "AdvanceBackgroundComposerReadCursor",
            I: G.A6L,
            O: G.UcJ,
            kind: $.MethodKind.Unary
          },
          notifyBackgroundComposerShown: {
            name: "NotifyBackgroundComposerShown",
            I: G.emS,
            O: G.Ckz,
            kind: $.MethodKind.Unary
          },
          fetchBackgroundComposer: {
            name: "FetchBackgroundComposer",
            I: G.STY,
            O: G.IUx,
            kind: $.MethodKind.Unary
          },
          getTurnSummaryBackgroundComposer: {
            name: "GetTurnSummaryBackgroundComposer",
            I: G.zoE,
            O: G.lEW,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerName: {
            name: "GetBackgroundComposerName",
            I: G.t19,
            O: G.lym,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerPrompt: {
            name: "GetBackgroundComposerPrompt",
            I: G.ETN,
            O: G.YrB,
            kind: $.MethodKind.Unary
          },
          readBinaryFile: {
            name: "ReadBinaryFile",
            I: G.nSy,
            O: G.TV9,
            kind: $.MethodKind.Unary
          },
          listBackgroundComposerArtifacts: {
            name: "ListBackgroundComposerArtifacts",
            I: G.bGX,
            O: G.dKy,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerArtifact: {
            name: "GetBackgroundComposerArtifact",
            I: G.QN3,
            O: G.m_2,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerArtifactBytes: {
            name: "GetBackgroundComposerArtifactBytes",
            I: G.tnE,
            O: G.fPH,
            kind: $.MethodKind.Unary
          },
          streamBackgroundComposerArtifact: {
            name: "StreamBackgroundComposerArtifact",
            I: G.etb,
            O: G.qho,
            kind: $.MethodKind.ServerStreaming
          },
          listSharedBackgroundComposerArtifacts: {
            name: "ListSharedBackgroundComposerArtifacts",
            I: G.s6$,
            O: G.Eg9,
            kind: $.MethodKind.Unary
          },
          shareBackgroundComposerArtifact: {
            name: "ShareBackgroundComposerArtifact",
            I: G.Bs6,
            O: G.p$w,
            kind: $.MethodKind.Unary
          },
          unshareBackgroundComposerArtifact: {
            name: "UnshareBackgroundComposerArtifact",
            I: G.WdU,
            O: G._hK,
            kind: $.MethodKind.Unary
          },
          getPublicBackgroundComposerArtifact: {
            name: "GetPublicBackgroundComposerArtifact",
            I: G.dBV,
            O: G.lcJ,
            kind: $.MethodKind.Unary
          },
          updateBackgroundComposerUserSettings: {
            name: "UpdateBackgroundComposerUserSettings",
            I: G.rtk,
            O: G.B70,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerUserSettings: {
            name: "GetBackgroundComposerUserSettings",
            I: G.knx,
            O: G.c3R,
            kind: $.MethodKind.Unary
          },
          updateBackgroundComposerEnvironment: {
            name: "UpdateBackgroundComposerEnvironment",
            I: G.aSW,
            O: G.yMG,
            kind: $.MethodKind.Unary
          },
          getRepositoryBranches: {
            name: "GetRepositoryBranches",
            I: G.wfJ,
            O: G.Y11,
            kind: $.MethodKind.Unary
          },
          getRepositoryDefaultBranch: {
            name: "GetRepositoryDefaultBranch",
            I: G.tUI,
            O: G.VFP,
            kind: $.MethodKind.Unary
          },
          getPullRequestMergeStatus: {
            name: "GetPullRequestMergeStatus",
            I: G.O9v,
            O: G.Kjz,
            kind: $.MethodKind.Unary
          },
          getDetailedPullRequestStatus: {
            name: "GetDetailedPullRequestStatus",
            I: G.G6j,
            O: G.kT7,
            kind: $.MethodKind.Unary
          },
          checkPullRequestMergeability: {
            name: "CheckPullRequestMergeability",
            I: G.kz7,
            O: G.IRR,
            kind: $.MethodKind.Unary
          },
          getPullRequestDiscussions: {
            name: "GetPullRequestDiscussions",
            I: G.VDi,
            O: G.Lh4,
            kind: $.MethodKind.Unary
          },
          getPullRequestCommits: {
            name: "GetPullRequestCommits",
            I: G.W$u,
            O: G.KtS,
            kind: $.MethodKind.Unary
          },
          getPullRequestTimelineEvents: {
            name: "GetPullRequestTimelineEvents",
            I: G.EtC,
            O: G.kNC,
            kind: $.MethodKind.Unary
          },
          replyToReviewThread: {
            name: "ReplyToReviewThread",
            I: G.Paz,
            O: G.RS3,
            kind: $.MethodKind.Unary
          },
          resolveReviewThread: {
            name: "ResolveReviewThread",
            I: G.YJS,
            O: G.I10,
            kind: $.MethodKind.Unary
          },
          unresolveReviewThread: {
            name: "UnresolveReviewThread",
            I: G.f6P,
            O: G.mAw,
            kind: $.MethodKind.Unary
          },
          deletePullRequestReviewComment: {
            name: "DeletePullRequestReviewComment",
            I: G.uG2,
            O: G.Wq8,
            kind: $.MethodKind.Unary
          },
          addPullRequestReviewComment: {
            name: "AddPullRequestReviewComment",
            I: G._hm,
            O: G.IWb,
            kind: $.MethodKind.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: G.Iu7,
            O: G.o0u,
            kind: $.MethodKind.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: G.uor,
            O: G.eep,
            kind: $.MethodKind.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: G.LIf,
            O: G.JmB,
            kind: $.MethodKind.Unary
          },
          convertPullRequestFromDraft: {
            name: "ConvertPullRequestFromDraft",
            I: G.MjE,
            O: G.Wmt,
            kind: $.MethodKind.Unary
          },
          updatePullRequestBranch: {
            name: "UpdatePullRequestBranch",
            I: G.RU,
            O: G.NNE,
            kind: $.MethodKind.Unary
          },
          registerPushNotificationToken: {
            name: "RegisterPushNotificationToken",
            I: G.nL3,
            O: G.pXc,
            kind: $.MethodKind.Unary
          },
          deletePushNotificationToken: {
            name: "DeletePushNotificationToken",
            I: G.dbI,
            O: G.bt2,
            kind: $.MethodKind.Unary
          },
          resolveOriginAgentApproval: {
            name: "ResolveOriginAgentApproval",
            I: G.c2F,
            O: G._bb,
            kind: $.MethodKind.Unary
          },
          getOriginAgentApproval: {
            name: "GetOriginAgentApproval",
            I: G.Ugu,
            O: G.mZT,
            kind: $.MethodKind.Unary
          },
          syncLiveActivity: {
            name: "SyncLiveActivity",
            I: G._ps,
            O: G.Kft,
            kind: $.MethodKind.Unary
          },
          deleteLiveActivity: {
            name: "DeleteLiveActivity",
            I: G.ccq,
            O: G.car,
            kind: $.MethodKind.Unary
          },
          verifyBackgroundComposerAccess: {
            name: "VerifyBackgroundComposerAccess",
            I: G.BUE,
            O: G.LIp,
            kind: $.MethodKind.Unary
          },
          startSlackStreamingForFollowup: {
            name: "StartSlackStreamingForFollowup",
            I: G.d$o,
            O: G.Dtj,
            kind: $.MethodKind.Unary
          },
          startGithubStreamingForFollowup: {
            name: "StartGithubStreamingForFollowup",
            I: G.Mng,
            O: G.WO7,
            kind: $.MethodKind.Unary
          },
          startLinearStreamingForFollowup: {
            name: "StartLinearStreamingForFollowup",
            I: G.Onu,
            O: G.ej_,
            kind: $.MethodKind.Unary
          },
          getGithubInstallations: {
            name: "GetGithubInstallations",
            I: ee.kcC,
            O: ee.UYU,
            kind: $.MethodKind.Unary
          },
          fetchAllInstallationRepos: {
            name: "FetchAllInstallationRepos",
            I: ee.UfC,
            O: ee.gJO,
            kind: $.MethodKind.Unary
          },
          getBackgroundComposerVmUsage: {
            name: "GetBackgroundComposerVmUsage",
            I: G.aw2,
            O: G.usA,
            kind: $.MethodKind.Unary
          },
          getCloudAgentDebugDetails: {
            name: "GetCloudAgentDebugDetails",
            I: G.jC6,
            O: G.b$5,
            kind: $.MethodKind.Unary
          },
          getCloudAgentMemoryDbLogs: {
            name: "GetCloudAgentMemoryDbLogs",
            I: G.CkI,
            O: G.wbS,
            kind: $.MethodKind.Unary
          },
          createAgentShare: {
            name: "CreateAgentShare",
            I: G.I2o,
            O: G.S93,
            kind: $.MethodKind.Unary
          },
          getAgentSharePreview: {
            name: "GetAgentSharePreview",
            I: G.qtI,
            O: G.Y6D,
            kind: $.MethodKind.Unary
          },
          listPrivateWorkers: {
            name: "ListPrivateWorkers",
            I: G.eQJ,
            O: G.Kqy,
            kind: $.MethodKind.Unary
          },
          listPrivateWorkerPools: {
            name: "ListPrivateWorkerPools",
            I: G.skc,
            O: G.A8n,
            kind: $.MethodKind.Unary
          },
          listPlacementGrants: {
            name: "ListPlacementGrants",
            I: G.chA,
            O: G.iWX,
            kind: $.MethodKind.Unary
          },
          updatePlacementGrants: {
            name: "UpdatePlacementGrants",
            I: G.pYO,
            O: G.BF4,
            kind: $.MethodKind.Unary
          },
          registerPrivateWorkerPool: {
            name: "RegisterPrivateWorkerPool",
            I: G.__2,
            O: G.Cak,
            kind: $.MethodKind.Unary
          },
          deregisterPrivateWorkerPool: {
            name: "DeregisterPrivateWorkerPool",
            I: G.TwX,
            O: G.d8w,
            kind: $.MethodKind.Unary
          },
          adminListUserPrivateWorkers: {
            name: "AdminListUserPrivateWorkers",
            I: G.kAU,
            O: G.AOw,
            kind: $.MethodKind.Unary
          },
          adminKillBackgroundComposer: {
            name: "AdminKillBackgroundComposer",
            I: G.tBI,
            O: G.hGF,
            kind: $.MethodKind.Unary
          },
          adminSettleInteraction: {
            name: "AdminSettleInteraction",
            I: G.wcy,
            O: G._pH,
            kind: $.MethodKind.Unary
          },
          adminUnparkFollowups: {
            name: "AdminUnparkFollowups",
            I: G.fHd,
            O: G.n0f,
            kind: $.MethodKind.Unary
          },
          adminListActiveBackgroundComposers: {
            name: "AdminListActiveBackgroundComposers",
            I: G.Uig,
            O: G.Qm7,
            kind: $.MethodKind.Unary
          },
          adminKillAllActiveBackgroundComposers: {
            name: "AdminKillAllActiveBackgroundComposers",
            I: G.Z26,
            O: G.pNw,
            kind: $.MethodKind.Unary
          },
          listPendingPrivateWorkerRequests: {
            name: "ListPendingPrivateWorkerRequests",
            I: G.eUR,
            O: G.uuM,
            kind: $.MethodKind.Unary
          },
          streamPendingPrivateWorkerRequests: {
            name: "StreamPendingPrivateWorkerRequests",
            I: G.uic,
            O: G.ucH,
            kind: $.MethodKind.ServerStreaming
          },
          claimPendingPrivateWorkerRequest: {
            name: "ClaimPendingPrivateWorkerRequest",
            I: G.vv1,
            O: G.xPf,
            kind: $.MethodKind.Unary
          },
          releasePrivateWorkerClaim: {
            name: "ReleasePrivateWorkerClaim",
            I: G.evp,
            O: G.QwO,
            kind: $.MethodKind.Unary
          },
          failPrivateWorkerClaim: {
            name: "FailPrivateWorkerClaim",
            I: G.XOW,
            O: G.$zu,
            kind: $.MethodKind.Unary
          },
          getPrivateWorkersSummary: {
            name: "GetPrivateWorkersSummary",
            I: G.WcO,
            O: G.EpF,
            kind: $.MethodKind.Unary
          },
          getPrivateWorker: {
            name: "GetPrivateWorker",
            I: G.p4E,
            O: G.Jnn,
            kind: $.MethodKind.Unary
          },
          releasePrivateWorker: {
            name: "ReleasePrivateWorker",
            I: G.EJE,
            O: G.sRE,
            kind: $.MethodKind.Unary
          },
          batchRefreshPullRequestStatus: {
            name: "BatchRefreshPullRequestStatus",
            I: G.FCY,
            O: G.B9R,
            kind: $.MethodKind.Unary
          },
          listAgentStores: {
            name: "ListAgentStores",
            I: o.vz,
            O: o.xL,
            kind: $.MethodKind.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: o.uH,
            O: o.i1,
            kind: $.MethodKind.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: o.uj,
            O: o.Em,
            kind: $.MethodKind.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: o.Hr,
            O: o._I,
            kind: $.MethodKind.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: o.V8,
            O: o.ph,
            kind: $.MethodKind.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: o.dy,
            O: o.Nj,
            kind: $.MethodKind.Unary
          },
          writeCanvas: {
            name: "WriteCanvas",
            I: G.rFS,
            O: G.sa6,
            kind: $.MethodKind.Unary
          },
          readCanvas: {
            name: "ReadCanvas",
            I: G.yVw,
            O: G.MuG,
            kind: $.MethodKind.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: o.JN,
            O: o.NS,
            kind: $.MethodKind.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: o.zc,
            O: o.p0,
            kind: $.MethodKind.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: o.rX,
            O: o.X8,
            kind: $.MethodKind.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: o.xN,
            O: o.tK,
            kind: $.MethodKind.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: o.WJ,
            O: o.GL,
            kind: $.MethodKind.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: o.bB,
            O: o.t3,
            kind: $.MethodKind.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: o.mr,
            O: o.U4,
            kind: $.MethodKind.Unary
          },
          presignPromptUpload: {
            name: "PresignPromptUpload",
            I: G.Nox,
            O: G.pr,
            kind: $.MethodKind.Unary
          },
          completePromptUpload: {
            name: "CompletePromptUpload",
            I: G.mz8,
            O: G.kwT,
            kind: $.MethodKind.Unary
          },
          abortPromptUpload: {
            name: "AbortPromptUpload",
            I: G.VPy,
            O: G.r5i,
            kind: $.MethodKind.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: o.rd,
            O: o.N5,
            kind: $.MethodKind.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: o.a1,
            O: o.aZ,
            kind: $.MethodKind.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: o.sc,
            O: o.qZ,
            kind: $.MethodKind.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: o.bH,
            O: o.Hm,
            kind: $.MethodKind.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: o.uM,
            O: o.OM,
            kind: $.MethodKind.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: o.q5,
            O: o.q$,
            kind: $.MethodKind.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: o.FF,
            O: o.xQ,
            kind: $.MethodKind.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: o.I1,
            O: o.aU,
            kind: $.MethodKind.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: o.FT,
            O: o.fp,
            kind: $.MethodKind.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: o.Og,
            O: o.Qv,
            kind: $.MethodKind.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: o.WQ,
            O: o.op,
            kind: $.MethodKind.Unary
          },
          provisionSyntheticsServiceAccounts: {
            name: "ProvisionSyntheticsServiceAccounts",
            I: G.aCR,
            O: G.euU,
            kind: $.MethodKind.Unary
          },
          startCloudAgentLoadTest: {
            name: "StartCloudAgentLoadTest",
            I: G.O3Q,
            O: G.k_c,
            kind: $.MethodKind.Unary
          },
          ensureModelRoutingLoadTestStarted: {
            name: "EnsureModelRoutingLoadTestStarted",
            I: G.ELT,
            O: G.qmY,
            kind: $.MethodKind.Unary
          },
          cancelModelRoutingLoadTest: {
            name: "CancelModelRoutingLoadTest",
            I: G.rOM,
            O: G.jlp,
            kind: $.MethodKind.Unary
          },
          mintCustomerPrivatelinkProxyToken: {
            name: "MintCustomerPrivatelinkProxyToken",
            I: G.Ghl,
            O: G.ODu,
            kind: $.MethodKind.Unary
          },
          listCustomerPrivatelinkAllowedHosts: {
            name: "ListCustomerPrivatelinkAllowedHosts",
            I: G.sHj,
            O: G.U1W,
            kind: $.MethodKind.Unary
          },
          adminListTeamNamedAgents: {
            name: "AdminListTeamNamedAgents",
            I: G.hgq,
            O: G.Zd1,
            kind: $.MethodKind.Unary
          },
          adminDeleteNamedAgent: {
            name: "AdminDeleteNamedAgent",
            I: G.E6n,
            O: G.gaC,
            kind: $.MethodKind.Unary
          },
          listKeyrings: {
            name: "ListKeyrings",
            I: G.wLB,
            O: G.QHD,
            kind: $.MethodKind.Unary
          },
          getKeyring: {
            name: "GetKeyring",
            I: G.jL$,
            O: G.x7$,
            kind: $.MethodKind.Unary
          },
          createKeyring: {
            name: "CreateKeyring",
            I: G.xRg,
            O: G.ZGp,
            kind: $.MethodKind.Unary
          },
          createKeyringFromTeamSecrets: {
            name: "CreateKeyringFromTeamSecrets",
            I: G.$bT,
            O: G.fOq,
            kind: $.MethodKind.Unary
          },
          copyTeamSecretsToKeyring: {
            name: "CopyTeamSecretsToKeyring",
            I: G.dKf,
            O: G.T0_,
            kind: $.MethodKind.Unary
          },
          renameKeyring: {
            name: "RenameKeyring",
            I: G.BmM,
            O: G.n4S,
            kind: $.MethodKind.Unary
          },
          deleteKeyring: {
            name: "DeleteKeyring",
            I: G.u_9,
            O: G.OEK,
            kind: $.MethodKind.Unary
          },
          listKeyringSecrets: {
            name: "ListKeyringSecrets",
            I: G.kpM,
            O: G.Ell,
            kind: $.MethodKind.Unary
          },
          createKeyringSecret: {
            name: "CreateKeyringSecret",
            I: G.HWL,
            O: G.LHM,
            kind: $.MethodKind.Unary
          },
          updateKeyringSecret: {
            name: "UpdateKeyringSecret",
            I: G.Ohy,
            O: G.koZ,
            kind: $.MethodKind.Unary
          },
          revokeKeyringSecret: {
            name: "RevokeKeyringSecret",
            I: G.VyU,
            O: G.Zfl,
            kind: $.MethodKind.Unary
          },
          listKeyringGrants: {
            name: "ListKeyringGrants",
            I: G.yRi,
            O: G.cEv,
            kind: $.MethodKind.Unary
          },
          grantKeyringPermissions: {
            name: "GrantKeyringPermissions",
            I: G.z8w,
            O: G.Vcn,
            kind: $.MethodKind.Unary
          },
          updateKeyringPermissions: {
            name: "UpdateKeyringPermissions",
            I: G.OAc,
            O: G.iec,
            kind: $.MethodKind.Unary
          },
          revokeKeyringPermissions: {
            name: "RevokeKeyringPermissions",
            I: G.dcP,
            O: G.n2e,
            kind: $.MethodKind.Unary
          }
        }
      };