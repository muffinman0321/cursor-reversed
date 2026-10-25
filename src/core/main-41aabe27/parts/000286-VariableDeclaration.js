var gb,
  Rpt,
  fx,
  Cpt,
  Ipt = g({
    "cloud-agent-source-category.ts"() {
      "use strict";

      p(), dm(), nU(), gb = ["desktop", "web", "mobile", "slack", "linear", "scm", "cli", "sand", "setup", "sdk", "automations", "api", "bugbot_autofix", "qabot_frontend", "local", "internal"], Rpt = (() => {
        const e = Object.fromEntries(gb.map(t => [t, []]));
        for (const t of Object.values(_e)) typeof t == "number" && t !== _e.UNSPECIFIED && e[EUe(t)].push(t);
        return e;
      })(), fx = {
        desktop: Jn.DESKTOP,
        sand: Jn.SAND,
        web: Jn.WEB,
        mobile: Jn.MOBILE,
        slack: Jn.SLACK,
        linear: Jn.LINEAR,
        scm: Jn.SCM,
        cli: Jn.CLI,
        setup: Jn.SETUP,
        sdk: Jn.SDK,
        automations: Jn.AUTOMATIONS,
        api: Jn.API,
        bugbot_autofix: Jn.BUGBOT_AUTOFIX,
        qabot_frontend: Jn.QABOT_FRONTEND,
        local: Jn.LOCAL,
        internal: Jn.INTERNAL
      }, Cpt = new Map(Object.keys(fx).map(e => [fx[e], e]));
    }
  }),
  Apt = g({
    "portal-web-source.ts"() {
      "use strict";

      p(), dm();
    }
  }),
  Mpt = g({
    "index.ts"() {
      "use strict";

      p(), nU(), Ipt(), Apt();
    }
  }),
  bUe,
  RUe,
  CUe,
  _x,
  IUe,
  Ppt = g({
    "control_service_pb.js"() {
      "use strict";

      p(), U(), lr(), bUe = c.makeEnum("agent.v1.ResourceScope", [{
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
      }]), RUe = c.makeEnum("agent.v1.ResourcePressure", [{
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
      }]), CUe = c.makeMessageType("agent.v1.ResourceLimits", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: c.getEnumType(bUe)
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
      }]), _x = c.makeMessageType("agent.v1.ResourceSample", () => [{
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
        T: c.getEnumType(RUe)
      }]), IUe = c.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
        no: 1,
        name: "limits",
        kind: "message",
        T: CUe
      }, {
        no: 2,
        name: "current",
        kind: "message",
        T: _x
      }, {
        no: 3,
        name: "history",
        kind: "message",
        T: _x,
        repeated: !0
      }, {
        no: 4,
        name: "next_cursor",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  AUe,
  Npt = g({
    "background_composer_connectweb.js"() {
      "use strict";

      p(), dm(), U(), Ppt(), Kw(), Lbe(), AUe = {
        typeName: "aiserver.v1.BackgroundComposerService",
        methods: {
          listBackgroundComposers: {
            name: "ListBackgroundComposers",
            I: xU,
            O: GU,
            kind: C.Unary
          },
          listPrBackgroundComposers: {
            name: "ListPrBackgroundComposers",
            I: CIe,
            O: IIe,
            kind: C.Unary
          },
          pinBackgroundComposers: {
            name: "PinBackgroundComposers",
            I: IAe,
            O: AAe,
            kind: C.Unary
          },
          unpinBackgroundComposers: {
            name: "UnpinBackgroundComposers",
            I: MAe,
            O: PAe,
            kind: C.Unary
          },
          attachBackgroundComposer: {
            name: "AttachBackgroundComposer",
            I: QAe,
            O: ZAe,
            kind: C.ServerStreaming
          },
          streamConversation: {
            name: "StreamConversation",
            I: eMe,
            O: jU,
            kind: C.ServerStreaming
          },
          getLatestAgentConversationState: {
            name: "GetLatestAgentConversationState",
            I: vMe,
            O: kMe,
            kind: C.Unary
          },
          getBlobForAgentKV: {
            name: "GetBlobForAgentKV",
            I: SMe,
            O: yMe,
            kind: C.Unary
          },
          getConversationPage: {
            name: "GetConversationPage",
            I: wMe,
            O: EMe,
            kind: C.Unary
          },
          attachBackgroundComposerLogs: {
            name: "AttachBackgroundComposerLogs",
            I: YAe,
            O: JAe,
            kind: C.ServerStreaming
          },
          attachAgentStartupTrace: {
            name: "AttachAgentStartupTrace",
            I: nLe,
            O: rLe,
            kind: C.ServerStreaming
          },
          startBackgroundComposerFromSnapshot: {
            name: "StartBackgroundComposerFromSnapshot",
            I: cm,
            O: rb,
            kind: C.Unary
          },
          startCloudOnboarding: {
            name: "StartCloudOnboarding",
            I: GAe,
            O: rb,
            kind: C.Unary
          },
          startChangeMonitorOnboarding: {
            name: "StartChangeMonitorOnboarding",
            I: VAe,
            O: rb,
            kind: C.Unary
          },
          ensureMainBot: {
            name: "EnsureMainBot",
            I: $Ae,
            O: jAe,
            kind: C.Unary
          },
          startCloudOnboardingHeuristicEnvSetup: {
            name: "StartCloudOnboardingHeuristicEnvSetup",
            I: HAe,
            O: qAe,
            kind: C.Unary
          },
          forkBackgroundComposer: {
            name: "ForkBackgroundComposer",
            I: KAe,
            O: zAe,
            kind: C.Unary
          },
          startSideChatBackgroundComposer: {
            name: "StartSideChatBackgroundComposer",
            I: yIe,
            O: wIe,
            kind: C.Unary
          },
          listBackgroundComposerChildren: {
            name: "ListBackgroundComposerChildren",
            I: EIe,
            O: bIe,
            kind: C.Unary
          },
          makePRBackgroundComposer: {
            name: "MakePRBackgroundComposer",
            I: iAe,
            O: aAe,
            kind: C.Unary
          },
          openPRBackgroundComposer: {
            name: "OpenPRBackgroundComposer",
            I: oAe,
            O: cAe,
            kind: C.Unary
          },
          getBackgroundComposerStatus: {
            name: "GetBackgroundComposerStatus",
            I: DMe,
            O: OMe,
            kind: C.Unary
          },
          addAsyncFollowupBackgroundComposer: {
            name: "AddAsyncFollowupBackgroundComposer",
            I: LMe,
            O: UMe,
            kind: C.Unary
          },
          injectBackgroundComposerContext: {
            name: "InjectBackgroundComposerContext",
            I: xMe,
            O: FMe,
            kind: C.Unary
          },
          submitInteractionResponseBackgroundComposer: {
            name: "SubmitInteractionResponseBackgroundComposer",
            I: BMe,
            O: GMe,
            kind: C.Unary
          },
          listPendingFollowups: {
            name: "ListPendingFollowups",
            I: $Me,
            O: HMe,
            kind: C.Unary
          },
          updatePendingFollowup: {
            name: "UpdatePendingFollowup",
            I: qMe,
            O: KMe,
            kind: C.Unary
          },
          deletePendingFollowup: {
            name: "DeletePendingFollowup",
            I: zMe,
            O: YMe,
            kind: C.Unary
          },
          reorderPendingFollowup: {
            name: "ReorderPendingFollowup",
            I: JMe,
            O: XMe,
            kind: C.Unary
          },
          submitPendingFollowupNow: {
            name: "SubmitPendingFollowupNow",
            I: QMe,
            O: ZMe,
            kind: C.Unary
          },
          markFollowupEditing: {
            name: "MarkFollowupEditing",
            I: ePe,
            O: tPe,
            kind: C.Unary
          },
          getCursorServerUrl: {
            name: "GetCursorServerUrl",
            I: eAe,
            O: tAe,
            kind: C.Unary
          },
          warmCursorServerDownload: {
            name: "WarmCursorServerDownload",
            I: rAe,
            O: sAe,
            kind: C.Unary
          },
          preWarmPod: {
            name: "PreWarmPod",
            I: KCe,
            O: zCe,
            kind: C.Unary
          },
          wakeBackgroundComposer: {
            name: "WakeBackgroundComposer",
            I: YCe,
            O: JCe,
            kind: C.Unary
          },
          pauseBackgroundComposer: {
            name: "PauseBackgroundComposer",
            I: GIe,
            O: VIe,
            kind: C.Unary
          },
          cancelBackgroundComposerToolCall: {
            name: "CancelBackgroundComposerToolCall",
            I: $Ie,
            O: jIe,
            kind: C.Unary
          },
          resumeBackgroundComposer: {
            name: "ResumeBackgroundComposer",
            I: QIe,
            O: ZIe,
            kind: C.Unary
          },
          archiveBackgroundComposer: {
            name: "ArchiveBackgroundComposer",
            I: HIe,
            O: qIe,
            kind: C.Unary
          },
          archiveRepoBackgroundComposers: {
            name: "ArchiveRepoBackgroundComposers",
            I: KIe,
            O: YIe,
            kind: C.Unary
          },
          deleteBackgroundComposer: {
            name: "DeleteBackgroundComposer",
            I: JIe,
            O: XIe,
            kind: C.Unary
          },
          getBackgroundComposerInfo: {
            name: "GetBackgroundComposerInfo",
            I: cPe,
            O: _Pe,
            kind: C.Unary
          },
          getBackgroundComposerEnvironmentVersion: {
            name: "GetBackgroundComposerEnvironmentVersion",
            I: zNe,
            O: YNe,
            kind: C.Unary
          },
          getEnvironmentHistory: {
            name: "GetEnvironmentHistory",
            I: eDe,
            O: tDe,
            kind: C.Unary
          },
          getBackgroundComposerTimings: {
            name: "GetBackgroundComposerTimings",
            I: lPe,
            O: vPe,
            kind: C.Unary
          },
          getBackgroundComposerRepositoryInfo: {
            name: "GetBackgroundComposerRepositoryInfo",
            I: TPe,
            O: kPe,
            kind: C.Unary
          },
          getMachine: {
            name: "GetMachine",
            I: SPe,
            O: CPe,
            kind: C.Unary
          },
          listWorkspaceFiles: {
            name: "ListWorkspaceFiles",
            I: IPe,
            O: APe,
            kind: C.Unary
          },
          desktopLease: {
            name: "DesktopLease",
            I: PPe,
            O: NPe,
            kind: C.Unary
          },
          getMachineResourceUsage: {
            name: "GetMachineResourceUsage",
            I: MPe,
            O: IUe,
            kind: C.Unary
          },
          listDetailedBackgroundComposers: {
            name: "ListDetailedBackgroundComposers",
            I: DU,
            O: AIe,
            kind: C.Unary
          },
          listCloudAgentRunsForDashboard: {
            name: "ListCloudAgentRunsForDashboard",
            I: PIe,
            O: NIe,
            kind: C.Unary
          },
          aggregateCloudAgentRunsForDashboard: {
            name: "AggregateCloudAgentRunsForDashboard",
            I: DIe,
            O: LIe,
            kind: C.Unary
          },
          getCloudAgentRunForDashboard: {
            name: "GetCloudAgentRunForDashboard",
            I: UIe,
            O: xIe,
            kind: C.Unary
          },
          listCloudAgentRunEventsForDashboard: {
            name: "ListCloudAgentRunEventsForDashboard",
            I: WIe,
            O: BIe,
            kind: C.Unary
          },
          listNamedAgents: {
            name: "ListNamedAgents",
            I: pAe,
            O: hAe,
            kind: C.Unary
          },
          listNamedAgentSessions: {
            name: "ListNamedAgentSessions",
            I: gAe,
            O: fAe,
            kind: C.Unary
          },
          listEventSubscriptions: {
            name: "ListEventSubscriptions",
            I: vAe,
            O: TAe,
            kind: C.Unary
          },
          closeEventSubscription: {
            name: "CloseEventSubscription",
            I: kAe,
            O: SAe,
            kind: C.Unary
          },
          getGithubAccessTokenForRepos: {
            name: "GetGithubAccessTokenForRepos",
            I: DPe,
            O: OPe,
            kind: C.Unary
          },
          makeGithubRequest: {
            name: "MakeGithubRequest",
            I: UPe,
            O: xPe,
            kind: C.Unary
          },
          getBackgroundComposerDiffDetails: {
            name: "GetBackgroundComposerDiffDetails",
            I: vIe,
            O: kIe,
            kind: C.Unary
          },
          getOptimizedDiffDetails: {
            name: "GetOptimizedDiffDetails",
            I: o0e,
            O: c0e,
            kind: C.Unary
          },
          getBackgroundComposerChangesHash: {
            name: "GetBackgroundComposerChangesHash",
            I: fIe,
            O: _Ie,
            kind: C.Unary
          },
          getBackgroundComposerPullRequest: {
            name: "GetBackgroundComposerPullRequest",
            I: BPe,
            O: GPe,
            kind: C.Unary
          },
          refreshGithubAccessTokenInBackgroundComposer: {
            name: "RefreshGithubAccessTokenInBackgroundComposer",
            I: $Ce,
            O: jCe,
            kind: C.Unary
          },
          createBackgroundComposerPod: {
            name: "CreateBackgroundComposerPod",
            I: HCe,
            O: qCe,
            kind: C.Unary
          },
          attachBackgroundComposerPod: {
            name: "AttachBackgroundComposerPod",
            I: XCe,
            O: QCe,
            kind: C.ServerStreaming
          },
          createBackgroundComposerPodSnapshot: {
            name: "CreateBackgroundComposerPodSnapshot",
            I: eIe,
            O: tIe,
            kind: C.Unary
          },
          changeBackgroundComposerSnapshotVisibility: {
            name: "ChangeBackgroundComposerSnapshotVisibility",
            I: nIe,
            O: rIe,
            kind: C.Unary
          },
          getBackgroundComposerSnapshotInfo: {
            name: "GetBackgroundComposerSnapshotInfo",
            I: sIe,
            O: iIe,
            kind: C.Unary
          },
          listBackgroundComposerSnapshotsByBcId: {
            name: "ListBackgroundComposerSnapshotsByBcId",
            I: aIe,
            O: cIe,
            kind: C.Unary
          },
          listBackgroundComposerSnapshotStatusesByBcIds: {
            name: "ListBackgroundComposerSnapshotStatusesByBcIds",
            I: lIe,
            O: uIe,
            kind: C.Unary
          },
          getBackgroundComposerSnapshotState: {
            name: "GetBackgroundComposerSnapshotState",
            I: mIe,
            O: pIe,
            kind: C.Unary
          },
          watchBackgroundComposerSnapshotState: {
            name: "WatchBackgroundComposerSnapshotState",
            I: hIe,
            O: gIe,
            kind: C.ServerStreaming
          },
          getBackgroundComposerConversation: {
            name: "GetBackgroundComposerConversation",
            I: FPe,
            O: WPe,
            kind: C.Unary
          },
          renameBackgroundComposer: {
            name: "RenameBackgroundComposer",
            I: m0e,
            O: p0e,
            kind: C.Unary
          },
          saveCloudAgentVoiceCall: {
            name: "SaveCloudAgentVoiceCall",
            I: tUe,
            O: nUe,
            kind: C.Unary
          },
          updateProjectAppearance: {
            name: "UpdateProjectAppearance",
            I: h0e,
            O: g0e,
            kind: C.Unary
          },
          seedStagedProjects: {
            name: "SeedStagedProjects",
            I: T0e,
            O: k0e,
            kind: C.Unary
          },
          listStagedProjects: {
            name: "ListStagedProjects",
            I: y0e,
            O: w0e,
            kind: C.Unary
          },
          dismissStagedProject: {
            name: "DismissStagedProject",
            I: E0e,
            O: b0e,
            kind: C.Unary
          },
          previewStagedProjects: {
            name: "PreviewStagedProjects",
            I: R0e,
            O: x0e,
            kind: C.Unary
          },
          deleteStagedProjects: {
            name: "DeleteStagedProjects",
            I: C0e,
            O: I0e,
            kind: C.Unary
          },
          publishBackgroundComposerTempRepo: {
            name: "PublishBackgroundComposerTempRepo",
            I: W0e,
            O: B0e,
            kind: C.Unary
          },
          reparentBackgroundComposer: {
            name: "ReparentBackgroundComposer",
            I: G0e,
            O: V0e,
            kind: C.Unary
          },
          setWorkerManager: {
            name: "SetWorkerManager",
            I: $0e,
            O: j0e,
            kind: C.Unary
          },
          createProjectWorker: {
            name: "CreateProjectWorker",
            I: H0e,
            O: q0e,
            kind: C.Unary
          },
          joinProject: {
            name: "JoinProject",
            I: K0e,
            O: z0e,
            kind: C.Unary
          },
          listProjectSessions: {
            name: "ListProjectSessions",
            I: Y0e,
            O: Q0e,
            kind: C.Unary
          },
          inviteToProject: {
            name: "InviteToProject",
            I: Z0e,
            O: eCe,
            kind: C.Unary
          },
          listMyProjectInvites: {
            name: "ListMyProjectInvites",
            I: tCe,
            O: rCe,
            kind: C.Unary
          },
          declineProjectInvite: {
            name: "DeclineProjectInvite",
            I: sCe,
            O: iCe,
            kind: C.Unary
          },
          removeFromProject: {
            name: "RemoveFromProject",
            I: aCe,
            O: oCe,
            kind: C.Unary
          },
          getProjectTrackedTasks: {
            name: "GetProjectTrackedTasks",
            I: cCe,
            O: lCe,
            kind: C.Unary
          },
          mutateProjectTrackedTasks: {
            name: "MutateProjectTrackedTasks",
            I: TCe,
            O: SCe,
            kind: C.Unary
          },
          clearWorkerManager: {
            name: "ClearWorkerManager",
            I: yCe,
            O: wCe,
            kind: C.Unary
          },
          listWorkersForManager: {
            name: "ListWorkersForManager",
            I: ECe,
            O: RCe,
            kind: C.Unary
          },
          listProjectSubtrees: {
            name: "ListProjectSubtrees",
            I: CCe,
            O: PCe,
            kind: C.Unary
          },
          streamBackgroundComposerUpdates: {
            name: "StreamBackgroundComposerUpdates",
            I: UCe,
            O: xCe,
            kind: C.ServerStreaming
          },
          updateBackgroundComposerExperimentalModelOptOut: {
            name: "UpdateBackgroundComposerExperimentalModelOptOut",
            I: GCe,
            O: VCe,
            kind: C.Unary
          },
          commitBackgroundComposer: {
            name: "CommitBackgroundComposer",
            I: VPe,
            O: $Pe,
            kind: C.Unary
          },
          setPersonalEnvironmentJson: {
            name: "SetPersonalEnvironmentJson",
            I: HPe,
            O: qPe,
            kind: C.Unary
          },
          getPersonalEnvironmentJson: {
            name: "GetPersonalEnvironmentJson",
            I: KPe,
            O: zPe,
            kind: C.Unary
          },
          getEnvironmentJsonCandidates: {
            name: "GetEnvironmentJsonCandidates",
            I: YPe,
            O: JPe,
            kind: C.Unary
          },
          listPersonalEnvironments: {
            name: "ListPersonalEnvironments",
            I: XPe,
            O: ZPe,
            kind: C.Unary
          },
          deletePersonalEnvironmentJson: {
            name: "DeletePersonalEnvironmentJson",
            I: eNe,
            O: tNe,
            kind: C.Unary
          },
          publishEnvironment: {
            name: "PublishEnvironment",
            I: nNe,
            O: rNe,
            kind: C.Unary
          },
          publishPersonalEnvironment: {
            name: "PublishPersonalEnvironment",
            I: sNe,
            O: iNe,
            kind: C.Unary
          },
          listTeamEnvironments: {
            name: "ListTeamEnvironments",
            I: aNe,
            O: cNe,
            kind: C.Unary
          },
          deleteTeamEnvironment: {
            name: "DeleteTeamEnvironment",
            I: nDe,
            O: rDe,
            kind: C.Unary
          },
          setTeamEnvironmentJson: {
            name: "SetTeamEnvironmentJson",
            I: aDe,
            O: oDe,
            kind: C.Unary
          },
          restoreEnvironmentVersion: {
            name: "RestoreEnvironmentVersion",
            I: sDe,
            O: iDe,
            kind: C.Unary
          },
          listEnvironments: {
            name: "ListEnvironments",
            I: lNe,
            O: dNe,
            kind: C.Unary
          },
          getEnvironment: {
            name: "GetEnvironment",
            I: uNe,
            O: mNe,
            kind: C.Unary
          },
          renameEnvironment: {
            name: "RenameEnvironment",
            I: pNe,
            O: hNe,
            kind: C.Unary
          },
          migrateEnvironmentToOrigin: {
            name: "MigrateEnvironmentToOrigin",
            I: gNe,
            O: fNe,
            kind: C.Unary
          },
          duplicateEnvironment: {
            name: "DuplicateEnvironment",
            I: _Ne,
            O: vNe,
            kind: C.Unary
          },
          listEnvironmentBuilds: {
            name: "ListEnvironmentBuilds",
            I: kNe,
            O: SNe,
            kind: C.Unary
          },
          getEnvironmentActiveBuild: {
            name: "GetEnvironmentActiveBuild",
            I: yNe,
            O: wNe,
            kind: C.Unary
          },
          getEnvironmentPersistentRecurringBuildFailures: {
            name: "GetEnvironmentPersistentRecurringBuildFailures",
            I: ENe,
            O: bNe,
            kind: C.Unary
          },
          getEnvironmentBuild: {
            name: "GetEnvironmentBuild",
            I: CNe,
            O: INe,
            kind: C.Unary
          },
          getEnvironmentBuildConfig: {
            name: "GetEnvironmentBuildConfig",
            I: ANe,
            O: MNe,
            kind: C.Unary
          },
          updateEnvironmentBuild: {
            name: "UpdateEnvironmentBuild",
            I: PNe,
            O: NNe,
            kind: C.Unary
          },
          triggerEnvironmentBuild: {
            name: "TriggerEnvironmentBuild",
            I: DNe,
            O: ONe,
            kind: C.Unary
          },
          attachEnvironmentBuildLog: {
            name: "AttachEnvironmentBuildLog",
            I: LNe,
            O: UNe,
            kind: C.ServerStreaming
          },
          cancelEnvironmentBuild: {
            name: "CancelEnvironmentBuild",
            I: xNe,
            O: FNe,
            kind: C.Unary
          },
          getEnvironmentBuildSettings: {
            name: "GetEnvironmentBuildSettings",
            I: WNe,
            O: BNe,
            kind: C.Unary
          },
          updateEnvironmentBuildSettings: {
            name: "UpdateEnvironmentBuildSettings",
            I: GNe,
            O: VNe,
            kind: C.Unary
          },
          resolveOrCreateMultiRepoEnvironment: {
            name: "ResolveOrCreateMultiRepoEnvironment",
            I: $Ne,
            O: jNe,
            kind: C.Unary
          },
          resolveOrCreateDraftEnvironment: {
            name: "ResolveOrCreateDraftEnvironment",
            I: HNe,
            O: qNe,
            kind: C.Unary
          },
          snapshotAndSaveEnvironment: {
            name: "SnapshotAndSaveEnvironment",
            I: cDe,
            O: uDe,
            kind: C.Unary
          },
          listReposWithLocalEnvironment: {
            name: "ListReposWithLocalEnvironment",
            I: mDe,
            O: hDe,
            kind: C.Unary
          },
          markBackgroundComposerRead: {
            name: "MarkBackgroundComposerRead",
            I: gDe,
            O: fDe,
            kind: C.Unary
          },
          markBackgroundComposerUnread: {
            name: "MarkBackgroundComposerUnread",
            I: _De,
            O: vDe,
            kind: C.Unary
          },
          advanceBackgroundComposerReadCursor: {
            name: "AdvanceBackgroundComposerReadCursor",
            I: TDe,
            O: kDe,
            kind: C.Unary
          },
          notifyBackgroundComposerShown: {
            name: "NotifyBackgroundComposerShown",
            I: d0e,
            O: u0e,
            kind: C.Unary
          },
          fetchBackgroundComposer: {
            name: "FetchBackgroundComposer",
            I: SDe,
            O: yDe,
            kind: C.Unary
          },
          getTurnSummaryBackgroundComposer: {
            name: "GetTurnSummaryBackgroundComposer",
            I: wDe,
            O: EDe,
            kind: C.Unary
          },
          getBackgroundComposerName: {
            name: "GetBackgroundComposerName",
            I: bDe,
            O: RDe,
            kind: C.Unary
          },
          getBackgroundComposerPrompt: {
            name: "GetBackgroundComposerPrompt",
            I: CDe,
            O: IDe,
            kind: C.Unary
          },
          readBinaryFile: {
            name: "ReadBinaryFile",
            I: UDe,
            O: xDe,
            kind: C.Unary
          },
          listBackgroundComposerArtifacts: {
            name: "ListBackgroundComposerArtifacts",
            I: ADe,
            O: PDe,
            kind: C.Unary
          },
          getBackgroundComposerArtifact: {
            name: "GetBackgroundComposerArtifact",
            I: NDe,
            O: DDe,
            kind: C.Unary
          },
          getBackgroundComposerArtifactBytes: {
            name: "GetBackgroundComposerArtifactBytes",
            I: ODe,
            O: LDe,
            kind: C.Unary
          },
          streamBackgroundComposerArtifact: {
            name: "StreamBackgroundComposerArtifact",
            I: FDe,
            O: WDe,
            kind: C.ServerStreaming
          },
          listSharedBackgroundComposerArtifacts: {
            name: "ListSharedBackgroundComposerArtifacts",
            I: BDe,
            O: GDe,
            kind: C.Unary
          },
          shareBackgroundComposerArtifact: {
            name: "ShareBackgroundComposerArtifact",
            I: VDe,
            O: $De,
            kind: C.Unary
          },
          unshareBackgroundComposerArtifact: {
            name: "UnshareBackgroundComposerArtifact",
            I: jDe,
            O: HDe,
            kind: C.Unary
          },
          getPublicBackgroundComposerArtifact: {
            name: "GetPublicBackgroundComposerArtifact",
            I: qDe,
            O: KDe,
            kind: C.Unary
          },
          updateBackgroundComposerUserSettings: {
            name: "UpdateBackgroundComposerUserSettings",
            I: JDe,
            O: XDe,
            kind: C.Unary
          },
          getBackgroundComposerUserSettings: {
            name: "GetBackgroundComposerUserSettings",
            I: QDe,
            O: ZDe,
            kind: C.Unary
          },
          updateBackgroundComposerEnvironment: {
            name: "UpdateBackgroundComposerEnvironment",
            I: i0e,
            O: a0e,
            kind: C.Unary
          },
          getRepositoryBranches: {
            name: "GetRepositoryBranches",
            I: eOe,
            O: tOe,
            kind: C.Unary
          },
          getRepositoryDefaultBranch: {
            name: "GetRepositoryDefaultBranch",
            I: rOe,
            O: sOe,
            kind: C.Unary
          },
          getPullRequestMergeStatus: {
            name: "GetPullRequestMergeStatus",
            I: iOe,
            O: aOe,
            kind: C.Unary
          },
          getDetailedPullRequestStatus: {
            name: "GetDetailedPullRequestStatus",
            I: oOe,
            O: sx,
            kind: C.Unary
          },
          checkPullRequestMergeability: {
            name: "CheckPullRequestMergeability",
            I: mOe,
            O: pOe,
            kind: C.Unary
          },
          getPullRequestDiscussions: {
            name: "GetPullRequestDiscussions",
            I: _Oe,
            O: vOe,
            kind: C.Unary
          },
          getPullRequestCommits: {
            name: "GetPullRequestCommits",
            I: TOe,
            O: kOe,
            kind: C.Unary
          },
          getPullRequestTimelineEvents: {
            name: "GetPullRequestTimelineEvents",
            I: SOe,
            O: yOe,
            kind: C.Unary
          },
          replyToReviewThread: {
            name: "ReplyToReviewThread",
            I: bOe,
            O: ROe,
            kind: C.Unary
          },
          resolveReviewThread: {
            name: "ResolveReviewThread",
            I: COe,
            O: IOe,
            kind: C.Unary
          },
          unresolveReviewThread: {
            name: "UnresolveReviewThread",
            I: AOe,
            O: MOe,
            kind: C.Unary
          },
          deletePullRequestReviewComment: {
            name: "DeletePullRequestReviewComment",
            I: POe,
            O: NOe,
            kind: C.Unary
          },
          addPullRequestReviewComment: {
            name: "AddPullRequestReviewComment",
            I: DOe,
            O: OOe,
            kind: C.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: LOe,
            O: UOe,
            kind: C.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: xOe,
            O: FOe,
            kind: C.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: WOe,
            O: BOe,
            kind: C.Unary
          },
          convertPullRequestFromDraft: {
            name: "ConvertPullRequestFromDraft",
            I: s2e,
            O: i2e,
            kind: C.Unary
          },
          updatePullRequestBranch: {
            name: "UpdatePullRequestBranch",
            I: a2e,
            O: o2e,
            kind: C.Unary
          },
          registerPushNotificationToken: {
            name: "RegisterPushNotificationToken",
            I: VOe,
            O: $Oe,
            kind: C.Unary
          },
          deletePushNotificationToken: {
            name: "DeletePushNotificationToken",
            I: jOe,
            O: HOe,
            kind: C.Unary
          },
          resolveOriginAgentApproval: {
            name: "ResolveOriginAgentApproval",
            I: qOe,
            O: KOe,
            kind: C.Unary
          },
          getOriginAgentApproval: {
            name: "GetOriginAgentApproval",
            I: zOe,
            O: YOe,
            kind: C.Unary
          },
          syncLiveActivity: {
            name: "SyncLiveActivity",
            I: QOe,
            O: ZOe,
            kind: C.Unary
          },
          deleteLiveActivity: {
            name: "DeleteLiveActivity",
            I: e2e,
            O: t2e,
            kind: C.Unary
          },
          verifyBackgroundComposerAccess: {
            name: "VerifyBackgroundComposerAccess",
            I: n2e,
            O: r2e,
            kind: C.Unary
          },
          startSlackStreamingForFollowup: {
            name: "StartSlackStreamingForFollowup",
            I: nPe,
            O: rPe,
            kind: C.Unary
          },
          startGithubStreamingForFollowup: {
            name: "StartGithubStreamingForFollowup",
            I: sPe,
            O: iPe,
            kind: C.Unary
          },
          startLinearStreamingForFollowup: {
            name: "StartLinearStreamingForFollowup",
            I: aPe,
            O: oPe,
            kind: C.Unary
          },
          getGithubInstallations: {
            name: "GetGithubInstallations",
            I: qpe,
            O: Xpe,
            kind: C.Unary
          },
          fetchAllInstallationRepos: {
            name: "FetchAllInstallationRepos",
            I: the,
            O: nhe,
            kind: C.Unary
          },
          getBackgroundComposerVmUsage: {
            name: "GetBackgroundComposerVmUsage",
            I: f2e,
            O: _2e,
            kind: C.Unary
          },
          getCloudAgentDebugDetails: {
            name: "GetCloudAgentDebugDetails",
            I: T2e,
            O: E2e,
            kind: C.Unary
          },
          getCloudAgentMemoryDbLogs: {
            name: "GetCloudAgentMemoryDbLogs",
            I: H2e,
            O: q2e,
            kind: C.Unary
          },
          createAgentShare: {
            name: "CreateAgentShare",
            I: z2e,
            O: Y2e,
            kind: C.Unary
          },
          getAgentSharePreview: {
            name: "GetAgentSharePreview",
            I: J2e,
            O: X2e,
            kind: C.Unary
          },
          listPrivateWorkers: {
            name: "ListPrivateWorkers",
            I: Q2e,
            O: Z2e,
            kind: C.Unary
          },
          listPrivateWorkerPools: {
            name: "ListPrivateWorkerPools",
            I: I9e,
            O: A9e,
            kind: C.Unary
          },
          listPlacementGrants: {
            name: "ListPlacementGrants",
            I: U9e,
            O: x9e,
            kind: C.Unary
          },
          updatePlacementGrants: {
            name: "UpdatePlacementGrants",
            I: F9e,
            O: W9e,
            kind: C.Unary
          },
          registerPrivateWorkerPool: {
            name: "RegisterPrivateWorkerPool",
            I: B9e,
            O: G9e,
            kind: C.Unary
          },
          deregisterPrivateWorkerPool: {
            name: "DeregisterPrivateWorkerPool",
            I: V9e,
            O: $9e,
            kind: C.Unary
          },
          adminListUserPrivateWorkers: {
            name: "AdminListUserPrivateWorkers",
            I: e9e,
            O: t9e,
            kind: C.Unary
          },
          adminKillBackgroundComposer: {
            name: "AdminKillBackgroundComposer",
            I: n9e,
            O: r9e,
            kind: C.Unary
          },
          adminSettleInteraction: {
            name: "AdminSettleInteraction",
            I: s9e,
            O: i9e,
            kind: C.Unary
          },
          adminUnparkFollowups: {
            name: "AdminUnparkFollowups",
            I: a9e,
            O: o9e,
            kind: C.Unary
          },
          adminListActiveBackgroundComposers: {
            name: "AdminListActiveBackgroundComposers",
            I: l9e,
            O: d9e,
            kind: C.Unary
          },
          adminKillAllActiveBackgroundComposers: {
            name: "AdminKillAllActiveBackgroundComposers",
            I: u9e,
            O: p9e,
            kind: C.Unary
          },
          listPendingPrivateWorkerRequests: {
            name: "ListPendingPrivateWorkerRequests",
            I: h9e,
            O: g9e,
            kind: C.Unary
          },
          streamPendingPrivateWorkerRequests: {
            name: "StreamPendingPrivateWorkerRequests",
            I: _9e,
            O: v9e,
            kind: C.ServerStreaming
          },
          claimPendingPrivateWorkerRequest: {
            name: "ClaimPendingPrivateWorkerRequest",
            I: T9e,
            O: k9e,
            kind: C.Unary
          },
          releasePrivateWorkerClaim: {
            name: "ReleasePrivateWorkerClaim",
            I: S9e,
            O: y9e,
            kind: C.Unary
          },
          failPrivateWorkerClaim: {
            name: "FailPrivateWorkerClaim",
            I: w9e,
            O: E9e,
            kind: C.Unary
          },
          getPrivateWorkersSummary: {
            name: "GetPrivateWorkersSummary",
            I: H9e,
            O: q9e,
            kind: C.Unary
          },
          getPrivateWorker: {
            name: "GetPrivateWorker",
            I: J9e,
            O: X9e,
            kind: C.Unary
          },
          releasePrivateWorker: {
            name: "ReleasePrivateWorker",
            I: Q9e,
            O: Z9e,
            kind: C.Unary
          },
          batchRefreshPullRequestStatus: {
            name: "BatchRefreshPullRequestStatus",
            I: eLe,
            O: tLe,
            kind: C.Unary
          },
          listAgentStores: {
            name: "ListAgentStores",
            I: gEe,
            O: _Ee,
            kind: C.Unary
          },
          listAgentStoreEntries: {
            name: "ListAgentStoreEntries",
            I: vEe,
            O: kEe,
            kind: C.Unary
          },
          readAgentStoreFile: {
            name: "ReadAgentStoreFile",
            I: SEe,
            O: yEe,
            kind: C.Unary
          },
          writeAgentStoreDocument: {
            name: "WriteAgentStoreDocument",
            I: REe,
            O: CEe,
            kind: C.Unary
          },
          setAgentStoreDocumentVisibility: {
            name: "SetAgentStoreDocumentVisibility",
            I: EEe,
            O: bEe,
            kind: C.Unary
          },
          mintAgentStoreToken: {
            name: "MintAgentStoreToken",
            I: IEe,
            O: AEe,
            kind: C.Unary
          },
          writeCanvas: {
            name: "WriteCanvas",
            I: aLe,
            O: lLe,
            kind: C.Unary
          },
          readCanvas: {
            name: "ReadCanvas",
            I: dLe,
            O: pLe,
            kind: C.Unary
          },
          listAgentStoreFiles: {
            name: "ListAgentStoreFiles",
            I: MEe,
            O: PEe,
            kind: C.Unary
          },
          listAgentStoreDirectory: {
            name: "ListAgentStoreDirectory",
            I: NEe,
            O: DEe,
            kind: C.Unary
          },
          checkAgentStoreVersions: {
            name: "CheckAgentStoreVersions",
            I: OEe,
            O: UEe,
            kind: C.Unary
          },
          presignAgentStoreReads: {
            name: "PresignAgentStoreReads",
            I: BEe,
            O: GEe,
            kind: C.Unary
          },
          presignAgentStoreWrites: {
            name: "PresignAgentStoreWrites",
            I: zEe,
            O: YEe,
            kind: C.Unary
          },
          completeAgentStoreMultipartWrites: {
            name: "CompleteAgentStoreMultipartWrites",
            I: QEe,
            O: tbe,
            kind: C.Unary
          },
          abortAgentStoreMultipartWrites: {
            name: "AbortAgentStoreMultipartWrites",
            I: rbe,
            O: abe,
            kind: C.Unary
          },
          presignPromptUpload: {
            name: "PresignPromptUpload",
            I: gLe,
            O: fLe,
            kind: C.Unary
          },
          completePromptUpload: {
            name: "CompletePromptUpload",
            I: vLe,
            O: TLe,
            kind: C.Unary
          },
          abortPromptUpload: {
            name: "AbortPromptUpload",
            I: kLe,
            O: SLe,
            kind: C.Unary
          },
          acquireAgentStoreFileLock: {
            name: "AcquireAgentStoreFileLock",
            I: obe,
            O: cbe,
            kind: C.Unary
          },
          renewAgentStoreFileLock: {
            name: "RenewAgentStoreFileLock",
            I: lbe,
            O: dbe,
            kind: C.Unary
          },
          releaseAgentStoreFileLock: {
            name: "ReleaseAgentStoreFileLock",
            I: ube,
            O: mbe,
            kind: C.Unary
          },
          getAgentStoreFileLock: {
            name: "GetAgentStoreFileLock",
            I: pbe,
            O: hbe,
            kind: C.Unary
          },
          deleteAgentStoreFiles: {
            name: "DeleteAgentStoreFiles",
            I: _be,
            O: vbe,
            kind: C.Unary
          },
          rmdirAgentStore: {
            name: "RmdirAgentStore",
            I: Tbe,
            O: kbe,
            kind: C.Unary
          },
          undeleteAgentStoreFiles: {
            name: "UndeleteAgentStoreFiles",
            I: wbe,
            O: Ebe,
            kind: C.Unary
          },
          listAgentStoreTombstones: {
            name: "ListAgentStoreTombstones",
            I: bbe,
            O: Rbe,
            kind: C.Unary
          },
          shareAgentStore: {
            name: "ShareAgentStore",
            I: Ibe,
            O: Abe,
            kind: C.Unary
          },
          unshareAgentStore: {
            name: "UnshareAgentStore",
            I: Mbe,
            O: Pbe,
            kind: C.Unary
          },
          listSharedAgentStores: {
            name: "ListSharedAgentStores",
            I: Nbe,
            O: Obe,
            kind: C.Unary
          },
          provisionSyntheticsServiceAccounts: {
            name: "ProvisionSyntheticsServiceAccounts",
            I: b2e,
            O: C2e,
            kind: C.Unary
          },
          startCloudAgentLoadTest: {
            name: "StartCloudAgentLoadTest",
            I: A2e,
            O: M2e,
            kind: C.Unary
          },
          ensureModelRoutingLoadTestStarted: {
            name: "EnsureModelRoutingLoadTestStarted",
            I: P2e,
            O: N2e,
            kind: C.Unary
          },
          cancelModelRoutingLoadTest: {
            name: "CancelModelRoutingLoadTest",
            I: D2e,
            O: O2e,
            kind: C.Unary
          },
          mintCustomerPrivatelinkProxyToken: {
            name: "MintCustomerPrivatelinkProxyToken",
            I: L2e,
            O: U2e,
            kind: C.Unary
          },
          listCustomerPrivatelinkAllowedHosts: {
            name: "ListCustomerPrivatelinkAllowedHosts",
            I: x2e,
            O: F2e,
            kind: C.Unary
          },
          adminListTeamNamedAgents: {
            name: "AdminListTeamNamedAgents",
            I: W2e,
            O: V2e,
            kind: C.Unary
          },
          adminDeleteNamedAgent: {
            name: "AdminDeleteNamedAgent",
            I: $2e,
            O: j2e,
            kind: C.Unary
          },
          listKeyrings: {
            name: "ListKeyrings",
            I: yLe,
            O: wLe,
            kind: C.Unary
          },
          getKeyring: {
            name: "GetKeyring",
            I: ELe,
            O: bLe,
            kind: C.Unary
          },
          createKeyring: {
            name: "CreateKeyring",
            I: RLe,
            O: CLe,
            kind: C.Unary
          },
          createKeyringFromTeamSecrets: {
            name: "CreateKeyringFromTeamSecrets",
            I: ILe,
            O: ALe,
            kind: C.Unary
          },
          copyTeamSecretsToKeyring: {
            name: "CopyTeamSecretsToKeyring",
            I: MLe,
            O: PLe,
            kind: C.Unary
          },
          renameKeyring: {
            name: "RenameKeyring",
            I: NLe,
            O: DLe,
            kind: C.Unary
          },
          deleteKeyring: {
            name: "DeleteKeyring",
            I: OLe,
            O: LLe,
            kind: C.Unary
          },
          listKeyringSecrets: {
            name: "ListKeyringSecrets",
            I: xLe,
            O: FLe,
            kind: C.Unary
          },
          createKeyringSecret: {
            name: "CreateKeyringSecret",
            I: WLe,
            O: BLe,
            kind: C.Unary
          },
          updateKeyringSecret: {
            name: "UpdateKeyringSecret",
            I: GLe,
            O: VLe,
            kind: C.Unary
          },
          revokeKeyringSecret: {
            name: "RevokeKeyringSecret",
            I: $Le,
            O: jLe,
            kind: C.Unary
          },
          listKeyringGrants: {
            name: "ListKeyringGrants",
            I: HLe,
            O: qLe,
            kind: C.Unary
          },
          grantKeyringPermissions: {
            name: "GrantKeyringPermissions",
            I: KLe,
            O: zLe,
            kind: C.Unary
          },
          updateKeyringPermissions: {
            name: "UpdateKeyringPermissions",
            I: YLe,
            O: JLe,
            kind: C.Unary
          },
          revokeKeyringPermissions: {
            name: "RevokeKeyringPermissions",
            I: XLe,
            O: QLe,
            kind: C.Unary
          }
        }
      };
    }
  });