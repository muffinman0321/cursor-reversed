enqueueForMerge: {
        name: "EnqueueForMerge",
        I: EnqueueForMergeRequest,
        O: EnqueueForMergeResponse,
        kind: MethodKind.Unary
      },
      cancelMergeQueueEntry: {
        name: "CancelMergeQueueEntry",
        I: CancelMergeQueueEntryRequest,
        O: CancelMergeQueueEntryResponse,
        kind: MethodKind.Unary
      },
      getMergeQueueStatus: {
        name: "GetMergeQueueStatus",
        I: GetMergeQueueStatusRequest,
        O: GetMergeQueueStatusResponse,
        kind: MethodKind.Unary
      },
      getMergeQueue: {
        name: "GetMergeQueue",
        I: GetMergeQueueRequest,
        O: GetMergeQueueResponse,
        kind: MethodKind.Unary
      },
      getMergeQueueConfig: {
        name: "GetMergeQueueConfig",
        I: GetMergeQueueConfigRequest,
        O: GetMergeQueueConfigResponse,
        kind: MethodKind.Unary
      },
      enableMergeQueue: {
        name: "EnableMergeQueue",
        I: EnableMergeQueueRequest,
        O: EnableMergeQueueResponse,
        kind: MethodKind.Unary
      },
      disableMergeQueue: {
        name: "DisableMergeQueue",
        I: DisableMergeQueueRequest,
        O: DisableMergeQueueResponse,
        kind: MethodKind.Unary
      },
      updateMergeQueueConfig: {
        name: "UpdateMergeQueueConfig",
        I: UpdateMergeQueueConfigRequest,
        O: UpdateMergeQueueConfigResponse,
        kind: MethodKind.Unary
      },
      getChange: {
        name: "GetChange",
        I: GetChangeRequest,
        O: GetChangeResponse,
        kind: MethodKind.Unary
      },
      getChangeCodeownersApplication: {
        name: "GetChangeCodeownersApplication",
        I: GetChangeCodeownersApplicationRequest,
        O: GetChangeCodeownersApplicationResponse,
        kind: MethodKind.Unary
      },
      getProjectedLatestVersions: {
        name: "GetProjectedLatestVersions",
        I: GetProjectedLatestVersionsRequest,
        O: GetProjectedLatestVersionsResponse,
        kind: MethodKind.Unary
      },
      getChangeStackPageData: {
        name: "GetChangeStackPageData",
        I: GetChangeStackPageDataRequest,
        O: GetChangeStackPageDataResponse,
        kind: MethodKind.Unary
      },
      getChangeStack: {
        name: "GetChangeStack",
        I: GetChangeStackRequest,
        O: GetChangeStackResponse,
        kind: MethodKind.Unary
      },
      listChangeCommits: {
        name: "ListChangeCommits",
        I: ListChangeCommitsRequest,
        O: ListChangeCommitsResponse,
        kind: MethodKind.Unary
      },
      listChanges: {
        name: "ListChanges",
        I: ListChangesRequest,
        O: ListChangesResponse,
        kind: MethodKind.Unary
      },
      listChangesByHeadRef: {
        name: "ListChangesByHeadRef",
        I: ListChangesByHeadRefRequest,
        O: ListChangesByHeadRefResponse,
        kind: MethodKind.Unary
      },
      getCommitReferences: {
        name: "GetCommitReferences",
        I: GetCommitReferencesRequest,
        O: GetCommitReferencesResponse,
        kind: MethodKind.Unary
      },
      batchGetChanges: {
        name: "BatchGetChanges",
        I: BatchGetChangesRequest,
        O: BatchGetChangesResponse,
        kind: MethodKind.Unary
      },
      searchChanges: {
        name: "SearchChanges",
        I: SearchChangesRequest,
        O: SearchChangesResponse,
        kind: MethodKind.Unary
      },
      getSectionOfChanges: {
        name: "GetSectionOfChanges",
        I: GetSectionOfChangesRequest,
        O: GetSectionOfChangesResponse,
        kind: MethodKind.Unary
      },
      countSectionsOfChanges: {
        name: "CountSectionsOfChanges",
        I: CountSectionsOfChangesRequest,
        O: CountSectionsOfChangesResponse,
        kind: MethodKind.Unary
      },
      getCiState: {
        name: "GetCiState",
        I: GetCiStateRequest,
        O: GetCiStateResponse,
        kind: MethodKind.Unary
      },
      batchGetCommitCheckRollups: {
        name: "BatchGetCommitCheckRollups",
        I: BatchGetCommitCheckRollupsRequest,
        O: BatchGetCommitCheckRollupsResponse,
        kind: MethodKind.Unary
      },
      getCheckRun: {
        name: "GetCheckRun",
        I: GetCheckRunRequest,
        O: GetCheckRunResponse,
        kind: MethodKind.Unary
      },
      listRepoCheckSources: {
        name: "ListRepoCheckSources",
        I: ListRepoCheckSourcesRequest,
        O: ListRepoCheckSourcesResponse,
        kind: MethodKind.Unary
      },
      getOriginCiJobLog: {
        name: "GetOriginCiJobLog",
        I: GetOriginCiJobLogRequest,
        O: GetOriginCiJobLogResponse,
        kind: MethodKind.Unary
      },
      getOriginCiRun: {
        name: "GetOriginCiRun",
        I: GetOriginCiRunRequest,
        O: GetOriginCiRunResponse,
        kind: MethodKind.Unary
      },
      postCheckRun: {
        name: "PostCheckRun",
        I: PostCheckRunRequest,
        O: PostCheckRunResponse,
        kind: MethodKind.Unary
      },
      createCheckRunAnnotations: {
        name: "CreateCheckRunAnnotations",
        I: CreateCheckRunAnnotationsRequest,
        O: CreateCheckRunAnnotationsResponse,
        kind: MethodKind.Unary
      },
      listCheckRunAnnotations: {
        name: "ListCheckRunAnnotations",
        I: ListCheckRunAnnotationsRequest,
        O: ListCheckRunAnnotationsResponse,
        kind: MethodKind.Unary
      },
      rerequestCheckRun: {
        name: "RerequestCheckRun",
        I: RerequestCheckRunRequest,
        O: RerequestCheckRunResponse,
        kind: MethodKind.Unary
      },
      getChangesetMergeability: {
        name: "GetChangesetMergeability",
        I: GetChangesetMergeabilityRequest,
        O: GetChangesetMergeabilityResponse,
        kind: MethodKind.Unary
      },
      getReviewRequirements: {
        name: "GetReviewRequirements",
        I: GetReviewRequirementsRequest,
        O: GetReviewRequirementsResponse,
        kind: MethodKind.Unary
      },
      mergeStack: {
        name: "MergeStack",
        I: MergeStackRequest,
        O: MergeStackResponse,
        kind: MethodKind.Unary
      },
      revertPullRequest: {
        name: "RevertPullRequest",
        I: RevertPullRequestRequest,
        O: RevertPullRequestResponse,
        kind: MethodKind.Unary
      },
      restackStack: {
        name: "RestackStack",
        I: RestackStackRequest,
        O: RestackStackResponse,
        kind: MethodKind.Unary
      },
      getApp: {
        name: "GetApp",
        I: GetAppRequest,
        O: GetAppResponse,
        kind: MethodKind.Unary
      },
      createApp: {
        name: "CreateApp",
        I: CreateAppRequest,
        O: CreateAppResponse,
        kind: MethodKind.Unary
      },
      addAppSigningKey: {
        name: "AddAppSigningKey",
        I: AddAppSigningKeyRequest,
        O: AddAppSigningKeyResponse,
        kind: MethodKind.Unary
      },
      revokeAppSigningKey: {
        name: "RevokeAppSigningKey",
        I: RevokeAppSigningKeyRequest,
        O: RevokeAppSigningKeyResponse,
        kind: MethodKind.Unary
      },
      getAppMetadata: {
        name: "GetAppMetadata",
        I: GetAppMetadataRequest,
        O: GetAppMetadataResponse,
        kind: MethodKind.Unary
      },
      listNamespaceApps: {
        name: "ListNamespaceApps",
        I: ListNamespaceAppsRequest,
        O: ListNamespaceAppsResponse,
        kind: MethodKind.Unary
      },
      listPublicApps: {
        name: "ListPublicApps",
        I: ListPublicAppsRequest,
        O: ListPublicAppsResponse,
        kind: MethodKind.Unary
      },
      createInstallation: {
        name: "CreateInstallation",
        I: CreateInstallationRequest,
        O: CreateInstallationResponse,
        kind: MethodKind.Unary
      },
      getInstallation: {
        name: "GetInstallation",
        I: GetInstallationRequest,
        O: GetInstallationResponse,
        kind: MethodKind.Unary
      },
      listNamespaceInstallations: {
        name: "ListNamespaceInstallations",
        I: ListNamespaceInstallationsRequest,
        O: ListNamespaceInstallationsResponse,
        kind: MethodKind.Unary
      },
      listRepoInstallations: {
        name: "ListRepoInstallations",
        I: ListRepoInstallationsRequest,
        O: ListRepoInstallationsResponse,
        kind: MethodKind.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: UpdateAppRequest2,
        O: UpdateAppResponse2,
        kind: MethodKind.Unary
      },
      setAppWebhookDeliveryEnabled: {
        name: "SetAppWebhookDeliveryEnabled",
        I: SetAppWebhookDeliveryEnabledRequest,
        O: SetAppWebhookDeliveryEnabledResponse,
        kind: MethodKind.Unary
      },
      sendAppWebhookTestDelivery: {
        name: "SendAppWebhookTestDelivery",
        I: SendAppWebhookTestDeliveryRequest,
        O: SendAppWebhookTestDeliveryResponse,
        kind: MethodKind.Unary
      },
      submitAppForMarketplaceReview: {
        name: "SubmitAppForMarketplaceReview",
        I: SubmitAppForMarketplaceReviewRequest,
        O: SubmitAppForMarketplaceReviewResponse,
        kind: MethodKind.Unary
      },
      checkMarketplaceListingSlug: {
        name: "CheckMarketplaceListingSlug",
        I: CheckMarketplaceListingSlugRequest,
        O: CheckMarketplaceListingSlugResponse,
        kind: MethodKind.Unary
      },
      setAppVisibility: {
        name: "SetAppVisibility",
        I: SetAppVisibilityRequest,
        O: SetAppVisibilityResponse,
        kind: MethodKind.Unary
      },
      deleteApp: {
        name: "DeleteApp",
        I: DeleteAppRequest,
        O: DeleteAppResponse,
        kind: MethodKind.Unary
      },
      setAppIcon: {
        name: "SetAppIcon",
        I: SetAppIconRequest,
        O: SetAppIconResponse,
        kind: MethodKind.Unary
      },
      deleteInstallation: {
        name: "DeleteInstallation",
        I: DeleteInstallationRequest,
        O: DeleteInstallationResponse,
        kind: MethodKind.Unary
      },
      suspendInstallation: {
        name: "SuspendInstallation",
        I: SuspendInstallationRequest,
        O: SuspendInstallationResponse,
        kind: MethodKind.Unary
      },
      unsuspendInstallation: {
        name: "UnsuspendInstallation",
        I: UnsuspendInstallationRequest,
        O: UnsuspendInstallationResponse,
        kind: MethodKind.Unary
      },
      listReposForAppInstall: {
        name: "ListReposForAppInstall",
        I: ListReposForAppInstallRequest,
        O: ListHostedReposResponse,
        kind: MethodKind.Unary
      },
      previewAppInstallation: {
        name: "PreviewAppInstallation",
        I: PreviewAppInstallationRequest,
        O: PreviewAppInstallationResponse,
        kind: MethodKind.Unary
      },
      requestAppInstall: {
        name: "RequestAppInstall",
        I: RequestAppInstallRequest,
        O: RequestAppInstallResponse,
        kind: MethodKind.Unary
      },
      getMyAppInstallRequest: {
        name: "GetMyAppInstallRequest",
        I: GetMyAppInstallRequestRequest,
        O: GetMyAppInstallRequestResponse,
        kind: MethodKind.Unary
      },
      cancelMyAppInstallRequest: {
        name: "CancelMyAppInstallRequest",
        I: CancelMyAppInstallRequestRequest,
        O: CancelMyAppInstallRequestResponse,
        kind: MethodKind.Unary
      },
      listAppInstallRequests: {
        name: "ListAppInstallRequests",
        I: ListAppInstallRequestsRequest,
        O: ListAppInstallRequestsResponse,
        kind: MethodKind.Unary
      },
      denyAppInstallRequests: {
        name: "DenyAppInstallRequests",
        I: DenyAppInstallRequestsRequest,
        O: DenyAppInstallRequestsResponse,
        kind: MethodKind.Unary
      },
      getAtlasNode: {
        name: "GetAtlasNode",
        I: GetAtlasNodeRequest,
        O: GetAtlasNodeResponse,
        kind: MethodKind.Unary
      },
      listAtlasNodePaths: {
        name: "ListAtlasNodePaths",
        I: ListAtlasNodePathsRequest,
        O: ListAtlasNodePathsResponse,
        kind: MethodKind.Unary
      },
      getAtlasRepoStatus: {
        name: "GetAtlasRepoStatus",
        I: GetAtlasRepoStatusRequest,
        O: GetAtlasRepoStatusResponse,
        kind: MethodKind.Unary
      },
      setAtlasRepoConfig: {
        name: "SetAtlasRepoConfig",
        I: SetAtlasRepoConfigRequest,
        O: SetAtlasRepoConfigResponse,
        kind: MethodKind.Unary
      },
      refreshAtlasRepo: {
        name: "RefreshAtlasRepo",
        I: RefreshAtlasRepoRequest,
        O: RefreshAtlasRepoResponse,
        kind: MethodKind.Unary
      },
      listRulesets: {
        name: "ListRulesets",
        I: ListRulesetsRequest,
        O: ListRulesetsResponse,
        kind: MethodKind.Unary
      },
      getRuleset: {
        name: "GetRuleset",
        I: GetRulesetRequest,
        O: GetRulesetResponse,
        kind: MethodKind.Unary
      },
      upsertRuleset: {
        name: "UpsertRuleset",
        I: UpsertRulesetRequest,
        O: UpsertRulesetResponse,
        kind: MethodKind.Unary
      },
      deleteRuleset: {
        name: "DeleteRuleset",
        I: DeleteRulesetRequest,
        O: DeleteRulesetResponse,
        kind: MethodKind.Unary
      },
      createLabel: {
        name: "CreateLabel",
        I: CreateLabelRequest,
        O: CreateLabelResponse,
        kind: MethodKind.Unary
      },
      updateLabel: {
        name: "UpdateLabel",
        I: UpdateLabelRequest,
        O: UpdateLabelResponse,
        kind: MethodKind.Unary
      },
      deleteLabel: {
        name: "DeleteLabel",
        I: DeleteLabelRequest,
        O: DeleteLabelResponse,
        kind: MethodKind.Unary
      },
      listLabels: {
        name: "ListLabels",
        I: ListLabelsRequest,
        O: ListLabelsResponse,
        kind: MethodKind.Unary
      },
      getLabelByName: {
        name: "GetLabelByName",
        I: GetLabelByNameRequest,
        O: GetLabelByNameResponse,
        kind: MethodKind.Unary
      },
      addLabelToChange: {
        name: "AddLabelToChange",
        I: AddLabelToChangeRequest,
        O: AddLabelToChangeResponse,
        kind: MethodKind.Unary
      },
      removeLabelFromChange: {
        name: "RemoveLabelFromChange",
        I: RemoveLabelFromChangeRequest,
        O: RemoveLabelFromChangeResponse,
        kind: MethodKind.Unary
      },
      checkChangeCreationAccess: {
        name: "CheckChangeCreationAccess",
        I: CheckChangeCreationAccessRequest,
        O: CheckChangeCreationAccessResponse,
        kind: MethodKind.Unary
      },
      watchChangeSyncEvents: {
        name: "WatchChangeSyncEvents",
        I: WatchChangeSyncEventsRequest,
        O: WatchChangeSyncEventsResponse,
        kind: MethodKind.ServerStreaming
      },
      getChangeSyncSnapshot: {
        name: "GetChangeSyncSnapshot",
        I: GetChangeSyncSnapshotRequest,
        O: GetChangeSyncSnapshotResponse,
        kind: MethodKind.Unary
      },
      watchChangeSyncEventsV2: {
        name: "WatchChangeSyncEventsV2",
        I: WatchChangeSyncEventsV2Request,
        O: WatchChangeSyncEventsV2Response,
        kind: MethodKind.ServerStreaming
      },
      updateWatchChangeSyncSubscriptions: {
        name: "UpdateWatchChangeSyncSubscriptions",
        I: UpdateWatchChangeSyncSubscriptionsRequest,
        O: UpdateWatchChangeSyncSubscriptionsResponse,
        kind: MethodKind.Unary
      },
      fastForwardBranch: {
        name: "FastForwardBranch",
        I: FastForwardBranchClientRequest,
        O: FastForwardBranchClientResponse,
        kind: MethodKind.Unary
      },
      listRepoExternalCollaborators: {
        name: "ListRepoExternalCollaborators",
        I: ListRepoExternalCollaboratorsRequest,
        O: ListRepoExternalCollaboratorsResponse,
        kind: MethodKind.Unary
      },
      setRepoExternalCollaboratorAccess: {
        name: "SetRepoExternalCollaboratorAccess",
        I: SetRepoExternalCollaboratorAccessRequest,
        O: SetRepoExternalCollaboratorAccessResponse,
        kind: MethodKind.Unary
      },
      previewAppUserConfirmation: {
        name: "PreviewAppUserConfirmation",
        I: PreviewAppUserConfirmationRequest,
        O: PreviewAppUserConfirmationResponse,
        kind: MethodKind.Unary
      },
      listAppUserConfirmationInstallations: {
        name: "ListAppUserConfirmationInstallations",
        I: ListAppUserConfirmationInstallationsRequest,
        O: ListAppUserConfirmationInstallationsResponse,
        kind: MethodKind.Unary
      },
      confirmAppUserConfirmation: {
        name: "ConfirmAppUserConfirmation",
        I: ConfirmAppUserConfirmationRequest,
        O: ConfirmAppUserConfirmationResponse,
        kind: MethodKind.Unary
      },
      githubOutageDrillProbe: {
        name: "GithubOutageDrillProbe",
        I: GithubOutageDrillProbeRequest,
        O: GithubOutageDrillProbeResponse,
        kind: MethodKind.Unary
      }