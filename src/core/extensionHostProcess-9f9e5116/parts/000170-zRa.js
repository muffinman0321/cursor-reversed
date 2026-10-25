zRa = t.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(PL)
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
    T: YRa,
    opt: !0
  }]),
  YRa = t.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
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
  jRa = t.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
    no: 1,
    name: "list_scope",
    kind: "enum",
    T: t.getEnumType(ire)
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
  XRa = t.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
    no: 1,
    name: "pools",
    kind: "message",
    T: zRa,
    repeated: !0
  }]),
  VL = t.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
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
  JRa = t.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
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
  QRa = t.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []),
  ZRa = t.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
    no: 1,
    name: "connected_worker_count",
    kind: "scalar",
    T: 13
  }]),
  eSa = t.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []),
  nSa = t.makeMessageType("aiserver.v1.PlacementGrantRepo", []),
  aSa = t.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: VL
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
    T: JRa,
    oneof: "connection"
  }, {
    no: 5,
    name: "offline",
    kind: "message",
    T: QRa,
    oneof: "connection"
  }, {
    no: 6,
    name: "pool",
    kind: "message",
    T: ZRa,
    oneof: "connection"
  }, {
    no: 7,
    name: "environment",
    kind: "message",
    T: eSa,
    oneof: "connection"
  }, {
    no: 8,
    name: "repo",
    kind: "message",
    T: nSa,
    oneof: "connection"
  }]),
  Hre = t.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: aSa,
    repeated: !0
  }]),
  tSa = t.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  rSa = t.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
    no: 1,
    name: "view",
    kind: "message",
    T: Hre
  }]),
  sSa = t.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "allow",
    kind: "message",
    T: VL,
    repeated: !0
  }, {
    no: 3,
    name: "revoke",
    kind: "message",
    T: VL,
    repeated: !0
  }]),
  oSa = t.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
    no: 1,
    name: "view",
    kind: "message",
    T: Hre
  }]),
  iSa = t.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(PL)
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
  lSa = t.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
    no: 1,
    name: "registered",
    kind: "scalar",
    T: 8
  }]),
  mSa = t.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(PL)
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
  cSa = t.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
    no: 1,
    name: "deregistered",
    kind: "scalar",
    T: 8
  }]),
  dSa = t.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
    no: 1,
    name: "owner_cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  uSa = t.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []),
  pSa = t.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
    no: 1,
    name: "user_summary",
    kind: "message",
    T: _Sa,
    opt: !0
  }, {
    no: 2,
    name: "team_summary",
    kind: "message",
    T: TSa,
    opt: !0
  }, {
    no: 3,
    name: "team_limit_summary",
    kind: "message",
    T: gSa,
    opt: !0
  }]),
  _Sa = t.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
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
  TSa = t.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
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
  gSa = t.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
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
  kSa = t.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  vSa = t.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
    no: 1,
    name: "worker",
    kind: "message",
    T: HL
  }]),
  hSa = t.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  fSa = t.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []),
  ESa = t.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
    no: 1,
    name: "bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  RSa = t.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
    no: 1,
    name: "results",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: xre
    }
  }, {
    no: 2,
    name: "failed_bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SSa = t.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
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
  ySa = t.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trace_event",
    kind: "message",
    T: Sda
  }]),
  CSa = t.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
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
    T: ISa,
    opt: !0
  }]),
  ISa = t.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Vre
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: Vre
  }]),
  Vre = t.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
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
  ASa = t.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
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
  NSa = t.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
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
  MSa = t.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(hua)
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: CSa,
    repeated: !0
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  OSa = t.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
    no: 1,
    name: "ok",
    kind: "message",
    T: NSa,
    oneof: "outcome"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: MSa,
    oneof: "outcome"
  }]),
  PSa = t.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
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
  bSa = t.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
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
  DSa = t.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(fua)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  USa = t.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
    no: 1,
    name: "ok",
    kind: "message",
    T: bSa,
    oneof: "outcome"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: DSa,
    oneof: "outcome"
  }]),
  wSa = t.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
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
  LSa = t.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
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
  GSa = t.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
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
    T: xSa,
    oneof: "upload"
  }]),
  xSa = t.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
    no: 1,
    name: "s3_upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: wSa,
    repeated: !0
  }, {
    no: 3,
    name: "part_size_bytes",
    kind: "scalar",
    T: 3
  }], {
    localName: "PresignPromptUploadResponse_Multipart"
  }),
  BSa = t.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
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
  FSa = t.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Eua)
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  qSa = t.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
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
  HSa = t.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []),
  Ag = t.makeMessageType("aiserver.v1.Keyring", () => [{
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
    T: t.getEnumType(Rua)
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
  VSa = t.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Sua)
  }]),
  WSa = t.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
    no: 1,
    name: "keyrings",
    kind: "message",
    T: Ag,
    repeated: !0
  }]),
  KSa = t.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  $Sa = t.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Ag,
    opt: !0
  }]),
  zSa = t.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  YSa = t.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Ag
  }]),
  jSa = t.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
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
    T: Wre,
    repeated: !0
  }]),
  XSa = t.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Ag
  }, {
    no: 2,
    name: "copied_secret_count",
    kind: "scalar",
    T: 5
  }]),
  JSa = t.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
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
  QSa = t.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
    no: 1,
    name: "copied_secret_count",
    kind: "scalar",
    T: 5
  }]),
  ZSa = t.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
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
  e1a = t.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Ag
  }]),
  n1a = t.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  a1a = t.makeMessageType("aiserver.v1.DeleteKeyringResponse", []),
  t1a = t.makeMessageType("aiserver.v1.KeyringSecret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "level",
    kind: "enum",
    T: t.getEnumType(Hm)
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
  r1a = t.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }]),
  s1a = t.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: t1a,
    repeated: !0
  }]),
  o1a = t.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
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
    T: t.getEnumType(Hm)
  }]),
  i1a = t.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []),
  l1a = t.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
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
    T: t.getEnumType(Hm),
    opt: !0
  }]),
  m1a = t.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []),
  c1a = t.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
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
  d1a = t.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []),
  Wre = t.makeMessageType("aiserver.v1.KeyringGrant", () => [{
    no: 1,
    name: "principal_type",
    kind: "enum",
    T: t.getEnumType(kC)
  }, {
    no: 2,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "access_level",
    kind: "enum",
    T: t.getEnumType(bL)
  }]),
  u1a = t.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }]),
  p1a = t.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
    no: 1,
    name: "grants",
    kind: "message",
    T: Wre,
    repeated: !0
  }]),
  _1a = t.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: t.getEnumType(kC)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "access_level",
    kind: "enum",
    T: t.getEnumType(bL)
  }]),
  T1a = t.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []),
  g1a = t.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: t.getEnumType(kC)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "access_level",
    kind: "enum",
    T: t.getEnumType(bL)
  }]),
  k1a = t.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []),
  v1a = t.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: t.getEnumType(kC)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }]),
  h1a = t.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []),
  Kre = t.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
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
    T: f1a,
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
  f1a = t.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
    no: 1,
    name: "speaker",
    kind: "enum",
    T: t.getEnumType(E1a)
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
  E1a = t.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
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
  R1a = t.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "call",
    kind: "message",
    T: Kre
  }]),
  S1a = t.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
    no: 1,
    name: "call",
    kind: "message",
    T: Kre
  }])