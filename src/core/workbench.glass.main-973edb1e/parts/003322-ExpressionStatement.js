hr();
var JPE = {
  typeName: "aiserver.v1.EvalTrackingService",
  methods: {
    createEval: {
      name: "CreateEval",
      I: I2E,
      O: x2E,
      kind: Se.Unary
    },
    getEvalByName: {
      name: "GetEvalByName",
      I: M2E,
      O: D2E,
      kind: Se.Unary
    },
    getRun: {
      name: "GetRun",
      I: R2E,
      O: P2E,
      kind: Se.Unary
    },
    createRun: {
      name: "CreateRun",
      I: N2E,
      O: L2E,
      kind: Se.Unary
    },
    updateRunStatus: {
      name: "UpdateRunStatus",
      I: O2E,
      O: F2E,
      kind: Se.Unary
    },
    setRunSummary: {
      name: "SetRunSummary",
      I: B2E,
      O: U2E,
      kind: Se.Unary
    },
    logRunMetrics: {
      name: "LogRunMetrics",
      I: j2E,
      O: $2E,
      kind: Se.Unary
    },
    setRunParams: {
      name: "SetRunParams",
      I: H2E,
      O: W2E,
      kind: Se.Unary
    },
    setRunTags: {
      name: "SetRunTags",
      I: G2E,
      O: q2E,
      kind: Se.Unary
    },
    upsertRunRolloutStatus: {
      name: "UpsertRunRolloutStatus",
      I: z2E,
      O: Y2E,
      kind: Se.Unary
    },
    touchRolloutThrottle: {
      name: "TouchRolloutThrottle",
      I: V2E,
      O: K2E,
      kind: Se.Unary
    },
    getLastRolloutRequestId: {
      name: "GetLastRolloutRequestId",
      I: X2E,
      O: Q2E,
      kind: Se.Unary
    },
    heartbeat: {
      name: "Heartbeat",
      I: J2E,
      O: tPE,
      kind: Se.Unary
    },
    requestKill: {
      name: "RequestKill",
      I: nPE,
      O: iPE,
      kind: Se.Unary
    },
    setRayJobName: {
      name: "SetRayJobName",
      I: rPE,
      O: aPE,
      kind: Se.Unary
    },
    getRunKillStatus: {
      name: "GetRunKillStatus",
      I: sPE,
      O: oPE,
      kind: Se.Unary
    },
    createEvalCronJob: {
      name: "CreateEvalCronJob",
      I: lPE,
      O: cPE,
      kind: Se.Unary
    },
    getEvalCronJobByName: {
      name: "GetEvalCronJobByName",
      I: uPE,
      O: dPE,
      kind: Se.Unary
    },
    listEvalCronJobs: {
      name: "ListEvalCronJobs",
      I: hPE,
      O: pPE,
      kind: Se.Unary
    },
    deleteEvalCronJobByName: {
      name: "DeleteEvalCronJobByName",
      I: mPE,
      O: fPE,
      kind: Se.Unary
    },
    createRlEvalJob: {
      name: "CreateRlEvalJob",
      I: gPE,
      O: vPE,
      kind: Se.Unary
    },
    getRlEvalJob: {
      name: "GetRlEvalJob",
      I: _PE,
      O: bPE,
      kind: Se.Unary
    },
    listRlEvalJobs: {
      name: "ListRlEvalJobs",
      I: yPE,
      O: SPE,
      kind: Se.Unary
    },
    updateRlEvalJob: {
      name: "UpdateRlEvalJob",
      I: kPE,
      O: wPE,
      kind: Se.Unary
    },
    upsertRlEvalJobStep: {
      name: "UpsertRlEvalJobStep",
      I: CPE,
      O: TPE,
      kind: Se.Unary
    },
    setEvalRunRlEvalJobStep: {
      name: "SetEvalRunRlEvalJobStep",
      I: EPE,
      O: IPE,
      kind: Se.Unary
    },
    updateRlEvalStepDatasetEval: {
      name: "UpdateRlEvalStepDatasetEval",
      I: xPE,
      O: APE,
      kind: Se.Unary
    },
    requestRlEvalStepKill: {
      name: "RequestRlEvalStepKill",
      I: RPE,
      O: PPE,
      kind: Se.Unary
    },
    getRlEvalStepKillSignals: {
      name: "GetRlEvalStepKillSignals",
      I: MPE,
      O: DPE,
      kind: Se.Unary
    },
    updateDataOpsJob: {
      name: "UpdateDataOpsJob",
      I: LPE,
      O: OPE,
      kind: Se.Unary
    },
    getDataOpsJob: {
      name: "GetDataOpsJob",
      I: FPE,
      O: BPE,
      kind: Se.Unary
    },
    listDataOpsJobs: {
      name: "ListDataOpsJobs",
      I: UPE,
      O: jPE,
      kind: Se.Unary
    },
    upsertDataOpsJobStep: {
      name: "UpsertDataOpsJobStep",
      I: $PE,
      O: HPE,
      kind: Se.Unary
    },
    createDatagenRLPipelineRun: {
      name: "CreateDatagenRLPipelineRun",
      I: WPE,
      O: GPE,
      kind: Se.Unary
    },
    updateDatagenRLPipelineRun: {
      name: "UpdateDatagenRLPipelineRun",
      I: qPE,
      O: zPE,
      kind: Se.Unary
    },
    datagenRLPipelineRunHeartbeat: {
      name: "DatagenRLPipelineRunHeartbeat",
      I: VPE,
      O: KPE,
      kind: Se.Unary
    },
    upsertDatagenRLPipelineRunStage: {
      name: "UpsertDatagenRLPipelineRunStage",
      I: YPE,
      O: XPE,
      kind: Se.Unary
    },
    claimDatagenRLPipelineRun: {
      name: "ClaimDatagenRLPipelineRun",
      I: QPE,
      O: ZPE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var eME = x.makeMessageType("aiserver.v1.InitGitGraphRequest", () => [{
    no: 1,
    name: "root_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "search_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "verify_value",
    kind: "scalar",
    T: 9
  }]),
  tME = x.makeMessageType("aiserver.v1.InitGitGraphResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: Hbb,
    oneof: "response"
  }, {
    no: 2,
    name: "challenge",
    kind: "message",
    T: nME,
    oneof: "response"
  }]),
  nME = x.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge", () => [{
    no: 1,
    name: "verify_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "root_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "visited_commits",
    kind: "message",
    T: iME,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge"
  }),
  iME = x.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge.VisitedCommits", () => [{
    no: 1,
    name: "visited_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge_VisitedCommits"
  }),
  Hbb = x.makeMessageType("aiserver.v1.GitGraphCreated", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }]),
  rME = x.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest", () => [{
    no: 1,
    name: "root_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "search_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "responses",
    kind: "message",
    T: sME,
    repeated: !0
  }]),
  sME = x.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest.Response", () => [{
    no: 1,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verify_value",
    kind: "scalar",
    T: 9
  }], {
    localName: "InitGitGraphChallengeRequest_Response"
  }),
  oME = x.makeMessageType("aiserver.v1.InitGitGraphChallengeResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: Hbb
  }]),
  aME = x.makeMessageType("aiserver.v1.GitGraphCommit", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: lME,
    repeated: !0
  }, {
    no: 2,
    name: "timestamp_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "parent_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  lME = x.makeMessageType("aiserver.v1.GitGraphCommitFile", () => [{
    no: 1,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: x.getEnumType(cME)
  }, {
    no: 5,
    name: "encrypted_from_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "encrypted_to_relative_path",
    kind: "scalar",
    T: 9
  }]),
  cME = x.makeEnum("aiserver.v1.GitGraphCommitFile.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "STATUS_DELETED",
    localName: "DELETED"
  }, {
    no: 3,
    name: "STATUS_MODIFIED",
    localName: "MODIFIED"
  }, {
    no: 4,
    name: "STATUS_RENAMED",
    localName: "RENAMED"
  }]),
  uME = x.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: aME,
    repeated: !0
  }]),
  dME = x.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: hME,
    repeated: !0
  }]),
  hME = x.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse.Result", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "already_visited",
    kind: "scalar",
    T: 8
  }], {
    localName: "BatchedUploadCommitsIntoGitGraphResponse_Result"
  }),
  pME = x.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "encrypted_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_num_files",
    kind: "scalar",
    T: 5
  }]),
  mME = x.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesResponse", () => [{
    no: 1,
    name: "related_files",
    kind: "message",
    T: fME,
    repeated: !0
  }, {
    no: 2,
    name: "time_taken_ms",
    kind: "scalar",
    T: 2
  }]),
  fME = x.makeMessageType("aiserver.v1.GitGraphRelatedFile", () => [{
    no: 1,
    name: "encrypted_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "weight",
    kind: "scalar",
    T: 1
  }]),
  gME = x.makeMessageType("aiserver.v1.MarkPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: vME,
    repeated: !0
  }]),
  vME = x.makeMessageType("aiserver.v1.MarkPendingCommitsRequest.Commit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parent_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "timestamp_ms",
    kind: "scalar",
    T: 1
  }], {
    localName: "MarkPendingCommitsRequest_Commit"
  }),
  _ME = x.makeMessageType("aiserver.v1.MarkPendingCommitsResponse", () => [{
    no: 1,
    name: "already_visited_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  bME = x.makeMessageType("aiserver.v1.GetPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_num_commits",
    kind: "scalar",
    T: 5
  }]),
  yME = x.makeMessageType("aiserver.v1.GetPendingCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: SME,
    repeated: !0
  }, {
    no: 2,
    name: "wait_before_uploading_ms",
    kind: "scalar",
    T: 2
  }]),
  SME = x.makeMessageType("aiserver.v1.GetPendingCommitsResponse.Commit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visited_neighbor_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "parent_walk_depth",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetPendingCommitsResponse_Commit"
  }),
  kME = x.makeMessageType("aiserver.v1.DeleteGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  wME = x.makeMessageType("aiserver.v1.DeleteGitGraphResponse", []),
  CME = x.makeMessageType("aiserver.v1.GetGitGraphStatusRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  TME = x.makeMessageType("aiserver.v1.GetGitGraphStatusResponse", () => [{
    no: 1,
    name: "num_successful_commits",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "num_failed_commits",
    kind: "scalar",
    T: 5
  }]),
  EME = x.makeMessageType("aiserver.v1.IsGitGraphEnabledRequest", []),
  IME = x.makeMessageType("aiserver.v1.IsGitGraphEnabledResponse", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }]);
