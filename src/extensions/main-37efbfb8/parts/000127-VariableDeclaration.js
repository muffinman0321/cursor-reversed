const jre = ws.makeEnum("agent.v1.ResourceScope", [{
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
      Yre = ws.makeEnum("agent.v1.ResourcePressure", [{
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
      Jre = ws.makeMessageType("agent.v1.ResourceLimits", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(jre)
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
      zre = ws.makeMessageType("agent.v1.ResourceSample", () => [{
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
        T: ws.getEnumType(Yre)
      }]),
      Xre = ws.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
        no: 1,
        name: "limits",
        kind: "message",
        T: Jre
      }, {
        no: 2,
        name: "current",
        kind: "message",
        T: zre
      }, {
        no: 3,
        name: "history",
        kind: "message",
        T: zre,
        repeated: !0
      }, {
        no: 4,
        name: "next_cursor",
        kind: "scalar",
        T: 9
      }]),
      Qre = {
        typeName: "aiserver.v1.BackgroundComposerService",
        methods: {
          listBackgroundComposers: {
            name: "ListBackgroundComposers",
            I: t5,
            O: D5,
            kind: Os.Unary
          },
          listPrBackgroundComposers: {
            name: "ListPrBackgroundComposers",
            I: k6,
            O: h6,
            kind: Os.Unary
          },
          pinBackgroundComposers: {
            name: "PinBackgroundComposers",
            I: A5,
            O: O5,
            kind: Os.Unary
          },
          unpinBackgroundComposers: {
            name: "UnpinBackgroundComposers",
            I: M5,
            O: P5,
            kind: Os.Unary
          },
          attachBackgroundComposer: {
            name: "AttachBackgroundComposer",
            I: i8,
            O: m8,
            kind: Os.ServerStreaming
          },
          streamConversation: {
            name: "StreamConversation",
            I: d8,
            O: _8,
            kind: Os.ServerStreaming
          },
          getLatestAgentConversationState: {
            name: "GetLatestAgentConversationState",
            I: w8,
            O: O8,
            kind: Os.Unary
          },
          getBlobForAgentKV: {
            name: "GetBlobForAgentKV",
            I: M8,
            O: P8,
            kind: Os.Unary
          },
          getConversationPage: {
            name: "GetConversationPage",
            I: D8,
            O: U8,
            kind: Os.Unary
          },
          attachBackgroundComposerLogs: {
            name: "AttachBackgroundComposerLogs",
            I: s8,
            O: o8,
            kind: Os.ServerStreaming
          },
          attachAgentStartupTrace: {
            name: "AttachAgentStartupTrace",
            I: Voe,
            O: Woe,
            kind: Os.ServerStreaming
          },
          startBackgroundComposerFromSnapshot: {
            name: "StartBackgroundComposerFromSnapshot",
            I: H5,
            O: J5,
            kind: Os.Unary
          },
          startCloudOnboarding: {
            name: "StartCloudOnboarding",
            I: z5,
            O: J5,
            kind: Os.Unary
          },
          startChangeMonitorOnboarding: {
            name: "StartChangeMonitorOnboarding",
            I: X5,
            O: J5,
            kind: Os.Unary
          },
          ensureMainBot: {
            name: "EnsureMainBot",
            I: Q5,
            O: Z5,
            kind: Os.Unary
          },
          startCloudOnboardingHeuristicEnvSetup: {
            name: "StartCloudOnboardingHeuristicEnvSetup",
            I: e8,
            O: a8,
            kind: Os.Unary
          },
          forkBackgroundComposer: {
            name: "ForkBackgroundComposer",
            I: n8,
            O: t8,
            kind: Os.Unary
          },
          startSideChatBackgroundComposer: {
            name: "StartSideChatBackgroundComposer",
            I: l6,
            O: p6,
            kind: Os.Unary
          },
          listBackgroundComposerChildren: {
            name: "ListBackgroundComposerChildren",
            I: c6,
            O: u6,
            kind: Os.Unary
          },
          makePRBackgroundComposer: {
            name: "MakePRBackgroundComposer",
            I: Z6,
            O: e5,
            kind: Os.Unary
          },
          openPRBackgroundComposer: {
            name: "OpenPRBackgroundComposer",
            I: a5,
            O: n5,
            kind: Os.Unary
          },
          getBackgroundComposerStatus: {
            name: "GetBackgroundComposerStatus",
            I: K8,
            O: j8,
            kind: Os.Unary
          },
          addAsyncFollowupBackgroundComposer: {
            name: "AddAsyncFollowupBackgroundComposer",
            I: Y8,
            O: J8,
            kind: Os.Unary
          },
          injectBackgroundComposerContext: {
            name: "InjectBackgroundComposerContext",
            I: z8,
            O: X8,
            kind: Os.Unary
          },
          submitInteractionResponseBackgroundComposer: {
            name: "SubmitInteractionResponseBackgroundComposer",
            I: Z8,
            O: e7,
            kind: Os.Unary
          },
          listPendingFollowups: {
            name: "ListPendingFollowups",
            I: n7,
            O: s7,
            kind: Os.Unary
          },
          updatePendingFollowup: {
            name: "UpdatePendingFollowup",
            I: o7,
            O: r7,
            kind: Os.Unary
          },
          deletePendingFollowup: {
            name: "DeletePendingFollowup",
            I: i7,
            O: m7,
            kind: Os.Unary
          },
          reorderPendingFollowup: {
            name: "ReorderPendingFollowup",
            I: d7,
            O: l7,
            kind: Os.Unary
          },
          submitPendingFollowupNow: {
            name: "SubmitPendingFollowupNow",
            I: p7,
            O: c7,
            kind: Os.Unary
          },
          markFollowupEditing: {
            name: "MarkFollowupEditing",
            I: u7,
            O: T7,
            kind: Os.Unary
          },
          getCursorServerUrl: {
            name: "GetCursorServerUrl",
            I: Y6,
            O: J6,
            kind: Os.Unary
          },
          warmCursorServerDownload: {
            name: "WarmCursorServerDownload",
            I: X6,
            O: Q6,
            kind: Os.Unary
          },
          preWarmPod: {
            name: "PreWarmPod",
            I: D3,
            O: U3,
            kind: Os.Unary
          },
          wakeBackgroundComposer: {
            name: "WakeBackgroundComposer",
            I: F3,
            O: L3,
            kind: Os.Unary
          },
          pauseBackgroundComposer: {
            name: "PauseBackgroundComposer",
            I: U6,
            O: F6,
            kind: Os.Unary
          },
          cancelBackgroundComposerToolCall: {
            name: "CancelBackgroundComposerToolCall",
            I: L6,
            O: x6,
            kind: Os.Unary
          },
          resumeBackgroundComposer: {
            name: "ResumeBackgroundComposer",
            I: K6,
            O: j6,
            kind: Os.Unary
          },
          archiveBackgroundComposer: {
            name: "ArchiveBackgroundComposer",
            I: G6,
            O: B6,
            kind: Os.Unary
          },
          archiveRepoBackgroundComposers: {
            name: "ArchiveRepoBackgroundComposers",
            I: q6,
            O: W6,
            kind: Os.Unary
          },
          deleteBackgroundComposer: {
            name: "DeleteBackgroundComposer",
            I: H6,
            O: $6,
            kind: Os.Unary
          },
          getBackgroundComposerInfo: {
            name: "GetBackgroundComposerInfo",
            I: E7,
            O: P7,
            kind: Os.Unary
          },
          getBackgroundComposerEnvironmentVersion: {
            name: "GetBackgroundComposerEnvironmentVersion",
            I: kae,
            O: hae,
            kind: Os.Unary
          },
          getEnvironmentHistory: {
            name: "GetEnvironmentHistory",
            I: Rae,
            O: Nae,
            kind: Os.Unary
          },
          getBackgroundComposerTimings: {
            name: "GetBackgroundComposerTimings",
            I: y7,
            O: D7,
            kind: Os.Unary
          },
          getBackgroundComposerRepositoryInfo: {
            name: "GetBackgroundComposerRepositoryInfo",
            I: U7,
            O: F7,
            kind: Os.Unary
          },
          getMachine: {
            name: "GetMachine",
            I: L7,
            O: W7,
            kind: Os.Unary
          },
          listWorkspaceFiles: {
            name: "ListWorkspaceFiles",
            I: H7,
            O: $7,
            kind: Os.Unary
          },
          desktopLease: {
            name: "DesktopLease",
            I: j7,
            O: Y7,
            kind: Os.Unary
          },
          getMachineResourceUsage: {
            name: "GetMachineResourceUsage",
            I: K7,
            O: Xre,
            kind: Os.Unary
          },
          listDetailedBackgroundComposers: {
            name: "ListDetailedBackgroundComposers",
            I: f6,
            O: v6,
            kind: Os.Unary
          },
          listCloudAgentRunsForDashboard: {
            name: "ListCloudAgentRunsForDashboard",
            I: R6,
            O: C6,
            kind: Os.Unary
          },
          aggregateCloudAgentRunsForDashboard: {
            name: "AggregateCloudAgentRunsForDashboard",
            I: I6,
            O: w6,
            kind: Os.Unary
          },
          getCloudAgentRunForDashboard: {
            name: "GetCloudAgentRunForDashboard",
            I: A6,
            O: O6,
            kind: Os.Unary
          },
          listCloudAgentRunEventsForDashboard: {
            name: "ListCloudAgentRunEventsForDashboard",
            I: P6,
            O: D6,
            kind: Os.Unary
          },
          listNamedAgents: {
            name: "ListNamedAgents",
            I: p5,
            O: c5,
            kind: Os.Unary
          },
          listNamedAgentSessions: {
            name: "ListNamedAgentSessions",
            I: u5,
            O: T5,
            kind: Os.Unary
          },
          listEventSubscriptions: {
            name: "ListEventSubscriptions",
            I: g5,
            O: k5,
            kind: Os.Unary
          },
          closeEventSubscription: {
            name: "CloseEventSubscription",
            I: h5,
            O: f5,
            kind: Os.Unary
          },
          getGithubAccessTokenForRepos: {
            name: "GetGithubAccessTokenForRepos",
            I: J7,
            O: z7,
            kind: Os.Unary
          },
          makeGithubRequest: {
            name: "MakeGithubRequest",
            I: Q7,
            O: Z7,
            kind: Os.Unary
          },
          getBackgroundComposerDiffDetails: {
            name: "GetBackgroundComposerDiffDetails",
            I: r6,
            O: m6,
            kind: Os.Unary
          },
          getOptimizedDiffDetails: {
            name: "GetOptimizedDiffDetails",
            I: q9,
            O: V9,
            kind: Os.Unary
          },
          getBackgroundComposerChangesHash: {
            name: "GetBackgroundComposerChangesHash",
            I: s6,
            O: o6,
            kind: Os.Unary
          },
          getBackgroundComposerPullRequest: {
            name: "GetBackgroundComposerPullRequest",
            I: nee,
            O: tee,
            kind: Os.Unary
          },
          refreshGithubAccessTokenInBackgroundComposer: {
            name: "RefreshGithubAccessTokenInBackgroundComposer",
            I: A3,
            O: O3,
            kind: Os.Unary
          },
          createBackgroundComposerPod: {
            name: "CreateBackgroundComposerPod",
            I: M3,
            O: P3,
            kind: Os.Unary
          },
          attachBackgroundComposerPod: {
            name: "AttachBackgroundComposerPod",
            I: x3,
            O: G3,
            kind: Os.ServerStreaming
          },
          createBackgroundComposerPodSnapshot: {
            name: "CreateBackgroundComposerPodSnapshot",
            I: q3,
            O: V3,
            kind: Os.Unary
          },
          changeBackgroundComposerSnapshotVisibility: {
            name: "ChangeBackgroundComposerSnapshotVisibility",
            I: W3,
            O: $3,
            kind: Os.Unary
          },
          getBackgroundComposerSnapshotInfo: {
            name: "GetBackgroundComposerSnapshotInfo",
            I: K3,
            O: j3,
            kind: Os.Unary
          },
          listBackgroundComposerSnapshotsByBcId: {
            name: "ListBackgroundComposerSnapshotsByBcId",
            I: Y3,
            O: z3,
            kind: Os.Unary
          },
          listBackgroundComposerSnapshotStatusesByBcIds: {
            name: "ListBackgroundComposerSnapshotStatusesByBcIds",
            I: X3,
            O: Z3,
            kind: Os.Unary
          },
          getBackgroundComposerSnapshotState: {
            name: "GetBackgroundComposerSnapshotState",
            I: e6,
            O: a6,
            kind: Os.Unary
          },
          watchBackgroundComposerSnapshotState: {
            name: "WatchBackgroundComposerSnapshotState",
            I: n6,
            O: t6,
            kind: Os.ServerStreaming
          },
          getBackgroundComposerConversation: {
            name: "GetBackgroundComposerConversation",
            I: eee,
            O: aee,
            kind: Os.Unary
          },
          renameBackgroundComposer: {
            name: "RenameBackgroundComposer",
            I: K9,
            O: j9,
            kind: Os.Unary
          },
          saveCloudAgentVoiceCall: {
            name: "SaveCloudAgentVoiceCall",
            I: $re,
            O: Kre,
            kind: Os.Unary
          },
          updateProjectAppearance: {
            name: "UpdateProjectAppearance",
            I: z9,
            O: X9,
            kind: Os.Unary
          },
          seedStagedProjects: {
            name: "SeedStagedProjects",
            I: t4,
            O: s4,
            kind: Os.Unary
          },
          listStagedProjects: {
            name: "ListStagedProjects",
            I: r4,
            O: i4,
            kind: Os.Unary
          },
          dismissStagedProject: {
            name: "DismissStagedProject",
            I: m4,
            O: d4,
            kind: Os.Unary
          },
          previewStagedProjects: {
            name: "PreviewStagedProjects",
            I: l4,
            O: E4,
            kind: Os.Unary
          },
          deleteStagedProjects: {
            name: "DeleteStagedProjects",
            I: p4,
            O: c4,
            kind: Os.Unary
          },
          publishBackgroundComposerTempRepo: {
            name: "PublishBackgroundComposerTempRepo",
            I: S4,
            O: N4,
            kind: Os.Unary
          },
          reparentBackgroundComposer: {
            name: "ReparentBackgroundComposer",
            I: C4,
            O: I4,
            kind: Os.Unary
          },
          setWorkerManager: {
            name: "SetWorkerManager",
            I: b4,
            O: w4,
            kind: Os.Unary
          },
          createProjectWorker: {
            name: "CreateProjectWorker",
            I: A4,
            O: O4,
            kind: Os.Unary
          },
          joinProject: {
            name: "JoinProject",
            I: M4,
            O: P4,
            kind: Os.Unary
          },
          listProjectSessions: {
            name: "ListProjectSessions",
            I: D4,
            O: L4,
            kind: Os.Unary
          },
          inviteToProject: {
            name: "InviteToProject",
            I: x4,
            O: G4,
            kind: Os.Unary
          },
          listMyProjectInvites: {
            name: "ListMyProjectInvites",
            I: B4,
            O: V4,
            kind: Os.Unary
          },
          declineProjectInvite: {
            name: "DeclineProjectInvite",
            I: W4,
            O: H4,
            kind: Os.Unary
          },
          removeFromProject: {
            name: "RemoveFromProject",
            I: $4,
            O: K4,
            kind: Os.Unary
          },
          getProjectTrackedTasks: {
            name: "GetProjectTrackedTasks",
            I: j4,
            O: Y4,
            kind: Os.Unary
          },
          mutateProjectTrackedTasks: {
            name: "MutateProjectTrackedTasks",
            I: o3,
            O: i3,
            kind: Os.Unary
          },
          clearWorkerManager: {
            name: "ClearWorkerManager",
            I: m3,
            O: d3,
            kind: Os.Unary
          },
          listWorkersForManager: {
            name: "ListWorkersForManager",
            I: l3,
            O: c3,
            kind: Os.Unary
          },
          listProjectSubtrees: {
            name: "ListProjectSubtrees",
            I: u3,
            O: k3,
            kind: Os.Unary
          },
          streamBackgroundComposerUpdates: {
            name: "StreamBackgroundComposerUpdates",
            I: S3,
            O: R3,
            kind: Os.ServerStreaming
          },
          updateBackgroundComposerExperimentalModelOptOut: {
            name: "UpdateBackgroundComposerExperimentalModelOptOut",
            I: b3,
            O: w3,
            kind: Os.Unary
          },
          commitBackgroundComposer: {
            name: "CommitBackgroundComposer",
            I: see,
            O: oee,
            kind: Os.Unary
          },
          setPersonalEnvironmentJson: {
            name: "SetPersonalEnvironmentJson",
            I: mee,
            O: dee,
            kind: Os.Unary
          },
          getPersonalEnvironmentJson: {
            name: "GetPersonalEnvironmentJson",
            I: lee,
            O: pee,
            kind: Os.Unary
          },
          getEnvironmentJsonCandidates: {
            name: "GetEnvironmentJsonCandidates",
            I: cee,
            O: uee,
            kind: Os.Unary
          },
          listPersonalEnvironments: {
            name: "ListPersonalEnvironments",
            I: Tee,
            O: gee,
            kind: Os.Unary
          },
          deletePersonalEnvironmentJson: {
            name: "DeletePersonalEnvironmentJson",
            I: kee,
            O: hee,
            kind: Os.Unary
          },
          publishEnvironment: {
            name: "PublishEnvironment",
            I: fee,
            O: vee,
            kind: Os.Unary
          },
          publishPersonalEnvironment: {
            name: "PublishPersonalEnvironment",
            I: Eee,
            O: yee,
            kind: Os.Unary
          },
          listTeamEnvironments: {
            name: "ListTeamEnvironments",
            I: See,
            O: Nee,
            kind: Os.Unary
          },
          deleteTeamEnvironment: {
            name: "DeleteTeamEnvironment",
            I: Cae,
            O: Iae,
            kind: Os.Unary
          },
          setTeamEnvironmentJson: {
            name: "SetTeamEnvironmentJson",
            I: Aae,
            O: Oae,
            kind: Os.Unary
          },
          restoreEnvironmentVersion: {
            name: "RestoreEnvironmentVersion",
            I: bae,
            O: wae,
            kind: Os.Unary
          },
          listEnvironments: {
            name: "ListEnvironments",
            I: Cee,
            O: bee,
            kind: Os.Unary
          },
          getEnvironment: {
            name: "GetEnvironment",
            I: wee,
            O: Aee,
            kind: Os.Unary
          },
          renameEnvironment: {
            name: "RenameEnvironment",
            I: Oee,
            O: Mee,
            kind: Os.Unary
          },
          migrateEnvironmentToOrigin: {
            name: "MigrateEnvironmentToOrigin",
            I: Pee,
            O: Dee,
            kind: Os.Unary
          },
          duplicateEnvironment: {
            name: "DuplicateEnvironment",
            I: Uee,
            O: Fee,
            kind: Os.Unary
          },
          listEnvironmentBuilds: {
            name: "ListEnvironmentBuilds",
            I: Bee,
            O: qee,
            kind: Os.Unary
          },
          getEnvironmentActiveBuild: {
            name: "GetEnvironmentActiveBuild",
            I: Vee,
            O: Wee,
            kind: Os.Unary
          },
          getEnvironmentPersistentRecurringBuildFailures: {
            name: "GetEnvironmentPersistentRecurringBuildFailures",
            I: Hee,
            O: $ee,
            kind: Os.Unary
          },
          getEnvironmentBuild: {
            name: "GetEnvironmentBuild",
            I: jee,
            O: Yee,
            kind: Os.Unary
          },
          getEnvironmentBuildConfig: {
            name: "GetEnvironmentBuildConfig",
            I: Jee,
            O: zee,
            kind: Os.Unary
          },
          updateEnvironmentBuild: {
            name: "UpdateEnvironmentBuild",
            I: Xee,
            O: Qee,
            kind: Os.Unary
          },
          triggerEnvironmentBuild: {
            name: "TriggerEnvironmentBuild",
            I: Zee,
            O: eae,
            kind: Os.Unary
          },
          attachEnvironmentBuildLog: {
            name: "AttachEnvironmentBuildLog",
            I: aae,
            O: nae,
            kind: Os.ServerStreaming
          },
          cancelEnvironmentBuild: {
            name: "CancelEnvironmentBuild",
            I: tae,
            O: sae,
            kind: Os.Unary
          },
          getEnvironmentBuildSettings: {
            name: "GetEnvironmentBuildSettings",
            I: rae,
            O: iae,
            kind: Os.Unary
          },
          updateEnvironmentBuildSettings: {
            name: "UpdateEnvironmentBuildSettings",
            I: mae,
            O: dae,
            kind: Os.Unary
          },
          resolveOrCreateMultiRepoEnvironment: {
            name: "ResolveOrCreateMultiRepoEnvironment",
            I: lae,
            O: pae,
            kind: Os.Unary
          },
          resolveOrCreateDraftEnvironment: {
            name: "ResolveOrCreateDraftEnvironment",
            I: cae,
            O: uae,
            kind: Os.Unary
          },
          snapshotAndSaveEnvironment: {
            name: "SnapshotAndSaveEnvironment",
            I: Mae,
            O: Uae,
            kind: Os.Unary
          },
          listReposWithLocalEnvironment: {
            name: "ListReposWithLocalEnvironment",
            I: Fae,
            O: xae,
            kind: Os.Unary
          },
          markBackgroundComposerRead: {
            name: "MarkBackgroundComposerRead",
            I: Gae,
            O: Bae,
            kind: Os.Unary
          },
          markBackgroundComposerUnread: {
            name: "MarkBackgroundComposerUnread",
            I: qae,
            O: Vae,
            kind: Os.Unary
          },
          advanceBackgroundComposerReadCursor: {
            name: "AdvanceBackgroundComposerReadCursor",
            I: Wae,
            O: Hae,
            kind: Os.Unary
          },
          notifyBackgroundComposerShown: {
            name: "NotifyBackgroundComposerShown",
            I: H9,
            O: $9,
            kind: Os.Unary
          },
          fetchBackgroundComposer: {
            name: "FetchBackgroundComposer",
            I: $ae,
            O: Kae,
            kind: Os.Unary
          },
          getTurnSummaryBackgroundComposer: {
            name: "GetTurnSummaryBackgroundComposer",
            I: jae,
            O: Yae,
            kind: Os.Unary
          },
          getBackgroundComposerName: {
            name: "GetBackgroundComposerName",
            I: Jae,
            O: zae,
            kind: Os.Unary
          },
          getBackgroundComposerPrompt: {
            name: "GetBackgroundComposerPrompt",
            I: Xae,
            O: Qae,
            kind: Os.Unary
          },
          readBinaryFile: {
            name: "ReadBinaryFile",
            I: rne,
            O: ine,
            kind: Os.Unary
          },
          listBackgroundComposerArtifacts: {
            name: "ListBackgroundComposerArtifacts",
            I: Zae,
            O: ane,
            kind: Os.Unary
          },
          getBackgroundComposerArtifact: {
            name: "GetBackgroundComposerArtifact",
            I: nne,
            O: tne,
            kind: Os.Unary
          },
          getBackgroundComposerArtifactBytes: {
            name: "GetBackgroundComposerArtifactBytes",
            I: sne,
            O: one,
            kind: Os.Unary
          },
          streamBackgroundComposerArtifact: {
            name: "StreamBackgroundComposerArtifact",
            I: mne,
            O: dne,
            kind: Os.ServerStreaming
          },
          listSharedBackgroundComposerArtifacts: {
            name: "ListSharedBackgroundComposerArtifacts",
            I: pne,
            O: cne,
            kind: Os.Unary
          },
          shareBackgroundComposerArtifact: {
            name: "ShareBackgroundComposerArtifact",
            I: une,
            O: Tne,
            kind: Os.Unary
          },
          unshareBackgroundComposerArtifact: {
            name: "UnshareBackgroundComposerArtifact",
            I: _ne,
            O: gne,
            kind: Os.Unary
          },
          getPublicBackgroundComposerArtifact: {
            name: "GetPublicBackgroundComposerArtifact",
            I: kne,
            O: hne,
            kind: Os.Unary
          },
          updateBackgroundComposerUserSettings: {
            name: "UpdateBackgroundComposerUserSettings",
            I: Nne,
            O: Cne,
            kind: Os.Unary
          },
          getBackgroundComposerUserSettings: {
            name: "GetBackgroundComposerUserSettings",
            I: Ine,
            O: bne,
            kind: Os.Unary
          },
          updateBackgroundComposerEnvironment: {
            name: "UpdateBackgroundComposerEnvironment",
            I: G9,
            O: B9,
            kind: Os.Unary
          },
          getRepositoryBranches: {
            name: "GetRepositoryBranches",
            I: wne,
            O: Ane,
            kind: Os.Unary
          },
          getRepositoryDefaultBranch: {
            name: "GetRepositoryDefaultBranch",
            I: Mne,
            O: Pne,
            kind: Os.Unary
          },
          getPullRequestMergeStatus: {
            name: "GetPullRequestMergeStatus",
            I: Dne,
            O: Une,
            kind: Os.Unary
          },
          getDetailedPullRequestStatus: {
            name: "GetDetailedPullRequestStatus",
            I: Fne,
            O: Gne,
            kind: Os.Unary
          },
          checkPullRequestMergeability: {
            name: "CheckPullRequestMergeability",
            I: Vne,
            O: Wne,
            kind: Os.Unary
          },
          getPullRequestDiscussions: {
            name: "GetPullRequestDiscussions",
            I: Jne,
            O: zne,
            kind: Os.Unary
          },
          getPullRequestCommits: {
            name: "GetPullRequestCommits",
            I: Xne,
            O: Qne,
            kind: Os.Unary
          },
          getPullRequestTimelineEvents: {
            name: "GetPullRequestTimelineEvents",
            I: Zne,
            O: ete,
            kind: Os.Unary
          },
          replyToReviewThread: {
            name: "ReplyToReviewThread",
            I: tte,
            O: ste,
            kind: Os.Unary
          },
          resolveReviewThread: {
            name: "ResolveReviewThread",
            I: ote,
            O: rte,
            kind: Os.Unary
          },
          unresolveReviewThread: {
            name: "UnresolveReviewThread",
            I: ite,
            O: mte,
            kind: Os.Unary
          },
          deletePullRequestReviewComment: {
            name: "DeletePullRequestReviewComment",
            I: dte,
            O: lte,
            kind: Os.Unary
          },
          addPullRequestReviewComment: {
            name: "AddPullRequestReviewComment",
            I: pte,
            O: cte,
            kind: Os.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: ute,
            O: Tte,
            kind: Os.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: _te,
            O: gte,
            kind: Os.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: kte,
            O: hte,
            kind: Os.Unary
          },
          convertPullRequestFromDraft: {
            name: "ConvertPullRequestFromDraft",
            I: Fte,
            O: Lte,
            kind: Os.Unary
          },
          updatePullRequestBranch: {
            name: "UpdatePullRequestBranch",
            I: xte,
            O: Gte,
            kind: Os.Unary
          },
          registerPushNotificationToken: {
            name: "RegisterPushNotificationToken",
            I: vte,
            O: Ete,
            kind: Os.Unary
          },
          deletePushNotificationToken: {
            name: "DeletePushNotificationToken",
            I: yte,
            O: Ste,
            kind: Os.Unary
          },
          resolveOriginAgentApproval: {
            name: "ResolveOriginAgentApproval",
            I: Rte,
            O: Nte,
            kind: Os.Unary
          },
          getOriginAgentApproval: {
            name: "GetOriginAgentApproval",
            I: Cte,
            O: Ite,
            kind: Os.Unary
          },
          syncLiveActivity: {
            name: "SyncLiveActivity",
            I: Ate,
            O: Ote,
            kind: Os.Unary
          },
          deleteLiveActivity: {
            name: "DeleteLiveActivity",
            I: Mte,
            O: Pte,
            kind: Os.Unary
          },
          verifyBackgroundComposerAccess: {
            name: "VerifyBackgroundComposerAccess",
            I: Dte,
            O: Ute,
            kind: Os.Unary
          },
          startSlackStreamingForFollowup: {
            name: "StartSlackStreamingForFollowup",
            I: _7,
            O: g7,
            kind: Os.Unary
          },
          startGithubStreamingForFollowup: {
            name: "StartGithubStreamingForFollowup",
            I: k7,
            O: h7,
            kind: Os.Unary
          },
          startLinearStreamingForFollowup: {
            name: "StartLinearStreamingForFollowup",
            I: f7,
            O: v7,
            kind: Os.Unary
          },
          getGithubInstallations: {
            name: "GetGithubInstallations",
            I: Z0,
            O: s2,
            kind: Os.Unary
          },
          fetchAllInstallationRepos: {
            name: "FetchAllInstallationRepos",
            I: d2,
            O: l2,
            kind: Os.Unary
          },
          getBackgroundComposerVmUsage: {
            name: "GetBackgroundComposerVmUsage",
            I: Xte,
            O: Qte,
            kind: Os.Unary
          },
          getCloudAgentDebugDetails: {
            name: "GetCloudAgentDebugDetails",
            I: ese,
            O: ose,
            kind: Os.Unary
          },
          getCloudAgentMemoryDbLogs: {
            name: "GetCloudAgentMemoryDbLogs",
            I: Cse,
            O: Ise,
            kind: Os.Unary
          },
          createAgentShare: {
            name: "CreateAgentShare",
            I: wse,
            O: Ase,
            kind: Os.Unary
          },
          getAgentSharePreview: {
            name: "GetAgentSharePreview",
            I: Ose,
            O: Mse,
            kind: Os.Unary
          },
          listPrivateWorkers: {
            name: "ListPrivateWorkers",
            I: Pse,
            O: Dse,
            kind: Os.Unary
          },
          listPrivateWorkerPools: {
            name: "ListPrivateWorkerPools",
            I: coe,
            O: uoe,
            kind: Os.Unary
          },
          listPlacementGrants: {
            name: "ListPlacementGrants",
            I: yoe,
            O: Soe,
            kind: Os.Unary
          },
          updatePlacementGrants: {
            name: "UpdatePlacementGrants",
            I: Roe,
            O: Noe,
            kind: Os.Unary
          },
          registerPrivateWorkerPool: {
            name: "RegisterPrivateWorkerPool",
            I: Coe,
            O: Ioe,
            kind: Os.Unary
          },
          deregisterPrivateWorkerPool: {
            name: "DeregisterPrivateWorkerPool",
            I: boe,
            O: woe,
            kind: Os.Unary
          },
          adminListUserPrivateWorkers: {
            name: "AdminListUserPrivateWorkers",
            I: Use,
            O: Fse,
            kind: Os.Unary
          },
          adminKillBackgroundComposer: {
            name: "AdminKillBackgroundComposer",
            I: Lse,
            O: xse,
            kind: Os.Unary
          },
          adminSettleInteraction: {
            name: "AdminSettleInteraction",
            I: Gse,
            O: Bse,
            kind: Os.Unary
          },
          adminUnparkFollowups: {
            name: "AdminUnparkFollowups",
            I: qse,
            O: Vse,
            kind: Os.Unary
          },
          adminListActiveBackgroundComposers: {
            name: "AdminListActiveBackgroundComposers",
            I: Hse,
            O: $se,
            kind: Os.Unary
          },
          adminKillAllActiveBackgroundComposers: {
            name: "AdminKillAllActiveBackgroundComposers",
            I: Kse,
            O: Yse,
            kind: Os.Unary
          },
          listPendingPrivateWorkerRequests: {
            name: "ListPendingPrivateWorkerRequests",
            I: Jse,
            O: zse,
            kind: Os.Unary
          },
          streamPendingPrivateWorkerRequests: {
            name: "StreamPendingPrivateWorkerRequests",
            I: Zse,
            O: eoe,
            kind: Os.ServerStreaming
          },
          claimPendingPrivateWorkerRequest: {
            name: "ClaimPendingPrivateWorkerRequest",
            I: aoe,
            O: noe,
            kind: Os.Unary
          },
          releasePrivateWorkerClaim: {
            name: "ReleasePrivateWorkerClaim",
            I: toe,
            O: soe,
            kind: Os.Unary
          },
          failPrivateWorkerClaim: {
            name: "FailPrivateWorkerClaim",
            I: ooe,
            O: roe,
            kind: Os.Unary
          },
          getPrivateWorkersSummary: {
            name: "GetPrivateWorkersSummary",
            I: Ooe,
            O: Moe,
            kind: Os.Unary
          },
          getPrivateWorker: {
            name: "GetPrivateWorker",
            I: Foe,
            O: Loe,
            kind: Os.Unary
          },
          releasePrivateWorker: {
            name: "ReleasePrivateWorker",
            I: xoe,
            O: Goe,
            kind: Os.Unary
          },
          batchRefreshPullRequestStatus: {
            name: "BatchRefreshPullRequestStatus",
            I: Boe,
            O: qoe,
            kind: Os.Unary
          },
          listAgentStores: {
            name: "ListAgentStores",
            I: QZ,
            O: n1,
            kind: Os.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: t1,
            O: o1,
            kind: Os.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: r1,
            O: i1,
            kind: Os.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: p1,
            O: c1,
            kind: Os.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: d1,
            O: l1,
            kind: Os.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: u1,
            O: T1,
            kind: Os.Unary
          },
          writeCanvas: {
            name: "WriteCanvas",
            I: joe,
            O: zoe,
            kind: Os.Unary
          },
          readCanvas: {
            name: "ReadCanvas",
            I: Xoe,
            O: ere,
            kind: Os.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: g1,
            O: k1,
            kind: Os.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: f1,
            O: v1,
            kind: Os.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: E1,
            O: S1,
            kind: Os.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: I1,
            O: b1,
            kind: Os.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: L1,
            O: x1,
            kind: Os.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: q1,
            O: $1,
            kind: Os.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: j1,
            O: z1,
            kind: Os.Unary
          },
          presignPromptUpload: {
            name: "PresignPromptUpload",
            I: nre,
            O: tre,
            kind: Os.Unary
          },
          completePromptUpload: {
            name: "CompletePromptUpload",
            I: ore,
            O: rre,
            kind: Os.Unary
          },
          abortPromptUpload: {
            name: "AbortPromptUpload",
            I: ire,
            O: mre,
            kind: Os.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: Q1,
            O: Z1,
            kind: Os.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: e0,
            O: a0,
            kind: Os.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: n0,
            O: t0,
            kind: Os.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: s0,
            O: o0,
            kind: Os.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: m0,
            O: d0,
            kind: Os.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: l0,
            O: p0,
            kind: Os.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: T0,
            O: _0,
            kind: Os.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: g0,
            O: k0,
            kind: Os.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: f0,
            O: v0,
            kind: Os.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: E0,
            O: y0,
            kind: Os.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: S0,
            O: N0,
            kind: Os.Unary
          },
          provisionSyntheticsServiceAccounts: {
            name: "ProvisionSyntheticsServiceAccounts",
            I: rse,
            O: mse,
            kind: Os.Unary
          },
          startCloudAgentLoadTest: {
            name: "StartCloudAgentLoadTest",
            I: lse,
            O: pse,
            kind: Os.Unary
          },
          ensureModelRoutingLoadTestStarted: {
            name: "EnsureModelRoutingLoadTestStarted",
            I: cse,
            O: use,
            kind: Os.Unary
          },
          cancelModelRoutingLoadTest: {
            name: "CancelModelRoutingLoadTest",
            I: Tse,
            O: _se,
            kind: Os.Unary
          },
          mintCustomerPrivatelinkProxyToken: {
            name: "MintCustomerPrivatelinkProxyToken",
            I: gse,
            O: kse,
            kind: Os.Unary
          },
          listCustomerPrivatelinkAllowedHosts: {
            name: "ListCustomerPrivatelinkAllowedHosts",
            I: hse,
            O: fse,
            kind: Os.Unary
          },
          adminListTeamNamedAgents: {
            name: "AdminListTeamNamedAgents",
            I: vse,
            O: Sse,
            kind: Os.Unary
          },
          adminDeleteNamedAgent: {
            name: "AdminDeleteNamedAgent",
            I: Rse,
            O: Nse,
            kind: Os.Unary
          },
          listKeyrings: {
            name: "ListKeyrings",
            I: lre,
            O: pre,
            kind: Os.Unary
          },
          getKeyring: {
            name: "GetKeyring",
            I: cre,
            O: ure,
            kind: Os.Unary
          },
          createKeyring: {
            name: "CreateKeyring",
            I: Tre,
            O: _re,
            kind: Os.Unary
          },
          createKeyringFromTeamSecrets: {
            name: "CreateKeyringFromTeamSecrets",
            I: gre,
            O: kre,
            kind: Os.Unary
          },
          copyTeamSecretsToKeyring: {
            name: "CopyTeamSecretsToKeyring",
            I: hre,
            O: fre,
            kind: Os.Unary
          },
          renameKeyring: {
            name: "RenameKeyring",
            I: vre,
            O: Ere,
            kind: Os.Unary
          },
          deleteKeyring: {
            name: "DeleteKeyring",
            I: yre,
            O: Sre,
            kind: Os.Unary
          },
          listKeyringSecrets: {
            name: "ListKeyringSecrets",
            I: Nre,
            O: Cre,
            kind: Os.Unary
          },
          createKeyringSecret: {
            name: "CreateKeyringSecret",
            I: Ire,
            O: bre,
            kind: Os.Unary
          },
          updateKeyringSecret: {
            name: "UpdateKeyringSecret",
            I: wre,
            O: Are,
            kind: Os.Unary
          },
          revokeKeyringSecret: {
            name: "RevokeKeyringSecret",
            I: Ore,
            O: Mre,
            kind: Os.Unary
          },
          listKeyringGrants: {
            name: "ListKeyringGrants",
            I: Dre,
            O: Ure,
            kind: Os.Unary
          },
          grantKeyringPermissions: {
            name: "GrantKeyringPermissions",
            I: Fre,
            O: Lre,
            kind: Os.Unary
          },
          updateKeyringPermissions: {
            name: "UpdateKeyringPermissions",
            I: xre,
            O: Gre,
            kind: Os.Unary
          },
          revokeKeyringPermissions: {
            name: "RevokeKeyringPermissions",
            I: Bre,
            O: qre,
            kind: Os.Unary
          }
        }
      };