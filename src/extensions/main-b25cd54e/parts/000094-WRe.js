WRe = $e.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(Tce)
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
      T: HRe,
      opt: !0
    }]),
    HRe = $e.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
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
    JRe = $e.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
      no: 1,
      name: "list_scope",
      kind: "enum",
      T: $e.getEnumType(mce)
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
    zRe = $e.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
      no: 1,
      name: "pools",
      kind: "message",
      T: WRe,
      repeated: !0
    }]),
    XRe = $e.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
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
    $Re = $e.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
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
    QRe = $e.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []),
    ZRe = $e.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
      no: 1,
      name: "connected_worker_count",
      kind: "scalar",
      T: 13
    }]),
    eIe = $e.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []),
    aIe = $e.makeMessageType("aiserver.v1.PlacementGrantRepo", []),
    nIe = $e.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
      no: 1,
      name: "target",
      kind: "message",
      T: XRe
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
      T: $Re,
      oneof: "connection"
    }, {
      no: 5,
      name: "offline",
      kind: "message",
      T: QRe,
      oneof: "connection"
    }, {
      no: 6,
      name: "pool",
      kind: "message",
      T: ZRe,
      oneof: "connection"
    }, {
      no: 7,
      name: "environment",
      kind: "message",
      T: eIe,
      oneof: "connection"
    }, {
      no: 8,
      name: "repo",
      kind: "message",
      T: aIe,
      oneof: "connection"
    }]),
    sIe = $e.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: nIe,
      repeated: !0
    }]),
    oIe = $e.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    rIe = $e.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: sIe
    }]),
    tIe = $e.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "allow",
      kind: "message",
      T: XRe,
      repeated: !0
    }, {
      no: 3,
      name: "revoke",
      kind: "message",
      T: XRe,
      repeated: !0
    }]),
    iIe = $e.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: sIe
    }]),
    mIe = $e.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(Tce)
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
    lIe = $e.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "registered",
      kind: "scalar",
      T: 8
    }]),
    dIe = $e.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(Tce)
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
    cIe = $e.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "deregistered",
      kind: "scalar",
      T: 8
    }]),
    TIe = $e.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
      no: 1,
      name: "owner_cursor_user_id",
      kind: "scalar",
      T: 5
    }]),
    pIe = $e.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []),
    _Ie = $e.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
      no: 1,
      name: "user_summary",
      kind: "message",
      T: kIe,
      opt: !0
    }, {
      no: 2,
      name: "team_summary",
      kind: "message",
      T: uIe,
      opt: !0
    }, {
      no: 3,
      name: "team_limit_summary",
      kind: "message",
      T: gIe,
      opt: !0
    }]),
    kIe = $e.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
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
    uIe = $e.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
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
    gIe = $e.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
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
    EIe = $e.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9
    }]),
    vIe = $e.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
      no: 1,
      name: "worker",
      kind: "message",
      T: YRe
    }]),
    yIe = $e.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9
    }]),
    SIe = $e.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []),
    RIe = $e.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    IIe = $e.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
      no: 1,
      name: "results",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: Sye
      }
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    NIe = $e.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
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
    fIe = $e.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "trace_event",
      kind: "message",
      T: ede
    }]),
    OIe = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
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
      T: hIe,
      opt: !0
    }]),
    hIe = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: AIe
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: AIe
    }]),
    AIe = $e.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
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
    MIe = $e.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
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
    CIe = $e.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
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
    bIe = $e.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(_ce)
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: OIe,
      repeated: !0
    }, {
      no: 3,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    UIe = $e.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: CIe,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: bIe,
      oneof: "outcome"
    }]),
    PIe = $e.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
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
    DIe = $e.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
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
    LIe = $e.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(kce)
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    GIe = $e.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: DIe,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: LIe,
      oneof: "outcome"
    }]),
    wIe = $e.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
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
    FIe = $e.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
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
    BIe = $e.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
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
      T: qIe,
      oneof: "upload"
    }]),
    qIe = $e.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
      no: 1,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: wIe,
      repeated: !0
    }, {
      no: 3,
      name: "part_size_bytes",
      kind: "scalar",
      T: 3
    }], {
      localName: "PresignPromptUploadResponse_Multipart"
    }),
    xIe = $e.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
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
    VIe = $e.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(uce)
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3
    }]),
    KIe = $e.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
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
    YIe = $e.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []),
    jIe = $e.makeMessageType("aiserver.v1.Keyring", () => [{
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
      T: $e.getEnumType(gce)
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
    WIe = $e.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(Ece)
    }]),
    HIe = $e.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
      no: 1,
      name: "keyrings",
      kind: "message",
      T: jIe,
      repeated: !0
    }]),
    JIe = $e.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    zIe = $e.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: jIe,
      opt: !0
    }]),
    XIe = $e.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    $Ie = $e.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: jIe
    }]),
    QIe = $e.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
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
      T: kNe,
      repeated: !0
    }]),
    ZIe = $e.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: jIe
    }, {
      no: 2,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    eNe = $e.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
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
    aNe = $e.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
      no: 1,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    nNe = $e.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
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
    sNe = $e.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: jIe
    }]),
    oNe = $e.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    rNe = $e.makeMessageType("aiserver.v1.DeleteKeyringResponse", []),
    tNe = $e.makeMessageType("aiserver.v1.KeyringSecret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(VC)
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
    iNe = $e.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }]),
    mNe = $e.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: tNe,
      repeated: !0
    }]),
    lNe = $e.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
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
      T: $e.getEnumType(VC)
    }]),
    dNe = $e.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []),
    cNe = $e.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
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
      T: $e.getEnumType(VC),
      opt: !0
    }]),
    TNe = $e.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []),
    pNe = $e.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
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
    _Ne = $e.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []),
    kNe = $e.makeMessageType("aiserver.v1.KeyringGrant", () => [{
      no: 1,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(vce)
    }, {
      no: 2,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(yce)
    }]),
    uNe = $e.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }]),
    gNe = $e.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
      no: 1,
      name: "grants",
      kind: "message",
      T: kNe,
      repeated: !0
    }]),
    ENe = $e.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(vce)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(yce)
    }]),
    vNe = $e.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []),
    yNe = $e.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(vce)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "access_level",
      kind: "enum",
      T: $e.getEnumType(yce)
    }]),
    SNe = $e.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []),
    RNe = $e.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "principal_type",
      kind: "enum",
      T: $e.getEnumType(vce)
    }, {
      no: 3,
      name: "principal_id",
      kind: "scalar",
      T: 9
    }]),
    INe = $e.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []),
    NNe = $e.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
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
      T: fNe,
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
    fNe = $e.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
      no: 1,
      name: "speaker",
      kind: "enum",
      T: $e.getEnumType(ONe)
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
    ONe = $e.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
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
    hNe = $e.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "call",
      kind: "message",
      T: NNe
    }]),
    ANe = $e.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
      no: 1,
      name: "call",
      kind: "message",
      T: NNe
    }])