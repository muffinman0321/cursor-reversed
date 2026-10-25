deletePullRequestReviewComment: {
          name: "DeletePullRequestReviewComment",
          I: DeletePullRequestReviewCommentRequest,
          O: DeletePullRequestReviewCommentResponse,
          kind: MethodKind.Unary
        },
        addPullRequestReviewComment: {
          name: "AddPullRequestReviewComment",
          I: AddPullRequestReviewCommentRequest,
          O: AddPullRequestReviewCommentResponse,
          kind: MethodKind.Unary
        },
        mergePullRequest: {
          name: "MergePullRequest",
          I: MergePullRequestRequest,
          O: MergePullRequestResponse,
          kind: MethodKind.Unary
        },
        enablePullRequestAutoMerge: {
          name: "EnablePullRequestAutoMerge",
          I: EnablePullRequestAutoMergeRequest,
          O: EnablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        disablePullRequestAutoMerge: {
          name: "DisablePullRequestAutoMerge",
          I: DisablePullRequestAutoMergeRequest,
          O: DisablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        convertPullRequestFromDraft: {
          name: "ConvertPullRequestFromDraft",
          I: ConvertPullRequestFromDraftRequest,
          O: ConvertPullRequestFromDraftResponse,
          kind: MethodKind.Unary
        },
        updatePullRequestBranch: {
          name: "UpdatePullRequestBranch",
          I: UpdatePullRequestBranchRequest,
          O: UpdatePullRequestBranchResponse,
          kind: MethodKind.Unary
        },
        registerPushNotificationToken: {
          name: "RegisterPushNotificationToken",
          I: RegisterPushNotificationTokenRequest,
          O: RegisterPushNotificationTokenResponse,
          kind: MethodKind.Unary
        },
        deletePushNotificationToken: {
          name: "DeletePushNotificationToken",
          I: DeletePushNotificationTokenRequest,
          O: DeletePushNotificationTokenResponse,
          kind: MethodKind.Unary
        },
        resolveOriginAgentApproval: {
          name: "ResolveOriginAgentApproval",
          I: ResolveOriginAgentApprovalRequest,
          O: ResolveOriginAgentApprovalResponse,
          kind: MethodKind.Unary
        },
        getOriginAgentApproval: {
          name: "GetOriginAgentApproval",
          I: GetOriginAgentApprovalRequest,
          O: GetOriginAgentApprovalResponse,
          kind: MethodKind.Unary
        },
        syncLiveActivity: {
          name: "SyncLiveActivity",
          I: SyncLiveActivityRequest,
          O: SyncLiveActivityResponse,
          kind: MethodKind.Unary
        },
        deleteLiveActivity: {
          name: "DeleteLiveActivity",
          I: DeleteLiveActivityRequest,
          O: DeleteLiveActivityResponse,
          kind: MethodKind.Unary
        },
        verifyBackgroundComposerAccess: {
          name: "VerifyBackgroundComposerAccess",
          I: VerifyBackgroundComposerAccessRequest,
          O: VerifyBackgroundComposerAccessResponse,
          kind: MethodKind.Unary
        },
        startSlackStreamingForFollowup: {
          name: "StartSlackStreamingForFollowup",
          I: StartSlackStreamingForFollowupRequest,
          O: StartSlackStreamingForFollowupResponse,
          kind: MethodKind.Unary
        },
        startGithubStreamingForFollowup: {
          name: "StartGithubStreamingForFollowup",
          I: StartGithubStreamingForFollowupRequest,
          O: StartGithubStreamingForFollowupResponse,
          kind: MethodKind.Unary
        },
        startLinearStreamingForFollowup: {
          name: "StartLinearStreamingForFollowup",
          I: StartLinearStreamingForFollowupRequest,
          O: StartLinearStreamingForFollowupResponse,
          kind: MethodKind.Unary
        },
        getGithubInstallations: {
          name: "GetGithubInstallations",
          I: GetGithubInstallationsRequest,
          O: GetGithubInstallationsResponse,
          kind: MethodKind.Unary
        },
        fetchAllInstallationRepos: {
          name: "FetchAllInstallationRepos",
          I: FetchAllInstallationReposRequest,
          O: FetchAllInstallationReposResponse,
          kind: MethodKind.Unary
        },
        getBackgroundComposerVmUsage: {
          name: "GetBackgroundComposerVmUsage",
          I: GetBackgroundComposerVmUsageRequest,
          O: GetBackgroundComposerVmUsageResponse,
          kind: MethodKind.Unary
        },
        getCloudAgentDebugDetails: {
          name: "GetCloudAgentDebugDetails",
          I: GetCloudAgentDebugDetailsRequest,
          O: GetCloudAgentDebugDetailsResponse,
          kind: MethodKind.Unary
        },
        getCloudAgentMemoryDbLogs: {
          name: "GetCloudAgentMemoryDbLogs",
          I: GetCloudAgentMemoryDbLogsRequest,
          O: GetCloudAgentMemoryDbLogsResponse,
          kind: MethodKind.Unary
        },
        createAgentShare: {
          name: "CreateAgentShare",
          I: CreateAgentShareRequest,
          O: CreateAgentShareResponse,
          kind: MethodKind.Unary
        },
        getAgentSharePreview: {
          name: "GetAgentSharePreview",
          I: GetAgentSharePreviewRequest,
          O: GetAgentSharePreviewResponse,
          kind: MethodKind.Unary
        },
        listPrivateWorkers: {
          name: "ListPrivateWorkers",
          I: ListPrivateWorkersRequest,
          O: ListPrivateWorkersResponse,
          kind: MethodKind.Unary
        },
        listPrivateWorkerPools: {
          name: "ListPrivateWorkerPools",
          I: ListPrivateWorkerPoolsRequest,
          O: ListPrivateWorkerPoolsResponse,
          kind: MethodKind.Unary
        },
        listPlacementGrants: {
          name: "ListPlacementGrants",
          I: ListPlacementGrantsRequest,
          O: ListPlacementGrantsResponse,
          kind: MethodKind.Unary
        },
        updatePlacementGrants: {
          name: "UpdatePlacementGrants",
          I: UpdatePlacementGrantsRequest,
          O: UpdatePlacementGrantsResponse,
          kind: MethodKind.Unary
        },
        registerPrivateWorkerPool: {
          name: "RegisterPrivateWorkerPool",
          I: RegisterPrivateWorkerPoolRequest,
          O: RegisterPrivateWorkerPoolResponse,
          kind: MethodKind.Unary
        },
        deregisterPrivateWorkerPool: {
          name: "DeregisterPrivateWorkerPool",
          I: DeregisterPrivateWorkerPoolRequest,
          O: DeregisterPrivateWorkerPoolResponse,
          kind: MethodKind.Unary
        },
        adminListUserPrivateWorkers: {
          name: "AdminListUserPrivateWorkers",
          I: AdminListUserPrivateWorkersRequest,
          O: AdminListUserPrivateWorkersResponse,
          kind: MethodKind.Unary
        },
        adminKillBackgroundComposer: {
          name: "AdminKillBackgroundComposer",
          I: AdminKillBackgroundComposerRequest,
          O: AdminKillBackgroundComposerResponse,
          kind: MethodKind.Unary
        },
        adminSettleInteraction: {
          name: "AdminSettleInteraction",
          I: AdminSettleInteractionRequest,
          O: AdminSettleInteractionResponse,
          kind: MethodKind.Unary
        },
        adminUnparkFollowups: {
          name: "AdminUnparkFollowups",
          I: AdminUnparkFollowupsRequest,
          O: AdminUnparkFollowupsResponse,
          kind: MethodKind.Unary
        },
        adminListActiveBackgroundComposers: {
          name: "AdminListActiveBackgroundComposers",
          I: AdminListActiveBackgroundComposersRequest,
          O: AdminListActiveBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        adminKillAllActiveBackgroundComposers: {
          name: "AdminKillAllActiveBackgroundComposers",
          I: AdminKillAllActiveBackgroundComposersRequest,
          O: AdminKillAllActiveBackgroundComposersResponse,
          kind: MethodKind.Unary
        },
        listPendingPrivateWorkerRequests: {
          name: "ListPendingPrivateWorkerRequests",
          I: ListPendingPrivateWorkerRequestsRequest,
          O: ListPendingPrivateWorkerRequestsResponse,
          kind: MethodKind.Unary
        },
        streamPendingPrivateWorkerRequests: {
          name: "StreamPendingPrivateWorkerRequests",
          I: StreamPendingPrivateWorkerRequestsRequest,
          O: StreamPendingPrivateWorkerRequestsResponse,
          kind: MethodKind.ServerStreaming
        },
        claimPendingPrivateWorkerRequest: {
          name: "ClaimPendingPrivateWorkerRequest",
          I: ClaimPendingPrivateWorkerRequestRequest,
          O: ClaimPendingPrivateWorkerRequestResponse,
          kind: MethodKind.Unary
        },
        releasePrivateWorkerClaim: {
          name: "ReleasePrivateWorkerClaim",
          I: ReleasePrivateWorkerClaimRequest,
          O: ReleasePrivateWorkerClaimResponse,
          kind: MethodKind.Unary
        },
        failPrivateWorkerClaim: {
          name: "FailPrivateWorkerClaim",
          I: FailPrivateWorkerClaimRequest,
          O: FailPrivateWorkerClaimResponse,
          kind: MethodKind.Unary
        },
        getPrivateWorkersSummary: {
          name: "GetPrivateWorkersSummary",
          I: GetPrivateWorkersSummaryRequest,
          O: GetPrivateWorkersSummaryResponse,
          kind: MethodKind.Unary
        },
        getPrivateWorker: {
          name: "GetPrivateWorker",
          I: GetPrivateWorkerRequest,
          O: GetPrivateWorkerResponse,
          kind: MethodKind.Unary
        },
        releasePrivateWorker: {
          name: "ReleasePrivateWorker",
          I: ReleasePrivateWorkerRequest,
          O: ReleasePrivateWorkerResponse,
          kind: MethodKind.Unary
        },
        batchRefreshPullRequestStatus: {
          name: "BatchRefreshPullRequestStatus",
          I: BatchRefreshPullRequestStatusRequest,
          O: BatchRefreshPullRequestStatusResponse,
          kind: MethodKind.Unary
        },
        listAgentStores: {
          name: "ListAgentStores",
          I: ListAgentStoresRequest,
          O: ListAgentStoresResponse,
          kind: MethodKind.Unary
        },
        listAgentStoreEntries: {
          name: "ListAgentStoreEntries",
          I: ListAgentStoreEntriesRequest,
          O: ListAgentStoreEntriesResponse,
          kind: MethodKind.Unary
        },
        readAgentStoreFile: {
          name: "ReadAgentStoreFile",
          I: ReadAgentStoreFileRequest,
          O: ReadAgentStoreFileResponse,
          kind: MethodKind.Unary
        },
        writeAgentStoreDocument: {
          name: "WriteAgentStoreDocument",
          I: WriteAgentStoreDocumentRequest,
          O: WriteAgentStoreDocumentResponse,
          kind: MethodKind.Unary
        },
        setAgentStoreDocumentVisibility: {
          name: "SetAgentStoreDocumentVisibility",
          I: SetAgentStoreDocumentVisibilityRequest,
          O: SetAgentStoreDocumentVisibilityResponse,
          kind: MethodKind.Unary
        },
        mintAgentStoreToken: {
          name: "MintAgentStoreToken",
          I: MintAgentStoreTokenRequest,
          O: MintAgentStoreTokenResponse,
          kind: MethodKind.Unary
        },
        writeCanvas: {
          name: "WriteCanvas",
          I: WriteCanvasRequest,
          O: WriteCanvasResponse,
          kind: MethodKind.Unary
        },
        readCanvas: {
          name: "ReadCanvas",
          I: ReadCanvasRequest,
          O: ReadCanvasResponse,
          kind: MethodKind.Unary
        },
        listAgentStoreFiles: {
          name: "ListAgentStoreFiles",
          I: ListAgentStoreFilesRequest,
          O: ListAgentStoreFilesResponse,
          kind: MethodKind.Unary
        },
        listAgentStoreDirectory: {
          name: "ListAgentStoreDirectory",
          I: ListAgentStoreDirectoryRequest,
          O: ListAgentStoreDirectoryResponse,
          kind: MethodKind.Unary
        },
        checkAgentStoreVersions: {
          name: "CheckAgentStoreVersions",
          I: CheckAgentStoreVersionsRequest,
          O: CheckAgentStoreVersionsResponse,
          kind: MethodKind.Unary
        },
        presignAgentStoreReads: {
          name: "PresignAgentStoreReads",
          I: PresignAgentStoreReadsRequest,
          O: PresignAgentStoreReadsResponse,
          kind: MethodKind.Unary
        },
        presignAgentStoreWrites: {
          name: "PresignAgentStoreWrites",
          I: PresignAgentStoreWritesRequest,
          O: PresignAgentStoreWritesResponse,
          kind: MethodKind.Unary
        },
        completeAgentStoreMultipartWrites: {
          name: "CompleteAgentStoreMultipartWrites",
          I: CompleteAgentStoreMultipartWritesRequest,
          O: CompleteAgentStoreMultipartWritesResponse,
          kind: MethodKind.Unary
        },
        abortAgentStoreMultipartWrites: {
          name: "AbortAgentStoreMultipartWrites",
          I: AbortAgentStoreMultipartWritesRequest,
          O: AbortAgentStoreMultipartWritesResponse,
          kind: MethodKind.Unary
        },
        presignPromptUpload: {
          name: "PresignPromptUpload",
          I: PresignPromptUploadRequest,
          O: PresignPromptUploadResponse,
          kind: MethodKind.Unary
        },
        completePromptUpload: {
          name: "CompletePromptUpload",
          I: CompletePromptUploadRequest,
          O: CompletePromptUploadResponse,
          kind: MethodKind.Unary
        },
        abortPromptUpload: {
          name: "AbortPromptUpload",
          I: AbortPromptUploadRequest,
          O: AbortPromptUploadResponse,
          kind: MethodKind.Unary
        },
        acquireAgentStoreFileLock: {
          name: "AcquireAgentStoreFileLock",
          I: AcquireAgentStoreFileLockRequest,
          O: AcquireAgentStoreFileLockResponse,
          kind: MethodKind.Unary
        },
        renewAgentStoreFileLock: {
          name: "RenewAgentStoreFileLock",
          I: RenewAgentStoreFileLockRequest,
          O: RenewAgentStoreFileLockResponse,
          kind: MethodKind.Unary
        },
        releaseAgentStoreFileLock: {
          name: "ReleaseAgentStoreFileLock",
          I: ReleaseAgentStoreFileLockRequest,
          O: ReleaseAgentStoreFileLockResponse,
          kind: MethodKind.Unary
        },
        getAgentStoreFileLock: {
          name: "GetAgentStoreFileLock",
          I: GetAgentStoreFileLockRequest,
          O: GetAgentStoreFileLockResponse,
          kind: MethodKind.Unary
        },
        deleteAgentStoreFiles: {
          name: "DeleteAgentStoreFiles",
          I: DeleteAgentStoreFilesRequest,
          O: DeleteAgentStoreFilesResponse,
          kind: MethodKind.Unary
        },
        rmdirAgentStore: {
          name: "RmdirAgentStore",
          I: RmdirAgentStoreRequest,
          O: RmdirAgentStoreResponse,
          kind: MethodKind.Unary
        },
        undeleteAgentStoreFiles: {
          name: "UndeleteAgentStoreFiles",
          I: UndeleteAgentStoreFilesRequest,
          O: UndeleteAgentStoreFilesResponse,
          kind: MethodKind.Unary
        },
        listAgentStoreTombstones: {
          name: "ListAgentStoreTombstones",
          I: ListAgentStoreTombstonesRequest,
          O: ListAgentStoreTombstonesResponse,
          kind: MethodKind.Unary
        },
        shareAgentStore: {
          name: "ShareAgentStore",
          I: ShareAgentStoreRequest,
          O: ShareAgentStoreResponse,
          kind: MethodKind.Unary
        },
        unshareAgentStore: {
          name: "UnshareAgentStore",
          I: UnshareAgentStoreRequest,
          O: UnshareAgentStoreResponse,
          kind: MethodKind.Unary
        },
        listSharedAgentStores: {
          name: "ListSharedAgentStores",
          I: ListSharedAgentStoresRequest,
          O: ListSharedAgentStoresResponse,
          kind: MethodKind.Unary
        },
        provisionSyntheticsServiceAccounts: {
          name: "ProvisionSyntheticsServiceAccounts",
          I: ProvisionSyntheticsServiceAccountsRequest,
          O: ProvisionSyntheticsServiceAccountsResponse,
          kind: MethodKind.Unary
        },
        startCloudAgentLoadTest: {
          name: "StartCloudAgentLoadTest",
          I: StartCloudAgentLoadTestRequest,
          O: StartCloudAgentLoadTestResponse,
          kind: MethodKind.Unary
        },
        ensureModelRoutingLoadTestStarted: {
          name: "EnsureModelRoutingLoadTestStarted",
          I: EnsureModelRoutingLoadTestStartedRequest,
          O: EnsureModelRoutingLoadTestStartedResponse,
          kind: MethodKind.Unary
        },
        cancelModelRoutingLoadTest: {
          name: "CancelModelRoutingLoadTest",
          I: CancelModelRoutingLoadTestRequest,
          O: CancelModelRoutingLoadTestResponse,
          kind: MethodKind.Unary
        },
        mintCustomerPrivatelinkProxyToken: {
          name: "MintCustomerPrivatelinkProxyToken",
          I: MintCustomerPrivatelinkProxyTokenRequest,
          O: MintCustomerPrivatelinkProxyTokenResponse,
          kind: MethodKind.Unary
        },
        listCustomerPrivatelinkAllowedHosts: {
          name: "ListCustomerPrivatelinkAllowedHosts",
          I: ListCustomerPrivatelinkAllowedHostsRequest,
          O: ListCustomerPrivatelinkAllowedHostsResponse,
          kind: MethodKind.Unary
        },
        adminListTeamNamedAgents: {
          name: "AdminListTeamNamedAgents",
          I: AdminListTeamNamedAgentsRequest,
          O: AdminListTeamNamedAgentsResponse,
          kind: MethodKind.Unary
        },
        adminDeleteNamedAgent: {
          name: "AdminDeleteNamedAgent",
          I: AdminDeleteNamedAgentRequest,
          O: AdminDeleteNamedAgentResponse,
          kind: MethodKind.Unary
        },
        listKeyrings: {
          name: "ListKeyrings",
          I: ListKeyringsRequest,
          O: ListKeyringsResponse,
          kind: MethodKind.Unary
        },
        getKeyring: {
          name: "GetKeyring",
          I: GetKeyringRequest,
          O: GetKeyringResponse,
          kind: MethodKind.Unary
        },
        createKeyring: {
          name: "CreateKeyring",
          I: CreateKeyringRequest,
          O: CreateKeyringResponse,
          kind: MethodKind.Unary
        },
        createKeyringFromTeamSecrets: {
          name: "CreateKeyringFromTeamSecrets",
          I: CreateKeyringFromTeamSecretsRequest,
          O: CreateKeyringFromTeamSecretsResponse,
          kind: MethodKind.Unary
        },
        copyTeamSecretsToKeyring: {
          name: "CopyTeamSecretsToKeyring",
          I: CopyTeamSecretsToKeyringRequest,
          O: CopyTeamSecretsToKeyringResponse,
          kind: MethodKind.Unary
        },
        renameKeyring: {
          name: "RenameKeyring",
          I: RenameKeyringRequest,
          O: RenameKeyringResponse,
          kind: MethodKind.Unary
        },
        deleteKeyring: {
          name: "DeleteKeyring",
          I: DeleteKeyringRequest,
          O: DeleteKeyringResponse,
          kind: MethodKind.Unary
        },
        listKeyringSecrets: {
          name: "ListKeyringSecrets",
          I: ListKeyringSecretsRequest,
          O: ListKeyringSecretsResponse,
          kind: MethodKind.Unary
        },
        createKeyringSecret: {
          name: "CreateKeyringSecret",
          I: CreateKeyringSecretRequest,
          O: CreateKeyringSecretResponse,
          kind: MethodKind.Unary
        },
        updateKeyringSecret: {
          name: "UpdateKeyringSecret",
          I: UpdateKeyringSecretRequest,
          O: UpdateKeyringSecretResponse,
          kind: MethodKind.Unary
        },
        revokeKeyringSecret: {
          name: "RevokeKeyringSecret",
          I: RevokeKeyringSecretRequest,
          O: RevokeKeyringSecretResponse,
          kind: MethodKind.Unary
        },
        listKeyringGrants: {
          name: "ListKeyringGrants",
          I: ListKeyringGrantsRequest,
          O: ListKeyringGrantsResponse,
          kind: MethodKind.Unary
        },
        grantKeyringPermissions: {
          name: "GrantKeyringPermissions",
          I: GrantKeyringPermissionsRequest,
          O: GrantKeyringPermissionsResponse,
          kind: MethodKind.Unary
        },
        updateKeyringPermissions: {
          name: "UpdateKeyringPermissions",
          I: UpdateKeyringPermissionsRequest,
          O: UpdateKeyringPermissionsResponse,
          kind: MethodKind.Unary
        },
        revokeKeyringPermissions: {
          name: "RevokeKeyringPermissions",
          I: RevokeKeyringPermissionsRequest,
          O: RevokeKeyringPermissionsResponse,
          kind: MethodKind.Unary
        }