var C$E = x.makeMessageType("origin.v1.GithubOutageDrillProbeRequest", []),
  T$E = x.makeMessageType("origin.v1.GithubOutageDrillProbeResponse", () => [{
    no: 1,
    name: "intercepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "attempt_count",
    kind: "scalar",
    T: 13
  }]),
  A1b = {
    typeName: "origin.v1.OriginService",
    methods: {
      listHostedRepos: {
        name: "ListHostedRepos",
        I: k3l,
        O: w3l,
        kind: Se.Unary
      },
      createRepo: {
        name: "CreateRepo",
        I: iNi,
        O: PSs,
        kind: Se.Unary
      },
      createRepoAndEnsureUserNamespace: {
        name: "CreateRepoAndEnsureUserNamespace",
        I: iNi,
        O: PSs,
        kind: Se.Unary
      },
      publishAgentTempRepo: {
        name: "PublishAgentTempRepo",
        I: Mwg,
        O: Dwg,
        kind: Se.Unary
      },
      createMirroredRepo: {
        name: "CreateMirroredRepo",
        I: Nwg,
        O: PSs,
        kind: Se.Unary
      },
      filterMirrorableGithubRepos: {
        name: "FilterMirrorableGithubRepos",
        I: Lwg,
        O: Owg,
        kind: Se.Unary
      },
      deleteRepo: {
        name: "DeleteRepo",
        I: sCg,
        O: oCg,
        kind: Se.Unary
      },
      deleteMirroredRepo: {
        name: "DeleteMirroredRepo",
        I: aCg,
        O: lCg,
        kind: Se.Unary
      },
      getRepo: {
        name: "GetRepo",
        I: Jxt,
        O: TCg,
        kind: Se.Unary
      },
      getRepoWithMirrorInfo: {
        name: "GetRepoWithMirrorInfo",
        I: Jxt,
        O: DSs,
        kind: Se.Unary
      },
      getRepoByGithubMirror: {
        name: "GetRepoByGithubMirror",
        I: E3l,
        O: DSs,
        kind: Se.Unary
      },
      recordCloneKitUsage: {
        name: "RecordCloneKitUsage",
        I: ICg,
        O: xCg,
        kind: Se.Unary
      },
      updateRepoMergeSettings: {
        name: "UpdateRepoMergeSettings",
        I: cCg,
        O: uCg,
        kind: Se.Unary
      },
      updateRepoBranchDeletionSetting: {
        name: "UpdateRepoBranchDeletionSetting",
        I: dCg,
        O: hCg,
        kind: Se.Unary
      },
      listRepoCloneKits: {
        name: "ListRepoCloneKits",
        I: pCg,
        O: mCg,
        kind: Se.Unary
      },
      updateRepoVisibility: {
        name: "UpdateRepoVisibility",
        I: T3l,
        O: gCg,
        kind: Se.Unary
      },
      updateRepoDefaultBranch: {
        name: "UpdateRepoDefaultBranch",
        I: vCg,
        O: _Cg,
        kind: Se.Unary
      },
      detachRepoMirror: {
        name: "DetachRepoMirror",
        I: Fwg,
        O: Bwg,
        kind: Se.Unary
      },
      reattachRepoMirror: {
        name: "ReattachRepoMirror",
        I: Uwg,
        O: $wg,
        kind: Se.Unary
      },
      transitionRepoMirrorStatus: {
        name: "TransitionRepoMirrorStatus",
        I: Kwg,
        O: Ywg,
        kind: Se.Unary
      },
      forceRepoMirrorCutover: {
        name: "ForceRepoMirrorCutover",
        I: Xwg,
        O: Qwg,
        kind: Se.Unary
      },
      syncMirror: {
        name: "SyncMirror",
        I: Zwg,
        O: Jwg,
        kind: Se.Unary
      },
      createRepoMirrorDeployKey: {
        name: "CreateRepoMirrorDeployKey",
        I: Hwg,
        O: Wwg,
        kind: Se.Unary
      },
      getRepoMirrorDeployKey: {
        name: "GetRepoMirrorDeployKey",
        I: Gwg,
        O: qwg,
        kind: Se.Unary
      },
      deleteRepoMirrorDeployKey: {
        name: "DeleteRepoMirrorDeployKey",
        I: zwg,
        O: Vwg,
        kind: Se.Unary
      },
      getMirrorTransitionJob: {
        name: "GetMirrorTransitionJob",
        I: nCg,
        O: iCg,
        kind: Se.Unary
      },
      getActiveMirrorTransitionJob: {
        name: "GetActiveMirrorTransitionJob",
        I: eCg,
        O: tCg,
        kind: Se.Unary
      },
      getRepoNamespace: {
        name: "GetRepoNamespace",
        I: FCg,
        O: BCg,
        kind: Se.Unary
      },
      doesNamespaceExistForTeam: {
        name: "DoesNamespaceExistForTeam",
        I: UCg,
        O: jCg,
        kind: Se.Unary
      },
      getAuthorizedNamespaces: {
        name: "GetAuthorizedNamespaces",
        I: I3l,
        O: $Cg,
        kind: Se.Unary
      },
      createOriginNamespace: {
        name: "CreateOriginNamespace",
        I: ACg,
        O: RCg,
        kind: Se.Unary
      },
      setupTeamNamespace: {
        name: "SetupTeamNamespace",
        I: PCg,
        O: MCg,
        kind: Se.Unary
      },
      setupUserNamespace: {
        name: "SetupUserNamespace",
        I: DCg,
        O: OCg,
        kind: Se.Unary
      },
      suggestOriginNamespace: {
        name: "SuggestOriginNamespace",
        I: NCg,
        O: LCg,
        kind: Se.Unary
      },
      listRepoAssignablePolicies: {
        name: "ListRepoAssignablePolicies",
        I: bFE,
        O: yFE,
        kind: Se.Unary
      },
      getRepoTeamAccess: {
        name: "GetRepoTeamAccess",
        I: SFE,
        O: kFE,
        kind: Se.Unary
      },
      listRepoGrants: {
        name: "ListRepoGrants",
        I: CFE,
        O: TFE,
        kind: Se.Unary
      },
      setRepoTeamAccess: {
        name: "SetRepoTeamAccess",
        I: EFE,
        O: IFE,
        kind: Se.Unary
      },
      setRepoUserAccess: {
        name: "SetRepoUserAccess",
        I: xFE,
        O: AFE,
        kind: Se.Unary
      },
      createRepoShareInvite: {
        name: "CreateRepoShareInvite",
        I: KFE,
        O: YFE,
        kind: Se.Unary
      },
      createRepoShareBatchInvites: {
        name: "CreateRepoShareBatchInvites",
        I: XFE,
        O: JFE,
        kind: Se.Unary
      },
      updateRepoShareInvite: {
        name: "UpdateRepoShareInvite",
        I: e4E,
        O: t4E,
        kind: Se.Unary
      },
      revokeRepoShareInvite: {
        name: "RevokeRepoShareInvite",
        I: n4E,
        O: i4E,
        kind: Se.Unary
      },
      listRepoShareInvites: {
        name: "ListRepoShareInvites",
        I: r4E,
        O: s4E,
        kind: Se.Unary
      },
      getShareInviteByToken: {
        name: "GetShareInviteByToken",
        I: a4E,
        O: l4E,
        kind: Se.Unary
      },
      declineShareInvite: {
        name: "DeclineShareInvite",
        I: c4E,
        O: u4E,
        kind: Se.Unary
      },
      acceptShareInvite: {
        name: "AcceptShareInvite",
        I: d4E,
        O: h4E,
        kind: Se.Unary
      },
      listMyShareInvites: {
        name: "ListMyShareInvites",
        I: m4E,
        O: f4E,
        kind: Se.Unary
      },
      listMyExternalRepositories: {
        name: "ListMyExternalRepositories",
        I: v4E,
        O: _4E,
        kind: Se.Unary
      },
      leaveMyExternalRepository: {
        name: "LeaveMyExternalRepository",
        I: C4E,
        O: T4E,
        kind: Se.Unary
      },
      setRepoGroupAccess: {
        name: "SetRepoGroupAccess",
        I: RFE,
        O: PFE,
        kind: Se.Unary
      },
      hasOriginPermission: {
        name: "HasOriginPermission",
        I: vFE,
        O: _FE,
        kind: Se.Unary
      },
      getNamespaceTeamAccess: {
        name: "GetNamespaceTeamAccess",
        I: MFE,
        O: DFE,
        kind: Se.Unary
      },
      setNamespaceTeamAccess: {
        name: "SetNamespaceTeamAccess",
        I: NFE,
        O: LFE,
        kind: Se.Unary
      },
      listNamespaceGrants: {
        name: "ListNamespaceGrants",
        I: FFE,
        O: BFE,
        kind: Se.Unary
      },
      setNamespaceUserAccess: {
        name: "SetNamespaceUserAccess",
        I: UFE,
        O: jFE,
        kind: Se.Unary
      },
      setNamespaceGroupAccess: {
        name: "SetNamespaceGroupAccess",
        I: $FE,
        O: HFE,
        kind: Se.Unary
      },
      listNamespaceAssignablePolicies: {
        name: "ListNamespaceAssignablePolicies",
        I: zFE,
        O: VFE,
        kind: Se.Unary
      },
      listGroupGrantsInNamespace: {
        name: "ListGroupGrantsInNamespace",
        I: WFE,
        O: qFE,
        kind: Se.Unary
      },
      getNamespaceSshCertificateAuthorities: {
        name: "GetNamespaceSshCertificateAuthorities",
        I: E4E,
        O: I4E,
        kind: Se.Unary
      },
      addNamespaceSshCertificateAuthority: {
        name: "AddNamespaceSshCertificateAuthority",
        I: x4E,
        O: A4E,
        kind: Se.Unary
      },
      removeNamespaceSshCertificateAuthority: {
        name: "RemoveNamespaceSshCertificateAuthority",
        I: R4E,
        O: P4E,
        kind: Se.Unary
      },
      setNamespaceSshRequireCertificates: {
        name: "SetNamespaceSshRequireCertificates",
        I: M4E,
        O: D4E,
        kind: Se.Unary
      },
      getNamespaceInboundIpAllowlist: {
        name: "GetNamespaceInboundIpAllowlist",
        I: N4E,
        O: L4E,
        kind: Se.Unary
      },
      addNamespaceInboundIpAllowlistEntry: {
        name: "AddNamespaceInboundIpAllowlistEntry",
        I: O4E,
        O: F4E,
        kind: Se.Unary
      },
      updateNamespaceInboundIpAllowlistEntry: {
        name: "UpdateNamespaceInboundIpAllowlistEntry",
        I: B4E,
        O: U4E,
        kind: Se.Unary
      },
      deleteNamespaceInboundIpAllowlistEntry: {
        name: "DeleteNamespaceInboundIpAllowlistEntry",
        I: j4E,
        O: $4E,
        kind: Se.Unary
      },
      setNamespaceInboundIpAllowlistEnabled: {
        name: "SetNamespaceInboundIpAllowlistEnabled",
        I: H4E,
        O: W4E,
        kind: Se.Unary
      },
      addSshPublicKey: {
        name: "AddSshPublicKey",
        I: G4E,
        O: q4E,
        kind: Se.Unary
      },
      listSshPublicKeys: {
        name: "ListSshPublicKeys",
        I: z4E,
        O: V4E,
        kind: Se.Unary
      },
      deleteSshPublicKey: {
        name: "DeleteSshPublicKey",
        I: K4E,
        O: Y4E,
        kind: Se.Unary
      },
      getCliFeatureFlags: {
        name: "GetCliFeatureFlags",
        I: X4E,
        O: Q4E,
        kind: Se.Unary
      },
      upsertOriginUserSlackNotification: {
        name: "UpsertOriginUserSlackNotification",
        I: Z4E,
        O: J4E,
        kind: Se.Unary
      },
      deleteOriginUserSlackNotification: {
        name: "DeleteOriginUserSlackNotification",
        I: e9E,
        O: t9E,
        kind: Se.Unary
      },
      getOriginUserSlackNotification: {
        name: "GetOriginUserSlackNotification",
        I: n9E,
        O: i9E,
        kind: Se.Unary
      },
      getOriginCommitEmailVerification: {
        name: "GetOriginCommitEmailVerification",
        I: o9E,
        O: a9E,
        kind: Se.Unary
      },
      startOriginCommitEmailVerification: {
        name: "StartOriginCommitEmailVerification",
        I: l9E,
        O: c9E,
        kind: Se.Unary
      },
      createOriginUserSlackReviewReminder: {
        name: "CreateOriginUserSlackReviewReminder",
        I: u9E,
        O: d9E,
        kind: Se.Unary
      },
      updateOriginUserSlackReviewReminder: {
        name: "UpdateOriginUserSlackReviewReminder",
        I: h9E,
        O: p9E,
        kind: Se.Unary
      },
      listOriginUserSlackReviewReminders: {
        name: "ListOriginUserSlackReviewReminders",
        I: m9E,
        O: f9E,
        kind: Se.Unary
      },
      getOriginUserSlackReviewReminder: {
        name: "GetOriginUserSlackReviewReminder",
        I: g9E,
        O: v9E,
        kind: Se.Unary
      },
      disableOriginUserSlackReviewReminder: {
        name: "DisableOriginUserSlackReviewReminder",
        I: _9E,
        O: b9E,
        kind: Se.Unary
      },
      subscribeOriginSlackChannel: {
        name: "SubscribeOriginSlackChannel",
        I: k9E,
        O: C9E,
        kind: Se.Unary
      },
      unsubscribeOriginSlackChannel: {
        name: "UnsubscribeOriginSlackChannel",
        I: T9E,
        O: E9E,
        kind: Se.Unary
      },
      listOriginSlackChannelSubscriptions: {
        name: "ListOriginSlackChannelSubscriptions",
        I: I9E,
        O: x9E,
        kind: Se.Unary
      },
      getCommit: {
        name: "GetCommit",
        I: rEg,
        O: XCg,
        kind: Se.Unary
      },
      getBlob: {
        name: "GetBlob",
        I: sEg,
        O: QCg,
        kind: Se.Unary
      },
      getTag: {
        name: "GetTag",
        I: oEg,
        O: ZCg,
        kind: Se.Unary
      },
      getTree: {
        name: "GetTree",
        I: aEg,
        O: JCg,
        kind: Se.Unary
      },
      resolveRepoPath: {
        name: "ResolveRepoPath",
        I: qTg,
        O: hTg,
        kind: Se.Unary
      },
      getRepoContent: {
        name: "GetRepoContent",
        I: zTg,
        O: D3l,
        kind: Se.Unary
      },
      mintRawRepoFileLink: {
        name: "MintRawRepoFileLink",
        I: VTg,
        O: KTg,
        kind: Se.Unary
      },
      getRepoTarball: {
        name: "GetRepoTarball",
        I: YTg,
        O: XTg,
        kind: Se.Unary
      },
      getRepoContentAtSha: {
        name: "GetRepoContentAtSha",
        I: QTg,
        O: D3l,
        kind: Se.Unary
      },
      getRepoContentDetailsAtSha: {
        name: "GetRepoContentDetailsAtSha",
        I: ZTg,
        O: gTg,
        kind: Se.Unary
      },
      batchGetRepoContentAtSha: {
        name: "BatchGetRepoContentAtSha",
        I: JTg,
        O: mTg,
        kind: Se.Unary
      },
      resolveCodeIntelligenceSymbolAtPosition: {
        name: "ResolveCodeIntelligenceSymbolAtPosition",
        I: R9E,
        O: P9E,
        kind: Se.Unary
      },
      findCodeIntelligenceReferencesAtPosition: {
        name: "FindCodeIntelligenceReferencesAtPosition",
        I: M9E,
        O: O9E,
        kind: Se.ServerStreaming
      },
      getRepoCodeowners: {
        name: "GetRepoCodeowners",
        I: eEg,
        O: tEg,
        kind: Se.Unary
      },
      getGithubRepoCodeowners: {
        name: "GetGithubRepoCodeowners",
        I: nEg,
        O: iEg,
        kind: Se.Unary
      },
      getFileHistory: {
        name: "GetFileHistory",
        I: cEg,
        O: vTg,
        kind: Se.Unary
      },
      getFileHistoryPage: {
        name: "GetFileHistoryPage",
        I: uEg,
        O: dEg,
        kind: Se.Unary
      },
      getFileHistoryPageWithDiffStats: {
        name: "GetFileHistoryPageWithDiffStats",
        I: hEg,
        O: bTg,
        kind: Se.Unary
      },
      getFuzzyPaths: {
        name: "GetFuzzyPaths",
        I: fEg,
        O: CTg,
        kind: Se.Unary
      },
      listRepoPaths: {
        name: "ListRepoPaths",
        I: gEg,
        O: TTg,
        kind: Se.Unary
      },
      grepRepo: {
        name: "GrepRepo",
        I: vEg,
        O: ATg,
        kind: Se.ServerStreaming
      },
      getPullRequestDiff: {
        name: "GetPullRequestDiff",
        I: _Eg,
        O: PTg,
        kind: Se.ServerStreaming
      },
      getCommitDiff: {
        name: "GetCommitDiff",
        I: bEg,
        O: DTg,
        kind: Se.ServerStreaming
      },
      getCommitDiff2: {
        name: "GetCommitDiff2",
        I: yEg,
        O: OTg,
        kind: Se.ServerStreaming
      },
      getCommitChangedPaths: {
        name: "GetCommitChangedPaths",
        I: SEg,
        O: FTg,
        kind: Se.Unary
      },
      getCommitDiffStats: {
        name: "GetCommitDiffStats",
        I: kEg,
        O: BTg,
        kind: Se.Unary
      },
      getBlame: {
        name: "GetBlame",
        I: pEg,
        O: STg,
        kind: Se.ServerStreaming
      },
      getTreeBlame: {
        name: "GetTreeBlame",
        I: mEg,
        O: wTg,
        kind: Se.Unary
      },
      listRefs: {
        name: "ListRefs",
        I: O3l,
        O: jTg,
        kind: Se.Unary
      },
      searchRefs: {
        name: "SearchRefs",
        I: wEg,
        O: $Tg,
        kind: Se.Unary
      },
      lookupCommits: {
        name: "LookupCommits",
        I: CEg,
        O: rTg,
        kind: Se.Unary
      },
      getCommitActivity: {
        name: "GetCommitActivity",
        I: TEg,
        O: EEg,
        kind: Se.Unary
      },
      compareCommits: {
        name: "CompareCommits",
        I: AEg,
        O: cTg,
        kind: Se.Unary
      },
      listCommitsInRange: {
        name: "ListCommitsInRange",
        I: REg,
        O: lTg,
        kind: Se.Unary
      },
      listCommits: {
        name: "ListCommits",
        I: lEg,
        O: iTg,
        kind: Se.Unary
      },
      canMerge: {
        name: "CanMerge",
        I: xEg,
        O: uTg,
        kind: Se.Unary
      },
      createCommitFromFiles: {
        name: "CreateCommitFromFiles",
        I: F3l,
        O: PEg,
        kind: Se.Unary
      },
      getCollectedPullRequestDiff: {
        name: "GetCollectedPullRequestDiff",
        I: DEg,
        O: NEg,
        kind: Se.Unary
      },
      getDiffListing: {
        name: "GetDiffListing",
        I: $9E,
        O: jzi,
        kind: Se.Unary
      },
      streamDiffFiles: {
        name: "StreamDiffFiles",
        I: H9E,
        O: jzi,
        kind: Se.ServerStreaming
      },
      getDiffFile: {
        name: "GetDiffFile",
        I: G9E,
        O: jzi,
        kind: Se.Unary
      },
      getDiffEngineInfo: {
        name: "GetDiffEngineInfo",
        I: z9E,
        O: jzi,
        kind: Se.Unary
      },
      portAnchors: {
        name: "PortAnchors",
        I: V9E,
        O: jzi,
        kind: Se.Unary
      },
      createChange: {
        name: "CreateChange",
        I: YEg,
        O: XEg,
        kind: Se.Unary
      },
      importGithubPullRequest: {
        name: "ImportGithubPullRequest",
        I: J9E,
        O: eBE,
        kind: Se.Unary
      },
      updateChange: {
        name: "UpdateChange",
        I: JEg,
        O: eIg,
        kind: Se.Unary
      },
      updateChangeBranch: {
        name: "UpdateChangeBranch",
        I: tIg,
        O: nIg,
        kind: Se.Unary
      },
      getMergeConflictResolution: {
        name: "GetMergeConflictResolution",
        I: _BE,
        O: bBE,
        kind: Se.Unary
      },
      applyMergeConflictResolution: {
        name: "ApplyMergeConflictResolution",
        I: yBE,
        O: SBE,
        kind: Se.Unary
      },
      undoMergeConflictResolution: {
        name: "UndoMergeConflictResolution",
        I: kBE,
        O: wBE,
        kind: Se.Unary
      },
      deleteChangeHeadBranch: {
        name: "DeleteChangeHeadBranch",
        I: iIg,
        O: rIg,
        kind: Se.Unary
      },
      restorePullRequestBranch: {
        name: "RestorePullRequestBranch",
        I: sIg,
        O: oIg,
        kind: Se.Unary
      },
      retargetChange: {
        name: "RetargetChange",
        I: aIg,
        O: lIg,
        kind: Se.Unary
      },
      foldChange: {
        name: "FoldChange",
        I: cIg,
        O: uIg,
        kind: Se.Unary
      },
      landChangeTreePath: {
        name: "LandChangeTreePath",
        I: dIg,
        O: hIg,
        kind: Se.Unary
      },
      splitChangeIntoStack: {
        name: "SplitChangeIntoStack",
        I: pIg,
        O: fIg,
        kind: Se.Unary
      },
      updateChangeMetadata: {
        name: "UpdateChangeMetadata",
        I: gIg,
        O: vIg,
        kind: Se.Unary
      },
      updateChangeStatus: {
        name: "UpdateChangeStatus",
        I: _Ig,
        O: yIg,
        kind: Se.Unary
      },
      createReview: {
        name: "CreateReview",
        I: IIg,
        O: xIg,
        kind: Se.Unary
      },
      updateReview: {
        name: "UpdateReview",
        I: AIg,
        O: RIg,
        kind: Se.Unary
      },
      dismissReview: {
        name: "DismissReview",
        I: PIg,
        O: MIg,
        kind: Se.Unary
      },
      listReviews: {
        name: "ListReviews",
        I: DIg,
        O: NIg,
        kind: Se.Unary
      },
      listChangeTimelineEvents: {
        name: "ListChangeTimelineEvents",
        I: LIg,
        O: OIg,
        kind: Se.Unary
      },
      startReview: {
        name: "StartReview",
        I: _Ag,
        O: bAg,
        kind: Se.Unary
      },
      submitReview: {
        name: "SubmitReview",
        I: yAg,
        O: SAg,
        kind: Se.Unary
      },
      discardPendingReview: {
        name: "DiscardPendingReview",
        I: kAg,
        O: wAg,
        kind: Se.Unary
      },
      getPendingReview: {
        name: "GetPendingReview",
        I: CAg,
        O: TAg,
        kind: Se.Unary
      },
      requestReview: {
        name: "RequestReview",
        I: GIg,
        O: qIg,
        kind: Se.Unary
      },
      applyReviewRequestChanges: {
        name: "ApplyReviewRequestChanges",
        I: zIg,
        O: VIg,
        kind: Se.Unary
      },
      requestReviews: {
        name: "RequestReviews",
        I: KIg,
        O: YIg,
        kind: Se.Unary
      },
      closeReviewRequest: {
        name: "CloseReviewRequest",
        I: XIg,
        O: QIg,
        kind: Se.Unary
      },
      listReviewRequestEvents: {
        name: "ListReviewRequestEvents",
        I: HIg,
        O: WIg,
        kind: Se.Unary
      },
      addAssignee: {
        name: "AddAssignee",
        I: ZIg,
        O: JIg,
        kind: Se.Unary
      },
      removeAssignee: {
        name: "RemoveAssignee",
        I: exg,
        O: txg,
        kind: Se.Unary
      },
      listOriginRepoReviewerCandidates: {
        name: "ListOriginRepoReviewerCandidates",
        I: nxg,
        O: G3l,
        kind: Se.Unary
      },
      createComment: {
        name: "CreateComment",
        I: FIg,
        O: BIg,
        kind: Se.Unary
      },
      listComments: {
        name: "ListComments",
        I: UIg,
        O: jIg,
        kind: Se.Unary
      },
      createCommentThread: {
        name: "CreateCommentThread",
        I: TBE,
        O: EBE,
        kind: Se.Unary
      },
      createOwnershipExemption: {
        name: "CreateOwnershipExemption",
        I: xAg,
        O: AAg,
        kind: Se.Unary
      },
      submitPullRequestGateReport: {
        name: "SubmitPullRequestGateReport",
        I: MAg,
        O: OAg,
        kind: Se.Unary
      },
      listPullRequestGateReports: {
        name: "ListPullRequestGateReports",
        I: BAg,
        O: UAg,
        kind: Se.Unary
      },
      uploadPullRequestGateTranscript: {
        name: "UploadPullRequestGateTranscript",
        I: DAg,
        O: NAg,
        kind: Se.Unary
      },
      listPersonalGates: {
        name: "ListPersonalGates",
        I: $Ag,
        O: HAg,
        kind: Se.Unary
      },
      setPersonalGate: {
        name: "SetPersonalGate",
        I: WAg,
        O: GAg,
        kind: Se.Unary
      },
      removePersonalGate: {
        name: "RemovePersonalGate",
        I: qAg,
        O: zAg,
        kind: Se.Unary
      },
      recordAgenticOwnersRiskRating: {
        name: "RecordAgenticOwnersRiskRating",
        I: VAg,
        O: KAg,
        kind: Se.Unary
      },
      listCommentThreads: {
        name: "ListCommentThreads",
        I: IBE,
        O: xBE,
        kind: Se.Unary
      },
      addCommentToThread: {
        name: "AddCommentToThread",
        I: ABE,
        O: RBE,
        kind: Se.Unary
      },
      resolveCommentThread: {
        name: "ResolveCommentThread",
        I: PBE,
        O: MBE,
        kind: Se.Unary
      },
      reopenCommentThread: {
        name: "ReopenCommentThread",
        I: DBE,
        O: NBE,
        kind: Se.Unary
      },
      updateComment: {
        name: "UpdateComment",
        I: LBE,
        O: OBE,
        kind: Se.Unary
      },
      deleteComment: {
        name: "DeleteComment",
        I: FBE,
        O: BBE,
        kind: Se.Unary
      },
      setCommentReaction: {
        name: "SetCommentReaction",
        I: UBE,
        O: jBE,
        kind: Se.Unary
      },
      listCommentReactions: {
        name: "ListCommentReactions",
        I: $BE,
        O: HBE,
        kind: Se.Unary
      },
      markFileAsViewed: {
        name: "MarkFileAsViewed",
        I: WBE,
        O: GBE,
        kind: Se.Unary
      },
      unmarkFileAsViewed: {
        name: "UnmarkFileAsViewed",
        I: qBE,
        O: zBE,
        kind: Se.Unary
      },
      markDirectoryAsViewed: {
        name: "MarkDirectoryAsViewed",
        I: VBE,
        O: KBE,
        kind: Se.Unary
      },
      markAllFilesAsViewed: {
        name: "MarkAllFilesAsViewed",
        I: YBE,
        O: XBE,
        kind: Se.Unary
      },
      unmarkAllFilesAsViewed: {
        name: "UnmarkAllFilesAsViewed",
        I: QBE,
        O: ZBE,
        kind: Se.Unary
      },
      listFileViewedStates: {
        name: "ListFileViewedStates",
        I: JBE,
        O: e7E,
        kind: Se.Unary
      },
      markPullRequestAsViewed: {
        name: "MarkPullRequestAsViewed",
        I: i7E,
        O: r7E,
        kind: Se.Unary
      },
      getGeneratedCodeTour: {
        name: "GetGeneratedCodeTour",
        I: o7E,
        O: a7E,
        kind: Se.Unary
      },
      upsertGeneratedCodeTour: {
        name: "UpsertGeneratedCodeTour",
        I: l7E,
        O: c7E,
        kind: Se.Unary
      },
      enableChangeMergeWhenReady: {
        name: "EnableChangeMergeWhenReady",
        I: u7E,
        O: d7E,
        kind: Se.Unary
      },
      getChangeMergeWhenReady: {
        name: "GetChangeMergeWhenReady",
        I: h7E,
        O: p7E,
        kind: Se.Unary
      },
      disableChangeMergeWhenReady: {
        name: "DisableChangeMergeWhenReady",
        I: m7E,
        O: f7E,
        kind: Se.Unary
      },
      enqueueForMerge: {
        name: "EnqueueForMerge",
        I: p8E,
        O: m8E,
        kind: Se.Unary
      },
      cancelMergeQueueEntry: {
        name: "CancelMergeQueueEntry",
        I: f8E,
        O: g8E,
        kind: Se.Unary
      },
      getMergeQueueStatus: {
        name: "GetMergeQueueStatus",
        I: v8E,
        O: _8E,
        kind: Se.Unary
      },
      getMergeQueue: {
        name: "GetMergeQueue",
        I: b8E,
        O: y8E,
        kind: Se.Unary
      },
      getMergeQueueConfig: {
        name: "GetMergeQueueConfig",
        I: S8E,
        O: k8E,
        kind: Se.Unary
      },
      enableMergeQueue: {
        name: "EnableMergeQueue",
        I: C8E,
        O: T8E,
        kind: Se.Unary
      },
      disableMergeQueue: {
        name: "DisableMergeQueue",
        I: E8E,
        O: I8E,
        kind: Se.Unary
      },
      updateMergeQueueConfig: {
        name: "UpdateMergeQueueConfig",
        I: x8E,
        O: A8E,
        kind: Se.Unary
      },
      getChange: {
        name: "GetChange",
        I: ixg,
        O: axg,
        kind: Se.Unary
      },
      getChangeCodeownersApplication: {
        name: "GetChangeCodeownersApplication",
        I: lxg,
        O: bxg,
        kind: Se.Unary
      },
      getProjectedLatestVersions: {
        name: "GetProjectedLatestVersions",
        I: Cxg,
        O: Exg,
        kind: Se.Unary
      },
      getChangeStackPageData: {
        name: "GetChangeStackPageData",
        I: O8E,
        O: F8E,
        kind: Se.Unary
      },
      getChangeStack: {
        name: "GetChangeStack",
        I: Sxg,
        O: wxg,
        kind: Se.Unary
      },
      listChangeCommits: {
        name: "ListChangeCommits",
        I: Ixg,
        O: xxg,
        kind: Se.Unary
      },
      listChanges: {
        name: "ListChanges",
        I: Rxg,
        O: Bxg,
        kind: Se.Unary
      },
      listChangesByHeadRef: {
        name: "ListChangesByHeadRef",
        I: Pxg,
        O: Mxg,
        kind: Se.Unary
      },
      getCommitReferences: {
        name: "GetCommitReferences",
        I: Dxg,
        O: Lxg,
        kind: Se.Unary
      },
      batchGetChanges: {
        name: "BatchGetChanges",
        I: Oxg,
        O: Fxg,
        kind: Se.Unary
      },
      searchChanges: {
        name: "SearchChanges",
        I: $xg,
        O: Hxg,
        kind: Se.Unary
      },
      getSectionOfChanges: {
        name: "GetSectionOfChanges",
        I: K3l,
        O: Uxg,
        kind: Se.Unary
      },
      countSectionsOfChanges: {
        name: "CountSectionsOfChanges",
        I: Wxg,
        O: Gxg,
        kind: Se.Unary
      },
      getCiState: {
        name: "GetCiState",
        I: y7E,
        O: S7E,
        kind: Se.Unary
      },
      batchGetCommitCheckRollups: {
        name: "BatchGetCommitCheckRollups",
        I: k7E,
        O: C7E,
        kind: Se.Unary
      },
      getCheckRun: {
        name: "GetCheckRun",
        I: T7E,
        O: E7E,
        kind: Se.Unary
      },
      listRepoCheckSources: {
        name: "ListRepoCheckSources",
        I: I7E,
        O: R7E,
        kind: Se.Unary
      },
      getOriginCiJobLog: {
        name: "GetOriginCiJobLog",
        I: a8E,
        O: l8E,
        kind: Se.Unary
      },
      getOriginCiRun: {
        name: "GetOriginCiRun",
        I: c8E,
        O: d8E,
        kind: Se.Unary
      },
      postCheckRun: {
        name: "PostCheckRun",
        I: N7E,
        O: F7E,
        kind: Se.Unary
      },
      createCheckRunAnnotations: {
        name: "CreateCheckRunAnnotations",
        I: j7E,
        O: $7E,
        kind: Se.Unary
      },
      listCheckRunAnnotations: {
        name: "ListCheckRunAnnotations",
        I: H7E,
        O: W7E,
        kind: Se.Unary
      },
      rerequestCheckRun: {
        name: "RerequestCheckRun",
        I: G7E,
        O: q7E,
        kind: Se.Unary
      },
      getChangesetMergeability: {
        name: "GetChangesetMergeability",
        I: z7E,
        O: gUc,
        kind: Se.Unary
      },
      getReviewRequirements: {
        name: "GetReviewRequirements",
        I: U8E,
        O: j8E,
        kind: Se.Unary
      },
      mergeStack: {
        name: "MergeStack",
        I: J7E,
        O: e8E,
        kind: Se.Unary
      },
      revertPullRequest: {
        name: "RevertPullRequest",
        I: QEg,
        O: ZEg,
        kind: Se.Unary
      },
      restackStack: {
        name: "RestackStack",
        I: t8E,
        O: i8E,
        kind: Se.Unary
      },
      getApp: {
        name: "GetApp",
        I: tUE,
        O: nUE,
        kind: Se.Unary
      },
      createApp: {
        name: "CreateApp",
        I: J8E,
        O: eUE,
        kind: Se.Unary
      },
      addAppSigningKey: {
        name: "AddAppSigningKey",
        I: iUE,
        O: rUE,
        kind: Se.Unary
      },
      revokeAppSigningKey: {
        name: "RevokeAppSigningKey",
        I: sUE,
        O: oUE,
        kind: Se.Unary
      },
      getAppMetadata: {
        name: "GetAppMetadata",
        I: zUE,
        O: VUE,
        kind: Se.Unary
      },
      listNamespaceApps: {
        name: "ListNamespaceApps",
        I: aUE,
        O: lUE,
        kind: Se.Unary
      },
      listPublicApps: {
        name: "ListPublicApps",
        I: uUE,
        O: dUE,
        kind: Se.Unary
      },
      createInstallation: {
        name: "CreateInstallation",
        I: hUE,
        O: pUE,
        kind: Se.Unary
      },
      getInstallation: {
        name: "GetInstallation",
        I: mUE,
        O: fUE,
        kind: Se.Unary
      },
      listNamespaceInstallations: {
        name: "ListNamespaceInstallations",
        I: gUE,
        O: vUE,
        kind: Se.Unary
      },
      listRepoInstallations: {
        name: "ListRepoInstallations",
        I: ZUE,
        O: JUE,
        kind: Se.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: _UE,
        O: MUE,
        kind: Se.Unary
      },
      setAppWebhookDeliveryEnabled: {
        name: "SetAppWebhookDeliveryEnabled",
        I: CUE,
        O: TUE,
        kind: Se.Unary
      },
      sendAppWebhookTestDelivery: {
        name: "SendAppWebhookTestDelivery",
        I: EUE,
        O: IUE,
        kind: Se.Unary
      },
      submitAppForMarketplaceReview: {
        name: "SubmitAppForMarketplaceReview",
        I: xUE,
        O: AUE,
        kind: Se.Unary
      },
      checkMarketplaceListingSlug: {
        name: "CheckMarketplaceListingSlug",
        I: RUE,
        O: PUE,
        kind: Se.Unary
      },
      setAppVisibility: {
        name: "SetAppVisibility",
        I: DUE,
        O: NUE,
        kind: Se.Unary
      },
      deleteApp: {
        name: "DeleteApp",
        I: FUE,
        O: BUE,
        kind: Se.Unary
      },
      setAppIcon: {
        name: "SetAppIcon",
        I: LUE,
        O: OUE,
        kind: Se.Unary
      },
      deleteInstallation: {
        name: "DeleteInstallation",
        I: UUE,
        O: jUE,
        kind: Se.Unary
      },
      suspendInstallation: {
        name: "SuspendInstallation",
        I: KUE,
        O: YUE,
        kind: Se.Unary
      },
      unsuspendInstallation: {
        name: "UnsuspendInstallation",
        I: XUE,
        O: QUE,
        kind: Se.Unary
      },
      listReposForAppInstall: {
        name: "ListReposForAppInstall",
        I: Pwg,
        O: w3l,
        kind: Se.Unary
      },
      previewAppInstallation: {
        name: "PreviewAppInstallation",
        I: HUE,
        O: WUE,
        kind: Se.Unary
      },
      requestAppInstall: {
        name: "RequestAppInstall",
        I: ejE,
        O: tjE,
        kind: Se.Unary
      },
      getMyAppInstallRequest: {
        name: "GetMyAppInstallRequest",
        I: njE,
        O: ijE,
        kind: Se.Unary
      },
      cancelMyAppInstallRequest: {
        name: "CancelMyAppInstallRequest",
        I: rjE,
        O: sjE,
        kind: Se.Unary
      },
      listAppInstallRequests: {
        name: "ListAppInstallRequests",
        I: cjE,
        O: ujE,
        kind: Se.Unary
      },
      denyAppInstallRequests: {
        name: "DenyAppInstallRequests",
        I: djE,
        O: hjE,
        kind: Se.Unary
      },
      getAtlasNode: {
        name: "GetAtlasNode",
        I: SjE,
        O: wjE,
        kind: Se.Unary
      },
      listAtlasNodePaths: {
        name: "ListAtlasNodePaths",
        I: RjE,
        O: MjE,
        kind: Se.Unary
      },
      getAtlasRepoStatus: {
        name: "GetAtlasRepoStatus",
        I: TjE,
        O: k1b,
        kind: Se.Unary
      },
      setAtlasRepoConfig: {
        name: "SetAtlasRepoConfig",
        I: EjE,
        O: IjE,
        kind: Se.Unary
      },
      refreshAtlasRepo: {
        name: "RefreshAtlasRepo",
        I: xjE,
        O: AjE,
        kind: Se.Unary
      },
      listRulesets: {
        name: "ListRulesets",
        I: FjE,
        O: BjE,
        kind: Se.Unary
      },
      getRuleset: {
        name: "GetRuleset",
        I: UjE,
        O: jjE,
        kind: Se.Unary
      },
      upsertRuleset: {
        name: "UpsertRuleset",
        I: $jE,
        O: HjE,
        kind: Se.Unary
      },
      deleteRuleset: {
        name: "DeleteRuleset",
        I: WjE,
        O: GjE,
        kind: Se.Unary
      },
      createLabel: {
        name: "CreateLabel",
        I: qjE,
        O: zjE,
        kind: Se.Unary
      },
      updateLabel: {
        name: "UpdateLabel",
        I: VjE,
        O: KjE,
        kind: Se.Unary
      },
      deleteLabel: {
        name: "DeleteLabel",
        I: YjE,
        O: XjE,
        kind: Se.Unary
      },
      listLabels: {
        name: "ListLabels",
        I: QjE,
        O: ZjE,
        kind: Se.Unary
      },
      getLabelByName: {
        name: "GetLabelByName",
        I: JjE,
        O: e$E,
        kind: Se.Unary
      },
      addLabelToChange: {
        name: "AddLabelToChange",
        I: t$E,
        O: n$E,
        kind: Se.Unary
      },
      removeLabelFromChange: {
        name: "RemoveLabelFromChange",
        I: i$E,
        O: r$E,
        kind: Se.Unary
      },
      checkChangeCreationAccess: {
        name: "CheckChangeCreationAccess",
        I: EAg,
        O: IAg,
        kind: Se.Unary
      },
      watchChangeSyncEvents: {
        name: "WatchChangeSyncEvents",
        I: s$E,
        O: o$E,
        kind: Se.ServerStreaming
      },
      getChangeSyncSnapshot: {
        name: "GetChangeSyncSnapshot",
        I: k$E,
        O: x1b,
        kind: Se.Unary
      },
      watchChangeSyncEventsV2: {
        name: "WatchChangeSyncEventsV2",
        I: h$E,
        O: b$E,
        kind: Se.ServerStreaming
      },
      updateWatchChangeSyncSubscriptions: {
        name: "UpdateWatchChangeSyncSubscriptions",
        I: y$E,
        O: S$E,
        kind: Se.Unary
      },
      fastForwardBranch: {
        name: "FastForwardBranch",
        I: LEg,
        O: OEg,
        kind: Se.Unary
      },
      listRepoExternalCollaborators: {
        name: "ListRepoExternalCollaborators",
        I: y4E,
        O: S4E,
        kind: Se.Unary
      },
      setRepoExternalCollaboratorAccess: {
        name: "SetRepoExternalCollaboratorAccess",
        I: k4E,
        O: w4E,
        kind: Se.Unary
      },
      previewAppUserConfirmation: {
        name: "PreviewAppUserConfirmation",
        I: pjE,
        O: fjE,
        kind: Se.Unary
      },
      listAppUserConfirmationInstallations: {
        name: "ListAppUserConfirmationInstallations",
        I: gjE,
        O: _jE,
        kind: Se.Unary
      },
      confirmAppUserConfirmation: {
        name: "ConfirmAppUserConfirmation",
        I: bjE,
        O: yjE,
        kind: Se.Unary
      },
      githubOutageDrillProbe: {
        name: "GithubOutageDrillProbe",
        I: C$E,
        O: T$E,
        kind: Se.Unary
      }
    }
  };