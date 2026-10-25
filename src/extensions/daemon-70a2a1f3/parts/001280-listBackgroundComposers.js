listBackgroundComposers: {
          name: "ListBackgroundComposers",
          I: ListBackgroundComposersRequest,
          O: ListBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        listPrBackgroundComposers: {
          name: "ListPrBackgroundComposers",
          I: ListPrBackgroundComposersRequest,
          O: ListPrBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        pinBackgroundComposers: {
          name: "PinBackgroundComposers",
          I: PinBackgroundComposersRequest,
          O: PinBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        unpinBackgroundComposers: {
          name: "UnpinBackgroundComposers",
          I: UnpinBackgroundComposersRequest,
          O: UnpinBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        attachBackgroundComposer: {
          name: "AttachBackgroundComposer",
          I: AttachBackgroundComposerRequest,
          O: AttachBackgroundComposerResponse,
          kind: MethodKind.ServerStreaming
        },
        streamConversation: {
          name: "StreamConversation",
          I: StreamConversationRequest,
          O: StreamConversationResponse,
          kind: MethodKind.ServerStreaming
        },
        getLatestAgentConversationState: {
          name: "GetLatestAgentConversationState",
          I: GetLatestAgentConversationStateRequest,
          O: GetLatestAgentConversationStateResponse,
          kind: MethodKind.Unary
        },
        getBlobForAgentKV: {
          name: "GetBlobForAgentKV",
          I: GetBlobForAgentKVRequest,
          O: GetBlobForAgentKVResponse,
          kind: MethodKind.Unary
        },
        getConversationPage: {
          name: "GetConversationPage",
          I: GetConversationPageRequest,
          O: GetConversationPageResponse,
          kind: MethodKind.Unary
        },
        attachBackgroundComposerLogs: {
          name: "AttachBackgroundComposerLogs",
          I: AttachBackgroundComposerLogsRequest,
          O: AttachBackgroundComposerLogsResponse,
          kind: MethodKind.ServerStreaming
        },
        attachAgentStartupTrace: {
          name: "AttachAgentStartupTrace",
          I: AttachAgentStartupTraceRequest,
          O: AttachAgentStartupTraceResponse,
          kind: MethodKind.ServerStreaming
        },
        startBackgroundComposerFromSnapshot: {
          name: "StartBackgroundComposerFromSnapshot",
          I: StartBackgroundComposerFromSnapshotRequest,
          O: StartBackgroundComposerFromSnapshotResponse,
          kind: MethodKind.Unary
        },
        startCloudOnboarding: {
          name: "StartCloudOnboarding",
          I: StartCloudOnboardingRequest,
          O: StartBackgroundComposerFromSnapshotResponse,
          kind: MethodKind.Unary
        },
        startChangeMonitorOnboarding: {
          name: "StartChangeMonitorOnboarding",
          I: StartChangeMonitorOnboardingRequest,
          O: StartBackgroundComposerFromSnapshotResponse,
          kind: MethodKind.Unary
        },
        ensureMainBot: {
          name: "EnsureMainBot",
          I: EnsureMainBotRequest,
          O: EnsureMainBotResponse,
          kind: MethodKind.Unary
        },
        startCloudOnboardingHeuristicEnvSetup: {
          name: "StartCloudOnboardingHeuristicEnvSetup",
          I: StartCloudOnboardingHeuristicEnvSetupRequest,
          O: StartCloudOnboardingHeuristicEnvSetupResponse,
          kind: MethodKind.Unary
        },
        forkBackgroundComposer: {
          name: "ForkBackgroundComposer",
          I: ForkBackgroundComposerRequest,
          O: ForkBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        startSideChatBackgroundComposer: {
          name: "StartSideChatBackgroundComposer",
          I: StartSideChatBackgroundComposerRequest,
          O: StartSideChatBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        listBackgroundComposerChildren: {
          name: "ListBackgroundComposerChildren",
          I: ListBackgroundComposerChildrenRequest,
          O: ListBackgroundComposerChildrenResponse,
          kind: MethodKind.Unary
        },
        makePRBackgroundComposer: {
          name: "MakePRBackgroundComposer",
          I: MakePRBackgroundComposerRequest,
          O: MakePRBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        openPRBackgroundComposer: {
          name: "OpenPRBackgroundComposer",
          I: OpenPRBackgroundComposerRequest,
          O: OpenPRBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerStatus: {
          name: "GetBackgroundComposerStatus",
          I: GetBackgroundComposerStatusRequest,
          O: GetBackgroundComposerStatusResponse,
          kind: MethodKind.Unary
        },
        addAsyncFollowupBackgroundComposer: {
          name: "AddAsyncFollowupBackgroundComposer",
          I: AddAsyncFollowupBackgroundComposerRequest,
          O: AddAsyncFollowupBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        injectBackgroundComposerContext: {
          name: "InjectBackgroundComposerContext",
          I: InjectBackgroundComposerContextRequest,
          O: InjectBackgroundComposerContextResponse,
          kind: MethodKind.Unary
        },
        submitInteractionResponseBackgroundComposer: {
          name: "SubmitInteractionResponseBackgroundComposer",
          I: SubmitInteractionResponseBackgroundComposerRequest,
          O: SubmitInteractionResponseBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        listPendingFollowups: {
          name: "ListPendingFollowups",
          I: ListPendingFollowupsRequest,
          O: ListPendingFollowupsResponse,
          kind: MethodKind.Unary
        },
        updatePendingFollowup: {
          name: "UpdatePendingFollowup",
          I: UpdatePendingFollowupRequest,
          O: UpdatePendingFollowupResponse,
          kind: MethodKind.Unary
        },
        deletePendingFollowup: {
          name: "DeletePendingFollowup",
          I: DeletePendingFollowupRequest,
          O: DeletePendingFollowupResponse,
          kind: MethodKind.Unary
        },
        reorderPendingFollowup: {
          name: "ReorderPendingFollowup",
          I: ReorderPendingFollowupRequest,
          O: ReorderPendingFollowupResponse,
          kind: MethodKind.Unary
        },
        submitPendingFollowupNow: {
          name: "SubmitPendingFollowupNow",
          I: SubmitPendingFollowupNowRequest,
          O: SubmitPendingFollowupNowResponse,
          kind: MethodKind.Unary
        },
        markFollowupEditing: {
          name: "MarkFollowupEditing",
          I: MarkFollowupEditingRequest,
          O: MarkFollowupEditingResponse,
          kind: MethodKind.Unary
        },
        getCursorServerUrl: {
          name: "GetCursorServerUrl",
          I: GetCursorServerUrlRequest,
          O: GetCursorServerUrlResponse,
          kind: MethodKind.Unary
        },
        warmCursorServerDownload: {
          name: "WarmCursorServerDownload",
          I: WarmCursorServerDownloadRequest,
          O: WarmCursorServerDownloadResponse,
          kind: MethodKind.Unary
        },
        preWarmPod: {
          name: "PreWarmPod",
          I: PreWarmPodRequest,
          O: PreWarmPodResponse,
          kind: MethodKind.Unary
        },
        wakeBackgroundComposer: {
          name: "WakeBackgroundComposer",
          I: WakeBackgroundComposerRequest,
          O: WakeBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        pauseBackgroundComposer: {
          name: "PauseBackgroundComposer",
          I: PauseBackgroundComposerRequest,
          O: PauseBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        cancelBackgroundComposerToolCall: {
          name: "CancelBackgroundComposerToolCall",
          I: CancelBackgroundComposerToolCallRequest,
          O: CancelBackgroundComposerToolCallResponse,
          kind: MethodKind.Unary
        },
        resumeBackgroundComposer: {
          name: "ResumeBackgroundComposer",
          I: ResumeBackgroundComposerRequest,
          O: ResumeBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        archiveBackgroundComposer: {
          name: "ArchiveBackgroundComposer",
          I: ArchiveBackgroundComposerRequest,
          O: ArchiveBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        archiveRepoBackgroundComposers: {
          name: "ArchiveRepoBackgroundComposers",
          I: ArchiveRepoBackgroundComposersRequest,
          O: ArchiveRepoBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        deleteBackgroundComposer: {
          name: "DeleteBackgroundComposer",
          I: DeleteBackgroundComposerRequest,
          O: DeleteBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerInfo: {
          name: "GetBackgroundComposerInfo",
          I: GetBackgroundComposerInfoRequest,
          O: GetBackgroundComposerInfoResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerEnvironmentVersion: {
          name: "GetBackgroundComposerEnvironmentVersion",
          I: GetBackgroundComposerEnvironmentVersionRequest,
          O: GetBackgroundComposerEnvironmentVersionResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentHistory: {
          name: "GetEnvironmentHistory",
          I: GetEnvironmentHistoryRequest,
          O: GetEnvironmentHistoryResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerTimings: {
          name: "GetBackgroundComposerTimings",
          I: GetBackgroundComposerTimingsRequest,
          O: GetBackgroundComposerTimingsResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerRepositoryInfo: {
          name: "GetBackgroundComposerRepositoryInfo",
          I: GetBackgroundComposerRepositoryInfoRequest,
          O: GetBackgroundComposerRepositoryInfoResponse,
          kind: MethodKind.Unary
        },
        getMachine: {
          name: "GetMachine",
          I: GetMachineRequest,
          O: GetMachineResponse,
          kind: MethodKind.Unary
        },
        listWorkspaceFiles: {
          name: "ListWorkspaceFiles",
          I: ListWorkspaceFilesRequest,
          O: ListWorkspaceFilesResponse,
          kind: MethodKind.Unary
        },
        desktopLease: {
          name: "DesktopLease",
          I: BackgroundComposerDesktopLeaseRequest,
          O: BackgroundComposerDesktopLeaseResponse,
          kind: MethodKind.Unary
        },
        getMachineResourceUsage: {
          name: "GetMachineResourceUsage",
          I: GetMachineResourceUsageRequest,
          O: GetResourceUsageResponse,
          kind: MethodKind.Unary
        },
        listDetailedBackgroundComposers: {
          name: "ListDetailedBackgroundComposers",
          I: ListDetailedBackgroundComposersRequest,
          O: ListDetailedBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        listCloudAgentRunsForDashboard: {
          name: "ListCloudAgentRunsForDashboard",
          I: ListCloudAgentRunsForDashboardRequest,
          O: ListCloudAgentRunsForDashboardResponse,
          kind: MethodKind.Unary
        },
        aggregateCloudAgentRunsForDashboard: {
          name: "AggregateCloudAgentRunsForDashboard",
          I: AggregateCloudAgentRunsForDashboardRequest,
          O: AggregateCloudAgentRunsForDashboardResponse,
          kind: MethodKind.Unary
        },
        getCloudAgentRunForDashboard: {
          name: "GetCloudAgentRunForDashboard",
          I: GetCloudAgentRunForDashboardRequest,
          O: GetCloudAgentRunForDashboardResponse,
          kind: MethodKind.Unary
        },
        listCloudAgentRunEventsForDashboard: {
          name: "ListCloudAgentRunEventsForDashboard",
          I: ListCloudAgentRunEventsForDashboardRequest,
          O: ListCloudAgentRunEventsForDashboardResponse,
          kind: MethodKind.Unary
        },
        listNamedAgents: {
          name: "ListNamedAgents",
          I: ListNamedAgentsRequest,
          O: ListNamedAgentsResponse,
          kind: MethodKind.Unary
        },
        listNamedAgentSessions: {
          name: "ListNamedAgentSessions",
          I: ListNamedAgentSessionsRequest,
          O: ListNamedAgentSessionsResponse,
          kind: MethodKind.Unary
        },
        listEventSubscriptions: {
          name: "ListEventSubscriptions",
          I: ListEventSubscriptionsRequest,
          O: ListEventSubscriptionsResponse,
          kind: MethodKind.Unary
        },
        closeEventSubscription: {
          name: "CloseEventSubscription",
          I: CloseEventSubscriptionRequest,
          O: CloseEventSubscriptionResponse,
          kind: MethodKind.Unary
        },
        getGithubAccessTokenForRepos: {
          name: "GetGithubAccessTokenForRepos",
          I: GetGithubAccessTokenForReposRequest,
          O: GetGithubAccessTokenForReposResponse,
          kind: MethodKind.Unary
        },
        makeGithubRequest: {
          name: "MakeGithubRequest",
          I: MakeGithubRequestRequest,
          O: MakeGithubRequestResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerDiffDetails: {
          name: "GetBackgroundComposerDiffDetails",
          I: GetBackgroundComposerDiffDetailsRequest,
          O: GetBackgroundComposerDiffDetailsResponse,
          kind: MethodKind.Unary
        },
        getOptimizedDiffDetails: {
          name: "GetOptimizedDiffDetails",
          I: GetOptimizedDiffDetailsRequest,
          O: GetOptimizedDiffDetailsResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerChangesHash: {
          name: "GetBackgroundComposerChangesHash",
          I: GetBackgroundComposerChangesHashRequest,
          O: GetBackgroundComposerChangesHashResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerPullRequest: {
          name: "GetBackgroundComposerPullRequest",
          I: GetBackgroundComposerPullRequestRequest,
          O: GetBackgroundComposerPullRequestResponse,
          kind: MethodKind.Unary
        },
        refreshGithubAccessTokenInBackgroundComposer: {
          name: "RefreshGithubAccessTokenInBackgroundComposer",
          I: RefreshGithubAccessTokenInBackgroundComposerRequest,
          O: RefreshGithubAccessTokenInBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        createBackgroundComposerPod: {
          name: "CreateBackgroundComposerPod",
          I: CreateBackgroundComposerPodRequest,
          O: CreateBackgroundComposerPodResponse,
          kind: MethodKind.Unary
        },
        attachBackgroundComposerPod: {
          name: "AttachBackgroundComposerPod",
          I: AttachBackgroundComposerPodRequest,
          O: AttachBackgroundComposerPodResponse,
          kind: MethodKind.ServerStreaming
        },
        createBackgroundComposerPodSnapshot: {
          name: "CreateBackgroundComposerPodSnapshot",
          I: CreateBackgroundComposerPodSnapshotRequest,
          O: CreateBackgroundComposerPodSnapshotResponse,
          kind: MethodKind.Unary
        },
        changeBackgroundComposerSnapshotVisibility: {
          name: "ChangeBackgroundComposerSnapshotVisibility",
          I: ChangeBackgroundComposerSnapshotVisibilityRequest,
          O: ChangeBackgroundComposerSnapshotVisibilityResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerSnapshotInfo: {
          name: "GetBackgroundComposerSnapshotInfo",
          I: GetBackgroundComposerSnapshotInfoRequest,
          O: GetBackgroundComposerSnapshotInfoResponse,
          kind: MethodKind.Unary
        },
        listBackgroundComposerSnapshotsByBcId: {
          name: "ListBackgroundComposerSnapshotsByBcId",
          I: ListBackgroundComposerSnapshotsByBcIdRequest,
          O: ListBackgroundComposerSnapshotsByBcIdResponse,
          kind: MethodKind.Unary
        },
        listBackgroundComposerSnapshotStatusesByBcIds: {
          name: "ListBackgroundComposerSnapshotStatusesByBcIds",
          I: ListBackgroundComposerSnapshotStatusesByBcIdsRequest,
          O: ListBackgroundComposerSnapshotStatusesByBcIdsResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerSnapshotState: {
          name: "GetBackgroundComposerSnapshotState",
          I: GetBackgroundComposerSnapshotStateRequest,
          O: GetBackgroundComposerSnapshotStateResponse,
          kind: MethodKind.Unary
        },
        watchBackgroundComposerSnapshotState: {
          name: "WatchBackgroundComposerSnapshotState",
          I: WatchBackgroundComposerSnapshotStateRequest,
          O: WatchBackgroundComposerSnapshotStateResponse,
          kind: MethodKind.ServerStreaming
        },
        getBackgroundComposerConversation: {
          name: "GetBackgroundComposerConversation",
          I: GetBackgroundComposerConversationRequest,
          O: GetBackgroundComposerConversationResponse,
          kind: MethodKind.Unary
        },
        renameBackgroundComposer: {
          name: "RenameBackgroundComposer",
          I: RenameBackgroundComposerRequest,
          O: RenameBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        saveCloudAgentVoiceCall: {
          name: "SaveCloudAgentVoiceCall",
          I: SaveCloudAgentVoiceCallRequest,
          O: SaveCloudAgentVoiceCallResponse,
          kind: MethodKind.Unary
        },
        updateProjectAppearance: {
          name: "UpdateProjectAppearance",
          I: UpdateProjectAppearanceRequest,
          O: UpdateProjectAppearanceResponse,
          kind: MethodKind.Unary
        },
        seedStagedProjects: {
          name: "SeedStagedProjects",
          I: SeedStagedProjectsRequest,
          O: SeedStagedProjectsResponse,
          kind: MethodKind.Unary
        },
        listStagedProjects: {
          name: "ListStagedProjects",
          I: ListStagedProjectsRequest,
          O: ListStagedProjectsResponse,
          kind: MethodKind.Unary
        },
        dismissStagedProject: {
          name: "DismissStagedProject",
          I: DismissStagedProjectRequest,
          O: DismissStagedProjectResponse,
          kind: MethodKind.Unary
        },
        previewStagedProjects: {
          name: "PreviewStagedProjects",
          I: PreviewStagedProjectsRequest,
          O: PreviewStagedProjectsResponse,
          kind: MethodKind.Unary
        },
        deleteStagedProjects: {
          name: "DeleteStagedProjects",
          I: DeleteStagedProjectsRequest,
          O: DeleteStagedProjectsResponse,
          kind: MethodKind.Unary
        },
        publishBackgroundComposerTempRepo: {
          name: "PublishBackgroundComposerTempRepo",
          I: PublishBackgroundComposerTempRepoRequest,
          O: PublishBackgroundComposerTempRepoResponse,
          kind: MethodKind.Unary
        },
        reparentBackgroundComposer: {
          name: "ReparentBackgroundComposer",
          I: ReparentBackgroundComposerRequest,
          O: ReparentBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        setWorkerManager: {
          name: "SetWorkerManager",
          I: SetWorkerManagerRequest,
          O: SetWorkerManagerResponse,
          kind: MethodKind.Unary
        },
        createProjectWorker: {
          name: "CreateProjectWorker",
          I: CreateProjectWorkerRequest,
          O: CreateProjectWorkerResponse,
          kind: MethodKind.Unary
        },
        joinProject: {
          name: "JoinProject",
          I: JoinProjectRequest,
          O: JoinProjectResponse,
          kind: MethodKind.Unary
        },
        listProjectSessions: {
          name: "ListProjectSessions",
          I: ListProjectSessionsRequest,
          O: ListProjectSessionsResponse,
          kind: MethodKind.Unary
        },
        inviteToProject: {
          name: "InviteToProject",
          I: InviteToProjectRequest,
          O: InviteToProjectResponse,
          kind: MethodKind.Unary
        },
        listMyProjectInvites: {
          name: "ListMyProjectInvites",
          I: ListMyProjectInvitesRequest,
          O: ListMyProjectInvitesResponse,
          kind: MethodKind.Unary
        },
        declineProjectInvite: {
          name: "DeclineProjectInvite",
          I: DeclineProjectInviteRequest,
          O: DeclineProjectInviteResponse,
          kind: MethodKind.Unary
        },
        removeFromProject: {
          name: "RemoveFromProject",
          I: RemoveFromProjectRequest,
          O: RemoveFromProjectResponse,
          kind: MethodKind.Unary
        },
        getProjectTrackedTasks: {
          name: "GetProjectTrackedTasks",
          I: GetProjectTrackedTasksRequest,
          O: GetProjectTrackedTasksResponse,
          kind: MethodKind.Unary
        },
        mutateProjectTrackedTasks: {
          name: "MutateProjectTrackedTasks",
          I: MutateProjectTrackedTasksRequest,
          O: MutateProjectTrackedTasksResponse,
          kind: MethodKind.Unary
        },
        clearWorkerManager: {
          name: "ClearWorkerManager",
          I: ClearWorkerManagerRequest,
          O: ClearWorkerManagerResponse,
          kind: MethodKind.Unary
        },
        listWorkersForManager: {
          name: "ListWorkersForManager",
          I: ListWorkersForManagerRequest,
          O: ListWorkersForManagerResponse,
          kind: MethodKind.Unary
        },
        listProjectSubtrees: {
          name: "ListProjectSubtrees",
          I: ListProjectSubtreesRequest,
          O: ListProjectSubtreesResponse,
          kind: MethodKind.Unary
        },
        streamBackgroundComposerUpdates: {
          name: "StreamBackgroundComposerUpdates",
          I: StreamBackgroundComposerUpdatesRequest,
          O: StreamBackgroundComposerUpdatesResponse,
          kind: MethodKind.ServerStreaming
        },
        updateBackgroundComposerExperimentalModelOptOut: {
          name: "UpdateBackgroundComposerExperimentalModelOptOut",
          I: UpdateBackgroundComposerExperimentalModelOptOutRequest,
          O: UpdateBackgroundComposerExperimentalModelOptOutResponse,
          kind: MethodKind.Unary
        },
        commitBackgroundComposer: {
          name: "CommitBackgroundComposer",
          I: CommitBackgroundComposerRequest,
          O: CommitBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        setPersonalEnvironmentJson: {
          name: "SetPersonalEnvironmentJson",
          I: SetPersonalEnvironmentJsonRequest,
          O: SetPersonalEnvironmentJsonResponse,
          kind: MethodKind.Unary
        },
        getPersonalEnvironmentJson: {
          name: "GetPersonalEnvironmentJson",
          I: GetPersonalEnvironmentJsonRequest,
          O: GetPersonalEnvironmentJsonResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentJsonCandidates: {
          name: "GetEnvironmentJsonCandidates",
          I: GetEnvironmentJsonCandidatesRequest,
          O: GetEnvironmentJsonCandidatesResponse,
          kind: MethodKind.Unary
        },
        listPersonalEnvironments: {
          name: "ListPersonalEnvironments",
          I: ListPersonalEnvironmentsRequest,
          O: ListPersonalEnvironmentsResponse,
          kind: MethodKind.Unary
        },
        deletePersonalEnvironmentJson: {
          name: "DeletePersonalEnvironmentJson",
          I: DeletePersonalEnvironmentJsonRequest,
          O: DeletePersonalEnvironmentJsonResponse,
          kind: MethodKind.Unary
        },
        publishEnvironment: {
          name: "PublishEnvironment",
          I: PublishEnvironmentRequest,
          O: PublishEnvironmentResponse,
          kind: MethodKind.Unary
        },
        publishPersonalEnvironment: {
          name: "PublishPersonalEnvironment",
          I: PublishPersonalEnvironmentRequest,
          O: PublishPersonalEnvironmentResponse,
          kind: MethodKind.Unary
        },
        listTeamEnvironments: {
          name: "ListTeamEnvironments",
          I: ListTeamEnvironmentsRequest,
          O: ListTeamEnvironmentsResponse,
          kind: MethodKind.Unary
        },
        deleteTeamEnvironment: {
          name: "DeleteTeamEnvironment",
          I: DeleteTeamEnvironmentRequest,
          O: DeleteTeamEnvironmentResponse,
          kind: MethodKind.Unary
        },
        setTeamEnvironmentJson: {
          name: "SetTeamEnvironmentJson",
          I: SetTeamEnvironmentJsonRequest,
          O: SetTeamEnvironmentJsonResponse,
          kind: MethodKind.Unary
        },
        restoreEnvironmentVersion: {
          name: "RestoreEnvironmentVersion",
          I: RestoreEnvironmentVersionRequest,
          O: RestoreEnvironmentVersionResponse,
          kind: MethodKind.Unary
        },
        listEnvironments: {
          name: "ListEnvironments",
          I: ListEnvironmentsRequest,
          O: ListEnvironmentsResponse,
          kind: MethodKind.Unary
        },
        getEnvironment: {
          name: "GetEnvironment",
          I: GetEnvironmentRequest,
          O: GetEnvironmentResponse,
          kind: MethodKind.Unary
        },
        renameEnvironment: {
          name: "RenameEnvironment",
          I: RenameEnvironmentRequest,
          O: RenameEnvironmentResponse,
          kind: MethodKind.Unary
        },
        migrateEnvironmentToOrigin: {
          name: "MigrateEnvironmentToOrigin",
          I: MigrateEnvironmentToOriginRequest,
          O: MigrateEnvironmentToOriginResponse,
          kind: MethodKind.Unary
        },
        duplicateEnvironment: {
          name: "DuplicateEnvironment",
          I: DuplicateEnvironmentRequest,
          O: DuplicateEnvironmentResponse,
          kind: MethodKind.Unary
        },
        listEnvironmentBuilds: {
          name: "ListEnvironmentBuilds",
          I: ListEnvironmentBuildsRequest,
          O: ListEnvironmentBuildsResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentActiveBuild: {
          name: "GetEnvironmentActiveBuild",
          I: GetEnvironmentActiveBuildRequest,
          O: GetEnvironmentActiveBuildResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentPersistentRecurringBuildFailures: {
          name: "GetEnvironmentPersistentRecurringBuildFailures",
          I: GetEnvironmentPersistentRecurringBuildFailuresRequest,
          O: GetEnvironmentPersistentRecurringBuildFailuresResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentBuild: {
          name: "GetEnvironmentBuild",
          I: GetEnvironmentBuildRequest,
          O: GetEnvironmentBuildResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentBuildConfig: {
          name: "GetEnvironmentBuildConfig",
          I: GetEnvironmentBuildConfigRequest,
          O: GetEnvironmentBuildConfigResponse,
          kind: MethodKind.Unary
        },
        updateEnvironmentBuild: {
          name: "UpdateEnvironmentBuild",
          I: UpdateEnvironmentBuildRequest,
          O: UpdateEnvironmentBuildResponse,
          kind: MethodKind.Unary
        },
        triggerEnvironmentBuild: {
          name: "TriggerEnvironmentBuild",
          I: TriggerEnvironmentBuildRequest,
          O: TriggerEnvironmentBuildResponse,
          kind: MethodKind.Unary
        },
        attachEnvironmentBuildLog: {
          name: "AttachEnvironmentBuildLog",
          I: AttachEnvironmentBuildLogRequest,
          O: AttachEnvironmentBuildLogResponse,
          kind: MethodKind.ServerStreaming
        },
        cancelEnvironmentBuild: {
          name: "CancelEnvironmentBuild",
          I: CancelEnvironmentBuildRequest,
          O: CancelEnvironmentBuildResponse,
          kind: MethodKind.Unary
        },
        getEnvironmentBuildSettings: {
          name: "GetEnvironmentBuildSettings",
          I: GetEnvironmentBuildSettingsRequest,
          O: GetEnvironmentBuildSettingsResponse,
          kind: MethodKind.Unary
        },
        updateEnvironmentBuildSettings: {
          name: "UpdateEnvironmentBuildSettings",
          I: UpdateEnvironmentBuildSettingsRequest,
          O: UpdateEnvironmentBuildSettingsResponse,
          kind: MethodKind.Unary
        },
        resolveOrCreateMultiRepoEnvironment: {
          name: "ResolveOrCreateMultiRepoEnvironment",
          I: ResolveOrCreateMultiRepoEnvironmentRequest,
          O: ResolveOrCreateMultiRepoEnvironmentResponse,
          kind: MethodKind.Unary
        },
        resolveOrCreateDraftEnvironment: {
          name: "ResolveOrCreateDraftEnvironment",
          I: ResolveOrCreateDraftEnvironmentRequest,
          O: ResolveOrCreateDraftEnvironmentResponse,
          kind: MethodKind.Unary
        },
        snapshotAndSaveEnvironment: {
          name: "SnapshotAndSaveEnvironment",
          I: SnapshotAndSaveEnvironmentRequest,
          O: SnapshotAndSaveEnvironmentResponse,
          kind: MethodKind.Unary
        },
        listReposWithLocalEnvironment: {
          name: "ListReposWithLocalEnvironment",
          I: ListReposWithLocalEnvironmentRequest,
          O: ListReposWithLocalEnvironmentResponse,
          kind: MethodKind.Unary
        },
        markBackgroundComposerRead: {
          name: "MarkBackgroundComposerRead",
          I: MarkBackgroundComposerReadRequest,
          O: MarkBackgroundComposerReadResponse,
          kind: MethodKind.Unary
        },
        markBackgroundComposerUnread: {
          name: "MarkBackgroundComposerUnread",
          I: MarkBackgroundComposerUnreadRequest,
          O: MarkBackgroundComposerUnreadResponse,
          kind: MethodKind.Unary
        },
        advanceBackgroundComposerReadCursor: {
          name: "AdvanceBackgroundComposerReadCursor",
          I: AdvanceBackgroundComposerReadCursorRequest,
          O: AdvanceBackgroundComposerReadCursorResponse,
          kind: MethodKind.Unary
        },
        notifyBackgroundComposerShown: {
          name: "NotifyBackgroundComposerShown",
          I: NotifyBackgroundComposerShownRequest,
          O: NotifyBackgroundComposerShownResponse,
          kind: MethodKind.Unary
        },
        fetchBackgroundComposer: {
          name: "FetchBackgroundComposer",
          I: FetchBackgroundComposerRequest,
          O: FetchBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        getTurnSummaryBackgroundComposer: {
          name: "GetTurnSummaryBackgroundComposer",
          I: GetTurnSummaryBackgroundComposerRequest,
          O: GetTurnSummaryBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerName: {
          name: "GetBackgroundComposerName",
          I: GetBackgroundComposerNameRequest,
          O: GetBackgroundComposerNameResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerPrompt: {
          name: "GetBackgroundComposerPrompt",
          I: GetBackgroundComposerPromptRequest,
          O: GetBackgroundComposerPromptResponse,
          kind: MethodKind.Unary
        },
        readBinaryFile: {
          name: "ReadBinaryFile",
          I: ReadBinaryFileRequest,
          O: ReadBinaryFileResponse,
          kind: MethodKind.Unary
        },
        listBackgroundComposerArtifacts: {
          name: "ListBackgroundComposerArtifacts",
          I: ListBackgroundComposerArtifactsRequest,
          O: ListBackgroundComposerArtifactsResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerArtifact: {
          name: "GetBackgroundComposerArtifact",
          I: GetBackgroundComposerArtifactRequest,
          O: GetBackgroundComposerArtifactResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerArtifactBytes: {
          name: "GetBackgroundComposerArtifactBytes",
          I: GetBackgroundComposerArtifactBytesRequest,
          O: GetBackgroundComposerArtifactBytesResponse,
          kind: MethodKind.Unary
        },
        streamBackgroundComposerArtifact: {
          name: "StreamBackgroundComposerArtifact",
          I: StreamBackgroundComposerArtifactRequest,
          O: StreamBackgroundComposerArtifactResponse,
          kind: MethodKind.ServerStreaming
        },
        listSharedBackgroundComposerArtifacts: {
          name: "ListSharedBackgroundComposerArtifacts",
          I: ListSharedBackgroundComposerArtifactsRequest,
          O: ListSharedBackgroundComposerArtifactsResponse,
          kind: MethodKind.Unary
        },
        shareBackgroundComposerArtifact: {
          name: "ShareBackgroundComposerArtifact",
          I: ShareBackgroundComposerArtifactRequest,
          O: ShareBackgroundComposerArtifactResponse,
          kind: MethodKind.Unary
        },
        unshareBackgroundComposerArtifact: {
          name: "UnshareBackgroundComposerArtifact",
          I: UnshareBackgroundComposerArtifactRequest,
          O: UnshareBackgroundComposerArtifactResponse,
          kind: MethodKind.Unary
        },
        getPublicBackgroundComposerArtifact: {
          name: "GetPublicBackgroundComposerArtifact",
          I: GetPublicBackgroundComposerArtifactRequest,
          O: GetPublicBackgroundComposerArtifactResponse,
          kind: MethodKind.Unary
        },
        updateBackgroundComposerUserSettings: {
          name: "UpdateBackgroundComposerUserSettings",
          I: UpdateBackgroundComposerUserSettingsRequest,
          O: UpdateBackgroundComposerUserSettingsResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerUserSettings: {
          name: "GetBackgroundComposerUserSettings",
          I: GetBackgroundComposerUserSettingsRequest,
          O: GetBackgroundComposerUserSettingsResponse,
          kind: MethodKind.Unary
        },
        updateBackgroundComposerEnvironment: {
          name: "UpdateBackgroundComposerEnvironment",
          I: UpdateBackgroundComposerEnvironmentRequest,
          O: UpdateBackgroundComposerEnvironmentResponse,
          kind: MethodKind.Unary
        },
        getRepositoryBranches: {
          name: "GetRepositoryBranches",
          I: GetRepositoryBranchesRequest,
          O: GetRepositoryBranchesResponse,
          kind: MethodKind.Unary
        },
        getRepositoryDefaultBranch: {
          name: "GetRepositoryDefaultBranch",
          I: GetRepositoryDefaultBranchRequest,
          O: GetRepositoryDefaultBranchResponse,
          kind: MethodKind.Unary
        },
        getPullRequestMergeStatus: {
          name: "GetPullRequestMergeStatus",
          I: GetPullRequestMergeStatusRequest,
          O: GetPullRequestMergeStatusResponse,
          kind: MethodKind.Unary
        },
        getDetailedPullRequestStatus: {
          name: "GetDetailedPullRequestStatus",
          I: GetDetailedPullRequestStatusRequest,
          O: GetDetailedPullRequestStatusResponse,
          kind: MethodKind.Unary
        },
        checkPullRequestMergeability: {
          name: "CheckPullRequestMergeability",
          I: CheckPullRequestMergeabilityRequest,
          O: CheckPullRequestMergeabilityResponse,
          kind: MethodKind.Unary
        },
        getPullRequestDiscussions: {
          name: "GetPullRequestDiscussions",
          I: GetPullRequestDiscussionsRequest,
          O: GetPullRequestDiscussionsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestCommits: {
          name: "GetPullRequestCommits",
          I: GetPullRequestCommitsRequest,
          O: GetPullRequestCommitsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestTimelineEvents: {
          name: "GetPullRequestTimelineEvents",
          I: GetPullRequestTimelineEventsRequest,
          O: GetPullRequestTimelineEventsResponse,
          kind: MethodKind.Unary
        },
        replyToReviewThread: {
          name: "ReplyToReviewThread",
          I: ReplyToReviewThreadRequest,
          O: ReplyToReviewThreadResponse,
          kind: MethodKind.Unary
        },
        resolveReviewThread: {
          name: "ResolveReviewThread",
          I: ResolveReviewThreadRequest,
          O: ResolveReviewThreadResponse,
          kind: MethodKind.Unary
        },
        unresolveReviewThread: {
          name: "UnresolveReviewThread",
          I: UnresolveReviewThreadRequest,
          O: UnresolveReviewThreadResponse,
          kind: MethodKind.Unary
        }