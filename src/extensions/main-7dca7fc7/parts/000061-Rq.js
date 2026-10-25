Rq = $e.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(JM)
    }, {
      no: 2,
      name: "owner_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "pool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "repo_owner",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "repo_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "repo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "connected_worker_count",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "in_use_worker_count",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "first_seen_at_ms",
      kind: "scalar",
      T: 1
    }, {
      no: 10,
      name: "last_seen_at_ms",
      kind: "scalar",
      T: 1
    }, {
      no: 11,
      name: "is_stale",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "worker_ready_timeout_seconds",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "request_counts",
      kind: "message",
      T: Iq,
      opt: !0
    }]),
    Iq = $e.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
      no: 1,
      name: "pending",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "waking",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "claimed",
      kind: "scalar",
      T: 5
    }]),
    Oq = $e.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
      no: 1,
      name: "list_scope",
      kind: "enum",
      T: $e.getEnumType(xM)
    }, {
      no: 2,
      name: "include_stale",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "include_request_counts",
      kind: "scalar",
      T: 8
    }]),
    Aq = $e.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
      no: 1,
      name: "pools",
      kind: "message",
      T: Rq,
      repeated: !0
    }]),
    Cq = $e.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 3,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }]),
    hq = $e.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
      no: 1,
      name: "repo",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 8
    }]),
    Mq = $e.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []),
    Pq = $e.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
      no: 1,
      name: "connected_worker_count",
      kind: "scalar",
      T: 13
    }]),
    Dq = $e.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []),
    bq = $e.makeMessageType("aiserver.v1.PlacementGrantRepo", []),
    Uq = $e.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
      no: 1,
      name: "target",
      kind: "message",
      T: Cq
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allowed",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "connected",
      kind: "message",
      T: hq,
      oneof: "connection"
    }, {
      no: 5,
      name: "offline",
      kind: "message",
      T: Mq,
      oneof: "connection"
    }, {
      no: 6,
      name: "pool",
      kind: "message",
      T: Pq,
      oneof: "connection"
    }, {
      no: 7,
      name: "environment",
      kind: "message",
      T: Dq,
      oneof: "connection"
    }, {
      no: 8,
      name: "repo",
      kind: "message",
      T: bq,
      oneof: "connection"
    }]),
    Lq = $e.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: Uq,
      repeated: !0
    }]),
    Fq = $e.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    wq = $e.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: Lq
    }]),
    Bq = $e.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "allow",
      kind: "message",
      T: Cq,
      repeated: !0
    }, {
      no: 3,
      name: "revoke",
      kind: "message",
      T: Cq,
      repeated: !0
    }]),
    Gq = $e.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: Lq
    }]),
    xq = $e.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(JM)
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "repo_owner",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "worker_ready_timeout_seconds",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Vq = $e.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "registered",
      kind: "scalar",
      T: 8
    }]),
    qq = $e.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(JM)
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "repo_owner",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Yq = $e.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "deregistered",
      kind: "scalar",
      T: 8
    }]),
    Jq = $e.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
      no: 1,
      name: "owner_cursor_user_id",
      kind: "scalar",
      T: 5
    }]),
    Kq = $e.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []),
    Wq = $e.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
      no: 1,
      name: "user_summary",
      kind: "message",
      T: jq,
      opt: !0
    }, {
      no: 2,
      name: "team_summary",
      kind: "message",
      T: Hq,
      opt: !0
    }, {
      no: 3,
      name: "team_limit_summary",
      kind: "message",
      T: Xq,
      opt: !0
    }]),
    jq = $e.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "team_workers_in_use_by_user",
      kind: "scalar",
      T: 5
    }]),
    Hq = $e.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 5
    }]),
    Xq = $e.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "max_workers",
      kind: "scalar",
      T: 5
    }]),
    $q = $e.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9
    }]),
    Qq = $e.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
      no: 1,
      name: "worker",
      kind: "message",
      T: yq
    }]),
    zq = $e.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9
    }]),
    Zq = $e.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []),
    eY = $e.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    aY = $e.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
      no: 1,
      name: "results",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: ZG
      }
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    nY = $e.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "last_event_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    oY = $e.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "trace_event",
      kind: "message",
      T: Dh
    }]),
    sY = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "severity",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: tY,
      opt: !0
    }]),
    tY = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: rY
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: rY
    }]),
    rY = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "character",
      kind: "scalar",
      T: 5
    }]),
    iY = $e.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
      no: 1,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "if_match",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mY = $e.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "etag",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    lY = $e.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(WM)
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: sY,
      repeated: !0
    }, {
      no: 3,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    dY = $e.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: mY,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: lY,
      oneof: "outcome"
    }]),
    cY = $e.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "store_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    TY = $e.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "etag",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    _Y = $e.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(jM)
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    pY = $e.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: TY,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: _Y,
      oneof: "outcome"
    }]),
    kY = $e.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
      no: 1,
      name: "part_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "offset_bytes",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "size_bytes",
      kind: "scalar",
      T: 3
    }]),
    uY = $e.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content_length_bytes",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    gY = $e.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "urls_expire_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "multipart",
      kind: "message",
      T: EY,
      oneof: "upload"
    }]),
    EY = $e.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
      no: 1,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: kY,
      repeated: !0
    }, {
      no: 3,
      name: "part_size_bytes",
      kind: "scalar",
      T: 3
    }], {
      localName: "PresignPromptUploadResponse_Multipart"
    }),
    vY = $e.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9
    }]),
    NY = $e.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(HM)
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3
    }]),
    fY = $e.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9
    }]),
    yY = $e.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []),
    SY = $e.makeMessageType("aiserver.v1.Keyring", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(XM)
    }, {
      no: 4,
      name: "owning_team",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "owning_user",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "secret_count",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "created_by_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 10,
      name: "can_manage",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "can_attach",
      kind: "scalar",
      T: 8
    }]),
    RY = $e.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType($M)
    }]),
    IY = $e.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
      no: 1,
      name: "keyrings",
      kind: "message",
      T: SY,
      repeated: !0
    }]),
    OY = $e.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    AY = $e.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: SY,
      opt: !0
    }]),
    CY = $e.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    hY = $e.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: SY
    }]),
    MY = $e.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "secret_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "initial_grants",
      kind: "message",
      T: jY,
      repeated: !0
    }]),
    PY = $e.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: SY
    }, {
      no: 2,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    DY = $e.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "secret_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    bY = $e.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
      no: 1,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    UY = $e.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    LY = $e.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: SY
    }]),
    FY = $e.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    wY = $e.makeMessageType("aiserver.v1.DeleteKeyringResponse", []),
    BY = $e.makeMessageType("aiserver.v1.KeyringSecret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(rh)
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }]),
    GY = $e.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }]),
    xY = $e.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: BY,
      repeated: !0
    }]),
    VY = $e.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(rh)
    }]),
    qY = $e.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []),
    YY = $e.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(rh),
      opt: !0
    }]),
    JY = $e.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []),
    KY = $e.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    WY = $e.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []),
    jY = $e.makeMessageType("aiserver.v1.KeyringGrant", () => [{
      no: 1,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(QM)
    }, {
      no: 2,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(zM)
    }]),
    HY = $e.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }]),
    XY = $e.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
      no: 1,
      name: "grants",
      kind: "message",
      T: jY,
      repeated: !0
    }]),
    $Y = $e.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(QM)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(zM)
    }]),
    QY = $e.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []),
    zY = $e.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(QM)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(zM)
    }]),
    ZY = $e.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []),
    eJ = $e.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(QM)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }]),
    aJ = $e.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []),
    nJ = $e.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "anchor_line_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "anchor_server_line_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "started_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "connected_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 6,
      name: "ended_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 7,
      name: "turns",
      kind: "message",
      T: oJ,
      repeated: !0
    }, {
      no: 8,
      name: "user_turn_count",
      kind: "scalar",
      T: 13
    }, {
      no: 9,
      name: "assistant_turn_count",
      kind: "scalar",
      T: 13
    }, {
      no: 10,
      name: "last_heard_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    oJ = $e.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
      no: 1,
      name: "speaker",
      kind: "enum",
      T: $e.getEnumType(sJ)
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "item_id",
      kind: "scalar",
      T: 9
    }], {
      localName: "CloudAgentVoiceCall_Turn"
    }),
    sJ = $e.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
      no: 0,
      name: "SPEAKER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SPEAKER_USER",
      localName: "USER"
    }, {
      no: 2,
      name: "SPEAKER_ASSISTANT",
      localName: "ASSISTANT"
    }]),
    tJ = $e.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "call",
      kind: "message",
      T: nJ
    }]),
    rJ = $e.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
      no: 1,
      name: "call",
      kind: "message",
      T: nJ
    }])