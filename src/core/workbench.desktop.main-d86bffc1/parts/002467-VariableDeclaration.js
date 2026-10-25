var WEy = S.makeMessageType("origin.v1.GithubOutageDrillProbeRequest", []),
  GEy = S.makeMessageType("origin.v1.GithubOutageDrillProbeResponse", () => [{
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
  Q$p = {
    typeName: "origin.v1.OriginService",
    methods: {
      listHostedRepos: {
        name: "ListHostedRepos",
        I: lap,
        O: CUo,
        kind: se.Unary
      },
      createRepo: {
        name: "CreateRepo",
        I: TUo,
        O: Odr,
        kind: se.Unary
      },
      createRepoAndEnsureUserNamespace: {
        name: "CreateRepoAndEnsureUserNamespace",
        I: TUo,
        O: Odr,
        kind: se.Unary
      },
      publishAgentTempRepo: {
        name: "PublishAgentTempRepo",
        I: dap,
        O: hap,
        kind: se.Unary
      },
      createMirroredRepo: {
        name: "CreateMirroredRepo",
        I: pap,
        O: Odr,
        kind: se.Unary
      },
      filterMirrorableGithubRepos: {
        name: "FilterMirrorableGithubRepos",
        I: map,
        O: gap,
        kind: se.Unary
      },
      deleteRepo: {
        name: "DeleteRepo",
        I: Uap,
        O: $ap,
        kind: se.Unary
      },
      deleteMirroredRepo: {
        name: "DeleteMirroredRepo",
        I: Hap,
        O: Wap,
        kind: se.Unary
      },
      getRepo: {
        name: "GetRepo",
        I: c7n,
        O: ocp,
        kind: se.Unary
      },
      getRepoWithMirrorInfo: {
        name: "GetRepoWithMirrorInfo",
        I: c7n,
        O: Bdr,
        kind: se.Unary
      },
      getRepoByGithubMirror: {
        name: "GetRepoByGithubMirror",
        I: IUo,
        O: Bdr,
        kind: se.Unary
      },
      recordCloneKitUsage: {
        name: "RecordCloneKitUsage",
        I: ccp,
        O: lcp,
        kind: se.Unary
      },
      updateRepoMergeSettings: {
        name: "UpdateRepoMergeSettings",
        I: Gap,
        O: jap,
        kind: se.Unary
      },
      updateRepoBranchDeletionSetting: {
        name: "UpdateRepoBranchDeletionSetting",
        I: Vap,
        O: qap,
        kind: se.Unary
      },
      listRepoCloneKits: {
        name: "ListRepoCloneKits",
        I: zap,
        O: Kap,
        kind: se.Unary
      },
      updateRepoVisibility: {
        name: "UpdateRepoVisibility",
        I: Xap,
        O: Zap,
        kind: se.Unary
      },
      updateRepoDefaultBranch: {
        name: "UpdateRepoDefaultBranch",
        I: Qap,
        O: Jap,
        kind: se.Unary
      },
      detachRepoMirror: {
        name: "DetachRepoMirror",
        I: fap,
        O: vap,
        kind: se.Unary
      },
      reattachRepoMirror: {
        name: "ReattachRepoMirror",
        I: _ap,
        O: yap,
        kind: se.Unary
      },
      transitionRepoMirrorStatus: {
        name: "TransitionRepoMirrorStatus",
        I: Iap,
        O: xap,
        kind: se.Unary
      },
      forceRepoMirrorCutover: {
        name: "ForceRepoMirrorCutover",
        I: Aap,
        O: Rap,
        kind: se.Unary
      },
      syncMirror: {
        name: "SyncMirror",
        I: Dap,
        O: Pap,
        kind: se.Unary
      },
      createRepoMirrorDeployKey: {
        name: "CreateRepoMirrorDeployKey",
        I: Sap,
        O: kap,
        kind: se.Unary
      },
      getRepoMirrorDeployKey: {
        name: "GetRepoMirrorDeployKey",
        I: wap,
        O: Cap,
        kind: se.Unary
      },
      deleteRepoMirrorDeployKey: {
        name: "DeleteRepoMirrorDeployKey",
        I: Tap,
        O: Eap,
        kind: se.Unary
      },
      getMirrorTransitionJob: {
        name: "GetMirrorTransitionJob",
        I: Oap,
        O: Fap,
        kind: se.Unary
      },
      getActiveMirrorTransitionJob: {
        name: "GetActiveMirrorTransitionJob",
        I: Lap,
        O: Nap,
        kind: se.Unary
      },
      getRepoNamespace: {
        name: "GetRepoNamespace",
        I: _cp,
        O: bcp,
        kind: se.Unary
      },
      doesNamespaceExistForTeam: {
        name: "DoesNamespaceExistForTeam",
        I: ycp,
        O: Scp,
        kind: se.Unary
      },
      getAuthorizedNamespaces: {
        name: "GetAuthorizedNamespaces",
        I: kcp,
        O: wcp,
        kind: se.Unary
      },
      createOriginNamespace: {
        name: "CreateOriginNamespace",
        I: ucp,
        O: dcp,
        kind: se.Unary
      },
      setupTeamNamespace: {
        name: "SetupTeamNamespace",
        I: hcp,
        O: pcp,
        kind: se.Unary
      },
      setupUserNamespace: {
        name: "SetupUserNamespace",
        I: mcp,
        O: vcp,
        kind: se.Unary
      },
      suggestOriginNamespace: {
        name: "SuggestOriginNamespace",
        I: gcp,
        O: fcp,
        kind: se.Unary
      },
      listRepoAssignablePolicies: {
        name: "ListRepoAssignablePolicies",
        I: wvy,
        O: Cvy,
        kind: se.Unary
      },
      getRepoTeamAccess: {
        name: "GetRepoTeamAccess",
        I: Tvy,
        O: Evy,
        kind: se.Unary
      },
      listRepoGrants: {
        name: "ListRepoGrants",
        I: xvy,
        O: Avy,
        kind: se.Unary
      },
      setRepoTeamAccess: {
        name: "SetRepoTeamAccess",
        I: Rvy,
        O: Mvy,
        kind: se.Unary
      },
      setRepoUserAccess: {
        name: "SetRepoUserAccess",
        I: Dvy,
        O: Pvy,
        kind: se.Unary
      },
      createRepoShareInvite: {
        name: "CreateRepoShareInvite",
        I: Qvy,
        O: Jvy,
        kind: se.Unary
      },
      createRepoShareBatchInvites: {
        name: "CreateRepoShareBatchInvites",
        I: e_y,
        O: i_y,
        kind: se.Unary
      },
      updateRepoShareInvite: {
        name: "UpdateRepoShareInvite",
        I: r_y,
        O: s_y,
        kind: se.Unary
      },
      revokeRepoShareInvite: {
        name: "RevokeRepoShareInvite",
        I: o_y,
        O: a_y,
        kind: se.Unary
      },
      listRepoShareInvites: {
        name: "ListRepoShareInvites",
        I: c_y,
        O: l_y,
        kind: se.Unary
      },
      getShareInviteByToken: {
        name: "GetShareInviteByToken",
        I: d_y,
        O: h_y,
        kind: se.Unary
      },
      declineShareInvite: {
        name: "DeclineShareInvite",
        I: p_y,
        O: m_y,
        kind: se.Unary
      },
      acceptShareInvite: {
        name: "AcceptShareInvite",
        I: g_y,
        O: f_y,
        kind: se.Unary
      },
      listMyShareInvites: {
        name: "ListMyShareInvites",
        I: __y,
        O: b_y,
        kind: se.Unary
      },
      listMyExternalRepositories: {
        name: "ListMyExternalRepositories",
        I: S_y,
        O: k_y,
        kind: se.Unary
      },
      leaveMyExternalRepository: {
        name: "LeaveMyExternalRepository",
        I: x_y,
        O: A_y,
        kind: se.Unary
      },
      setRepoGroupAccess: {
        name: "SetRepoGroupAccess",
        I: Lvy,
        O: Nvy,
        kind: se.Unary
      },
      hasOriginPermission: {
        name: "HasOriginPermission",
        I: Svy,
        O: kvy,
        kind: se.Unary
      },
      getNamespaceTeamAccess: {
        name: "GetNamespaceTeamAccess",
        I: Ovy,
        O: Fvy,
        kind: se.Unary
      },
      setNamespaceTeamAccess: {
        name: "SetNamespaceTeamAccess",
        I: Bvy,
        O: Uvy,
        kind: se.Unary
      },
      listNamespaceGrants: {
        name: "ListNamespaceGrants",
        I: Hvy,
        O: Wvy,
        kind: se.Unary
      },
      setNamespaceUserAccess: {
        name: "SetNamespaceUserAccess",
        I: Gvy,
        O: jvy,
        kind: se.Unary
      },
      setNamespaceGroupAccess: {
        name: "SetNamespaceGroupAccess",
        I: Vvy,
        O: qvy,
        kind: se.Unary
      },
      listNamespaceAssignablePolicies: {
        name: "ListNamespaceAssignablePolicies",
        I: Xvy,
        O: Zvy,
        kind: se.Unary
      },
      listGroupGrantsInNamespace: {
        name: "ListGroupGrantsInNamespace",
        I: zvy,
        O: Yvy,
        kind: se.Unary
      },
      getNamespaceSshCertificateAuthorities: {
        name: "GetNamespaceSshCertificateAuthorities",
        I: R_y,
        O: M_y,
        kind: se.Unary
      },
      addNamespaceSshCertificateAuthority: {
        name: "AddNamespaceSshCertificateAuthority",
        I: D_y,
        O: P_y,
        kind: se.Unary
      },
      removeNamespaceSshCertificateAuthority: {
        name: "RemoveNamespaceSshCertificateAuthority",
        I: L_y,
        O: N_y,
        kind: se.Unary
      },
      setNamespaceSshRequireCertificates: {
        name: "SetNamespaceSshRequireCertificates",
        I: O_y,
        O: F_y,
        kind: se.Unary
      },
      getNamespaceInboundIpAllowlist: {
        name: "GetNamespaceInboundIpAllowlist",
        I: B_y,
        O: U_y,
        kind: se.Unary
      },
      addNamespaceInboundIpAllowlistEntry: {
        name: "AddNamespaceInboundIpAllowlistEntry",
        I: $_y,
        O: H_y,
        kind: se.Unary
      },
      updateNamespaceInboundIpAllowlistEntry: {
        name: "UpdateNamespaceInboundIpAllowlistEntry",
        I: W_y,
        O: G_y,
        kind: se.Unary
      },
      deleteNamespaceInboundIpAllowlistEntry: {
        name: "DeleteNamespaceInboundIpAllowlistEntry",
        I: j_y,
        O: V_y,
        kind: se.Unary
      },
      setNamespaceInboundIpAllowlistEnabled: {
        name: "SetNamespaceInboundIpAllowlistEnabled",
        I: q_y,
        O: z_y,
        kind: se.Unary
      },
      addSshPublicKey: {
        name: "AddSshPublicKey",
        I: K_y,
        O: Y_y,
        kind: se.Unary
      },
      listSshPublicKeys: {
        name: "ListSshPublicKeys",
        I: X_y,
        O: Z_y,
        kind: se.Unary
      },
      deleteSshPublicKey: {
        name: "DeleteSshPublicKey",
        I: Q_y,
        O: J_y,
        kind: se.Unary
      },
      getCliFeatureFlags: {
        name: "GetCliFeatureFlags",
        I: eby,
        O: tby,
        kind: se.Unary
      },
      upsertOriginUserSlackNotification: {
        name: "UpsertOriginUserSlackNotification",
        I: nby,
        O: iby,
        kind: se.Unary
      },
      deleteOriginUserSlackNotification: {
        name: "DeleteOriginUserSlackNotification",
        I: rby,
        O: sby,
        kind: se.Unary
      },
      getOriginUserSlackNotification: {
        name: "GetOriginUserSlackNotification",
        I: oby,
        O: aby,
        kind: se.Unary
      },
      getOriginCommitEmailVerification: {
        name: "GetOriginCommitEmailVerification",
        I: uby,
        O: dby,
        kind: se.Unary
      },
      startOriginCommitEmailVerification: {
        name: "StartOriginCommitEmailVerification",
        I: hby,
        O: pby,
        kind: se.Unary
      },
      createOriginUserSlackReviewReminder: {
        name: "CreateOriginUserSlackReviewReminder",
        I: mby,
        O: gby,
        kind: se.Unary
      },
      updateOriginUserSlackReviewReminder: {
        name: "UpdateOriginUserSlackReviewReminder",
        I: fby,
        O: vby,
        kind: se.Unary
      },
      listOriginUserSlackReviewReminders: {
        name: "ListOriginUserSlackReviewReminders",
        I: _by,
        O: bby,
        kind: se.Unary
      },
      getOriginUserSlackReviewReminder: {
        name: "GetOriginUserSlackReviewReminder",
        I: yby,
        O: Sby,
        kind: se.Unary
      },
      disableOriginUserSlackReviewReminder: {
        name: "DisableOriginUserSlackReviewReminder",
        I: kby,
        O: wby,
        kind: se.Unary
      },
      subscribeOriginSlackChannel: {
        name: "SubscribeOriginSlackChannel",
        I: Eby,
        O: xby,
        kind: se.Unary
      },
      unsubscribeOriginSlackChannel: {
        name: "UnsubscribeOriginSlackChannel",
        I: Aby,
        O: Rby,
        kind: se.Unary
      },
      listOriginSlackChannelSubscriptions: {
        name: "ListOriginSlackChannelSubscriptions",
        I: Mby,
        O: Dby,
        kind: se.Unary
      },
      getCommit: {
        name: "GetCommit",
        I: Wlp,
        O: Dcp,
        kind: se.Unary
      },
      getBlob: {
        name: "GetBlob",
        I: Glp,
        O: Pcp,
        kind: se.Unary
      },
      getTag: {
        name: "GetTag",
        I: jlp,
        O: Lcp,
        kind: se.Unary
      },
      getTree: {
        name: "GetTree",
        I: Vlp,
        O: Ncp,
        kind: se.Unary
      },
      resolveRepoPath: {
        name: "ResolveRepoPath",
        I: Alp,
        O: Xcp,
        kind: se.Unary
      },
      getRepoContent: {
        name: "GetRepoContent",
        I: Rlp,
        O: MUo,
        kind: se.Unary
      },
      mintRawRepoFileLink: {
        name: "MintRawRepoFileLink",
        I: Mlp,
        O: Dlp,
        kind: se.Unary
      },
      getRepoTarball: {
        name: "GetRepoTarball",
        I: Plp,
        O: Llp,
        kind: se.Unary
      },
      getRepoContentAtSha: {
        name: "GetRepoContentAtSha",
        I: Nlp,
        O: MUo,
        kind: se.Unary
      },
      getRepoContentDetailsAtSha: {
        name: "GetRepoContentDetailsAtSha",
        I: Olp,
        O: elp,
        kind: se.Unary
      },
      batchGetRepoContentAtSha: {
        name: "BatchGetRepoContentAtSha",
        I: Flp,
        O: Qcp,
        kind: se.Unary
      },
      resolveCodeIntelligenceSymbolAtPosition: {
        name: "ResolveCodeIntelligenceSymbolAtPosition",
        I: Lby,
        O: Nby,
        kind: se.Unary
      },
      findCodeIntelligenceReferencesAtPosition: {
        name: "FindCodeIntelligenceReferencesAtPosition",
        I: Oby,
        O: $by,
        kind: se.ServerStreaming
      },
      getRepoCodeowners: {
        name: "GetRepoCodeowners",
        I: Blp,
        O: Ulp,
        kind: se.Unary
      },
      getGithubRepoCodeowners: {
        name: "GetGithubRepoCodeowners",
        I: $lp,
        O: Hlp,
        kind: se.Unary
      },
      getFileHistory: {
        name: "GetFileHistory",
        I: zlp,
        O: tlp,
        kind: se.Unary
      },
      getFileHistoryPage: {
        name: "GetFileHistoryPage",
        I: Klp,
        O: Ylp,
        kind: se.Unary
      },
      getFileHistoryPageWithDiffStats: {
        name: "GetFileHistoryPageWithDiffStats",
        I: Xlp,
        O: ilp,
        kind: se.Unary
      },
      getFuzzyPaths: {
        name: "GetFuzzyPaths",
        I: Jlp,
        O: clp,
        kind: se.Unary
      },
      listRepoPaths: {
        name: "ListRepoPaths",
        I: eup,
        O: llp,
        kind: se.Unary
      },
      grepRepo: {
        name: "GrepRepo",
        I: tup,
        O: plp,
        kind: se.ServerStreaming
      },
      getPullRequestDiff: {
        name: "GetPullRequestDiff",
        I: nup,
        O: glp,
        kind: se.ServerStreaming
      },
      getCommitDiff: {
        name: "GetCommitDiff",
        I: iup,
        O: vlp,
        kind: se.ServerStreaming
      },
      getCommitDiff2: {
        name: "GetCommitDiff2",
        I: rup,
        O: ylp,
        kind: se.ServerStreaming
      },
      getCommitChangedPaths: {
        name: "GetCommitChangedPaths",
        I: sup,
        O: Slp,
        kind: se.Unary
      },
      getCommitDiffStats: {
        name: "GetCommitDiffStats",
        I: oup,
        O: klp,
        kind: se.Unary
      },
      getBlame: {
        name: "GetBlame",
        I: Zlp,
        O: slp,
        kind: se.ServerStreaming
      },
      getTreeBlame: {
        name: "GetTreeBlame",
        I: Qlp,
        O: alp,
        kind: se.Unary
      },
      listRefs: {
        name: "ListRefs",
        I: LUo,
        O: Clp,
        kind: se.Unary
      },
      searchRefs: {
        name: "SearchRefs",
        I: aup,
        O: Tlp,
        kind: se.Unary
      },
      lookupCommits: {
        name: "LookupCommits",
        I: cup,
        O: $cp,
        kind: se.Unary
      },
      getCommitActivity: {
        name: "GetCommitActivity",
        I: lup,
        O: uup,
        kind: se.Unary
      },
      compareCommits: {
        name: "CompareCommits",
        I: pup,
        O: Vcp,
        kind: se.Unary
      },
      listCommitsInRange: {
        name: "ListCommitsInRange",
        I: mup,
        O: jcp,
        kind: se.Unary
      },
      listCommits: {
        name: "ListCommits",
        I: qlp,
        O: Ucp,
        kind: se.Unary
      },
      canMerge: {
        name: "CanMerge",
        I: hup,
        O: qcp,
        kind: se.Unary
      },
      createCommitFromFiles: {
        name: "CreateCommitFromFiles",
        I: gup,
        O: fup,
        kind: se.Unary
      },
      getCollectedPullRequestDiff: {
        name: "GetCollectedPullRequestDiff",
        I: _up,
        O: bup,
        kind: se.Unary
      },
      getDiffListing: {
        name: "GetDiffListing",
        I: Vby,
        O: fGn,
        kind: se.Unary
      },
      streamDiffFiles: {
        name: "StreamDiffFiles",
        I: qby,
        O: fGn,
        kind: se.ServerStreaming
      },
      getDiffFile: {
        name: "GetDiffFile",
        I: Kby,
        O: fGn,
        kind: se.Unary
      },
      getDiffEngineInfo: {
        name: "GetDiffEngineInfo",
        I: Xby,
        O: fGn,
        kind: se.Unary
      },
      portAnchors: {
        name: "PortAnchors",
        I: Zby,
        O: fGn,
        kind: se.Unary
      },
      createChange: {
        name: "CreateChange",
        I: hyy,
        O: pyy,
        kind: se.Unary
      },
      importGithubPullRequest: {
        name: "ImportGithubPullRequest",
        I: vwy,
        O: _wy,
        kind: se.Unary
      },
      updateChange: {
        name: "UpdateChange",
        I: fyy,
        O: vyy,
        kind: se.Unary
      },
      updateChangeBranch: {
        name: "UpdateChangeBranch",
        I: _yy,
        O: byy,
        kind: se.Unary
      },
      getMergeConflictResolution: {
        name: "GetMergeConflictResolution",
        I: Owy,
        O: Fwy,
        kind: se.Unary
      },
      applyMergeConflictResolution: {
        name: "ApplyMergeConflictResolution",
        I: Bwy,
        O: Uwy,
        kind: se.Unary
      },
      undoMergeConflictResolution: {
        name: "UndoMergeConflictResolution",
        I: $wy,
        O: Hwy,
        kind: se.Unary
      },
      deleteChangeHeadBranch: {
        name: "DeleteChangeHeadBranch",
        I: yyy,
        O: Syy,
        kind: se.Unary
      },
      restorePullRequestBranch: {
        name: "RestorePullRequestBranch",
        I: kyy,
        O: wyy,
        kind: se.Unary
      },
      retargetChange: {
        name: "RetargetChange",
        I: Cyy,
        O: Tyy,
        kind: se.Unary
      },
      foldChange: {
        name: "FoldChange",
        I: Eyy,
        O: Iyy,
        kind: se.Unary
      },
      landChangeTreePath: {
        name: "LandChangeTreePath",
        I: xyy,
        O: Ayy,
        kind: se.Unary
      },
      splitChangeIntoStack: {
        name: "SplitChangeIntoStack",
        I: Ryy,
        O: Dyy,
        kind: se.Unary
      },
      updateChangeMetadata: {
        name: "UpdateChangeMetadata",
        I: Pyy,
        O: Lyy,
        kind: se.Unary
      },
      updateChangeStatus: {
        name: "UpdateChangeStatus",
        I: Nyy,
        O: Fyy,
        kind: se.Unary
      },
      createReview: {
        name: "CreateReview",
        I: jyy,
        O: Vyy,
        kind: se.Unary
      },
      updateReview: {
        name: "UpdateReview",
        I: qyy,
        O: zyy,
        kind: se.Unary
      },
      dismissReview: {
        name: "DismissReview",
        I: Kyy,
        O: Yyy,
        kind: se.Unary
      },
      listReviews: {
        name: "ListReviews",
        I: Xyy,
        O: Zyy,
        kind: se.Unary
      },
      listChangeTimelineEvents: {
        name: "ListChangeTimelineEvents",
        I: Qyy,
        O: Jyy,
        kind: se.Unary
      },
      startReview: {
        name: "StartReview",
        I: Nky,
        O: Oky,
        kind: se.Unary
      },
      submitReview: {
        name: "SubmitReview",
        I: Fky,
        O: Bky,
        kind: se.Unary
      },
      discardPendingReview: {
        name: "DiscardPendingReview",
        I: Uky,
        O: $ky,
        kind: se.Unary
      },
      getPendingReview: {
        name: "GetPendingReview",
        I: Hky,
        O: Wky,
        kind: se.Unary
      },
      requestReview: {
        name: "RequestReview",
        I: aSy,
        O: cSy,
        kind: se.Unary
      },
      applyReviewRequestChanges: {
        name: "ApplyReviewRequestChanges",
        I: lSy,
        O: uSy,
        kind: se.Unary
      },
      requestReviews: {
        name: "RequestReviews",
        I: dSy,
        O: hSy,
        kind: se.Unary
      },
      closeReviewRequest: {
        name: "CloseReviewRequest",
        I: pSy,
        O: mSy,
        kind: se.Unary
      },
      listReviewRequestEvents: {
        name: "ListReviewRequestEvents",
        I: sSy,
        O: oSy,
        kind: se.Unary
      },
      addAssignee: {
        name: "AddAssignee",
        I: gSy,
        O: fSy,
        kind: se.Unary
      },
      removeAssignee: {
        name: "RemoveAssignee",
        I: vSy,
        O: _Sy,
        kind: se.Unary
      },
      listOriginRepoReviewerCandidates: {
        name: "ListOriginRepoReviewerCandidates",
        I: bSy,
        O: m$p,
        kind: se.Unary
      },
      createComment: {
        name: "CreateComment",
        I: eSy,
        O: tSy,
        kind: se.Unary
      },
      listComments: {
        name: "ListComments",
        I: nSy,
        O: iSy,
        kind: se.Unary
      },
      createCommentThread: {
        name: "CreateCommentThread",
        I: Gwy,
        O: jwy,
        kind: se.Unary
      },
      createOwnershipExemption: {
        name: "CreateOwnershipExemption",
        I: Vky,
        O: qky,
        kind: se.Unary
      },
      submitPullRequestGateReport: {
        name: "SubmitPullRequestGateReport",
        I: Yky,
        O: Jky,
        kind: se.Unary
      },
      listPullRequestGateReports: {
        name: "ListPullRequestGateReports",
        I: twy,
        O: nwy,
        kind: se.Unary
      },
      uploadPullRequestGateTranscript: {
        name: "UploadPullRequestGateTranscript",
        I: Xky,
        O: Zky,
        kind: se.Unary
      },
      listPersonalGates: {
        name: "ListPersonalGates",
        I: rwy,
        O: swy,
        kind: se.Unary
      },
      setPersonalGate: {
        name: "SetPersonalGate",
        I: owy,
        O: awy,
        kind: se.Unary
      },
      removePersonalGate: {
        name: "RemovePersonalGate",
        I: cwy,
        O: lwy,
        kind: se.Unary
      },
      recordAgenticOwnersRiskRating: {
        name: "RecordAgenticOwnersRiskRating",
        I: uwy,
        O: dwy,
        kind: se.Unary
      },
      listCommentThreads: {
        name: "ListCommentThreads",
        I: Vwy,
        O: qwy,
        kind: se.Unary
      },
      addCommentToThread: {
        name: "AddCommentToThread",
        I: zwy,
        O: Kwy,
        kind: se.Unary
      },
      resolveCommentThread: {
        name: "ResolveCommentThread",
        I: Ywy,
        O: Xwy,
        kind: se.Unary
      },
      reopenCommentThread: {
        name: "ReopenCommentThread",
        I: Zwy,
        O: Qwy,
        kind: se.Unary
      },
      updateComment: {
        name: "UpdateComment",
        I: Jwy,
        O: eCy,
        kind: se.Unary
      },
      deleteComment: {
        name: "DeleteComment",
        I: tCy,
        O: nCy,
        kind: se.Unary
      },
      setCommentReaction: {
        name: "SetCommentReaction",
        I: iCy,
        O: rCy,
        kind: se.Unary
      },
      listCommentReactions: {
        name: "ListCommentReactions",
        I: sCy,
        O: oCy,
        kind: se.Unary
      },
      markFileAsViewed: {
        name: "MarkFileAsViewed",
        I: aCy,
        O: cCy,
        kind: se.Unary
      },
      unmarkFileAsViewed: {
        name: "UnmarkFileAsViewed",
        I: lCy,
        O: uCy,
        kind: se.Unary
      },
      markDirectoryAsViewed: {
        name: "MarkDirectoryAsViewed",
        I: dCy,
        O: hCy,
        kind: se.Unary
      },
      markAllFilesAsViewed: {
        name: "MarkAllFilesAsViewed",
        I: pCy,
        O: mCy,
        kind: se.Unary
      },
      unmarkAllFilesAsViewed: {
        name: "UnmarkAllFilesAsViewed",
        I: gCy,
        O: fCy,
        kind: se.Unary
      },
      listFileViewedStates: {
        name: "ListFileViewedStates",
        I: vCy,
        O: _Cy,
        kind: se.Unary
      },
      markPullRequestAsViewed: {
        name: "MarkPullRequestAsViewed",
        I: SCy,
        O: kCy,
        kind: se.Unary
      },
      getGeneratedCodeTour: {
        name: "GetGeneratedCodeTour",
        I: CCy,
        O: TCy,
        kind: se.Unary
      },
      upsertGeneratedCodeTour: {
        name: "UpsertGeneratedCodeTour",
        I: ECy,
        O: ICy,
        kind: se.Unary
      },
      enableChangeMergeWhenReady: {
        name: "EnableChangeMergeWhenReady",
        I: xCy,
        O: ACy,
        kind: se.Unary
      },
      getChangeMergeWhenReady: {
        name: "GetChangeMergeWhenReady",
        I: RCy,
        O: MCy,
        kind: se.Unary
      },
      disableChangeMergeWhenReady: {
        name: "DisableChangeMergeWhenReady",
        I: DCy,
        O: PCy,
        kind: se.Unary
      },
      enqueueForMerge: {
        name: "EnqueueForMerge",
        I: M0y,
        O: D0y,
        kind: se.Unary
      },
      cancelMergeQueueEntry: {
        name: "CancelMergeQueueEntry",
        I: P0y,
        O: L0y,
        kind: se.Unary
      },
      getMergeQueueStatus: {
        name: "GetMergeQueueStatus",
        I: N0y,
        O: O0y,
        kind: se.Unary
      },
      getMergeQueue: {
        name: "GetMergeQueue",
        I: F0y,
        O: B0y,
        kind: se.Unary
      },
      getMergeQueueConfig: {
        name: "GetMergeQueueConfig",
        I: U0y,
        O: $0y,
        kind: se.Unary
      },
      enableMergeQueue: {
        name: "EnableMergeQueue",
        I: W0y,
        O: G0y,
        kind: se.Unary
      },
      disableMergeQueue: {
        name: "DisableMergeQueue",
        I: j0y,
        O: V0y,
        kind: se.Unary
      },
      updateMergeQueueConfig: {
        name: "UpdateMergeQueueConfig",
        I: q0y,
        O: z0y,
        kind: se.Unary
      },
      getChange: {
        name: "GetChange",
        I: ySy,
        O: CSy,
        kind: se.Unary
      },
      getChangeCodeownersApplication: {
        name: "GetChangeCodeownersApplication",
        I: TSy,
        O: OSy,
        kind: se.Unary
      },
      getProjectedLatestVersions: {
        name: "GetProjectedLatestVersions",
        I: HSy,
        O: GSy,
        kind: se.Unary
      },
      getChangeStackPageData: {
        name: "GetChangeStackPageData",
        I: e1y,
        O: t1y,
        kind: se.Unary
      },
      getChangeStack: {
        name: "GetChangeStack",
        I: BSy,
        O: $Sy,
        kind: se.Unary
      },
      listChangeCommits: {
        name: "ListChangeCommits",
        I: jSy,
        O: VSy,
        kind: se.Unary
      },
      listChanges: {
        name: "ListChanges",
        I: zSy,
        O: tky,
        kind: se.Unary
      },
      listChangesByHeadRef: {
        name: "ListChangesByHeadRef",
        I: KSy,
        O: YSy,
        kind: se.Unary
      },
      getCommitReferences: {
        name: "GetCommitReferences",
        I: XSy,
        O: QSy,
        kind: se.Unary
      },
      batchGetChanges: {
        name: "BatchGetChanges",
        I: JSy,
        O: eky,
        kind: se.Unary
      },
      searchChanges: {
        name: "SearchChanges",
        I: rky,
        O: sky,
        kind: se.Unary
      },
      getSectionOfChanges: {
        name: "GetSectionOfChanges",
        I: _$p,
        O: nky,
        kind: se.Unary
      },
      countSectionsOfChanges: {
        name: "CountSectionsOfChanges",
        I: oky,
        O: aky,
        kind: se.Unary
      },
      getCiState: {
        name: "GetCiState",
        I: BCy,
        O: UCy,
        kind: se.Unary
      },
      batchGetCommitCheckRollups: {
        name: "BatchGetCommitCheckRollups",
        I: $Cy,
        O: WCy,
        kind: se.Unary
      },
      getCheckRun: {
        name: "GetCheckRun",
        I: GCy,
        O: jCy,
        kind: se.Unary
      },
      listRepoCheckSources: {
        name: "ListRepoCheckSources",
        I: VCy,
        O: KCy,
        kind: se.Unary
      },
      getOriginCiJobLog: {
        name: "GetOriginCiJobLog",
        I: T0y,
        O: E0y,
        kind: se.Unary
      },
      getOriginCiRun: {
        name: "GetOriginCiRun",
        I: I0y,
        O: A0y,
        kind: se.Unary
      },
      postCheckRun: {
        name: "PostCheckRun",
        I: QCy,
        O: t0y,
        kind: se.Unary
      },
      createCheckRunAnnotations: {
        name: "CreateCheckRunAnnotations",
        I: r0y,
        O: s0y,
        kind: se.Unary
      },
      listCheckRunAnnotations: {
        name: "ListCheckRunAnnotations",
        I: o0y,
        O: a0y,
        kind: se.Unary
      },
      rerequestCheckRun: {
        name: "RerequestCheckRun",
        I: c0y,
        O: l0y,
        kind: se.Unary
      },
      getChangesetMergeability: {
        name: "GetChangesetMergeability",
        I: u0y,
        O: Bea,
        kind: se.Unary
      },
      getReviewRequirements: {
        name: "GetReviewRequirements",
        I: i1y,
        O: r1y,
        kind: se.Unary
      },
      mergeStack: {
        name: "MergeStack",
        I: v0y,
        O: _0y,
        kind: se.Unary
      },
      revertPullRequest: {
        name: "RevertPullRequest",
        I: myy,
        O: gyy,
        kind: se.Unary
      },
      restackStack: {
        name: "RestackStack",
        I: b0y,
        O: S0y,
        kind: se.Unary
      },
      getApp: {
        name: "GetApp",
        I: b1y,
        O: y1y,
        kind: se.Unary
      },
      createApp: {
        name: "CreateApp",
        I: v1y,
        O: _1y,
        kind: se.Unary
      },
      addAppSigningKey: {
        name: "AddAppSigningKey",
        I: S1y,
        O: k1y,
        kind: se.Unary
      },
      revokeAppSigningKey: {
        name: "RevokeAppSigningKey",
        I: w1y,
        O: C1y,
        kind: se.Unary
      },
      getAppMetadata: {
        name: "GetAppMetadata",
        I: uTy,
        O: dTy,
        kind: se.Unary
      },
      listNamespaceApps: {
        name: "ListNamespaceApps",
        I: T1y,
        O: E1y,
        kind: se.Unary
      },
      listPublicApps: {
        name: "ListPublicApps",
        I: x1y,
        O: A1y,
        kind: se.Unary
      },
      createInstallation: {
        name: "CreateInstallation",
        I: R1y,
        O: M1y,
        kind: se.Unary
      },
      getInstallation: {
        name: "GetInstallation",
        I: D1y,
        O: P1y,
        kind: se.Unary
      },
      listNamespaceInstallations: {
        name: "ListNamespaceInstallations",
        I: L1y,
        O: N1y,
        kind: se.Unary
      },
      listRepoInstallations: {
        name: "ListRepoInstallations",
        I: fTy,
        O: vTy,
        kind: se.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: O1y,
        O: X1y,
        kind: se.Unary
      },
      setAppWebhookDeliveryEnabled: {
        name: "SetAppWebhookDeliveryEnabled",
        I: W1y,
        O: G1y,
        kind: se.Unary
      },
      sendAppWebhookTestDelivery: {
        name: "SendAppWebhookTestDelivery",
        I: j1y,
        O: V1y,
        kind: se.Unary
      },
      submitAppForMarketplaceReview: {
        name: "SubmitAppForMarketplaceReview",
        I: q1y,
        O: z1y,
        kind: se.Unary
      },
      checkMarketplaceListingSlug: {
        name: "CheckMarketplaceListingSlug",
        I: K1y,
        O: Y1y,
        kind: se.Unary
      },
      setAppVisibility: {
        name: "SetAppVisibility",
        I: Z1y,
        O: Q1y,
        kind: se.Unary
      },
      deleteApp: {
        name: "DeleteApp",
        I: tTy,
        O: nTy,
        kind: se.Unary
      },
      setAppIcon: {
        name: "SetAppIcon",
        I: J1y,
        O: eTy,
        kind: se.Unary
      },
      deleteInstallation: {
        name: "DeleteInstallation",
        I: iTy,
        O: rTy,
        kind: se.Unary
      },
      suspendInstallation: {
        name: "SuspendInstallation",
        I: hTy,
        O: pTy,
        kind: se.Unary
      },
      unsuspendInstallation: {
        name: "UnsuspendInstallation",
        I: mTy,
        O: gTy,
        kind: se.Unary
      },
      listReposForAppInstall: {
        name: "ListReposForAppInstall",
        I: uap,
        O: CUo,
        kind: se.Unary
      },
      previewAppInstallation: {
        name: "PreviewAppInstallation",
        I: oTy,
        O: aTy,
        kind: se.Unary
      },
      requestAppInstall: {
        name: "RequestAppInstall",
        I: _Ty,
        O: bTy,
        kind: se.Unary
      },
      getMyAppInstallRequest: {
        name: "GetMyAppInstallRequest",
        I: yTy,
        O: STy,
        kind: se.Unary
      },
      cancelMyAppInstallRequest: {
        name: "CancelMyAppInstallRequest",
        I: kTy,
        O: wTy,
        kind: se.Unary
      },
      listAppInstallRequests: {
        name: "ListAppInstallRequests",
        I: ITy,
        O: xTy,
        kind: se.Unary
      },
      denyAppInstallRequests: {
        name: "DenyAppInstallRequests",
        I: ATy,
        O: RTy,
        kind: se.Unary
      },
      getAtlasNode: {
        name: "GetAtlasNode",
        I: UTy,
        O: HTy,
        kind: se.Unary
      },
      listAtlasNodePaths: {
        name: "ListAtlasNodePaths",
        I: KTy,
        O: XTy,
        kind: se.Unary
      },
      getAtlasRepoStatus: {
        name: "GetAtlasRepoStatus",
        I: GTy,
        O: V$p,
        kind: se.Unary
      },
      setAtlasRepoConfig: {
        name: "SetAtlasRepoConfig",
        I: jTy,
        O: VTy,
        kind: se.Unary
      },
      refreshAtlasRepo: {
        name: "RefreshAtlasRepo",
        I: qTy,
        O: zTy,
        kind: se.Unary
      },
      listRulesets: {
        name: "ListRulesets",
        I: tEy,
        O: nEy,
        kind: se.Unary
      },
      getRuleset: {
        name: "GetRuleset",
        I: iEy,
        O: rEy,
        kind: se.Unary
      },
      upsertRuleset: {
        name: "UpsertRuleset",
        I: sEy,
        O: oEy,
        kind: se.Unary
      },
      deleteRuleset: {
        name: "DeleteRuleset",
        I: aEy,
        O: cEy,
        kind: se.Unary
      },
      createLabel: {
        name: "CreateLabel",
        I: lEy,
        O: uEy,
        kind: se.Unary
      },
      updateLabel: {
        name: "UpdateLabel",
        I: dEy,
        O: hEy,
        kind: se.Unary
      },
      deleteLabel: {
        name: "DeleteLabel",
        I: pEy,
        O: mEy,
        kind: se.Unary
      },
      listLabels: {
        name: "ListLabels",
        I: gEy,
        O: fEy,
        kind: se.Unary
      },
      getLabelByName: {
        name: "GetLabelByName",
        I: vEy,
        O: _Ey,
        kind: se.Unary
      },
      addLabelToChange: {
        name: "AddLabelToChange",
        I: bEy,
        O: yEy,
        kind: se.Unary
      },
      removeLabelFromChange: {
        name: "RemoveLabelFromChange",
        I: SEy,
        O: kEy,
        kind: se.Unary
      },
      checkChangeCreationAccess: {
        name: "CheckChangeCreationAccess",
        I: Gky,
        O: jky,
        kind: se.Unary
      },
      watchChangeSyncEvents: {
        name: "WatchChangeSyncEvents",
        I: wEy,
        O: CEy,
        kind: se.ServerStreaming
      },
      getChangeSyncSnapshot: {
        name: "GetChangeSyncSnapshot",
        I: $Ey,
        O: Z$p,
        kind: se.Unary
      },
      watchChangeSyncEventsV2: {
        name: "WatchChangeSyncEventsV2",
        I: REy,
        O: FEy,
        kind: se.ServerStreaming
      },
      updateWatchChangeSyncSubscriptions: {
        name: "UpdateWatchChangeSyncSubscriptions",
        I: BEy,
        O: UEy,
        kind: se.Unary
      },
      fastForwardBranch: {
        name: "FastForwardBranch",
        I: yup,
        O: Sup,
        kind: se.Unary
      },
      listRepoExternalCollaborators: {
        name: "ListRepoExternalCollaborators",
        I: C_y,
        O: T_y,
        kind: se.Unary
      },
      setRepoExternalCollaboratorAccess: {
        name: "SetRepoExternalCollaboratorAccess",
        I: E_y,
        O: I_y,
        kind: se.Unary
      },
      previewAppUserConfirmation: {
        name: "PreviewAppUserConfirmation",
        I: MTy,
        O: PTy,
        kind: se.Unary
      },
      listAppUserConfirmationInstallations: {
        name: "ListAppUserConfirmationInstallations",
        I: LTy,
        O: OTy,
        kind: se.Unary
      },
      confirmAppUserConfirmation: {
        name: "ConfirmAppUserConfirmation",
        I: FTy,
        O: BTy,
        kind: se.Unary
      },
      githubOutageDrillProbe: {
        name: "GithubOutageDrillProbe",
        I: WEy,
        O: GEy,
        kind: se.Unary
      }
    }
  };