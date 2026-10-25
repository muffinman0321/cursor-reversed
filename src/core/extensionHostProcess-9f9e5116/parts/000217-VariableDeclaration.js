var pot = t.makeMessageType("origin.v1.GithubOutageDrillProbeRequest", []),
  _ot = t.makeMessageType("origin.v1.GithubOutageDrillProbeResponse", () => [{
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
  Tot = {
    typeName: "origin.v1.OriginService",
    methods: {
      listHostedRepos: {
        name: "ListHostedRepos",
        I: yKa,
        O: dme,
        kind: c.Unary
      },
      createRepo: {
        name: "CreateRepo",
        I: ume,
        O: F0,
        kind: c.Unary
      },
      createRepoAndEnsureUserNamespace: {
        name: "CreateRepoAndEnsureUserNamespace",
        I: ume,
        O: F0,
        kind: c.Unary
      },
      publishAgentTempRepo: {
        name: "PublishAgentTempRepo",
        I: IKa,
        O: AKa,
        kind: c.Unary
      },
      createMirroredRepo: {
        name: "CreateMirroredRepo",
        I: NKa,
        O: F0,
        kind: c.Unary
      },
      filterMirrorableGithubRepos: {
        name: "FilterMirrorableGithubRepos",
        I: MKa,
        O: OKa,
        kind: c.Unary
      },
      deleteRepo: {
        name: "DeleteRepo",
        I: ZKa,
        O: e$a,
        kind: c.Unary
      },
      deleteMirroredRepo: {
        name: "DeleteMirroredRepo",
        I: n$a,
        O: a$a,
        kind: c.Unary
      },
      getRepo: {
        name: "GetRepo",
        I: _me,
        O: f$a,
        kind: c.Unary
      },
      getRepoWithMirrorInfo: {
        name: "GetRepoWithMirrorInfo",
        I: _me,
        O: H0,
        kind: c.Unary
      },
      getRepoByGithubMirror: {
        name: "GetRepoByGithubMirror",
        I: E$a,
        O: H0,
        kind: c.Unary
      },
      recordCloneKitUsage: {
        name: "RecordCloneKitUsage",
        I: S$a,
        O: y$a,
        kind: c.Unary
      },
      updateRepoMergeSettings: {
        name: "UpdateRepoMergeSettings",
        I: t$a,
        O: r$a,
        kind: c.Unary
      },
      updateRepoBranchDeletionSetting: {
        name: "UpdateRepoBranchDeletionSetting",
        I: s$a,
        O: o$a,
        kind: c.Unary
      },
      listRepoCloneKits: {
        name: "ListRepoCloneKits",
        I: i$a,
        O: l$a,
        kind: c.Unary
      },
      updateRepoVisibility: {
        name: "UpdateRepoVisibility",
        I: c$a,
        O: d$a,
        kind: c.Unary
      },
      updateRepoDefaultBranch: {
        name: "UpdateRepoDefaultBranch",
        I: u$a,
        O: p$a,
        kind: c.Unary
      },
      detachRepoMirror: {
        name: "DetachRepoMirror",
        I: PKa,
        O: bKa,
        kind: c.Unary
      },
      reattachRepoMirror: {
        name: "ReattachRepoMirror",
        I: DKa,
        O: wKa,
        kind: c.Unary
      },
      transitionRepoMirrorStatus: {
        name: "TransitionRepoMirrorStatus",
        I: HKa,
        O: VKa,
        kind: c.Unary
      },
      forceRepoMirrorCutover: {
        name: "ForceRepoMirrorCutover",
        I: WKa,
        O: KKa,
        kind: c.Unary
      },
      syncMirror: {
        name: "SyncMirror",
        I: $Ka,
        O: zKa,
        kind: c.Unary
      },
      createRepoMirrorDeployKey: {
        name: "CreateRepoMirrorDeployKey",
        I: LKa,
        O: GKa,
        kind: c.Unary
      },
      getRepoMirrorDeployKey: {
        name: "GetRepoMirrorDeployKey",
        I: xKa,
        O: BKa,
        kind: c.Unary
      },
      deleteRepoMirrorDeployKey: {
        name: "DeleteRepoMirrorDeployKey",
        I: FKa,
        O: qKa,
        kind: c.Unary
      },
      getMirrorTransitionJob: {
        name: "GetMirrorTransitionJob",
        I: XKa,
        O: JKa,
        kind: c.Unary
      },
      getActiveMirrorTransitionJob: {
        name: "GetActiveMirrorTransitionJob",
        I: YKa,
        O: jKa,
        kind: c.Unary
      },
      getRepoNamespace: {
        name: "GetRepoNamespace",
        I: D$a,
        O: U$a,
        kind: c.Unary
      },
      doesNamespaceExistForTeam: {
        name: "DoesNamespaceExistForTeam",
        I: w$a,
        O: L$a,
        kind: c.Unary
      },
      getAuthorizedNamespaces: {
        name: "GetAuthorizedNamespaces",
        I: G$a,
        O: x$a,
        kind: c.Unary
      },
      createOriginNamespace: {
        name: "CreateOriginNamespace",
        I: C$a,
        O: I$a,
        kind: c.Unary
      },
      setupTeamNamespace: {
        name: "SetupTeamNamespace",
        I: A$a,
        O: N$a,
        kind: c.Unary
      },
      setupUserNamespace: {
        name: "SetupUserNamespace",
        I: M$a,
        O: b$a,
        kind: c.Unary
      },
      suggestOriginNamespace: {
        name: "SuggestOriginNamespace",
        I: O$a,
        O: P$a,
        kind: c.Unary
      },
      listRepoAssignablePolicies: {
        name: "ListRepoAssignablePolicies",
        I: K$a,
        O: $$a,
        kind: c.Unary
      },
      getRepoTeamAccess: {
        name: "GetRepoTeamAccess",
        I: z$a,
        O: Y$a,
        kind: c.Unary
      },
      listRepoGrants: {
        name: "ListRepoGrants",
        I: X$a,
        O: J$a,
        kind: c.Unary
      },
      setRepoTeamAccess: {
        name: "SetRepoTeamAccess",
        I: Q$a,
        O: Z$a,
        kind: c.Unary
      },
      setRepoUserAccess: {
        name: "SetRepoUserAccess",
        I: eza,
        O: nza,
        kind: c.Unary
      },
      createRepoShareInvite: {
        name: "CreateRepoShareInvite",
        I: fza,
        O: Eza,
        kind: c.Unary
      },
      createRepoShareBatchInvites: {
        name: "CreateRepoShareBatchInvites",
        I: Rza,
        O: Cza,
        kind: c.Unary
      },
      updateRepoShareInvite: {
        name: "UpdateRepoShareInvite",
        I: Iza,
        O: Aza,
        kind: c.Unary
      },
      revokeRepoShareInvite: {
        name: "RevokeRepoShareInvite",
        I: Nza,
        O: Mza,
        kind: c.Unary
      },
      listRepoShareInvites: {
        name: "ListRepoShareInvites",
        I: Oza,
        O: Pza,
        kind: c.Unary
      },
      getShareInviteByToken: {
        name: "GetShareInviteByToken",
        I: Dza,
        O: Uza,
        kind: c.Unary
      },
      declineShareInvite: {
        name: "DeclineShareInvite",
        I: wza,
        O: Lza,
        kind: c.Unary
      },
      acceptShareInvite: {
        name: "AcceptShareInvite",
        I: Gza,
        O: xza,
        kind: c.Unary
      },
      listMyShareInvites: {
        name: "ListMyShareInvites",
        I: Fza,
        O: qza,
        kind: c.Unary
      },
      listMyExternalRepositories: {
        name: "ListMyExternalRepositories",
        I: Vza,
        O: Wza,
        kind: c.Unary
      },
      leaveMyExternalRepository: {
        name: "LeaveMyExternalRepository",
        I: Xza,
        O: Jza,
        kind: c.Unary
      },
      setRepoGroupAccess: {
        name: "SetRepoGroupAccess",
        I: aza,
        O: tza,
        kind: c.Unary
      },
      hasOriginPermission: {
        name: "HasOriginPermission",
        I: V$a,
        O: W$a,
        kind: c.Unary
      },
      getNamespaceTeamAccess: {
        name: "GetNamespaceTeamAccess",
        I: rza,
        O: sza,
        kind: c.Unary
      },
      setNamespaceTeamAccess: {
        name: "SetNamespaceTeamAccess",
        I: oza,
        O: iza,
        kind: c.Unary
      },
      listNamespaceGrants: {
        name: "ListNamespaceGrants",
        I: mza,
        O: cza,
        kind: c.Unary
      },
      setNamespaceUserAccess: {
        name: "SetNamespaceUserAccess",
        I: dza,
        O: uza,
        kind: c.Unary
      },
      setNamespaceGroupAccess: {
        name: "SetNamespaceGroupAccess",
        I: pza,
        O: _za,
        kind: c.Unary
      },
      listNamespaceAssignablePolicies: {
        name: "ListNamespaceAssignablePolicies",
        I: vza,
        O: hza,
        kind: c.Unary
      },
      listGroupGrantsInNamespace: {
        name: "ListGroupGrantsInNamespace",
        I: Tza,
        O: kza,
        kind: c.Unary
      },
      getNamespaceSshCertificateAuthorities: {
        name: "GetNamespaceSshCertificateAuthorities",
        I: Qza,
        O: Zza,
        kind: c.Unary
      },
      addNamespaceSshCertificateAuthority: {
        name: "AddNamespaceSshCertificateAuthority",
        I: eYa,
        O: nYa,
        kind: c.Unary
      },
      removeNamespaceSshCertificateAuthority: {
        name: "RemoveNamespaceSshCertificateAuthority",
        I: aYa,
        O: tYa,
        kind: c.Unary
      },
      setNamespaceSshRequireCertificates: {
        name: "SetNamespaceSshRequireCertificates",
        I: rYa,
        O: sYa,
        kind: c.Unary
      },
      getNamespaceInboundIpAllowlist: {
        name: "GetNamespaceInboundIpAllowlist",
        I: oYa,
        O: iYa,
        kind: c.Unary
      },
      addNamespaceInboundIpAllowlistEntry: {
        name: "AddNamespaceInboundIpAllowlistEntry",
        I: lYa,
        O: mYa,
        kind: c.Unary
      },
      updateNamespaceInboundIpAllowlistEntry: {
        name: "UpdateNamespaceInboundIpAllowlistEntry",
        I: cYa,
        O: dYa,
        kind: c.Unary
      },
      deleteNamespaceInboundIpAllowlistEntry: {
        name: "DeleteNamespaceInboundIpAllowlistEntry",
        I: uYa,
        O: pYa,
        kind: c.Unary
      },
      setNamespaceInboundIpAllowlistEnabled: {
        name: "SetNamespaceInboundIpAllowlistEnabled",
        I: _Ya,
        O: TYa,
        kind: c.Unary
      },
      addSshPublicKey: {
        name: "AddSshPublicKey",
        I: gYa,
        O: kYa,
        kind: c.Unary
      },
      listSshPublicKeys: {
        name: "ListSshPublicKeys",
        I: vYa,
        O: hYa,
        kind: c.Unary
      },
      deleteSshPublicKey: {
        name: "DeleteSshPublicKey",
        I: fYa,
        O: EYa,
        kind: c.Unary
      },
      getCliFeatureFlags: {
        name: "GetCliFeatureFlags",
        I: RYa,
        O: SYa,
        kind: c.Unary
      },
      upsertOriginUserSlackNotification: {
        name: "UpsertOriginUserSlackNotification",
        I: yYa,
        O: CYa,
        kind: c.Unary
      },
      deleteOriginUserSlackNotification: {
        name: "DeleteOriginUserSlackNotification",
        I: IYa,
        O: AYa,
        kind: c.Unary
      },
      getOriginUserSlackNotification: {
        name: "GetOriginUserSlackNotification",
        I: NYa,
        O: MYa,
        kind: c.Unary
      },
      getOriginCommitEmailVerification: {
        name: "GetOriginCommitEmailVerification",
        I: bYa,
        O: DYa,
        kind: c.Unary
      },
      startOriginCommitEmailVerification: {
        name: "StartOriginCommitEmailVerification",
        I: UYa,
        O: wYa,
        kind: c.Unary
      },
      createOriginUserSlackReviewReminder: {
        name: "CreateOriginUserSlackReviewReminder",
        I: LYa,
        O: GYa,
        kind: c.Unary
      },
      updateOriginUserSlackReviewReminder: {
        name: "UpdateOriginUserSlackReviewReminder",
        I: xYa,
        O: BYa,
        kind: c.Unary
      },
      listOriginUserSlackReviewReminders: {
        name: "ListOriginUserSlackReviewReminders",
        I: FYa,
        O: qYa,
        kind: c.Unary
      },
      getOriginUserSlackReviewReminder: {
        name: "GetOriginUserSlackReviewReminder",
        I: HYa,
        O: VYa,
        kind: c.Unary
      },
      disableOriginUserSlackReviewReminder: {
        name: "DisableOriginUserSlackReviewReminder",
        I: WYa,
        O: KYa,
        kind: c.Unary
      },
      subscribeOriginSlackChannel: {
        name: "SubscribeOriginSlackChannel",
        I: YYa,
        O: XYa,
        kind: c.Unary
      },
      unsubscribeOriginSlackChannel: {
        name: "UnsubscribeOriginSlackChannel",
        I: JYa,
        O: QYa,
        kind: c.Unary
      },
      listOriginSlackChannelSubscriptions: {
        name: "ListOriginSlackChannelSubscriptions",
        I: ZYa,
        O: eja,
        kind: c.Unary
      },
      getCommit: {
        name: "GetCommit",
        I: vXa,
        O: lja,
        kind: c.Unary
      },
      getBlob: {
        name: "GetBlob",
        I: hXa,
        O: mja,
        kind: c.Unary
      },
      getTag: {
        name: "GetTag",
        I: fXa,
        O: cja,
        kind: c.Unary
      },
      getTree: {
        name: "GetTree",
        I: EXa,
        O: dja,
        kind: c.Unary
      },
      resolveRepoPath: {
        name: "ResolveRepoPath",
        I: sXa,
        O: Ija,
        kind: c.Unary
      },
      getRepoContent: {
        name: "GetRepoContent",
        I: oXa,
        O: Ime,
        kind: c.Unary
      },
      mintRawRepoFileLink: {
        name: "MintRawRepoFileLink",
        I: iXa,
        O: lXa,
        kind: c.Unary
      },
      getRepoTarball: {
        name: "GetRepoTarball",
        I: mXa,
        O: cXa,
        kind: c.Unary
      },
      getRepoContentAtSha: {
        name: "GetRepoContentAtSha",
        I: dXa,
        O: Ime,
        kind: c.Unary
      },
      getRepoContentDetailsAtSha: {
        name: "GetRepoContentDetailsAtSha",
        I: uXa,
        O: Oja,
        kind: c.Unary
      },
      batchGetRepoContentAtSha: {
        name: "BatchGetRepoContentAtSha",
        I: pXa,
        O: Nja,
        kind: c.Unary
      },
      resolveCodeIntelligenceSymbolAtPosition: {
        name: "ResolveCodeIntelligenceSymbolAtPosition",
        I: eJa,
        O: nJa,
        kind: c.Unary
      },
      findCodeIntelligenceReferencesAtPosition: {
        name: "FindCodeIntelligenceReferencesAtPosition",
        I: aJa,
        O: oJa,
        kind: c.ServerStreaming
      },
      getRepoCodeowners: {
        name: "GetRepoCodeowners",
        I: _Xa,
        O: TXa,
        kind: c.Unary
      },
      getGithubRepoCodeowners: {
        name: "GetGithubRepoCodeowners",
        I: gXa,
        O: kXa,
        kind: c.Unary
      },
      getFileHistory: {
        name: "GetFileHistory",
        I: SXa,
        O: Pja,
        kind: c.Unary
      },
      getFileHistoryPage: {
        name: "GetFileHistoryPage",
        I: yXa,
        O: CXa,
        kind: c.Unary
      },
      getFileHistoryPageWithDiffStats: {
        name: "GetFileHistoryPageWithDiffStats",
        I: IXa,
        O: Dja,
        kind: c.Unary
      },
      getFuzzyPaths: {
        name: "GetFuzzyPaths",
        I: MXa,
        O: xja,
        kind: c.Unary
      },
      listRepoPaths: {
        name: "ListRepoPaths",
        I: OXa,
        O: Bja,
        kind: c.Unary
      },
      grepRepo: {
        name: "GrepRepo",
        I: PXa,
        O: Vja,
        kind: c.ServerStreaming
      },
      getPullRequestDiff: {
        name: "GetPullRequestDiff",
        I: bXa,
        O: Kja,
        kind: c.ServerStreaming
      },
      getCommitDiff: {
        name: "GetCommitDiff",
        I: DXa,
        O: zja,
        kind: c.ServerStreaming
      },
      getCommitDiff2: {
        name: "GetCommitDiff2",
        I: UXa,
        O: Xja,
        kind: c.ServerStreaming
      },
      getCommitChangedPaths: {
        name: "GetCommitChangedPaths",
        I: wXa,
        O: Jja,
        kind: c.Unary
      },
      getCommitDiffStats: {
        name: "GetCommitDiffStats",
        I: LXa,
        O: Qja,
        kind: c.Unary
      },
      getBlame: {
        name: "GetBlame",
        I: AXa,
        O: wja,
        kind: c.ServerStreaming
      },
      getTreeBlame: {
        name: "GetTreeBlame",
        I: NXa,
        O: Gja,
        kind: c.Unary
      },
      listRefs: {
        name: "ListRefs",
        I: GXa,
        O: eXa,
        kind: c.Unary
      },
      searchRefs: {
        name: "SearchRefs",
        I: xXa,
        O: nXa,
        kind: c.Unary
      },
      lookupCommits: {
        name: "LookupCommits",
        I: BXa,
        O: gja,
        kind: c.Unary
      },
      getCommitActivity: {
        name: "GetCommitActivity",
        I: FXa,
        O: qXa,
        kind: c.Unary
      },
      compareCommits: {
        name: "CompareCommits",
        I: WXa,
        O: Eja,
        kind: c.Unary
      },
      listCommitsInRange: {
        name: "ListCommitsInRange",
        I: KXa,
        O: fja,
        kind: c.Unary
      },
      listCommits: {
        name: "ListCommits",
        I: RXa,
        O: Tja,
        kind: c.Unary
      },
      canMerge: {
        name: "CanMerge",
        I: VXa,
        O: Rja,
        kind: c.Unary
      },
      createCommitFromFiles: {
        name: "CreateCommitFromFiles",
        I: $Xa,
        O: zXa,
        kind: c.Unary
      },
      getCollectedPullRequestDiff: {
        name: "GetCollectedPullRequestDiff",
        I: jXa,
        O: XXa,
        kind: c.Unary
      },
      getDiffListing: {
        name: "GetDiffListing",
        I: dJa,
        O: Hg,
        kind: c.Unary
      },
      streamDiffFiles: {
        name: "StreamDiffFiles",
        I: uJa,
        O: Hg,
        kind: c.ServerStreaming
      },
      getDiffFile: {
        name: "GetDiffFile",
        I: _Ja,
        O: Hg,
        kind: c.Unary
      },
      getDiffEngineInfo: {
        name: "GetDiffEngineInfo",
        I: gJa,
        O: Hg,
        kind: c.Unary
      },
      portAnchors: {
        name: "PortAnchors",
        I: kJa,
        O: Hg,
        kind: c.Unary
      },
      createChange: {
        name: "CreateChange",
        I: DJa,
        O: UJa,
        kind: c.Unary
      },
      importGithubPullRequest: {
        name: "ImportGithubPullRequest",
        I: Het,
        O: Vet,
        kind: c.Unary
      },
      updateChange: {
        name: "UpdateChange",
        I: GJa,
        O: xJa,
        kind: c.Unary
      },
      updateChangeBranch: {
        name: "UpdateChangeBranch",
        I: BJa,
        O: FJa,
        kind: c.Unary
      },
      getMergeConflictResolution: {
        name: "GetMergeConflictResolution",
        I: int,
        O: lnt,
        kind: c.Unary
      },
      applyMergeConflictResolution: {
        name: "ApplyMergeConflictResolution",
        I: mnt,
        O: cnt,
        kind: c.Unary
      },
      undoMergeConflictResolution: {
        name: "UndoMergeConflictResolution",
        I: dnt,
        O: unt,
        kind: c.Unary
      },
      deleteChangeHeadBranch: {
        name: "DeleteChangeHeadBranch",
        I: qJa,
        O: HJa,
        kind: c.Unary
      },
      restorePullRequestBranch: {
        name: "RestorePullRequestBranch",
        I: VJa,
        O: WJa,
        kind: c.Unary
      },
      retargetChange: {
        name: "RetargetChange",
        I: KJa,
        O: $Ja,
        kind: c.Unary
      },
      foldChange: {
        name: "FoldChange",
        I: zJa,
        O: YJa,
        kind: c.Unary
      },
      landChangeTreePath: {
        name: "LandChangeTreePath",
        I: jJa,
        O: XJa,
        kind: c.Unary
      },
      splitChangeIntoStack: {
        name: "SplitChangeIntoStack",
        I: JJa,
        O: ZJa,
        kind: c.Unary
      },
      updateChangeMetadata: {
        name: "UpdateChangeMetadata",
        I: eQa,
        O: nQa,
        kind: c.Unary
      },
      updateChangeStatus: {
        name: "UpdateChangeStatus",
        I: aQa,
        O: rQa,
        kind: c.Unary
      },
      createReview: {
        name: "CreateReview",
        I: dQa,
        O: uQa,
        kind: c.Unary
      },
      updateReview: {
        name: "UpdateReview",
        I: pQa,
        O: _Qa,
        kind: c.Unary
      },
      dismissReview: {
        name: "DismissReview",
        I: TQa,
        O: gQa,
        kind: c.Unary
      },
      listReviews: {
        name: "ListReviews",
        I: kQa,
        O: vQa,
        kind: c.Unary
      },
      listChangeTimelineEvents: {
        name: "ListChangeTimelineEvents",
        I: hQa,
        O: fQa,
        kind: c.Unary
      },
      startReview: {
        name: "StartReview",
        I: ret,
        O: set,
        kind: c.Unary
      },
      submitReview: {
        name: "SubmitReview",
        I: oet,
        O: iet,
        kind: c.Unary
      },
      discardPendingReview: {
        name: "DiscardPendingReview",
        I: met,
        O: cet,
        kind: c.Unary
      },
      getPendingReview: {
        name: "GetPendingReview",
        I: det,
        O: uet,
        kind: c.Unary
      },
      requestReview: {
        name: "RequestReview",
        I: NQa,
        O: MQa,
        kind: c.Unary
      },
      applyReviewRequestChanges: {
        name: "ApplyReviewRequestChanges",
        I: OQa,
        O: PQa,
        kind: c.Unary
      },
      requestReviews: {
        name: "RequestReviews",
        I: bQa,
        O: DQa,
        kind: c.Unary
      },
      closeReviewRequest: {
        name: "CloseReviewRequest",
        I: UQa,
        O: wQa,
        kind: c.Unary
      },
      listReviewRequestEvents: {
        name: "ListReviewRequestEvents",
        I: IQa,
        O: AQa,
        kind: c.Unary
      },
      addAssignee: {
        name: "AddAssignee",
        I: LQa,
        O: GQa,
        kind: c.Unary
      },
      removeAssignee: {
        name: "RemoveAssignee",
        I: xQa,
        O: BQa,
        kind: c.Unary
      },
      listOriginRepoReviewerCandidates: {
        name: "ListOriginRepoReviewerCandidates",
        I: FQa,
        O: xme,
        kind: c.Unary
      },
      createComment: {
        name: "CreateComment",
        I: EQa,
        O: RQa,
        kind: c.Unary
      },
      listComments: {
        name: "ListComments",
        I: SQa,
        O: yQa,
        kind: c.Unary
      },
      createCommentThread: {
        name: "CreateCommentThread",
        I: _nt,
        O: Tnt,
        kind: c.Unary
      },
      createOwnershipExemption: {
        name: "CreateOwnershipExemption",
        I: Tet,
        O: get,
        kind: c.Unary
      },
      submitPullRequestGateReport: {
        name: "SubmitPullRequestGateReport",
        I: het,
        O: yet,
        kind: c.Unary
      },
      listPullRequestGateReports: {
        name: "ListPullRequestGateReports",
        I: Iet,
        O: Aet,
        kind: c.Unary
      },
      uploadPullRequestGateTranscript: {
        name: "UploadPullRequestGateTranscript",
        I: fet,
        O: Eet,
        kind: c.Unary
      },
      listPersonalGates: {
        name: "ListPersonalGates",
        I: Met,
        O: Oet,
        kind: c.Unary
      },
      setPersonalGate: {
        name: "SetPersonalGate",
        I: Pet,
        O: bet,
        kind: c.Unary
      },
      removePersonalGate: {
        name: "RemovePersonalGate",
        I: Det,
        O: Uet,
        kind: c.Unary
      },
      recordAgenticOwnersRiskRating: {
        name: "RecordAgenticOwnersRiskRating",
        I: wet,
        O: Let,
        kind: c.Unary
      },
      listCommentThreads: {
        name: "ListCommentThreads",
        I: gnt,
        O: knt,
        kind: c.Unary
      },
      addCommentToThread: {
        name: "AddCommentToThread",
        I: vnt,
        O: hnt,
        kind: c.Unary
      },
      resolveCommentThread: {
        name: "ResolveCommentThread",
        I: fnt,
        O: Ent,
        kind: c.Unary
      },
      reopenCommentThread: {
        name: "ReopenCommentThread",
        I: Rnt,
        O: Snt,
        kind: c.Unary
      },
      updateComment: {
        name: "UpdateComment",
        I: ynt,
        O: Cnt,
        kind: c.Unary
      },
      deleteComment: {
        name: "DeleteComment",
        I: Int,
        O: Ant,
        kind: c.Unary
      },
      setCommentReaction: {
        name: "SetCommentReaction",
        I: Nnt,
        O: Mnt,
        kind: c.Unary
      },
      listCommentReactions: {
        name: "ListCommentReactions",
        I: Ont,
        O: Pnt,
        kind: c.Unary
      },
      markFileAsViewed: {
        name: "MarkFileAsViewed",
        I: bnt,
        O: Dnt,
        kind: c.Unary
      },
      unmarkFileAsViewed: {
        name: "UnmarkFileAsViewed",
        I: Unt,
        O: wnt,
        kind: c.Unary
      },
      markDirectoryAsViewed: {
        name: "MarkDirectoryAsViewed",
        I: Lnt,
        O: Gnt,
        kind: c.Unary
      },
      markAllFilesAsViewed: {
        name: "MarkAllFilesAsViewed",
        I: xnt,
        O: Bnt,
        kind: c.Unary
      },
      unmarkAllFilesAsViewed: {
        name: "UnmarkAllFilesAsViewed",
        I: Fnt,
        O: qnt,
        kind: c.Unary
      },
      listFileViewedStates: {
        name: "ListFileViewedStates",
        I: Hnt,
        O: Vnt,
        kind: c.Unary
      },
      markPullRequestAsViewed: {
        name: "MarkPullRequestAsViewed",
        I: $nt,
        O: znt,
        kind: c.Unary
      },
      getGeneratedCodeTour: {
        name: "GetGeneratedCodeTour",
        I: jnt,
        O: Xnt,
        kind: c.Unary
      },
      upsertGeneratedCodeTour: {
        name: "UpsertGeneratedCodeTour",
        I: Jnt,
        O: Qnt,
        kind: c.Unary
      },
      enableChangeMergeWhenReady: {
        name: "EnableChangeMergeWhenReady",
        I: Znt,
        O: eat,
        kind: c.Unary
      },
      getChangeMergeWhenReady: {
        name: "GetChangeMergeWhenReady",
        I: nat,
        O: aat,
        kind: c.Unary
      },
      disableChangeMergeWhenReady: {
        name: "DisableChangeMergeWhenReady",
        I: tat,
        O: rat,
        kind: c.Unary
      },
      enqueueForMerge: {
        name: "EnqueueForMerge",
        I: att,
        O: ttt,
        kind: c.Unary
      },
      cancelMergeQueueEntry: {
        name: "CancelMergeQueueEntry",
        I: rtt,
        O: stt,
        kind: c.Unary
      },
      getMergeQueueStatus: {
        name: "GetMergeQueueStatus",
        I: ott,
        O: itt,
        kind: c.Unary
      },
      getMergeQueue: {
        name: "GetMergeQueue",
        I: ltt,
        O: mtt,
        kind: c.Unary
      },
      getMergeQueueConfig: {
        name: "GetMergeQueueConfig",
        I: ctt,
        O: dtt,
        kind: c.Unary
      },
      enableMergeQueue: {
        name: "EnableMergeQueue",
        I: ptt,
        O: _tt,
        kind: c.Unary
      },
      disableMergeQueue: {
        name: "DisableMergeQueue",
        I: Ttt,
        O: gtt,
        kind: c.Unary
      },
      updateMergeQueueConfig: {
        name: "UpdateMergeQueueConfig",
        I: ktt,
        O: vtt,
        kind: c.Unary
      },
      getChange: {
        name: "GetChange",
        I: qQa,
        O: KQa,
        kind: c.Unary
      },
      getChangeCodeownersApplication: {
        name: "GetChangeCodeownersApplication",
        I: $Qa,
        O: tZa,
        kind: c.Unary
      },
      getProjectedLatestVersions: {
        name: "GetProjectedLatestVersions",
        I: lZa,
        O: cZa,
        kind: c.Unary
      },
      getChangeStackPageData: {
        name: "GetChangeStackPageData",
        I: Ctt,
        O: Itt,
        kind: c.Unary
      },
      getChangeStack: {
        name: "GetChangeStack",
        I: sZa,
        O: iZa,
        kind: c.Unary
      },
      listChangeCommits: {
        name: "ListChangeCommits",
        I: dZa,
        O: uZa,
        kind: c.Unary
      },
      listChanges: {
        name: "ListChanges",
        I: _Za,
        O: RZa,
        kind: c.Unary
      },
      listChangesByHeadRef: {
        name: "ListChangesByHeadRef",
        I: TZa,
        O: gZa,
        kind: c.Unary
      },
      getCommitReferences: {
        name: "GetCommitReferences",
        I: kZa,
        O: hZa,
        kind: c.Unary
      },
      batchGetChanges: {
        name: "BatchGetChanges",
        I: fZa,
        O: EZa,
        kind: c.Unary
      },
      searchChanges: {
        name: "SearchChanges",
        I: IZa,
        O: AZa,
        kind: c.Unary
      },
      getSectionOfChanges: {
        name: "GetSectionOfChanges",
        I: SZa,
        O: yZa,
        kind: c.Unary
      },
      countSectionsOfChanges: {
        name: "CountSectionsOfChanges",
        I: NZa,
        O: MZa,
        kind: c.Unary
      },
      getCiState: {
        name: "GetCiState",
        I: mat,
        O: cat,
        kind: c.Unary
      },
      batchGetCommitCheckRollups: {
        name: "BatchGetCommitCheckRollups",
        I: dat,
        O: pat,
        kind: c.Unary
      },
      getCheckRun: {
        name: "GetCheckRun",
        I: _at,
        O: Tat,
        kind: c.Unary
      },
      listRepoCheckSources: {
        name: "ListRepoCheckSources",
        I: gat,
        O: hat,
        kind: c.Unary
      },
      getOriginCiJobLog: {
        name: "GetOriginCiJobLog",
        I: Xat,
        O: Jat,
        kind: c.Unary
      },
      getOriginCiRun: {
        name: "GetOriginCiRun",
        I: Qat,
        O: ett,
        kind: c.Unary
      },
      postCheckRun: {
        name: "PostCheckRun",
        I: Sat,
        O: Iat,
        kind: c.Unary
      },
      createCheckRunAnnotations: {
        name: "CreateCheckRunAnnotations",
        I: Mat,
        O: Oat,
        kind: c.Unary
      },
      listCheckRunAnnotations: {
        name: "ListCheckRunAnnotations",
        I: Pat,
        O: bat,
        kind: c.Unary
      },
      rerequestCheckRun: {
        name: "RerequestCheckRun",
        I: Dat,
        O: Uat,
        kind: c.Unary
      },
      getChangesetMergeability: {
        name: "GetChangesetMergeability",
        I: wat,
        O: dG,
        kind: c.Unary
      },
      getReviewRequirements: {
        name: "GetReviewRequirements",
        I: Ntt,
        O: Mtt,
        kind: c.Unary
      },
      mergeStack: {
        name: "MergeStack",
        I: Hat,
        O: Vat,
        kind: c.Unary
      },
      revertPullRequest: {
        name: "RevertPullRequest",
        I: wJa,
        O: LJa,
        kind: c.Unary
      },
      restackStack: {
        name: "RestackStack",
        I: Wat,
        O: $at,
        kind: c.Unary
      },
      getApp: {
        name: "GetApp",
        I: Wtt,
        O: Ktt,
        kind: c.Unary
      },
      createApp: {
        name: "CreateApp",
        I: Htt,
        O: Vtt,
        kind: c.Unary
      },
      addAppSigningKey: {
        name: "AddAppSigningKey",
        I: $tt,
        O: ztt,
        kind: c.Unary
      },
      revokeAppSigningKey: {
        name: "RevokeAppSigningKey",
        I: Ytt,
        O: jtt,
        kind: c.Unary
      },
      getAppMetadata: {
        name: "GetAppMetadata",
        I: wrt,
        O: Lrt,
        kind: c.Unary
      },
      listNamespaceApps: {
        name: "ListNamespaceApps",
        I: Xtt,
        O: Jtt,
        kind: c.Unary
      },
      listPublicApps: {
        name: "ListPublicApps",
        I: Ztt,
        O: ert,
        kind: c.Unary
      },
      createInstallation: {
        name: "CreateInstallation",
        I: nrt,
        O: art,
        kind: c.Unary
      },
      getInstallation: {
        name: "GetInstallation",
        I: trt,
        O: rrt,
        kind: c.Unary
      },
      listNamespaceInstallations: {
        name: "ListNamespaceInstallations",
        I: srt,
        O: ort,
        kind: c.Unary
      },
      listRepoInstallations: {
        name: "ListRepoInstallations",
        I: qrt,
        O: Hrt,
        kind: c.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: irt,
        O: Ert,
        kind: c.Unary
      },
      setAppWebhookDeliveryEnabled: {
        name: "SetAppWebhookDeliveryEnabled",
        I: prt,
        O: _rt,
        kind: c.Unary
      },
      sendAppWebhookTestDelivery: {
        name: "SendAppWebhookTestDelivery",
        I: Trt,
        O: grt,
        kind: c.Unary
      },
      submitAppForMarketplaceReview: {
        name: "SubmitAppForMarketplaceReview",
        I: krt,
        O: vrt,
        kind: c.Unary
      },
      checkMarketplaceListingSlug: {
        name: "CheckMarketplaceListingSlug",
        I: hrt,
        O: frt,
        kind: c.Unary
      },
      setAppVisibility: {
        name: "SetAppVisibility",
        I: Rrt,
        O: Srt,
        kind: c.Unary
      },
      deleteApp: {
        name: "DeleteApp",
        I: Irt,
        O: Art,
        kind: c.Unary
      },
      setAppIcon: {
        name: "SetAppIcon",
        I: yrt,
        O: Crt,
        kind: c.Unary
      },
      deleteInstallation: {
        name: "DeleteInstallation",
        I: Nrt,
        O: Mrt,
        kind: c.Unary
      },
      suspendInstallation: {
        name: "SuspendInstallation",
        I: Grt,
        O: xrt,
        kind: c.Unary
      },
      unsuspendInstallation: {
        name: "UnsuspendInstallation",
        I: Brt,
        O: Frt,
        kind: c.Unary
      },
      listReposForAppInstall: {
        name: "ListReposForAppInstall",
        I: CKa,
        O: dme,
        kind: c.Unary
      },
      previewAppInstallation: {
        name: "PreviewAppInstallation",
        I: Prt,
        O: brt,
        kind: c.Unary
      },
      requestAppInstall: {
        name: "RequestAppInstall",
        I: Vrt,
        O: Wrt,
        kind: c.Unary
      },
      getMyAppInstallRequest: {
        name: "GetMyAppInstallRequest",
        I: Krt,
        O: $rt,
        kind: c.Unary
      },
      cancelMyAppInstallRequest: {
        name: "CancelMyAppInstallRequest",
        I: zrt,
        O: Yrt,
        kind: c.Unary
      },
      listAppInstallRequests: {
        name: "ListAppInstallRequests",
        I: Qrt,
        O: Zrt,
        kind: c.Unary
      },
      denyAppInstallRequests: {
        name: "DenyAppInstallRequests",
        I: est,
        O: nst,
        kind: c.Unary
      },
      getAtlasNode: {
        name: "GetAtlasNode",
        I: cst,
        O: ust,
        kind: c.Unary
      },
      listAtlasNodePaths: {
        name: "ListAtlasNodePaths",
        I: hst,
        O: Est,
        kind: c.Unary
      },
      getAtlasRepoStatus: {
        name: "GetAtlasRepoStatus",
        I: _st,
        O: pce,
        kind: c.Unary
      },
      setAtlasRepoConfig: {
        name: "SetAtlasRepoConfig",
        I: Tst,
        O: gst,
        kind: c.Unary
      },
      refreshAtlasRepo: {
        name: "RefreshAtlasRepo",
        I: kst,
        O: vst,
        kind: c.Unary
      },
      listRulesets: {
        name: "ListRulesets",
        I: Ist,
        O: Ast,
        kind: c.Unary
      },
      getRuleset: {
        name: "GetRuleset",
        I: Nst,
        O: Mst,
        kind: c.Unary
      },
      upsertRuleset: {
        name: "UpsertRuleset",
        I: Ost,
        O: Pst,
        kind: c.Unary
      },
      deleteRuleset: {
        name: "DeleteRuleset",
        I: bst,
        O: Dst,
        kind: c.Unary
      },
      createLabel: {
        name: "CreateLabel",
        I: Ust,
        O: wst,
        kind: c.Unary
      },
      updateLabel: {
        name: "UpdateLabel",
        I: Lst,
        O: Gst,
        kind: c.Unary
      },
      deleteLabel: {
        name: "DeleteLabel",
        I: xst,
        O: Bst,
        kind: c.Unary
      },
      listLabels: {
        name: "ListLabels",
        I: Fst,
        O: qst,
        kind: c.Unary
      },
      getLabelByName: {
        name: "GetLabelByName",
        I: Hst,
        O: Vst,
        kind: c.Unary
      },
      addLabelToChange: {
        name: "AddLabelToChange",
        I: Wst,
        O: Kst,
        kind: c.Unary
      },
      removeLabelFromChange: {
        name: "RemoveLabelFromChange",
        I: $st,
        O: zst,
        kind: c.Unary
      },
      checkChangeCreationAccess: {
        name: "CheckChangeCreationAccess",
        I: pet,
        O: _et,
        kind: c.Unary
      },
      watchChangeSyncEvents: {
        name: "WatchChangeSyncEvents",
        I: Yst,
        O: jst,
        kind: c.ServerStreaming
      },
      getChangeSyncSnapshot: {
        name: "GetChangeSyncSnapshot",
        I: dot,
        O: hce,
        kind: c.Unary
      },
      watchChangeSyncEventsV2: {
        name: "WatchChangeSyncEventsV2",
        I: not,
        O: lot,
        kind: c.ServerStreaming
      },
      updateWatchChangeSyncSubscriptions: {
        name: "UpdateWatchChangeSyncSubscriptions",
        I: mot,
        O: cot,
        kind: c.Unary
      },
      fastForwardBranch: {
        name: "FastForwardBranch",
        I: JXa,
        O: QXa,
        kind: c.Unary
      },
      listRepoExternalCollaborators: {
        name: "ListRepoExternalCollaborators",
        I: $za,
        O: zza,
        kind: c.Unary
      },
      setRepoExternalCollaboratorAccess: {
        name: "SetRepoExternalCollaboratorAccess",
        I: Yza,
        O: jza,
        kind: c.Unary
      },
      previewAppUserConfirmation: {
        name: "PreviewAppUserConfirmation",
        I: ast,
        O: rst,
        kind: c.Unary
      },
      listAppUserConfirmationInstallations: {
        name: "ListAppUserConfirmationInstallations",
        I: sst,
        O: ist,
        kind: c.Unary
      },
      confirmAppUserConfirmation: {
        name: "ConfirmAppUserConfirmation",
        I: lst,
        O: mst,
        kind: c.Unary
      },
      githubOutageDrillProbe: {
        name: "GithubOutageDrillProbe",
        I: pot,
        O: _ot,
        kind: c.Unary
      }
    }
  };