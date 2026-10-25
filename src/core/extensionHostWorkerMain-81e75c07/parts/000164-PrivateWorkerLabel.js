PrivateWorkerLabel = proto3.makeMessageType("aiserver.v1.PrivateWorkerLabel", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  PrivateWorkerPool = proto3.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(PrivateWorkerPoolScope)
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
    T: PrivateWorkerPoolRequestCounts,
    opt: !0
  }]),
  PrivateWorkerPoolRequestCounts = proto3.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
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
  ListPrivateWorkerPoolsRequest = proto3.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
    no: 1,
    name: "list_scope",
    kind: "enum",
    T: proto3.getEnumType(PrivateWorkerListScope)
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
  ListPrivateWorkerPoolsResponse = proto3.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
    no: 1,
    name: "pools",
    kind: "message",
    T: PrivateWorkerPool,
    repeated: !0
  }]),
  PlacementGrantTarget = proto3.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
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
  PlacementGrantConnectedWorker = proto3.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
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
  PlacementGrantOfflineWorker = proto3.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []),
  PlacementGrantPool = proto3.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
    no: 1,
    name: "connected_worker_count",
    kind: "scalar",
    T: 13
  }]),
  PlacementGrantEnvironment = proto3.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []),
  PlacementGrantRepo = proto3.makeMessageType("aiserver.v1.PlacementGrantRepo", []),
  PlacementGrantEntry = proto3.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: PlacementGrantTarget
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
    T: PlacementGrantConnectedWorker,
    oneof: "connection"
  }, {
    no: 5,
    name: "offline",
    kind: "message",
    T: PlacementGrantOfflineWorker,
    oneof: "connection"
  }, {
    no: 6,
    name: "pool",
    kind: "message",
    T: PlacementGrantPool,
    oneof: "connection"
  }, {
    no: 7,
    name: "environment",
    kind: "message",
    T: PlacementGrantEnvironment,
    oneof: "connection"
  }, {
    no: 8,
    name: "repo",
    kind: "message",
    T: PlacementGrantRepo,
    oneof: "connection"
  }]),
  PlacementGrantsView = proto3.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: PlacementGrantEntry,
    repeated: !0
  }]),
  ListPlacementGrantsRequest = proto3.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  ListPlacementGrantsResponse = proto3.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
    no: 1,
    name: "view",
    kind: "message",
    T: PlacementGrantsView
  }]),
  UpdatePlacementGrantsRequest = proto3.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "allow",
    kind: "message",
    T: PlacementGrantTarget,
    repeated: !0
  }, {
    no: 3,
    name: "revoke",
    kind: "message",
    T: PlacementGrantTarget,
    repeated: !0
  }]),
  UpdatePlacementGrantsResponse = proto3.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
    no: 1,
    name: "view",
    kind: "message",
    T: PlacementGrantsView
  }]),
  RegisterPrivateWorkerPoolRequest = proto3.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(PrivateWorkerPoolScope)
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
  RegisterPrivateWorkerPoolResponse = proto3.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
    no: 1,
    name: "registered",
    kind: "scalar",
    T: 8
  }]),
  DeregisterPrivateWorkerPoolRequest = proto3.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(PrivateWorkerPoolScope)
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
  DeregisterPrivateWorkerPoolResponse = proto3.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
    no: 1,
    name: "deregistered",
    kind: "scalar",
    T: 8
  }]),
  PrivateWorkerOwnerFilter = proto3.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
    no: 1,
    name: "owner_cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  GetPrivateWorkersSummaryRequest = proto3.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []),
  GetPrivateWorkersSummaryResponse = proto3.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
    no: 1,
    name: "user_summary",
    kind: "message",
    T: UserWorkerSummary,
    opt: !0
  }, {
    no: 2,
    name: "team_summary",
    kind: "message",
    T: TeamWorkerSummary,
    opt: !0
  }, {
    no: 3,
    name: "team_limit_summary",
    kind: "message",
    T: TeamWorkerLimitSummary,
    opt: !0
  }]),
  UserWorkerSummary = proto3.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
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
  TeamWorkerSummary = proto3.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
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
  TeamWorkerLimitSummary = proto3.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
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
  GetPrivateWorkerRequest = proto3.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  GetPrivateWorkerResponse = proto3.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
    no: 1,
    name: "worker",
    kind: "message",
    T: PrivateWorker
  }]),
  ReleasePrivateWorkerRequest = proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  ReleasePrivateWorkerResponse = proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []),
  BatchRefreshPullRequestStatusRequest = proto3.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
    no: 1,
    name: "bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  BatchRefreshPullRequestStatusResponse = proto3.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
    no: 1,
    name: "results",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: GetDetailedPullRequestStatusResponse
    }
  }, {
    no: 2,
    name: "failed_bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AttachAgentStartupTraceRequest = proto3.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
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
  AttachAgentStartupTraceResponse = proto3.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trace_event",
    kind: "message",
    T: AgentStartupTraceEvent
  }]),
  CloudCanvasDiagnostic = proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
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
    T: CloudCanvasDiagnosticRange,
    opt: !0
  }]),
  CloudCanvasDiagnosticRange = proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: CloudCanvasDiagnosticPosition
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: CloudCanvasDiagnosticPosition
  }]),
  CloudCanvasDiagnosticPosition = proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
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
  WriteCanvasRequest = proto3.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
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
  WriteCanvasOk = proto3.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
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
  WriteCanvasFailure2 = proto3.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(WriteCanvasFailReason2)
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: CloudCanvasDiagnostic,
    repeated: !0
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WriteCanvasResponse = proto3.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
    no: 1,
    name: "ok",
    kind: "message",
    T: WriteCanvasOk,
    oneof: "outcome"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: WriteCanvasFailure2,
    oneof: "outcome"
  }]),
  ReadCanvasRequest = proto3.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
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
  ReadCanvasOk = proto3.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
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
  ReadCanvasFailure2 = proto3.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(ReadCanvasFailReason2)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadCanvasResponse = proto3.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
    no: 1,
    name: "ok",
    kind: "message",
    T: ReadCanvasOk,
    oneof: "outcome"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: ReadCanvasFailure2,
    oneof: "outcome"
  }]),
  PromptUploadPart = proto3.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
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
  PresignPromptUploadRequest = proto3.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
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
  PresignPromptUploadResponse = proto3.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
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
    T: PresignPromptUploadResponse_Multipart,
    oneof: "upload"
  }]),
  PresignPromptUploadResponse_Multipart = proto3.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
    no: 1,
    name: "s3_upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: PromptUploadPart,
    repeated: !0
  }, {
    no: 3,
    name: "part_size_bytes",
    kind: "scalar",
    T: 3
  }], {
    localName: "PresignPromptUploadResponse_Multipart"
  }),
  CompletePromptUploadRequest = proto3.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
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
  CompletePromptUploadResponse = proto3.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PromptUploadCompletionStatus)
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  AbortPromptUploadRequest = proto3.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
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
  AbortPromptUploadResponse = proto3.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []),
  Keyring = proto3.makeMessageType("aiserver.v1.Keyring", () => [{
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
    T: proto3.getEnumType(KeyringScope)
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
  ListKeyringsRequest = proto3.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(KeyringListMode)
  }]),
  ListKeyringsResponse = proto3.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
    no: 1,
    name: "keyrings",
    kind: "message",
    T: Keyring,
    repeated: !0
  }]),
  GetKeyringRequest = proto3.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  GetKeyringResponse = proto3.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Keyring,
    opt: !0
  }]),
  CreateKeyringRequest = proto3.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  CreateKeyringResponse = proto3.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Keyring
  }]),
  CreateKeyringFromTeamSecretsRequest = proto3.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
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
    T: KeyringGrant,
    repeated: !0
  }]),
  CreateKeyringFromTeamSecretsResponse = proto3.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Keyring
  }, {
    no: 2,
    name: "copied_secret_count",
    kind: "scalar",
    T: 5
  }]),
  CopyTeamSecretsToKeyringRequest = proto3.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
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
  CopyTeamSecretsToKeyringResponse = proto3.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
    no: 1,
    name: "copied_secret_count",
    kind: "scalar",
    T: 5
  }]),
  RenameKeyringRequest = proto3.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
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
  RenameKeyringResponse = proto3.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
    no: 1,
    name: "keyring",
    kind: "message",
    T: Keyring
  }]),
  DeleteKeyringRequest = proto3.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteKeyringResponse = proto3.makeMessageType("aiserver.v1.DeleteKeyringResponse", []),
  KeyringSecret = proto3.makeMessageType("aiserver.v1.KeyringSecret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "level",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretLevel)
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
  ListKeyringSecretsRequest = proto3.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }]),
  ListKeyringSecretsResponse = proto3.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: KeyringSecret,
    repeated: !0
  }]),
  CreateKeyringSecretRequest = proto3.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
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
    T: proto3.getEnumType(BackgroundComposerSecretLevel)
  }]),
  CreateKeyringSecretResponse = proto3.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []),
  UpdateKeyringSecretRequest = proto3.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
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
    T: proto3.getEnumType(BackgroundComposerSecretLevel),
    opt: !0
  }]),
  UpdateKeyringSecretResponse = proto3.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []),
  RevokeKeyringSecretRequest = proto3.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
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
  RevokeKeyringSecretResponse = proto3.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []),
  KeyringGrant = proto3.makeMessageType("aiserver.v1.KeyringGrant", () => [{
    no: 1,
    name: "principal_type",
    kind: "enum",
    T: proto3.getEnumType(KeyringPrincipalType)
  }, {
    no: 2,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "access_level",
    kind: "enum",
    T: proto3.getEnumType(KeyringAccessLevel)
  }]),
  ListKeyringGrantsRequest = proto3.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }]),
  ListKeyringGrantsResponse = proto3.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
    no: 1,
    name: "grants",
    kind: "message",
    T: KeyringGrant,
    repeated: !0
  }]),
  GrantKeyringPermissionsRequest = proto3.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: proto3.getEnumType(KeyringPrincipalType)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "access_level",
    kind: "enum",
    T: proto3.getEnumType(KeyringAccessLevel)
  }]),
  GrantKeyringPermissionsResponse = proto3.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []),
  UpdateKeyringPermissionsRequest = proto3.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: proto3.getEnumType(KeyringPrincipalType)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "access_level",
    kind: "enum",
    T: proto3.getEnumType(KeyringAccessLevel)
  }]),
  UpdateKeyringPermissionsResponse = proto3.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []),
  RevokeKeyringPermissionsRequest = proto3.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
    no: 1,
    name: "keyring_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal_type",
    kind: "enum",
    T: proto3.getEnumType(KeyringPrincipalType)
  }, {
    no: 3,
    name: "principal_id",
    kind: "scalar",
    T: 9
  }]),
  RevokeKeyringPermissionsResponse = proto3.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []),
  CloudAgentVoiceCall = proto3.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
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
    T: CloudAgentVoiceCall_Turn,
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
  CloudAgentVoiceCall_Turn = proto3.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
    no: 1,
    name: "speaker",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentVoiceCall_Turn_Speaker)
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
  CloudAgentVoiceCall_Turn_Speaker = proto3.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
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
  SaveCloudAgentVoiceCallRequest = proto3.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "call",
    kind: "message",
    T: CloudAgentVoiceCall
  }]),
  SaveCloudAgentVoiceCallResponse = proto3.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
    no: 1,
    name: "call",
    kind: "message",
    T: CloudAgentVoiceCall
  }])