listHostedRepos: {
        name: "ListHostedRepos",
        I: ListHostedReposRequest,
        O: ListHostedReposResponse,
        kind: MethodKind.Unary
      },
      createRepo: {
        name: "CreateRepo",
        I: CreateRepoRequest,
        O: CreateRepoResponse,
        kind: MethodKind.Unary
      },
      createRepoAndEnsureUserNamespace: {
        name: "CreateRepoAndEnsureUserNamespace",
        I: CreateRepoRequest,
        O: CreateRepoResponse,
        kind: MethodKind.Unary
      },
      publishAgentTempRepo: {
        name: "PublishAgentTempRepo",
        I: PublishAgentTempRepoRequest,
        O: PublishAgentTempRepoResponse,
        kind: MethodKind.Unary
      },
      createMirroredRepo: {
        name: "CreateMirroredRepo",
        I: CreateMirroredRepoRequest,
        O: CreateRepoResponse,
        kind: MethodKind.Unary
      },
      filterMirrorableGithubRepos: {
        name: "FilterMirrorableGithubRepos",
        I: FilterMirrorableGithubReposRequest,
        O: FilterMirrorableGithubReposResponse,
        kind: MethodKind.Unary
      },
      deleteRepo: {
        name: "DeleteRepo",
        I: DeleteRepoClientRequest,
        O: DeleteRepoClientResponse,
        kind: MethodKind.Unary
      },
      deleteMirroredRepo: {
        name: "DeleteMirroredRepo",
        I: DeleteMirroredRepoRequest,
        O: DeleteMirroredRepoResponse,
        kind: MethodKind.Unary
      },
      getRepo: {
        name: "GetRepo",
        I: GetRepoRequest,
        O: GetRepoResponse,
        kind: MethodKind.Unary
      },
      getRepoWithMirrorInfo: {
        name: "GetRepoWithMirrorInfo",
        I: GetRepoRequest,
        O: GetRepoWithMirrorInfoResponse,
        kind: MethodKind.Unary
      },
      getRepoByGithubMirror: {
        name: "GetRepoByGithubMirror",
        I: GetRepoByGithubMirrorRequest,
        O: GetRepoWithMirrorInfoResponse,
        kind: MethodKind.Unary
      },
      recordCloneKitUsage: {
        name: "RecordCloneKitUsage",
        I: RecordCloneKitUsageRequest,
        O: RecordCloneKitUsageResponse,
        kind: MethodKind.Unary
      },
      updateRepoMergeSettings: {
        name: "UpdateRepoMergeSettings",
        I: UpdateRepoMergeSettingsRequest,
        O: UpdateRepoMergeSettingsResponse,
        kind: MethodKind.Unary
      },
      updateRepoBranchDeletionSetting: {
        name: "UpdateRepoBranchDeletionSetting",
        I: UpdateRepoBranchDeletionSettingRequest,
        O: UpdateRepoBranchDeletionSettingResponse,
        kind: MethodKind.Unary
      },
      listRepoCloneKits: {
        name: "ListRepoCloneKits",
        I: ListRepoCloneKitsRequest,
        O: ListRepoCloneKitsResponse,
        kind: MethodKind.Unary
      },
      updateRepoVisibility: {
        name: "UpdateRepoVisibility",
        I: UpdateRepoVisibilityRequest,
        O: UpdateRepoVisibilityResponse,
        kind: MethodKind.Unary
      },
      updateRepoDefaultBranch: {
        name: "UpdateRepoDefaultBranch",
        I: UpdateRepoDefaultBranchRequest,
        O: UpdateRepoDefaultBranchResponse,
        kind: MethodKind.Unary
      },
      detachRepoMirror: {
        name: "DetachRepoMirror",
        I: DetachRepoMirrorRequest,
        O: DetachRepoMirrorResponse,
        kind: MethodKind.Unary
      },
      reattachRepoMirror: {
        name: "ReattachRepoMirror",
        I: ReattachRepoMirrorRequest,
        O: ReattachRepoMirrorResponse,
        kind: MethodKind.Unary
      },
      transitionRepoMirrorStatus: {
        name: "TransitionRepoMirrorStatus",
        I: TransitionRepoMirrorStatusRequest,
        O: TransitionRepoMirrorStatusResponse,
        kind: MethodKind.Unary
      },
      forceRepoMirrorCutover: {
        name: "ForceRepoMirrorCutover",
        I: ForceRepoMirrorCutoverRequest,
        O: ForceRepoMirrorCutoverResponse,
        kind: MethodKind.Unary
      },
      syncMirror: {
        name: "SyncMirror",
        I: SyncMirrorRequest,
        O: SyncMirrorResponse,
        kind: MethodKind.Unary
      },
      createRepoMirrorDeployKey: {
        name: "CreateRepoMirrorDeployKey",
        I: CreateRepoMirrorDeployKeyRequest,
        O: CreateRepoMirrorDeployKeyResponse,
        kind: MethodKind.Unary
      },
      getRepoMirrorDeployKey: {
        name: "GetRepoMirrorDeployKey",
        I: GetRepoMirrorDeployKeyRequest,
        O: GetRepoMirrorDeployKeyResponse,
        kind: MethodKind.Unary
      },
      deleteRepoMirrorDeployKey: {
        name: "DeleteRepoMirrorDeployKey",
        I: DeleteRepoMirrorDeployKeyRequest,
        O: DeleteRepoMirrorDeployKeyResponse,
        kind: MethodKind.Unary
      },
      getMirrorTransitionJob: {
        name: "GetMirrorTransitionJob",
        I: GetMirrorTransitionJobRequest,
        O: GetMirrorTransitionJobResponse,
        kind: MethodKind.Unary
      },
      getActiveMirrorTransitionJob: {
        name: "GetActiveMirrorTransitionJob",
        I: GetActiveMirrorTransitionJobRequest,
        O: GetActiveMirrorTransitionJobResponse,
        kind: MethodKind.Unary
      },
      getRepoNamespace: {
        name: "GetRepoNamespace",
        I: GetRepoNamespaceRequest,
        O: GetRepoNamespaceResponse,
        kind: MethodKind.Unary
      },
      doesNamespaceExistForTeam: {
        name: "DoesNamespaceExistForTeam",
        I: DoesNamespaceExistForTeamRequest,
        O: DoesNamespaceExistForTeamResponse,
        kind: MethodKind.Unary
      },
      getAuthorizedNamespaces: {
        name: "GetAuthorizedNamespaces",
        I: GetAuthorizedNamespacesRequest,
        O: GetAuthorizedNamespacesResponse,
        kind: MethodKind.Unary
      },
      createOriginNamespace: {
        name: "CreateOriginNamespace",
        I: CreateOriginNamespaceRequest,
        O: CreateOriginNamespaceResponse,
        kind: MethodKind.Unary
      },
      setupTeamNamespace: {
        name: "SetupTeamNamespace",
        I: SetupTeamNamespaceRequest,
        O: SetupTeamNamespaceResponse,
        kind: MethodKind.Unary
      },
      setupUserNamespace: {
        name: "SetupUserNamespace",
        I: SetupUserNamespaceRequest,
        O: SetupUserNamespaceResponse,
        kind: MethodKind.Unary
      },
      suggestOriginNamespace: {
        name: "SuggestOriginNamespace",
        I: SuggestOriginNamespaceRequest,
        O: SuggestOriginNamespaceResponse,
        kind: MethodKind.Unary
      },
      listRepoAssignablePolicies: {
        name: "ListRepoAssignablePolicies",
        I: ListRepoAssignablePoliciesRequest,
        O: ListRepoAssignablePoliciesResponse,
        kind: MethodKind.Unary
      },
      getRepoTeamAccess: {
        name: "GetRepoTeamAccess",
        I: GetRepoTeamAccessRequest,
        O: GetRepoTeamAccessResponse,
        kind: MethodKind.Unary
      },
      listRepoGrants: {
        name: "ListRepoGrants",
        I: ListRepoGrantsRequest,
        O: ListRepoGrantsResponse,
        kind: MethodKind.Unary
      },
      setRepoTeamAccess: {
        name: "SetRepoTeamAccess",
        I: SetRepoTeamAccessRequest,
        O: SetRepoTeamAccessResponse,
        kind: MethodKind.Unary
      },
      setRepoUserAccess: {
        name: "SetRepoUserAccess",
        I: SetRepoUserAccessRequest,
        O: SetRepoUserAccessResponse,
        kind: MethodKind.Unary
      },
      createRepoShareInvite: {
        name: "CreateRepoShareInvite",
        I: CreateRepoShareInviteRequest,
        O: CreateRepoShareInviteResponse,
        kind: MethodKind.Unary
      },
      createRepoShareBatchInvites: {
        name: "CreateRepoShareBatchInvites",
        I: CreateRepoShareBatchInvitesRequest,
        O: CreateRepoShareBatchInvitesResponse,
        kind: MethodKind.Unary
      },
      updateRepoShareInvite: {
        name: "UpdateRepoShareInvite",
        I: UpdateRepoShareInviteRequest,
        O: UpdateRepoShareInviteResponse,
        kind: MethodKind.Unary
      },
      revokeRepoShareInvite: {
        name: "RevokeRepoShareInvite",
        I: RevokeRepoShareInviteRequest,
        O: RevokeRepoShareInviteResponse,
        kind: MethodKind.Unary
      },
      listRepoShareInvites: {
        name: "ListRepoShareInvites",
        I: ListRepoShareInvitesRequest,
        O: ListRepoShareInvitesResponse,
        kind: MethodKind.Unary
      },
      getShareInviteByToken: {
        name: "GetShareInviteByToken",
        I: GetShareInviteByTokenRequest,
        O: GetShareInviteByTokenResponse,
        kind: MethodKind.Unary
      },
      declineShareInvite: {
        name: "DeclineShareInvite",
        I: DeclineShareInviteRequest,
        O: DeclineShareInviteResponse,
        kind: MethodKind.Unary
      },
      acceptShareInvite: {
        name: "AcceptShareInvite",
        I: AcceptShareInviteRequest,
        O: AcceptShareInviteResponse,
        kind: MethodKind.Unary
      },
      listMyShareInvites: {
        name: "ListMyShareInvites",
        I: ListMyShareInvitesRequest,
        O: ListMyShareInvitesResponse,
        kind: MethodKind.Unary
      },
      listMyExternalRepositories: {
        name: "ListMyExternalRepositories",
        I: ListMyExternalRepositoriesRequest,
        O: ListMyExternalRepositoriesResponse,
        kind: MethodKind.Unary
      },
      leaveMyExternalRepository: {
        name: "LeaveMyExternalRepository",
        I: LeaveMyExternalRepositoryRequest,
        O: LeaveMyExternalRepositoryResponse,
        kind: MethodKind.Unary
      },
      setRepoGroupAccess: {
        name: "SetRepoGroupAccess",
        I: SetRepoGroupAccessRequest,
        O: SetRepoGroupAccessResponse,
        kind: MethodKind.Unary
      },
      hasOriginPermission: {
        name: "HasOriginPermission",
        I: HasOriginPermissionRequest,
        O: HasOriginPermissionResponse,
        kind: MethodKind.Unary
      },
      getNamespaceTeamAccess: {
        name: "GetNamespaceTeamAccess",
        I: GetNamespaceTeamAccessRequest,
        O: GetNamespaceTeamAccessResponse,
        kind: MethodKind.Unary
      },
      setNamespaceTeamAccess: {
        name: "SetNamespaceTeamAccess",
        I: SetNamespaceTeamAccessRequest,
        O: SetNamespaceTeamAccessResponse,
        kind: MethodKind.Unary
      },
      listNamespaceGrants: {
        name: "ListNamespaceGrants",
        I: ListNamespaceGrantsRequest,
        O: ListNamespaceGrantsResponse,
        kind: MethodKind.Unary
      },
      setNamespaceUserAccess: {
        name: "SetNamespaceUserAccess",
        I: SetNamespaceUserAccessRequest,
        O: SetNamespaceUserAccessResponse,
        kind: MethodKind.Unary
      },
      setNamespaceGroupAccess: {
        name: "SetNamespaceGroupAccess",
        I: SetNamespaceGroupAccessRequest,
        O: SetNamespaceGroupAccessResponse,
        kind: MethodKind.Unary
      },
      listNamespaceAssignablePolicies: {
        name: "ListNamespaceAssignablePolicies",
        I: ListNamespaceAssignablePoliciesRequest,
        O: ListNamespaceAssignablePoliciesResponse,
        kind: MethodKind.Unary
      },
      listGroupGrantsInNamespace: {
        name: "ListGroupGrantsInNamespace",
        I: ListGroupGrantsInNamespaceRequest,
        O: ListGroupGrantsInNamespaceResponse,
        kind: MethodKind.Unary
      },
      getNamespaceSshCertificateAuthorities: {
        name: "GetNamespaceSshCertificateAuthorities",
        I: GetNamespaceSshCertificateAuthoritiesRequest,
        O: GetNamespaceSshCertificateAuthoritiesResponse,
        kind: MethodKind.Unary
      },
      addNamespaceSshCertificateAuthority: {
        name: "AddNamespaceSshCertificateAuthority",
        I: AddNamespaceSshCertificateAuthorityRequest,
        O: AddNamespaceSshCertificateAuthorityResponse,
        kind: MethodKind.Unary
      },
      removeNamespaceSshCertificateAuthority: {
        name: "RemoveNamespaceSshCertificateAuthority",
        I: RemoveNamespaceSshCertificateAuthorityRequest,
        O: RemoveNamespaceSshCertificateAuthorityResponse,
        kind: MethodKind.Unary
      },
      setNamespaceSshRequireCertificates: {
        name: "SetNamespaceSshRequireCertificates",
        I: SetNamespaceSshRequireCertificatesRequest,
        O: SetNamespaceSshRequireCertificatesResponse,
        kind: MethodKind.Unary
      },
      getNamespaceInboundIpAllowlist: {
        name: "GetNamespaceInboundIpAllowlist",
        I: GetNamespaceInboundIpAllowlistRequest,
        O: GetNamespaceInboundIpAllowlistResponse,
        kind: MethodKind.Unary
      },
      addNamespaceInboundIpAllowlistEntry: {
        name: "AddNamespaceInboundIpAllowlistEntry",
        I: AddNamespaceInboundIpAllowlistEntryRequest,
        O: AddNamespaceInboundIpAllowlistEntryResponse,
        kind: MethodKind.Unary
      },
      updateNamespaceInboundIpAllowlistEntry: {
        name: "UpdateNamespaceInboundIpAllowlistEntry",
        I: UpdateNamespaceInboundIpAllowlistEntryRequest,
        O: UpdateNamespaceInboundIpAllowlistEntryResponse,
        kind: MethodKind.Unary
      },
      deleteNamespaceInboundIpAllowlistEntry: {
        name: "DeleteNamespaceInboundIpAllowlistEntry",
        I: DeleteNamespaceInboundIpAllowlistEntryRequest,
        O: DeleteNamespaceInboundIpAllowlistEntryResponse,
        kind: MethodKind.Unary
      },
      setNamespaceInboundIpAllowlistEnabled: {
        name: "SetNamespaceInboundIpAllowlistEnabled",
        I: SetNamespaceInboundIpAllowlistEnabledRequest,
        O: SetNamespaceInboundIpAllowlistEnabledResponse,
        kind: MethodKind.Unary
      },
      addSshPublicKey: {
        name: "AddSshPublicKey",
        I: AddSshPublicKeyRequest,
        O: AddSshPublicKeyResponse,
        kind: MethodKind.Unary
      },
      listSshPublicKeys: {
        name: "ListSshPublicKeys",
        I: ListSshPublicKeysRequest,
        O: ListSshPublicKeysResponse,
        kind: MethodKind.Unary
      },
      deleteSshPublicKey: {
        name: "DeleteSshPublicKey",
        I: DeleteSshPublicKeyRequest,
        O: DeleteSshPublicKeyResponse,
        kind: MethodKind.Unary
      },
      getCliFeatureFlags: {
        name: "GetCliFeatureFlags",
        I: GetCliFeatureFlagsRequest,
        O: GetCliFeatureFlagsResponse,
        kind: MethodKind.Unary
      },
      upsertOriginUserSlackNotification: {
        name: "UpsertOriginUserSlackNotification",
        I: UpsertOriginUserSlackNotificationRequest,
        O: UpsertOriginUserSlackNotificationResponse,
        kind: MethodKind.Unary
      },
      deleteOriginUserSlackNotification: {
        name: "DeleteOriginUserSlackNotification",
        I: DeleteOriginUserSlackNotificationRequest,
        O: DeleteOriginUserSlackNotificationResponse,
        kind: MethodKind.Unary
      },
      getOriginUserSlackNotification: {
        name: "GetOriginUserSlackNotification",
        I: GetOriginUserSlackNotificationRequest,
        O: GetOriginUserSlackNotificationResponse,
        kind: MethodKind.Unary
      },
      getOriginCommitEmailVerification: {
        name: "GetOriginCommitEmailVerification",
        I: GetOriginCommitEmailVerificationRequest,
        O: GetOriginCommitEmailVerificationResponse,
        kind: MethodKind.Unary
      },
      startOriginCommitEmailVerification: {
        name: "StartOriginCommitEmailVerification",
        I: StartOriginCommitEmailVerificationRequest,
        O: StartOriginCommitEmailVerificationResponse,
        kind: MethodKind.Unary
      },
      createOriginUserSlackReviewReminder: {
        name: "CreateOriginUserSlackReviewReminder",
        I: CreateOriginUserSlackReviewReminderRequest,
        O: CreateOriginUserSlackReviewReminderResponse,
        kind: MethodKind.Unary
      },
      updateOriginUserSlackReviewReminder: {
        name: "UpdateOriginUserSlackReviewReminder",
        I: UpdateOriginUserSlackReviewReminderRequest,
        O: UpdateOriginUserSlackReviewReminderResponse,
        kind: MethodKind.Unary
      },
      listOriginUserSlackReviewReminders: {
        name: "ListOriginUserSlackReviewReminders",
        I: ListOriginUserSlackReviewRemindersRequest,
        O: ListOriginUserSlackReviewRemindersResponse,
        kind: MethodKind.Unary
      },
      getOriginUserSlackReviewReminder: {
        name: "GetOriginUserSlackReviewReminder",
        I: GetOriginUserSlackReviewReminderRequest,
        O: GetOriginUserSlackReviewReminderResponse,
        kind: MethodKind.Unary
      },
      disableOriginUserSlackReviewReminder: {
        name: "DisableOriginUserSlackReviewReminder",
        I: DisableOriginUserSlackReviewReminderRequest,
        O: DisableOriginUserSlackReviewReminderResponse,
        kind: MethodKind.Unary
      },
      subscribeOriginSlackChannel: {
        name: "SubscribeOriginSlackChannel",
        I: SubscribeOriginSlackChannelRequest,
        O: SubscribeOriginSlackChannelResponse,
        kind: MethodKind.Unary
      },
      unsubscribeOriginSlackChannel: {
        name: "UnsubscribeOriginSlackChannel",
        I: UnsubscribeOriginSlackChannelRequest,
        O: UnsubscribeOriginSlackChannelResponse,
        kind: MethodKind.Unary
      },
      listOriginSlackChannelSubscriptions: {
        name: "ListOriginSlackChannelSubscriptions",
        I: ListOriginSlackChannelSubscriptionsRequest,
        O: ListOriginSlackChannelSubscriptionsResponse,
        kind: MethodKind.Unary
      },
      getCommit: {
        name: "GetCommit",
        I: GetCommitClientRequest,
        O: GetCommitResponse,
        kind: MethodKind.Unary
      },
      getBlob: {
        name: "GetBlob",
        I: GetBlobClientRequest,
        O: GetBlobResponse,
        kind: MethodKind.Unary
      },
      getTag: {
        name: "GetTag",
        I: GetTagClientRequest,
        O: GetTagResponse,
        kind: MethodKind.Unary
      },
      getTree: {
        name: "GetTree",
        I: GetTreeClientRequest,
        O: GetTreeResponse,
        kind: MethodKind.Unary
      },
      resolveRepoPath: {
        name: "ResolveRepoPath",
        I: ResolveRepoPathClientRequest,
        O: ResolveRefPathResponse,
        kind: MethodKind.Unary
      },
      getRepoContent: {
        name: "GetRepoContent",
        I: GetRepoContentClientRequest,
        O: GetRepoContentResponse,
        kind: MethodKind.Unary
      },
      mintRawRepoFileLink: {
        name: "MintRawRepoFileLink",
        I: MintRawRepoFileLinkClientRequest,
        O: MintRawRepoFileLinkClientResponse,
        kind: MethodKind.Unary
      },
      getRepoTarball: {
        name: "GetRepoTarball",
        I: GetRepoTarballClientRequest,
        O: GetRepoTarballClientResponse,
        kind: MethodKind.Unary
      },
      getRepoContentAtSha: {
        name: "GetRepoContentAtSha",
        I: GetRepoContentAtShaClientRequest,
        O: GetRepoContentResponse,
        kind: MethodKind.Unary
      },
      getRepoContentDetailsAtSha: {
        name: "GetRepoContentDetailsAtSha",
        I: GetRepoContentDetailsAtShaClientRequest,
        O: GetRepoContentDetailsResponse,
        kind: MethodKind.Unary
      },
      batchGetRepoContentAtSha: {
        name: "BatchGetRepoContentAtSha",
        I: BatchGetRepoContentAtShaClientRequest,
        O: BatchGetRepoContentResponse,
        kind: MethodKind.Unary
      },
      resolveCodeIntelligenceSymbolAtPosition: {
        name: "ResolveCodeIntelligenceSymbolAtPosition",
        I: ResolveCodeIntelligenceSymbolAtPositionRequest,
        O: ResolveCodeIntelligenceSymbolAtPositionResponse,
        kind: MethodKind.Unary
      },
      findCodeIntelligenceReferencesAtPosition: {
        name: "FindCodeIntelligenceReferencesAtPosition",
        I: FindCodeIntelligenceReferencesAtPositionRequest,
        O: FindCodeIntelligenceReferencesAtPositionResponse,
        kind: MethodKind.ServerStreaming
      },
      getRepoCodeowners: {
        name: "GetRepoCodeowners",
        I: GetRepoCodeownersClientRequest,
        O: GetRepoCodeownersResponse,
        kind: MethodKind.Unary
      },
      getGithubRepoCodeowners: {
        name: "GetGithubRepoCodeowners",
        I: GetGithubRepoCodeownersClientRequest,
        O: GetGithubRepoCodeownersResponse,
        kind: MethodKind.Unary
      },
      getFileHistory: {
        name: "GetFileHistory",
        I: GetFileHistoryClientRequest,
        O: GetFileHistoryResponse,
        kind: MethodKind.Unary
      },
      getFileHistoryPage: {
        name: "GetFileHistoryPage",
        I: GetFileHistoryPageClientRequest,
        O: GetFileHistoryPageResponse,
        kind: MethodKind.Unary
      },
      getFileHistoryPageWithDiffStats: {
        name: "GetFileHistoryPageWithDiffStats",
        I: GetFileHistoryPageWithDiffStatsClientRequest,
        O: GetFileHistoryPageWithDiffStatsResponse,
        kind: MethodKind.Unary
      },
      getFuzzyPaths: {
        name: "GetFuzzyPaths",
        I: GetFuzzyPathsClientRequest,
        O: GetFuzzyPathsResponse,
        kind: MethodKind.Unary
      },
      listRepoPaths: {
        name: "ListRepoPaths",
        I: ListRepoPathsClientRequest,
        O: ListTreePathsResponse,
        kind: MethodKind.Unary
      },
      grepRepo: {
        name: "GrepRepo",
        I: GrepRepoClientRequest,
        O: GrepRepoChunk,
        kind: MethodKind.ServerStreaming
      },
      getPullRequestDiff: {
        name: "GetPullRequestDiff",
        I: GetPullRequestDiffClientRequest,
        O: PullRequestDiffChunk,
        kind: MethodKind.ServerStreaming
      },
      getCommitDiff: {
        name: "GetCommitDiff",
        I: GetCommitDiffClientRequest,
        O: CommitDiffChunk,
        kind: MethodKind.ServerStreaming
      },
      getCommitDiff2: {
        name: "GetCommitDiff2",
        I: GetCommitDiff2ClientRequest,
        O: CommitDiff2Chunk,
        kind: MethodKind.ServerStreaming
      },
      getCommitChangedPaths: {
        name: "GetCommitChangedPaths",
        I: GetCommitChangedPathsClientRequest,
        O: GetCommitChangedPathsResponse,
        kind: MethodKind.Unary
      },
      getCommitDiffStats: {
        name: "GetCommitDiffStats",
        I: GetCommitDiffStatsClientRequest,
        O: GetCommitDiffStatsResponse,
        kind: MethodKind.Unary
      },
      getBlame: {
        name: "GetBlame",
        I: GetBlameClientRequest,
        O: BlameChunk,
        kind: MethodKind.ServerStreaming
      },
      getTreeBlame: {
        name: "GetTreeBlame",
        I: GetTreeBlameClientRequest,
        O: GetTreeBlameResponse,
        kind: MethodKind.Unary
      },
      listRefs: {
        name: "ListRefs",
        I: ListRefsClientRequest,
        O: ListRefsResponse,
        kind: MethodKind.Unary
      },
      searchRefs: {
        name: "SearchRefs",
        I: SearchRefsClientRequest,
        O: SearchRefsResponse,
        kind: MethodKind.Unary
      },
      lookupCommits: {
        name: "LookupCommits",
        I: LookupCommitsClientRequest,
        O: LookupCommitsResponse,
        kind: MethodKind.Unary
      },
      getCommitActivity: {
        name: "GetCommitActivity",
        I: GetCommitActivityClientRequest,
        O: GetCommitActivityClientResponse,
        kind: MethodKind.Unary
      },
      compareCommits: {
        name: "CompareCommits",
        I: CompareCommitsClientRequest,
        O: CompareCommitsResponse,
        kind: MethodKind.Unary
      },
      listCommitsInRange: {
        name: "ListCommitsInRange",
        I: ListCommitsInRangeClientRequest,
        O: ListCommitsInRangeResponse,
        kind: MethodKind.Unary
      },
      listCommits: {
        name: "ListCommits",
        I: ListCommitsClientRequest,
        O: ListCommitsResponse,
        kind: MethodKind.Unary
      },
      canMerge: {
        name: "CanMerge",
        I: CanMergeClientRequest,
        O: CanMergeResponse,
        kind: MethodKind.Unary
      },
      createCommitFromFiles: {
        name: "CreateCommitFromFiles",
        I: CreateCommitFromFilesClientRequest,
        O: CreateCommitFromFilesClientResponse,
        kind: MethodKind.Unary
      },
      getCollectedPullRequestDiff: {
        name: "GetCollectedPullRequestDiff",
        I: GetCollectedPullRequestDiffRequest,
        O: GetCollectedPullRequestDiffResponse,
        kind: MethodKind.Unary
      },
      getDiffListing: {
        name: "GetDiffListing",
        I: GetDiffListingClientRequest,
        O: OriginDiffEnvelope,
        kind: MethodKind.Unary
      },
      streamDiffFiles: {
        name: "StreamDiffFiles",
        I: StreamDiffFilesClientRequest,
        O: OriginDiffEnvelope,
        kind: MethodKind.ServerStreaming
      },
      getDiffFile: {
        name: "GetDiffFile",
        I: GetDiffFileClientRequest,
        O: OriginDiffEnvelope,
        kind: MethodKind.Unary
      },
      getDiffEngineInfo: {
        name: "GetDiffEngineInfo",
        I: GetDiffEngineInfoClientRequest,
        O: OriginDiffEnvelope,
        kind: MethodKind.Unary
      },
      portAnchors: {
        name: "PortAnchors",
        I: PortAnchorsClientRequest,
        O: OriginDiffEnvelope,
        kind: MethodKind.Unary
      },
      createChange: {
        name: "CreateChange",
        I: CreateChangeRequest,
        O: CreateChangeResponse,
        kind: MethodKind.Unary
      },
      importGithubPullRequest: {
        name: "ImportGithubPullRequest",
        I: ImportGithubPullRequestRequest,
        O: ImportGithubPullRequestResponse,
        kind: MethodKind.Unary
      },
      updateChange: {
        name: "UpdateChange",
        I: UpdateChangeRequest,
        O: UpdateChangeResponse,
        kind: MethodKind.Unary
      },
      updateChangeBranch: {
        name: "UpdateChangeBranch",
        I: UpdateChangeBranchRequest,
        O: UpdateChangeBranchResponse,
        kind: MethodKind.Unary
      },
      getMergeConflictResolution: {
        name: "GetMergeConflictResolution",
        I: GetMergeConflictResolutionRequest,
        O: GetMergeConflictResolutionResponse,
        kind: MethodKind.Unary
      },
      applyMergeConflictResolution: {
        name: "ApplyMergeConflictResolution",
        I: ApplyMergeConflictResolutionRequest,
        O: ApplyMergeConflictResolutionResponse,
        kind: MethodKind.Unary
      },
      undoMergeConflictResolution: {
        name: "UndoMergeConflictResolution",
        I: UndoMergeConflictResolutionRequest,
        O: UndoMergeConflictResolutionResponse,
        kind: MethodKind.Unary
      },
      deleteChangeHeadBranch: {
        name: "DeleteChangeHeadBranch",
        I: DeleteChangeHeadBranchRequest,
        O: DeleteChangeHeadBranchResponse,
        kind: MethodKind.Unary
      },
      restorePullRequestBranch: {
        name: "RestorePullRequestBranch",
        I: RestorePullRequestBranchRequest,
        O: RestorePullRequestBranchResponse,
        kind: MethodKind.Unary
      },
      retargetChange: {
        name: "RetargetChange",
        I: RetargetChangeRequest,
        O: RetargetChangeResponse,
        kind: MethodKind.Unary
      },
      foldChange: {
        name: "FoldChange",
        I: FoldChangeRequest,
        O: FoldChangeResponse,
        kind: MethodKind.Unary
      },
      landChangeTreePath: {
        name: "LandChangeTreePath",
        I: LandChangeTreePathRequest,
        O: LandChangeTreePathResponse,
        kind: MethodKind.Unary
      },
      splitChangeIntoStack: {
        name: "SplitChangeIntoStack",
        I: SplitChangeIntoStackRequest,
        O: SplitChangeIntoStackResponse,
        kind: MethodKind.Unary
      },
      updateChangeMetadata: {
        name: "UpdateChangeMetadata",
        I: UpdateChangeMetadataRequest,
        O: UpdateChangeMetadataResponse,
        kind: MethodKind.Unary
      },
      updateChangeStatus: {
        name: "UpdateChangeStatus",
        I: UpdateChangeStatusRequest,
        O: UpdateChangeStatusResponse,
        kind: MethodKind.Unary
      },
      createReview: {
        name: "CreateReview",
        I: CreateReviewRequest,
        O: CreateReviewResponse,
        kind: MethodKind.Unary
      },
      updateReview: {
        name: "UpdateReview",
        I: UpdateReviewRequest,
        O: UpdateReviewResponse,
        kind: MethodKind.Unary
      },
      dismissReview: {
        name: "DismissReview",
        I: DismissReviewRequest,
        O: DismissReviewResponse,
        kind: MethodKind.Unary
      },
      listReviews: {
        name: "ListReviews",
        I: ListReviewsRequest,
        O: ListReviewsResponse,
        kind: MethodKind.Unary
      },
      listChangeTimelineEvents: {
        name: "ListChangeTimelineEvents",
        I: ListChangeTimelineEventsRequest,
        O: ListChangeTimelineEventsResponse,
        kind: MethodKind.Unary
      },
      startReview: {
        name: "StartReview",
        I: StartReviewRequest,
        O: StartReviewResponse,
        kind: MethodKind.Unary
      },
      submitReview: {
        name: "SubmitReview",
        I: SubmitReviewRequest,
        O: SubmitReviewResponse,
        kind: MethodKind.Unary
      },
      discardPendingReview: {
        name: "DiscardPendingReview",
        I: DiscardPendingReviewRequest,
        O: DiscardPendingReviewResponse,
        kind: MethodKind.Unary
      },
      getPendingReview: {
        name: "GetPendingReview",
        I: GetPendingReviewRequest,
        O: GetPendingReviewResponse,
        kind: MethodKind.Unary
      },
      requestReview: {
        name: "RequestReview",
        I: RequestReviewRequest,
        O: RequestReviewResponse,
        kind: MethodKind.Unary
      },
      applyReviewRequestChanges: {
        name: "ApplyReviewRequestChanges",
        I: ApplyReviewRequestChangesRequest,
        O: ApplyReviewRequestChangesResponse,
        kind: MethodKind.Unary
      },
      requestReviews: {
        name: "RequestReviews",
        I: RequestReviewsRequest,
        O: RequestReviewsResponse,
        kind: MethodKind.Unary
      },
      closeReviewRequest: {
        name: "CloseReviewRequest",
        I: CloseReviewRequestRequest,
        O: CloseReviewRequestResponse,
        kind: MethodKind.Unary
      },
      listReviewRequestEvents: {
        name: "ListReviewRequestEvents",
        I: ListReviewRequestEventsRequest,
        O: ListReviewRequestEventsResponse,
        kind: MethodKind.Unary
      },
      addAssignee: {
        name: "AddAssignee",
        I: AddAssigneeRequest,
        O: AddAssigneeResponse,
        kind: MethodKind.Unary
      },
      removeAssignee: {
        name: "RemoveAssignee",
        I: RemoveAssigneeRequest,
        O: RemoveAssigneeResponse,
        kind: MethodKind.Unary
      },
      listOriginRepoReviewerCandidates: {
        name: "ListOriginRepoReviewerCandidates",
        I: ListOriginRepoReviewerCandidatesRequest,
        O: ListOriginRepoReviewerCandidatesResponse,
        kind: MethodKind.Unary
      },
      createComment: {
        name: "CreateComment",
        I: CreateCommentRequest,
        O: CreateCommentResponse,
        kind: MethodKind.Unary
      },
      listComments: {
        name: "ListComments",
        I: ListCommentsRequest,
        O: ListCommentsResponse,
        kind: MethodKind.Unary
      },
      createCommentThread: {
        name: "CreateCommentThread",
        I: CreateCommentThreadRequest,
        O: CreateCommentThreadResponse,
        kind: MethodKind.Unary
      },
      createOwnershipExemption: {
        name: "CreateOwnershipExemption",
        I: CreateOwnershipExemptionRequest,
        O: CreateOwnershipExemptionResponse,
        kind: MethodKind.Unary
      },
      submitPullRequestGateReport: {
        name: "SubmitPullRequestGateReport",
        I: SubmitPullRequestGateReportRequest,
        O: SubmitPullRequestGateReportResponse,
        kind: MethodKind.Unary
      },
      listPullRequestGateReports: {
        name: "ListPullRequestGateReports",
        I: ListPullRequestGateReportsRequest,
        O: ListPullRequestGateReportsResponse,
        kind: MethodKind.Unary
      },
      uploadPullRequestGateTranscript: {
        name: "UploadPullRequestGateTranscript",
        I: UploadPullRequestGateTranscriptRequest,
        O: UploadPullRequestGateTranscriptResponse,
        kind: MethodKind.Unary
      },
      listPersonalGates: {
        name: "ListPersonalGates",
        I: ListPersonalGatesRequest,
        O: ListPersonalGatesResponse,
        kind: MethodKind.Unary
      },
      setPersonalGate: {
        name: "SetPersonalGate",
        I: SetPersonalGateRequest,
        O: SetPersonalGateResponse,
        kind: MethodKind.Unary
      },
      removePersonalGate: {
        name: "RemovePersonalGate",
        I: RemovePersonalGateRequest,
        O: RemovePersonalGateResponse,
        kind: MethodKind.Unary
      },
      recordAgenticOwnersRiskRating: {
        name: "RecordAgenticOwnersRiskRating",
        I: RecordAgenticOwnersRiskRatingRequest,
        O: RecordAgenticOwnersRiskRatingResponse,
        kind: MethodKind.Unary
      },
      listCommentThreads: {
        name: "ListCommentThreads",
        I: ListCommentThreadsRequest,
        O: ListCommentThreadsResponse,
        kind: MethodKind.Unary
      },
      addCommentToThread: {
        name: "AddCommentToThread",
        I: AddCommentToThreadRequest,
        O: AddCommentToThreadResponse,
        kind: MethodKind.Unary
      },
      resolveCommentThread: {
        name: "ResolveCommentThread",
        I: ResolveCommentThreadRequest,
        O: ResolveCommentThreadResponse,
        kind: MethodKind.Unary
      },
      reopenCommentThread: {
        name: "ReopenCommentThread",
        I: ReopenCommentThreadRequest,
        O: ReopenCommentThreadResponse,
        kind: MethodKind.Unary
      },
      updateComment: {
        name: "UpdateComment",
        I: UpdateCommentRequest,
        O: UpdateCommentResponse,
        kind: MethodKind.Unary
      },
      deleteComment: {
        name: "DeleteComment",
        I: DeleteCommentRequest,
        O: DeleteCommentResponse,
        kind: MethodKind.Unary
      },
      setCommentReaction: {
        name: "SetCommentReaction",
        I: SetCommentReactionRequest,
        O: SetCommentReactionResponse,
        kind: MethodKind.Unary
      },
      listCommentReactions: {
        name: "ListCommentReactions",
        I: ListCommentReactionsRequest,
        O: ListCommentReactionsResponse,
        kind: MethodKind.Unary
      },
      markFileAsViewed: {
        name: "MarkFileAsViewed",
        I: MarkFileAsViewedRequest,
        O: MarkFileAsViewedResponse,
        kind: MethodKind.Unary
      },
      unmarkFileAsViewed: {
        name: "UnmarkFileAsViewed",
        I: UnmarkFileAsViewedRequest,
        O: UnmarkFileAsViewedResponse,
        kind: MethodKind.Unary
      },
      markDirectoryAsViewed: {
        name: "MarkDirectoryAsViewed",
        I: MarkDirectoryAsViewedRequest,
        O: MarkDirectoryAsViewedResponse,
        kind: MethodKind.Unary
      },
      markAllFilesAsViewed: {
        name: "MarkAllFilesAsViewed",
        I: MarkAllFilesAsViewedRequest,
        O: MarkAllFilesAsViewedResponse,
        kind: MethodKind.Unary
      },
      unmarkAllFilesAsViewed: {
        name: "UnmarkAllFilesAsViewed",
        I: UnmarkAllFilesAsViewedRequest,
        O: UnmarkAllFilesAsViewedResponse,
        kind: MethodKind.Unary
      },
      listFileViewedStates: {
        name: "ListFileViewedStates",
        I: ListFileViewedStatesRequest,
        O: ListFileViewedStatesResponse,
        kind: MethodKind.Unary
      },
      markPullRequestAsViewed: {
        name: "MarkPullRequestAsViewed",
        I: MarkPullRequestAsViewedRequest,
        O: MarkPullRequestAsViewedResponse,
        kind: MethodKind.Unary
      },
      getGeneratedCodeTour: {
        name: "GetGeneratedCodeTour",
        I: GetGeneratedCodeTourRequest,
        O: GetGeneratedCodeTourResponse,
        kind: MethodKind.Unary
      },
      upsertGeneratedCodeTour: {
        name: "UpsertGeneratedCodeTour",
        I: UpsertGeneratedCodeTourRequest,
        O: UpsertGeneratedCodeTourResponse,
        kind: MethodKind.Unary
      },
      enableChangeMergeWhenReady: {
        name: "EnableChangeMergeWhenReady",
        I: EnableChangeMergeWhenReadyRequest,
        O: EnableChangeMergeWhenReadyResponse,
        kind: MethodKind.Unary
      },
      getChangeMergeWhenReady: {
        name: "GetChangeMergeWhenReady",
        I: GetChangeMergeWhenReadyRequest,
        O: GetChangeMergeWhenReadyResponse,
        kind: MethodKind.Unary
      },
      disableChangeMergeWhenReady: {
        name: "DisableChangeMergeWhenReady",
        I: DisableChangeMergeWhenReadyRequest,
        O: DisableChangeMergeWhenReadyResponse,
        kind: MethodKind.Unary
      }