hr();
var xME = {
  typeName: "aiserver.v1.GitGraphService",
  methods: {
    initGitGraph: {
      name: "InitGitGraph",
      I: eME,
      O: tME,
      kind: Se.Unary
    },
    initGitGraphChallenge: {
      name: "InitGitGraphChallenge",
      I: rME,
      O: oME,
      kind: Se.Unary
    },
    batchedUploadCommitsIntoGitGraph: {
      name: "BatchedUploadCommitsIntoGitGraph",
      I: uME,
      O: dME,
      kind: Se.Unary
    },
    getPendingCommits: {
      name: "GetPendingCommits",
      I: bME,
      O: yME,
      kind: Se.Unary
    },
    markPendingCommits: {
      name: "MarkPendingCommits",
      I: gME,
      O: _ME,
      kind: Se.Unary
    },
    getGitGraphRelatedFiles: {
      name: "GetGitGraphRelatedFiles",
      I: pME,
      O: mME,
      kind: Se.Unary
    },
    getGitGraphStatus: {
      name: "GetGitGraphStatus",
      I: CME,
      O: TME,
      kind: Se.Unary
    },
    deleteGitGraph: {
      name: "DeleteGitGraph",
      I: kME,
      O: wME,
      kind: Se.Unary
    },
    isGitGraphEnabled: {
      name: "IsGitGraphEnabled",
      I: EME,
      O: IME,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var Wbb = x.makeEnum("aiserver.v1.GkwConnectorStatus", [{
    no: 0,
    name: "GKW_CONNECTOR_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_CONNECTOR_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "GKW_CONNECTOR_STATUS_DISABLED",
    localName: "DISABLED"
  }]),
  AME = x.makeEnum("aiserver.v1.GkwSyncKind", [{
    no: 0,
    name: "GKW_SYNC_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_SYNC_KIND_FULL",
    localName: "FULL"
  }, {
    no: 2,
    name: "GKW_SYNC_KIND_INCREMENTAL",
    localName: "INCREMENTAL"
  }]),
  RME = x.makeEnum("aiserver.v1.GkwSyncState", [{
    no: 0,
    name: "GKW_SYNC_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_SYNC_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "GKW_SYNC_STATE_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "GKW_SYNC_STATE_FAILED",
    localName: "FAILED"
  }]),
  Gbb = x.makeMessageType("aiserver.v1.GkwConnectorRow", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "connected",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "provider_account_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "first_indexed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "indexed_through_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "status",
    kind: "enum",
    T: x.getEnumType(Wbb)
  }]),
  qbb = x.makeMessageType("aiserver.v1.ListGkwConnectorsRequest", []),
  zbb = x.makeMessageType("aiserver.v1.ListGkwConnectorsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: Gbb,
    repeated: !0
  }]),
  Vbb = x.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  Kbb = x.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }]),
  Ybb = x.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  Xbb = x.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackResponse", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider_account_email",
    kind: "scalar",
    T: 9
  }]),
  Qbb = x.makeMessageType("aiserver.v1.SetGkwConnectorStatusRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: x.getEnumType(Wbb)
  }]),
  Zbb = x.makeMessageType("aiserver.v1.SetGkwConnectorStatusResponse", () => [{
    no: 1,
    name: "connector",
    kind: "message",
    T: Gbb
  }]),
  PME = x.makeMessageType("aiserver.v1.DisconnectGkwConnectorRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  MME = x.makeMessageType("aiserver.v1.DisconnectGkwConnectorResponse", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disconnected",
    kind: "scalar",
    T: 8
  }]),
  DME = x.makeMessageType("aiserver.v1.GetGkwConnectorStatsRequest", []),
  NME = x.makeMessageType("aiserver.v1.GkwConnectorStats", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "live_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "stored_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "skipped_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "deleted_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "content_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "quota_capped_live",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "quota_capped_limit",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "quota_global_live",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "quota_global_limit",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "feed_count",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "first_indexed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "indexed_through_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 15,
    name: "mime_counts",
    kind: "message",
    T: UME,
    repeated: !0
  }, {
    no: 16,
    name: "other_mime_live_count",
    kind: "scalar",
    T: 3
  }, {
    no: 17,
    name: "recent_runs",
    kind: "message",
    T: jME,
    repeated: !0
  }, {
    no: 18,
    name: "skip_counts",
    kind: "message",
    T: $ME,
    repeated: !0
  }, {
    no: 19,
    name: "scrub",
    kind: "message",
    T: FME
  }, {
    no: 20,
    name: "mail",
    kind: "message",
    T: LME
  }]),
  LME = x.makeMessageType("aiserver.v1.GkwConnectorMailStats", () => [{
    no: 1,
    name: "mailboxes",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "provider_messages_total",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "provider_threads_total",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "live_threads",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "draft_messages",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "attachments",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "user_labeled_messages",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "label_counts",
    kind: "message",
    T: OME,
    repeated: !0
  }]),
  OME = x.makeMessageType("aiserver.v1.GkwConnectorMailLabelCount", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live_count",
    kind: "scalar",
    T: 3
  }]),
  FME = x.makeMessageType("aiserver.v1.GkwConnectorScrubStats", () => [{
    no: 1,
    name: "content_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scrubbed_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "clean_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "pending_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "failed_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "blocked_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "pii_found_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "reason_counts",
    kind: "message",
    T: BME,
    repeated: !0
  }]),
  BME = x.makeMessageType("aiserver.v1.GkwConnectorScrubReasonCount", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 3
  }]),
  UME = x.makeMessageType("aiserver.v1.GkwConnectorMimeCount", () => [{
    no: 1,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live_count",
    kind: "scalar",
    T: 3
  }]),
  jME = x.makeMessageType("aiserver.v1.GkwConnectorSyncRunStat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(AME)
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: x.getEnumType(RME)
  }, {
    no: 3,
    name: "started_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "finished_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "docs_seen",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "docs_created",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "docs_updated",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "docs_deleted",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "docs_unchanged",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "content_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "pages",
    kind: "scalar",
    T: 3
  }]),
  $ME = x.makeMessageType("aiserver.v1.GkwConnectorSkipCount", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 3
  }]),
  HME = x.makeMessageType("aiserver.v1.GetGkwConnectorStatsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: NME,
    repeated: !0
  }]);
