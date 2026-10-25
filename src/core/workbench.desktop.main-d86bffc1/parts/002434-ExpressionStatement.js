yi();
var Xzb = {
  typeName: "aiserver.v1.EvalTrackingService",
  methods: {
    createEval: {
      name: "CreateEval",
      I: Cqb,
      O: Tqb,
      kind: se.Unary
    },
    getEvalByName: {
      name: "GetEvalByName",
      I: Aqb,
      O: Rqb,
      kind: se.Unary
    },
    getRun: {
      name: "GetRun",
      I: Iqb,
      O: xqb,
      kind: se.Unary
    },
    createRun: {
      name: "CreateRun",
      I: Mqb,
      O: Dqb,
      kind: se.Unary
    },
    updateRunStatus: {
      name: "UpdateRunStatus",
      I: Pqb,
      O: Lqb,
      kind: se.Unary
    },
    setRunSummary: {
      name: "SetRunSummary",
      I: Nqb,
      O: Oqb,
      kind: se.Unary
    },
    logRunMetrics: {
      name: "LogRunMetrics",
      I: Fqb,
      O: Bqb,
      kind: se.Unary
    },
    setRunParams: {
      name: "SetRunParams",
      I: Uqb,
      O: $qb,
      kind: se.Unary
    },
    setRunTags: {
      name: "SetRunTags",
      I: Hqb,
      O: Wqb,
      kind: se.Unary
    },
    upsertRunRolloutStatus: {
      name: "UpsertRunRolloutStatus",
      I: Gqb,
      O: qqb,
      kind: se.Unary
    },
    touchRolloutThrottle: {
      name: "TouchRolloutThrottle",
      I: jqb,
      O: Vqb,
      kind: se.Unary
    },
    getLastRolloutRequestId: {
      name: "GetLastRolloutRequestId",
      I: zqb,
      O: Kqb,
      kind: se.Unary
    },
    heartbeat: {
      name: "Heartbeat",
      I: Xqb,
      O: Qqb,
      kind: se.Unary
    },
    requestKill: {
      name: "RequestKill",
      I: Jqb,
      O: ezb,
      kind: se.Unary
    },
    setRayJobName: {
      name: "SetRayJobName",
      I: tzb,
      O: rzb,
      kind: se.Unary
    },
    getRunKillStatus: {
      name: "GetRunKillStatus",
      I: nzb,
      O: izb,
      kind: se.Unary
    },
    createEvalCronJob: {
      name: "CreateEvalCronJob",
      I: szb,
      O: ozb,
      kind: se.Unary
    },
    getEvalCronJobByName: {
      name: "GetEvalCronJobByName",
      I: azb,
      O: czb,
      kind: se.Unary
    },
    listEvalCronJobs: {
      name: "ListEvalCronJobs",
      I: lzb,
      O: uzb,
      kind: se.Unary
    },
    deleteEvalCronJobByName: {
      name: "DeleteEvalCronJobByName",
      I: dzb,
      O: hzb,
      kind: se.Unary
    },
    createRlEvalJob: {
      name: "CreateRlEvalJob",
      I: pzb,
      O: mzb,
      kind: se.Unary
    },
    getRlEvalJob: {
      name: "GetRlEvalJob",
      I: gzb,
      O: fzb,
      kind: se.Unary
    },
    listRlEvalJobs: {
      name: "ListRlEvalJobs",
      I: vzb,
      O: _zb,
      kind: se.Unary
    },
    updateRlEvalJob: {
      name: "UpdateRlEvalJob",
      I: bzb,
      O: yzb,
      kind: se.Unary
    },
    upsertRlEvalJobStep: {
      name: "UpsertRlEvalJobStep",
      I: Szb,
      O: kzb,
      kind: se.Unary
    },
    setEvalRunRlEvalJobStep: {
      name: "SetEvalRunRlEvalJobStep",
      I: wzb,
      O: Czb,
      kind: se.Unary
    },
    updateRlEvalStepDatasetEval: {
      name: "UpdateRlEvalStepDatasetEval",
      I: Tzb,
      O: Ezb,
      kind: se.Unary
    },
    requestRlEvalStepKill: {
      name: "RequestRlEvalStepKill",
      I: Izb,
      O: xzb,
      kind: se.Unary
    },
    getRlEvalStepKillSignals: {
      name: "GetRlEvalStepKillSignals",
      I: Azb,
      O: Rzb,
      kind: se.Unary
    },
    updateDataOpsJob: {
      name: "UpdateDataOpsJob",
      I: Dzb,
      O: Pzb,
      kind: se.Unary
    },
    getDataOpsJob: {
      name: "GetDataOpsJob",
      I: Lzb,
      O: Nzb,
      kind: se.Unary
    },
    listDataOpsJobs: {
      name: "ListDataOpsJobs",
      I: Ozb,
      O: Fzb,
      kind: se.Unary
    },
    upsertDataOpsJobStep: {
      name: "UpsertDataOpsJobStep",
      I: Bzb,
      O: Uzb,
      kind: se.Unary
    },
    createDatagenRLPipelineRun: {
      name: "CreateDatagenRLPipelineRun",
      I: $zb,
      O: Hzb,
      kind: se.Unary
    },
    updateDatagenRLPipelineRun: {
      name: "UpdateDatagenRLPipelineRun",
      I: Wzb,
      O: Gzb,
      kind: se.Unary
    },
    datagenRLPipelineRunHeartbeat: {
      name: "DatagenRLPipelineRunHeartbeat",
      I: jzb,
      O: Vzb,
      kind: se.Unary
    },
    upsertDatagenRLPipelineRunStage: {
      name: "UpsertDatagenRLPipelineRunStage",
      I: qzb,
      O: zzb,
      kind: se.Unary
    },
    claimDatagenRLPipelineRun: {
      name: "ClaimDatagenRLPipelineRun",
      I: Kzb,
      O: Yzb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var Zzb = S.makeMessageType("aiserver.v1.InitGitGraphRequest", () => [{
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
  Qzb = S.makeMessageType("aiserver.v1.InitGitGraphResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: c4p,
    oneof: "response"
  }, {
    no: 2,
    name: "challenge",
    kind: "message",
    T: Jzb,
    oneof: "response"
  }]),
  Jzb = S.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge", () => [{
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
    T: eKb,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge"
  }),
  eKb = S.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge.VisitedCommits", () => [{
    no: 1,
    name: "visited_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge_VisitedCommits"
  }),
  c4p = S.makeMessageType("aiserver.v1.GitGraphCreated", () => [{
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
  tKb = S.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest", () => [{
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
    T: nKb,
    repeated: !0
  }]),
  nKb = S.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest.Response", () => [{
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
  iKb = S.makeMessageType("aiserver.v1.InitGitGraphChallengeResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: c4p
  }]),
  rKb = S.makeMessageType("aiserver.v1.GitGraphCommit", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: sKb,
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
  sKb = S.makeMessageType("aiserver.v1.GitGraphCommitFile", () => [{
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
    T: S.getEnumType(oKb)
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
  oKb = S.makeEnum("aiserver.v1.GitGraphCommitFile.Status", [{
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
  aKb = S.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: rKb,
    repeated: !0
  }]),
  cKb = S.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: lKb,
    repeated: !0
  }]),
  lKb = S.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse.Result", () => [{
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
  uKb = S.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesRequest", () => [{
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
  dKb = S.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesResponse", () => [{
    no: 1,
    name: "related_files",
    kind: "message",
    T: hKb,
    repeated: !0
  }, {
    no: 2,
    name: "time_taken_ms",
    kind: "scalar",
    T: 2
  }]),
  hKb = S.makeMessageType("aiserver.v1.GitGraphRelatedFile", () => [{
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
  pKb = S.makeMessageType("aiserver.v1.MarkPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: mKb,
    repeated: !0
  }]),
  mKb = S.makeMessageType("aiserver.v1.MarkPendingCommitsRequest.Commit", () => [{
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
  gKb = S.makeMessageType("aiserver.v1.MarkPendingCommitsResponse", () => [{
    no: 1,
    name: "already_visited_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  fKb = S.makeMessageType("aiserver.v1.GetPendingCommitsRequest", () => [{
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
  vKb = S.makeMessageType("aiserver.v1.GetPendingCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: _Kb,
    repeated: !0
  }, {
    no: 2,
    name: "wait_before_uploading_ms",
    kind: "scalar",
    T: 2
  }]),
  _Kb = S.makeMessageType("aiserver.v1.GetPendingCommitsResponse.Commit", () => [{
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
  bKb = S.makeMessageType("aiserver.v1.DeleteGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  yKb = S.makeMessageType("aiserver.v1.DeleteGitGraphResponse", []),
  SKb = S.makeMessageType("aiserver.v1.GetGitGraphStatusRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  kKb = S.makeMessageType("aiserver.v1.GetGitGraphStatusResponse", () => [{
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
  wKb = S.makeMessageType("aiserver.v1.IsGitGraphEnabledRequest", []),
  CKb = S.makeMessageType("aiserver.v1.IsGitGraphEnabledResponse", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }]);
yi();
var TKb = {
  typeName: "aiserver.v1.GitGraphService",
  methods: {
    initGitGraph: {
      name: "InitGitGraph",
      I: Zzb,
      O: Qzb,
      kind: se.Unary
    },
    initGitGraphChallenge: {
      name: "InitGitGraphChallenge",
      I: tKb,
      O: iKb,
      kind: se.Unary
    },
    batchedUploadCommitsIntoGitGraph: {
      name: "BatchedUploadCommitsIntoGitGraph",
      I: aKb,
      O: cKb,
      kind: se.Unary
    },
    getPendingCommits: {
      name: "GetPendingCommits",
      I: fKb,
      O: vKb,
      kind: se.Unary
    },
    markPendingCommits: {
      name: "MarkPendingCommits",
      I: pKb,
      O: gKb,
      kind: se.Unary
    },
    getGitGraphRelatedFiles: {
      name: "GetGitGraphRelatedFiles",
      I: uKb,
      O: dKb,
      kind: se.Unary
    },
    getGitGraphStatus: {
      name: "GetGitGraphStatus",
      I: SKb,
      O: kKb,
      kind: se.Unary
    },
    deleteGitGraph: {
      name: "DeleteGitGraph",
      I: bKb,
      O: yKb,
      kind: se.Unary
    },
    isGitGraphEnabled: {
      name: "IsGitGraphEnabled",
      I: wKb,
      O: CKb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var l4p = S.makeEnum("aiserver.v1.GkwConnectorStatus", [{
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
  EKb = S.makeEnum("aiserver.v1.GkwSyncKind", [{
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
  IKb = S.makeEnum("aiserver.v1.GkwSyncState", [{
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
  u4p = S.makeMessageType("aiserver.v1.GkwConnectorRow", () => [{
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
    T: S.getEnumType(l4p)
  }]),
  d4p = S.makeMessageType("aiserver.v1.ListGkwConnectorsRequest", []),
  h4p = S.makeMessageType("aiserver.v1.ListGkwConnectorsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: u4p,
    repeated: !0
  }]),
  p4p = S.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  m4p = S.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }]),
  g4p = S.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackRequest", () => [{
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
  f4p = S.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackResponse", () => [{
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
  v4p = S.makeMessageType("aiserver.v1.SetGkwConnectorStatusRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(l4p)
  }]),
  _4p = S.makeMessageType("aiserver.v1.SetGkwConnectorStatusResponse", () => [{
    no: 1,
    name: "connector",
    kind: "message",
    T: u4p
  }]),
  xKb = S.makeMessageType("aiserver.v1.DisconnectGkwConnectorRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  AKb = S.makeMessageType("aiserver.v1.DisconnectGkwConnectorResponse", () => [{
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
  RKb = S.makeMessageType("aiserver.v1.GetGkwConnectorStatsRequest", []),
  MKb = S.makeMessageType("aiserver.v1.GkwConnectorStats", () => [{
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
    T: OKb,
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
    T: FKb,
    repeated: !0
  }, {
    no: 18,
    name: "skip_counts",
    kind: "message",
    T: BKb,
    repeated: !0
  }, {
    no: 19,
    name: "scrub",
    kind: "message",
    T: LKb
  }, {
    no: 20,
    name: "mail",
    kind: "message",
    T: DKb
  }]),
  DKb = S.makeMessageType("aiserver.v1.GkwConnectorMailStats", () => [{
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
    T: PKb,
    repeated: !0
  }]),
  PKb = S.makeMessageType("aiserver.v1.GkwConnectorMailLabelCount", () => [{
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
  LKb = S.makeMessageType("aiserver.v1.GkwConnectorScrubStats", () => [{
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
    T: NKb,
    repeated: !0
  }]),
  NKb = S.makeMessageType("aiserver.v1.GkwConnectorScrubReasonCount", () => [{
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
  OKb = S.makeMessageType("aiserver.v1.GkwConnectorMimeCount", () => [{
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
  FKb = S.makeMessageType("aiserver.v1.GkwConnectorSyncRunStat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(EKb)
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: S.getEnumType(IKb)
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
  BKb = S.makeMessageType("aiserver.v1.GkwConnectorSkipCount", () => [{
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
  UKb = S.makeMessageType("aiserver.v1.GetGkwConnectorStatsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: MKb,
    repeated: !0
  }]);
yi();
var $Kb = {
  typeName: "aiserver.v1.GkwService",
  methods: {
    listGkwConnectors: {
      name: "ListGkwConnectors",
      I: d4p,
      O: h4p,
      kind: se.Unary
    },
    listGkwConnectorsInternal: {
      name: "ListGkwConnectorsInternal",
      I: d4p,
      O: h4p,
      kind: se.Unary
    },
    getGkwConnectorAuthUrl: {
      name: "GetGkwConnectorAuthUrl",
      I: p4p,
      O: m4p,
      kind: se.Unary
    },
    getGkwConnectorAuthUrlInternal: {
      name: "GetGkwConnectorAuthUrlInternal",
      I: p4p,
      O: m4p,
      kind: se.Unary
    },
    connectGkwConnectorCallback: {
      name: "ConnectGkwConnectorCallback",
      I: g4p,
      O: f4p,
      kind: se.Unary
    },
    connectGkwConnectorCallbackInternal: {
      name: "ConnectGkwConnectorCallbackInternal",
      I: g4p,
      O: f4p,
      kind: se.Unary
    },
    setGkwConnectorStatus: {
      name: "SetGkwConnectorStatus",
      I: v4p,
      O: _4p,
      kind: se.Unary
    },
    setGkwConnectorStatusInternal: {
      name: "SetGkwConnectorStatusInternal",
      I: v4p,
      O: _4p,
      kind: se.Unary
    },
    disconnectGkwConnector: {
      name: "DisconnectGkwConnector",
      I: xKb,
      O: AKb,
      kind: se.Unary
    },
    getGkwConnectorStatsInternal: {
      name: "GetGkwConnectorStatsInternal",
      I: RKb,
      O: UKb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();