T(), T();
var YAa = t.makeMessageType("aiserver.v1.InitGitGraphRequest", () => [{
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
  jAa = t.makeMessageType("aiserver.v1.InitGitGraphResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: Tse,
    oneof: "response"
  }, {
    no: 2,
    name: "challenge",
    kind: "message",
    T: XAa,
    oneof: "response"
  }]),
  XAa = t.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge", () => [{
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
    T: JAa,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge"
  }),
  JAa = t.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge.VisitedCommits", () => [{
    no: 1,
    name: "visited_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge_VisitedCommits"
  }),
  Tse = t.makeMessageType("aiserver.v1.GitGraphCreated", () => [{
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
  QAa = t.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest", () => [{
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
    T: ZAa,
    repeated: !0
  }]),
  ZAa = t.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest.Response", () => [{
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
  eNa = t.makeMessageType("aiserver.v1.InitGitGraphChallengeResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: Tse
  }]),
  nNa = t.makeMessageType("aiserver.v1.GitGraphCommit", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: aNa,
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
  aNa = t.makeMessageType("aiserver.v1.GitGraphCommitFile", () => [{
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
    T: t.getEnumType(tNa)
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
  tNa = t.makeEnum("aiserver.v1.GitGraphCommitFile.Status", [{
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
  rNa = t.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: nNa,
    repeated: !0
  }]),
  sNa = t.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: oNa,
    repeated: !0
  }]),
  oNa = t.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse.Result", () => [{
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
  iNa = t.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesRequest", () => [{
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
  lNa = t.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesResponse", () => [{
    no: 1,
    name: "related_files",
    kind: "message",
    T: mNa,
    repeated: !0
  }, {
    no: 2,
    name: "time_taken_ms",
    kind: "scalar",
    T: 2
  }]),
  mNa = t.makeMessageType("aiserver.v1.GitGraphRelatedFile", () => [{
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
  cNa = t.makeMessageType("aiserver.v1.MarkPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: dNa,
    repeated: !0
  }]),
  dNa = t.makeMessageType("aiserver.v1.MarkPendingCommitsRequest.Commit", () => [{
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
  uNa = t.makeMessageType("aiserver.v1.MarkPendingCommitsResponse", () => [{
    no: 1,
    name: "already_visited_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  pNa = t.makeMessageType("aiserver.v1.GetPendingCommitsRequest", () => [{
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
  _Na = t.makeMessageType("aiserver.v1.GetPendingCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: TNa,
    repeated: !0
  }, {
    no: 2,
    name: "wait_before_uploading_ms",
    kind: "scalar",
    T: 2
  }]),
  TNa = t.makeMessageType("aiserver.v1.GetPendingCommitsResponse.Commit", () => [{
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
  gNa = t.makeMessageType("aiserver.v1.DeleteGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  kNa = t.makeMessageType("aiserver.v1.DeleteGitGraphResponse", []),
  vNa = t.makeMessageType("aiserver.v1.GetGitGraphStatusRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  hNa = t.makeMessageType("aiserver.v1.GetGitGraphStatusResponse", () => [{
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
  fNa = t.makeMessageType("aiserver.v1.IsGitGraphEnabledRequest", []),
  ENa = t.makeMessageType("aiserver.v1.IsGitGraphEnabledResponse", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }]),
  RNa = {
    typeName: "aiserver.v1.GitGraphService",
    methods: {
      initGitGraph: {
        name: "InitGitGraph",
        I: YAa,
        O: jAa,
        kind: c.Unary
      },
      initGitGraphChallenge: {
        name: "InitGitGraphChallenge",
        I: QAa,
        O: eNa,
        kind: c.Unary
      },
      batchedUploadCommitsIntoGitGraph: {
        name: "BatchedUploadCommitsIntoGitGraph",
        I: rNa,
        O: sNa,
        kind: c.Unary
      },
      getPendingCommits: {
        name: "GetPendingCommits",
        I: pNa,
        O: _Na,
        kind: c.Unary
      },
      markPendingCommits: {
        name: "MarkPendingCommits",
        I: cNa,
        O: uNa,
        kind: c.Unary
      },
      getGitGraphRelatedFiles: {
        name: "GetGitGraphRelatedFiles",
        I: iNa,
        O: lNa,
        kind: c.Unary
      },
      getGitGraphStatus: {
        name: "GetGitGraphStatus",
        I: vNa,
        O: hNa,
        kind: c.Unary
      },
      deleteGitGraph: {
        name: "DeleteGitGraph",
        I: gNa,
        O: kNa,
        kind: c.Unary
      },
      isGitGraphEnabled: {
        name: "IsGitGraphEnabled",
        I: fNa,
        O: ENa,
        kind: c.Unary
      }
    }
  };
T(), T();
var gse = t.makeEnum("aiserver.v1.GkwConnectorStatus", [{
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
  SNa = t.makeEnum("aiserver.v1.GkwSyncKind", [{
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
  yNa = t.makeEnum("aiserver.v1.GkwSyncState", [{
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
  kse = t.makeMessageType("aiserver.v1.GkwConnectorRow", () => [{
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
    T: t.getEnumType(gse)
  }]),
  vse = t.makeMessageType("aiserver.v1.ListGkwConnectorsRequest", []),
  hse = t.makeMessageType("aiserver.v1.ListGkwConnectorsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: kse,
    repeated: !0
  }]),
  fse = t.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  Ese = t.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }]),
  Rse = t.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackRequest", () => [{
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
  Sse = t.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackResponse", () => [{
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
  yse = t.makeMessageType("aiserver.v1.SetGkwConnectorStatusRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(gse)
  }]),
  Cse = t.makeMessageType("aiserver.v1.SetGkwConnectorStatusResponse", () => [{
    no: 1,
    name: "connector",
    kind: "message",
    T: kse
  }]),
  CNa = t.makeMessageType("aiserver.v1.DisconnectGkwConnectorRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  INa = t.makeMessageType("aiserver.v1.DisconnectGkwConnectorResponse", () => [{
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
  ANa = t.makeMessageType("aiserver.v1.GetGkwConnectorStatsRequest", []),
  NNa = t.makeMessageType("aiserver.v1.GkwConnectorStats", () => [{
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
    T: DNa,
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
    T: UNa,
    repeated: !0
  }, {
    no: 18,
    name: "skip_counts",
    kind: "message",
    T: wNa,
    repeated: !0
  }, {
    no: 19,
    name: "scrub",
    kind: "message",
    T: PNa
  }, {
    no: 20,
    name: "mail",
    kind: "message",
    T: MNa
  }]),
  MNa = t.makeMessageType("aiserver.v1.GkwConnectorMailStats", () => [{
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
    T: ONa,
    repeated: !0
  }]),
  ONa = t.makeMessageType("aiserver.v1.GkwConnectorMailLabelCount", () => [{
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
  PNa = t.makeMessageType("aiserver.v1.GkwConnectorScrubStats", () => [{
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
    T: bNa,
    repeated: !0
  }]),
  bNa = t.makeMessageType("aiserver.v1.GkwConnectorScrubReasonCount", () => [{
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
  DNa = t.makeMessageType("aiserver.v1.GkwConnectorMimeCount", () => [{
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
  UNa = t.makeMessageType("aiserver.v1.GkwConnectorSyncRunStat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(SNa)
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: t.getEnumType(yNa)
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
  wNa = t.makeMessageType("aiserver.v1.GkwConnectorSkipCount", () => [{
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
  LNa = t.makeMessageType("aiserver.v1.GetGkwConnectorStatsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: NNa,
    repeated: !0
  }]),
  GNa = {
    typeName: "aiserver.v1.GkwService",
    methods: {
      listGkwConnectors: {
        name: "ListGkwConnectors",
        I: vse,
        O: hse,
        kind: c.Unary
      },
      listGkwConnectorsInternal: {
        name: "ListGkwConnectorsInternal",
        I: vse,
        O: hse,
        kind: c.Unary
      },
      getGkwConnectorAuthUrl: {
        name: "GetGkwConnectorAuthUrl",
        I: fse,
        O: Ese,
        kind: c.Unary
      },
      getGkwConnectorAuthUrlInternal: {
        name: "GetGkwConnectorAuthUrlInternal",
        I: fse,
        O: Ese,
        kind: c.Unary
      },
      connectGkwConnectorCallback: {
        name: "ConnectGkwConnectorCallback",
        I: Rse,
        O: Sse,
        kind: c.Unary
      },
      connectGkwConnectorCallbackInternal: {
        name: "ConnectGkwConnectorCallbackInternal",
        I: Rse,
        O: Sse,
        kind: c.Unary
      },
      setGkwConnectorStatus: {
        name: "SetGkwConnectorStatus",
        I: yse,
        O: Cse,
        kind: c.Unary
      },
      setGkwConnectorStatusInternal: {
        name: "SetGkwConnectorStatusInternal",
        I: yse,
        O: Cse,
        kind: c.Unary
      },
      disconnectGkwConnector: {
        name: "DisconnectGkwConnector",
        I: CNa,
        O: INa,
        kind: c.Unary
      },
      getGkwConnectorStatsInternal: {
        name: "GetGkwConnectorStatsInternal",
        I: ANa,
        O: LNa,
        kind: c.Unary
      }
    }
  };
T(), T();