hr();
var WME = {
  typeName: "aiserver.v1.GkwService",
  methods: {
    listGkwConnectors: {
      name: "ListGkwConnectors",
      I: qbb,
      O: zbb,
      kind: Se.Unary
    },
    listGkwConnectorsInternal: {
      name: "ListGkwConnectorsInternal",
      I: qbb,
      O: zbb,
      kind: Se.Unary
    },
    getGkwConnectorAuthUrl: {
      name: "GetGkwConnectorAuthUrl",
      I: Vbb,
      O: Kbb,
      kind: Se.Unary
    },
    getGkwConnectorAuthUrlInternal: {
      name: "GetGkwConnectorAuthUrlInternal",
      I: Vbb,
      O: Kbb,
      kind: Se.Unary
    },
    connectGkwConnectorCallback: {
      name: "ConnectGkwConnectorCallback",
      I: Ybb,
      O: Xbb,
      kind: Se.Unary
    },
    connectGkwConnectorCallbackInternal: {
      name: "ConnectGkwConnectorCallbackInternal",
      I: Ybb,
      O: Xbb,
      kind: Se.Unary
    },
    setGkwConnectorStatus: {
      name: "SetGkwConnectorStatus",
      I: Qbb,
      O: Zbb,
      kind: Se.Unary
    },
    setGkwConnectorStatusInternal: {
      name: "SetGkwConnectorStatusInternal",
      I: Qbb,
      O: Zbb,
      kind: Se.Unary
    },
    disconnectGkwConnector: {
      name: "DisconnectGkwConnector",
      I: PME,
      O: MME,
      kind: Se.Unary
    },
    getGkwConnectorStatsInternal: {
      name: "GetGkwConnectorStatsInternal",
      I: DME,
      O: HME,
      kind: Se.Unary
    }
  }
};
E(), rDl(), hr();
var GME = {
  typeName: "aiserver.v1.SandBoxService",
  methods: {
    ensureSandBox: {
      name: "EnsureSandBox",
      I: JPl,
      O: q3i,
      kind: Se.Unary
    },
    ensureSandBoxWindow: {
      name: "EnsureSandBoxWindow",
      I: eMl,
      O: q3i,
      kind: Se.Unary
    },
    recreateSandBox: {
      name: "RecreateSandBox",
      I: tMl,
      O: q9e,
      kind: Se.Unary
    },
    forceRecreateSandBox: {
      name: "ForceRecreateSandBox",
      I: nMl,
      O: q9e,
      kind: Se.Unary
    },
    adminRecreateSandBox: {
      name: "AdminRecreateSandBox",
      I: iMl,
      O: q9e,
      kind: Se.Unary
    },
    adminForceRecreateSandBox: {
      name: "AdminForceRecreateSandBox",
      I: rMl,
      O: q9e,
      kind: Se.Unary
    },
    adminBreakGlassDeleteSandBoxPod: {
      name: "AdminBreakGlassDeleteSandBoxPod",
      I: sMl,
      O: oMl,
      kind: Se.Unary
    },
    presignSandBoxStoreWrites: {
      name: "PresignSandBoxStoreWrites",
      I: $Ml,
      O: HMl,
      kind: Se.Unary
    },
    completeSandBoxStoreMultipartWrites: {
      name: "CompleteSandBoxStoreMultipartWrites",
      I: WMl,
      O: qMl,
      kind: Se.Unary
    },
    commitSandBoxStoreManifest: {
      name: "CommitSandBoxStoreManifest",
      I: zMl,
      O: VMl,
      kind: Se.Unary
    },
    abortSandBoxStoreMultipartWrites: {
      name: "AbortSandBoxStoreMultipartWrites",
      I: KMl,
      O: YMl,
      kind: Se.Unary
    },
    presignSandBoxStoreReads: {
      name: "PresignSandBoxStoreReads",
      I: XMl,
      O: QMl,
      kind: Se.Unary
    },
    statSandBoxStoreObject: {
      name: "StatSandBoxStoreObject",
      I: ZMl,
      O: JMl,
      kind: Se.Unary
    },
    listSandBoxStoreObjects: {
      name: "ListSandBoxStoreObjects",
      I: eDl,
      O: tDl,
      kind: Se.Unary
    },
    adminGetSandBoxStoreStatus: {
      name: "AdminGetSandBoxStoreStatus",
      I: aMl,
      O: nSs,
      kind: Se.Unary
    },
    adminUpdateSandBoxHost: {
      name: "AdminUpdateSandBoxHost",
      I: lMl,
      O: cMl,
      kind: Se.Unary
    },
    adminGetSandBoxHostStatus: {
      name: "AdminGetSandBoxHostStatus",
      I: uMl,
      O: iSs,
      kind: Se.Unary
    },
    adminSnapshotSandBoxStore: {
      name: "AdminSnapshotSandBoxStore",
      I: dMl,
      O: hMl,
      kind: Se.Unary
    },
    adminListSandBoxStoreManifestVersions: {
      name: "AdminListSandBoxStoreManifestVersions",
      I: pMl,
      O: mMl,
      kind: Se.Unary
    },
    adminStatSandBoxStoreObject: {
      name: "AdminStatSandBoxStoreObject",
      I: fMl,
      O: gMl,
      kind: Se.Unary
    },
    adminRestoreSandBoxStoreSnapshot: {
      name: "AdminRestoreSandBoxStoreSnapshot",
      I: vMl,
      O: _Ml,
      kind: Se.Unary
    },
    adminHibernateSandBox: {
      name: "AdminHibernateSandBox",
      I: bMl,
      O: yMl,
      kind: Se.Unary
    },
    adminRefreshSandBoxEgress: {
      name: "AdminRefreshSandBoxEgress",
      I: SMl,
      O: kMl,
      kind: Se.Unary
    },
    adminListSandAgents: {
      name: "AdminListSandAgents",
      I: wMl,
      O: CMl,
      kind: Se.Unary
    },
    adminGetSandAgentTranscriptPage: {
      name: "AdminGetSandAgentTranscriptPage",
      I: TMl,
      O: EMl,
      kind: Se.Unary
    },
    watchSandBoxMigration: {
      name: "WatchSandBoxMigration",
      I: IMl,
      O: qDn,
      kind: Se.ServerStreaming
    },
    adminWatchSandBoxMigration: {
      name: "AdminWatchSandBoxMigration",
      I: xMl,
      O: qDn,
      kind: Se.ServerStreaming
    },
    getSandBoxRunState: {
      name: "GetSandBoxRunState",
      I: AMl,
      O: RMl,
      kind: Se.Unary
    },
    getSandBoxUpgradeSchedule: {
      name: "GetSandBoxUpgradeSchedule",
      I: PMl,
      O: MMl,
      kind: Se.Unary
    },
    scheduleSandBoxUpgrade: {
      name: "ScheduleSandBoxUpgrade",
      I: DMl,
      O: NMl,
      kind: Se.Unary
    },
    cancelSandBoxUpgrade: {
      name: "CancelSandBoxUpgrade",
      I: LMl,
      O: OMl,
      kind: Se.Unary
    },
    rescheduleSandBoxUpgrade: {
      name: "RescheduleSandBoxUpgrade",
      I: FMl,
      O: BMl,
      kind: Se.Unary
    },
    listSandBoxes: {
      name: "ListSandBoxes",
      I: UMl,
      O: jMl,
      kind: Se.Unary
    },
    notifySandAgentTurnFinished: {
      name: "NotifySandAgentTurnFinished",
      I: MPl,
      O: DPl,
      kind: Se.Unary
    },
    listSandSetupManifests: {
      name: "ListSandSetupManifests",
      I: NPl,
      O: LPl,
      kind: Se.Unary
    },
    listTeamSandSetupManifests: {
      name: "ListTeamSandSetupManifests",
      I: OPl,
      O: FPl,
      kind: Se.Unary
    },
    saveTeamSandSetupManifest: {
      name: "SaveTeamSandSetupManifest",
      I: BPl,
      O: UPl,
      kind: Se.Unary
    },
    deleteTeamSandSetupManifest: {
      name: "DeleteTeamSandSetupManifest",
      I: jPl,
      O: $Pl,
      kind: Se.Unary
    },
    listTeamMemberSandBoxes: {
      name: "ListTeamMemberSandBoxes",
      I: HPl,
      O: WPl,
      kind: Se.Unary
    },
    killTeamMemberSandBox: {
      name: "KillTeamMemberSandBox",
      I: GPl,
      O: qPl,
      kind: Se.Unary
    },
    recreateTeamMemberSandBox: {
      name: "RecreateTeamMemberSandBox",
      I: zPl,
      O: q9e,
      kind: Se.Unary
    },
    getTeamMemberSandBoxMigrationStatus: {
      name: "GetTeamMemberSandBoxMigrationStatus",
      I: VPl,
      O: KPl,
      kind: Se.Unary
    },
    startBulkTeamMemberSandBoxOperation: {
      name: "StartBulkTeamMemberSandBoxOperation",
      I: YPl,
      O: XPl,
      kind: Se.Unary
    },
    getBulkTeamMemberSandBoxOperationStatus: {
      name: "GetBulkTeamMemberSandBoxOperationStatus",
      I: QPl,
      O: ZPl,
      kind: Se.Unary
    },
    mintSandVoiceCallSecret: {
      name: "MintSandVoiceCallSecret",
      I: nDl,
      O: iDl,
      kind: Se.Unary
    },
    beginOnePasswordConnection: {
      name: "BeginOnePasswordConnection",
      I: CPl,
      O: TPl,
      kind: Se.Unary
    },
    completeOnePasswordConnection: {
      name: "CompleteOnePasswordConnection",
      I: EPl,
      O: G9e,
      kind: Se.Unary
    },
    getOnePasswordState: {
      name: "GetOnePasswordState",
      I: IPl,
      O: G9e,
      kind: Se.Unary
    },
    syncOnePasswordConnections: {
      name: "SyncOnePasswordConnections",
      I: xPl,
      O: G9e,
      kind: Se.Unary
    },
    deleteOnePasswordConnection: {
      name: "DeleteOnePasswordConnection",
      I: APl,
      O: G9e,
      kind: Se.Unary
    },
    startOnePasswordOAuth: {
      name: "StartOnePasswordOAuth",
      I: bPl,
      O: yPl,
      kind: Se.Unary
    },
    storeOnePasswordIntegrationKey: {
      name: "StoreOnePasswordIntegrationKey",
      I: SPl,
      O: kPl,
      kind: Se.Unary
    },
    completeOnePasswordOAuth: {
      name: "CompleteOnePasswordOAuth",
      I: wPl,
      O: G9e,
      kind: Se.Unary
    },
    approveOnePasswordCredentialRequest: {
      name: "ApproveOnePasswordCredentialRequest",
      I: RPl,
      O: H3i,
      kind: Se.Unary
    },
    denyOnePasswordCredentialRequest: {
      name: "DenyOnePasswordCredentialRequest",
      I: PPl,
      O: H3i,
      kind: Se.Unary
    }
  }
};
x0g(), E(), E(), hr(), rvn(), _z(), qu(), _W(), Vse(), b8d(), ju();