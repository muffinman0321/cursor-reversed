var Cln = t.makeEnum("agent.v1.EntryType", [{
    no: 0,
    name: "ENTRY_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ENTRY_TYPE_FILE",
    localName: "FILE"
  }, {
    no: 2,
    name: "ENTRY_TYPE_DIRECTORY",
    localName: "DIRECTORY"
  }, {
    no: 3,
    name: "ENTRY_TYPE_SYMLINK",
    localName: "SYMLINK"
  }]),
  Iln = t.makeEnum("agent.v1.BatchGetDiffErrorKind", [{
    no: 0,
    name: "BATCH_GET_DIFF_ERROR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BATCH_GET_DIFF_ERROR_KIND_FETCH_FAILED",
    localName: "FETCH_FAILED"
  }, {
    no: 2,
    name: "BATCH_GET_DIFF_ERROR_KIND_DIFF_FAILED",
    localName: "DIFF_FAILED"
  }, {
    no: 3,
    name: "BATCH_GET_DIFF_ERROR_KIND_UNAUTHENTICATED",
    localName: "UNAUTHENTICATED"
  }, {
    no: 4,
    name: "BATCH_GET_DIFF_ERROR_KIND_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 5,
    name: "BATCH_GET_DIFF_ERROR_KIND_INTERNAL",
    localName: "INTERNAL"
  }]),
  Aln = t.makeEnum("agent.v1.ArtifactUploadStatus", [{
    no: 0,
    name: "ARTIFACT_UPLOAD_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_UPLOAD_STATUS_NOT_STARTED",
    localName: "NOT_STARTED"
  }, {
    no: 2,
    name: "ARTIFACT_UPLOAD_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 3,
    name: "ARTIFACT_UPLOAD_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 4,
    name: "ARTIFACT_UPLOAD_STATUS_FAILED",
    localName: "FAILED"
  }]),
  Nln = t.makeEnum("agent.v1.ArtifactPathErrorKind", [{
    no: 0,
    name: "ARTIFACT_PATH_ERROR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_PATH_ERROR_KIND_MISSING",
    localName: "MISSING"
  }, {
    no: 2,
    name: "ARTIFACT_PATH_ERROR_KIND_PERMISSION",
    localName: "PERMISSION"
  }, {
    no: 3,
    name: "ARTIFACT_PATH_ERROR_KIND_NOT_A_FILE",
    localName: "NOT_A_FILE"
  }, {
    no: 4,
    name: "ARTIFACT_PATH_ERROR_KIND_INVALID_PATH",
    localName: "INVALID_PATH"
  }, {
    no: 5,
    name: "ARTIFACT_PATH_ERROR_KIND_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  Mln = t.makeEnum("agent.v1.ArtifactRootKind", [{
    no: 0,
    name: "ARTIFACT_ROOT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_ROOT_KIND_LOCAL",
    localName: "LOCAL"
  }, {
    no: 2,
    name: "ARTIFACT_ROOT_KIND_AGENT_STORE_BACKED",
    localName: "AGENT_STORE_BACKED"
  }]),
  Oln = t.makeEnum("agent.v1.ArtifactUploadDispatchStatus", [{
    no: 0,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 2,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_REJECTED",
    localName: "REJECTED"
  }, {
    no: 3,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_SKIPPED_ALREADY_IN_PROGRESS",
    localName: "SKIPPED_ALREADY_IN_PROGRESS"
  }]),
  Pln = t.makeEnum("agent.v1.PersistArtifactToAgentStoreStatus", [{
    no: 0,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_PERSISTED",
    localName: "PERSISTED"
  }, {
    no: 2,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  bln = t.makeEnum("agent.v1.ArtifactRestoreStatus", [{
    no: 0,
    name: "ARTIFACT_RESTORE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_RESTORE_STATUS_RESTORED",
    localName: "RESTORED"
  }, {
    no: 2,
    name: "ARTIFACT_RESTORE_STATUS_SKIPPED_ALREADY_EXISTS",
    localName: "SKIPPED_ALREADY_EXISTS"
  }, {
    no: 3,
    name: "ARTIFACT_RESTORE_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  Dln = t.makeEnum("agent.v1.DesktopLeaseActorKind", [{
    no: 0,
    name: "DESKTOP_LEASE_ACTOR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESKTOP_LEASE_ACTOR_KIND_HUMAN",
    localName: "HUMAN"
  }, {
    no: 2,
    name: "DESKTOP_LEASE_ACTOR_KIND_AGENT",
    localName: "AGENT"
  }]),
  Uln = t.makeEnum("agent.v1.DesktopLeaseStatus", [{
    no: 0,
    name: "DESKTOP_LEASE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESKTOP_LEASE_STATUS_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "DESKTOP_LEASE_STATUS_BUSY",
    localName: "BUSY"
  }, {
    no: 3,
    name: "DESKTOP_LEASE_STATUS_INVALID_REQUEST",
    localName: "INVALID_REQUEST"
  }]),
  wln = t.makeEnum("agent.v1.ResourceScope", [{
    no: 0,
    name: "RESOURCE_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESOURCE_SCOPE_POD_VM",
    localName: "POD_VM"
  }, {
    no: 2,
    name: "RESOURCE_SCOPE_CONTAINER",
    localName: "CONTAINER"
  }, {
    no: 3,
    name: "RESOURCE_SCOPE_HOST",
    localName: "HOST"
  }]),
  Lln = t.makeEnum("agent.v1.ResourcePressure", [{
    no: 0,
    name: "RESOURCE_PRESSURE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESOURCE_PRESSURE_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "RESOURCE_PRESSURE_HIGH",
    localName: "HIGH"
  }]),
  Gln = t.makeMessageType("agent.v1.PingRequest", []),
  xln = t.makeMessageType("agent.v1.PingResponse", []),
  Bln = t.makeMessageType("agent.v1.GetCapabilitiesRequest", []),
  Fln = t.makeMessageType("agent.v1.GetCapabilitiesResponse", () => [{
    no: 1,
    name: "computer_use_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "install_plugin_artifact_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "computer_use_key_stroke_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "computer_use_native_x11_driver_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "batch_refresh_github_access_tokens_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  qln = t.makeMessageType("agent.v1.ReloadAgentSkillsRequest", []),
  Hln = t.makeMessageType("agent.v1.ReloadAgentSkillsResponse", []),
  Vln = t.makeMessageType("agent.v1.ReloadPluginsRequest", () => [{
    no: 1,
    name: "reload_targets",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Wln = t.makeMessageType("agent.v1.ReloadPluginsResponse", []),
  Kln = t.makeMessageType("agent.v1.ExecRequest", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "args",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "environment",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  $ln = t.makeMessageType("agent.v1.ExecResponse", () => [{
    no: 1,
    name: "stdout_event",
    kind: "message",
    T: zln,
    oneof: "event"
  }, {
    no: 2,
    name: "stderr_event",
    kind: "message",
    T: Yln,
    oneof: "event"
  }, {
    no: 3,
    name: "exit_event",
    kind: "message",
    T: jln,
    oneof: "event"
  }]),
  zln = t.makeMessageType("agent.v1.StdoutEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  Yln = t.makeMessageType("agent.v1.StderrEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  jln = t.makeMessageType("agent.v1.ExitEvent", () => [{
    no: 1,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }]),
  Xln = t.makeMessageType("agent.v1.ListDirectoryRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_hidden",
    kind: "scalar",
    T: 8
  }]),
  Jln = t.makeMessageType("agent.v1.ListDirectoryResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: Qln,
    repeated: !0
  }]),
  Qln = t.makeMessageType("agent.v1.DirectoryEntry", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: t.getEnumType(Cln)
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "modified_at_unix_ms",
    kind: "scalar",
    T: 3
  }]),
  Zln = t.makeMessageType("agent.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  emn = t.makeMessageType("agent.v1.ReadTextFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  nmn = t.makeMessageType("agent.v1.WriteTextFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  amn = t.makeMessageType("agent.v1.WriteTextFileResponse", []),
  tmn = t.makeMessageType("agent.v1.ReadBinaryFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  rmn = t.makeMessageType("agent.v1.ReadBinaryFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  smn = t.makeMessageType("agent.v1.ExportFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_root_path",
    kind: "scalar",
    T: 9
  }]),
  omn = t.makeMessageType("agent.v1.ExportFileMetadata", () => [{
    no: 1,
    name: "total_bytes",
    kind: "scalar",
    T: 4
  }]),
  imn = t.makeMessageType("agent.v1.ExportFileResponse", () => [{
    no: 1,
    name: "content_chunk",
    kind: "scalar",
    T: 12,
    oneof: "payload"
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: omn,
    oneof: "payload"
  }]),
  lmn = t.makeMessageType("agent.v1.WriteBinaryFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  mmn = t.makeMessageType("agent.v1.WriteBinaryFileResponse", []),
  cmn = t.makeMessageType("agent.v1.GetWorkspaceChangesHashRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }]),
  dmn = t.makeMessageType("agent.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  umn = t.makeMessageType("agent.v1.BatchGetDiffRequest", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: pmn,
    repeated: !0
  }]),
  pmn = t.makeMessageType("agent.v1.BatchGetDiffItem", () => [{
    no: 1,
    name: "diff_request",
    kind: "message",
    T: zd
  }, {
    no: 2,
    name: "fetch_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "known_base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "known_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "known_workspace_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "use_cat_file_batch",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _mn = t.makeMessageType("agent.v1.BatchGetDiffResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Tmn,
    repeated: !0
  }]),
  Tmn = t.makeMessageType("agent.v1.BatchGetDiffResult", () => [{
    no: 1,
    name: "item_index",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "fetched_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "failed_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: Yd,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: kmn,
    oneof: "result"
  }, {
    no: 6,
    name: "unchanged",
    kind: "message",
    T: gmn,
    oneof: "result"
  }, {
    no: 7,
    name: "resolved_base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "resolved_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "resolved_workspace_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gmn = t.makeMessageType("agent.v1.BatchGetDiffUnchanged", []),
  kmn = t.makeMessageType("agent.v1.BatchGetDiffError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Iln)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  CX = t.makeMessageType("agent.v1.RefreshGithubAccessTokenRequest", () => [{
    no: 1,
    name: "github_access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "clone_username",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "exact_repo_path",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "rewrite_from_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  IX = t.makeMessageType("agent.v1.RefreshGithubAccessTokenResponse", () => [{
    no: 1,
    name: "exact_repo_path_applied",
    kind: "scalar",
    T: 8
  }]),
  vmn = t.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensRequest", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: CX,
    repeated: !0
  }]),
  hmn = t.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: fmn,
    repeated: !0
  }]),
  fmn = t.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: IX,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Emn,
    oneof: "result"
  }]),
  Emn = t.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenError", []),
  Rmn = t.makeMessageType("agent.v1.WarmRemoteAccessServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "connection_token",
    kind: "scalar",
    T: 9
  }]),
  Smn = t.makeMessageType("agent.v1.WarmRemoteAccessServerResponse", []),
  ymn = t.makeMessageType("agent.v1.ListArtifactsRequest", () => [{
    no: 1,
    name: "extra_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "skip_root_walk_when_store_backed",
    kind: "scalar",
    T: 8
  }]),
  Cmn = t.makeMessageType("agent.v1.ArtifactUploadMetadata", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "updated_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Aln)
  }, {
    no: 5,
    name: "bytes_uploaded",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "last_error",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "upload_attempts",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "last_started_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "last_finished_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Imn = t.makeMessageType("agent.v1.ArtifactPathError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Nln)
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Amn = t.makeMessageType("agent.v1.ListArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: Cmn,
    repeated: !0
  }, {
    no: 2,
    name: "path_errors",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Imn
    }
  }, {
    no: 3,
    name: "root_kind",
    kind: "enum",
    T: t.getEnumType(Mln)
  }, {
    no: 4,
    name: "root_walk_skipped",
    kind: "scalar",
    T: 8
  }]),
  Nmn = t.makeMessageType("agent.v1.UploadArtifactsRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: Mmn,
    repeated: !0
  }, {
    no: 2,
    name: "wait_for_completion",
    kind: "scalar",
    T: 8
  }]),
  Mmn = t.makeMessageType("agent.v1.ArtifactUploadInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "method",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "content_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "slack_upload_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "slack_file_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Omn = t.makeMessageType("agent.v1.ArtifactUploadDispatchResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Oln)
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "slack_file_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Pmn = t.makeMessageType("agent.v1.UploadArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Omn,
    repeated: !0
  }]),
  AX = t.makeMessageType("agent.v1.PersistArtifactToAgentStoreInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  bmn = t.makeMessageType("agent.v1.PersistArtifactsToAgentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: AX,
    repeated: !0
  }]),
  NX = t.makeMessageType("agent.v1.PersistArtifactToAgentStoreResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Pln)
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Dmn = t.makeMessageType("agent.v1.PersistArtifactsToAgentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: NX,
    repeated: !0
  }]),
  Umn = t.makeMessageType("agent.v1.PersistArtifactsToParentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: AX,
    repeated: !0
  }]),
  wmn = t.makeMessageType("agent.v1.PersistArtifactsToParentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: NX,
    repeated: !0
  }]),
  Lmn = t.makeMessageType("agent.v1.RestoreArtifactInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "download_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "updated_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Gmn = t.makeMessageType("agent.v1.RestoreArtifactResult", () => [{
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(bln)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  xmn = t.makeMessageType("agent.v1.RestoreArtifactsRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: Lmn,
    repeated: !0
  }]),
  Bmn = t.makeMessageType("agent.v1.RestoreArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Gmn,
    repeated: !0
  }]),
  Fmn = t.makeMessageType("agent.v1.GetMcpRefreshTokensRequest", []),
  qmn = t.makeMessageType("agent.v1.GetMcpRefreshTokensResponse", () => [{
    no: 1,
    name: "refresh_tokens",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  Hmn = t.makeMessageType("agent.v1.UpdateEnvironmentVariablesRequest", () => [{
    no: 1,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 2,
    name: "replace",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "restore_previous_values",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "run_scoped_overlay",
    kind: "message",
    T: Vmn
  }]),
  Vmn = t.makeMessageType("agent.v1.RunScopedOverlay", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "release",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "holder",
    kind: "scalar",
    T: 9
  }]),
  Wmn = t.makeMessageType("agent.v1.UpdateEnvironmentVariablesResponse", () => [{
    no: 1,
    name: "applied",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "removed",
    kind: "scalar",
    T: 13
  }]),
  Kmn = t.makeMessageType("agent.v1.ScopedSecretValues", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  $mn = t.makeMessageType("agent.v1.SyncScopedSecretsRequest", () => [{
    no: 1,
    name: "scope_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "secrets",
    kind: "message",
    T: Kmn,
    opt: !0
  }]),
  zmn = t.makeMessageType("agent.v1.SyncScopedSecretsResponse", () => [{
    no: 1,
    name: "revision",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Ymn = t.makeMessageType("agent.v1.DownloadCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }]),
  jmn = t.makeMessageType("agent.v1.DownloadCursorServerResponse", () => [{
    no: 1,
    name: "already_downloaded",
    kind: "scalar",
    T: 8
  }]),
  Xmn = t.makeMessageType("agent.v1.InstallPluginArtifactRequest", () => [{
    no: 1,
    name: "download_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_root",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "artifact_digest",
    kind: "scalar",
    T: 9
  }]),
  Jmn = t.makeMessageType("agent.v1.InstallPluginArtifactResponse", []),
  Qmn = t.makeMessageType("agent.v1.LoadMcpServersRequest", () => [{
    no: 1,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "remove_missing",
    kind: "scalar",
    T: 8
  }]),
  Zmn = t.makeMessageType("agent.v1.LoadMcpServersResponse", () => [{
    no: 1,
    name: "loaded_server_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ecn = t.makeMessageType("agent.v1.DesktopLeaseAcquire", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  ncn = t.makeMessageType("agent.v1.DesktopLeaseRelease", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  acn = t.makeMessageType("agent.v1.DesktopLeaseGetState", []),
  tcn = t.makeMessageType("agent.v1.DesktopLeaseRequest", () => [{
    no: 1,
    name: "acquire",
    kind: "message",
    T: ecn,
    oneof: "action"
  }, {
    no: 2,
    name: "release",
    kind: "message",
    T: ncn,
    oneof: "action"
  }, {
    no: 3,
    name: "get_state",
    kind: "message",
    T: acn,
    oneof: "action"
  }]),
  rcn = t.makeMessageType("agent.v1.DesktopLeaseOwner", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Dln)
  }, {
    no: 2,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_unix_ms",
    kind: "scalar",
    T: 3
  }]),
  scn = t.makeMessageType("agent.v1.DesktopLeaseResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Uln)
  }, {
    no: 2,
    name: "owner",
    kind: "message",
    T: rcn,
    opt: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  ocn = t.makeMessageType("agent.v1.ResourceLimits", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(wln)
  }, {
    no: 2,
    name: "memory_limit_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "cpu_limit_mcores",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "disk_limit_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "display_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  MX = t.makeMessageType("agent.v1.ResourceSample", () => [{
    no: 1,
    name: "sampled_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "memory_used_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "memory_available_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "cpu_used_mcores",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "disk_used_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "pressure",
    kind: "enum",
    T: t.getEnumType(Lln)
  }]),
  icn = t.makeMessageType("agent.v1.GetResourceUsageRequest", () => [{
    no: 1,
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "omit_history",
    kind: "scalar",
    T: 8
  }]),
  OX = t.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
    no: 1,
    name: "limits",
    kind: "message",
    T: ocn
  }, {
    no: 2,
    name: "current",
    kind: "message",
    T: MX
  }, {
    no: 3,
    name: "history",
    kind: "message",
    T: MX,
    repeated: !0
  }, {
    no: 4,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }]),
  lcn = {
    typeName: "agent.v1.ControlService",
    methods: {
      ping: {
        name: "Ping",
        I: Gln,
        O: xln,
        kind: c.Unary
      },
      getCapabilities: {
        name: "GetCapabilities",
        I: Bln,
        O: Fln,
        kind: c.Unary
      },
      exec: {
        name: "Exec",
        I: Kln,
        O: $ln,
        kind: c.ServerStreaming
      },
      listDirectory: {
        name: "ListDirectory",
        I: Xln,
        O: Jln,
        kind: c.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: Zln,
        O: emn,
        kind: c.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: nmn,
        O: amn,
        kind: c.Unary
      },
      readBinaryFile: {
        name: "ReadBinaryFile",
        I: tmn,
        O: rmn,
        kind: c.Unary
      },
      writeBinaryFile: {
        name: "WriteBinaryFile",
        I: lmn,
        O: mmn,
        kind: c.Unary
      },
      exportFile: {
        name: "ExportFile",
        I: smn,
        O: imn,
        kind: c.ServerStreaming
      },
      getDiff: {
        name: "GetDiff",
        I: zd,
        O: Yd,
        kind: c.Unary
      },
      batchGetDiff: {
        name: "BatchGetDiff",
        I: umn,
        O: _mn,
        kind: c.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: cmn,
        O: dmn,
        kind: c.Unary
      },
      refreshGithubAccessToken: {
        name: "RefreshGithubAccessToken",
        I: CX,
        O: IX,
        kind: c.Unary
      },
      batchRefreshGithubAccessTokens: {
        name: "BatchRefreshGithubAccessTokens",
        I: vmn,
        O: hmn,
        kind: c.Unary
      },
      warmRemoteAccessServer: {
        name: "WarmRemoteAccessServer",
        I: Rmn,
        O: Smn,
        kind: c.Unary
      },
      listArtifacts: {
        name: "ListArtifacts",
        I: ymn,
        O: Amn,
        kind: c.Unary
      },
      uploadArtifacts: {
        name: "UploadArtifacts",
        I: Nmn,
        O: Pmn,
        kind: c.Unary
      },
      persistArtifactsToAgentStore: {
        name: "PersistArtifactsToAgentStore",
        I: bmn,
        O: Dmn,
        kind: c.Unary
      },
      persistArtifactsToParentStore: {
        name: "PersistArtifactsToParentStore",
        I: Umn,
        O: wmn,
        kind: c.Unary
      },
      restoreArtifacts: {
        name: "RestoreArtifacts",
        I: xmn,
        O: Bmn,
        kind: c.Unary
      },
      getMcpRefreshTokens: {
        name: "GetMcpRefreshTokens",
        I: Fmn,
        O: qmn,
        kind: c.Unary
      },
      downloadCursorServer: {
        name: "DownloadCursorServer",
        I: Ymn,
        O: jmn,
        kind: c.Unary
      },
      updateEnvironmentVariables: {
        name: "UpdateEnvironmentVariables",
        I: Hmn,
        O: Wmn,
        kind: c.Unary
      },
      syncScopedSecrets: {
        name: "SyncScopedSecrets",
        I: $mn,
        O: zmn,
        kind: c.Unary
      },
      reloadAgentSkills: {
        name: "ReloadAgentSkills",
        I: qln,
        O: Hln,
        kind: c.Unary
      },
      reloadPlugins: {
        name: "ReloadPlugins",
        I: Vln,
        O: Wln,
        kind: c.Unary
      },
      installPluginArtifact: {
        name: "InstallPluginArtifact",
        I: Xmn,
        O: Jmn,
        kind: c.Unary
      },
      loadMcpServers: {
        name: "LoadMcpServers",
        I: Qmn,
        O: Zmn,
        kind: c.Unary
      },
      desktopLease: {
        name: "DesktopLease",
        I: tcn,
        O: scn,
        kind: c.Unary
      },
      getResourceUsage: {
        name: "GetResourceUsage",
        I: icn,
        O: OX,
        kind: c.Unary
      }
    }
  };
T(), T();
var mcn = t.makeMessageType("agent.v1.ExecStreamElement", () => [{
    no: 1,
    name: "exec_client_message",
    kind: "message",
    T: dy,
    oneof: "element"
  }, {
    no: 2,
    name: "exec_client_control_message",
    kind: "message",
    T: my,
    oneof: "element"
  }]),
  ccn = t.makeMessageType("agent.v1.ReadFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "offset",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "length",
    kind: "scalar",
    T: 4
  }]),
  dcn = t.makeMessageType("agent.v1.ReadFileHeader", () => [{
    no: 1,
    name: "size",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "real_path",
    kind: "scalar",
    T: 9
  }]),
  ucn = t.makeMessageType("agent.v1.ReadFileComplete", () => [{
    no: 1,
    name: "size",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "sha256",
    kind: "scalar",
    T: 12
  }]),
  pcn = t.makeMessageType("agent.v1.ReadFileResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: dcn,
    oneof: "payload"
  }, {
    no: 2,
    name: "chunk",
    kind: "scalar",
    T: 12,
    oneof: "payload"
  }, {
    no: 3,
    name: "complete",
    kind: "message",
    T: ucn,
    oneof: "payload"
  }]),
  _cn = {
    typeName: "agent.v1.ExecService",
    methods: {
      exec: {
        name: "Exec",
        I: cy,
        O: mcn,
        kind: c.ServerStreaming
      },
      readFile: {
        name: "ReadFile",
        I: ccn,
        O: pcn,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();
var Tcn = t.makeEnum("agent.v1.PrivateWorkerStatus", [{
    no: 0,
    name: "PRIVATE_WORKER_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_STATUS_DISCONNECTED",
    localName: "DISCONNECTED"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_STATUS_READY",
    localName: "READY"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_STATUS_CLAIMED",
    localName: "CLAIMED"
  }]),
  gcn = t.makeEnum("agent.v1.PrivateWorkerRefusal", [{
    no: 0,
    name: "PRIVATE_WORKER_REFUSAL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_REFUSAL_WORKER_LIMIT",
    localName: "WORKER_LIMIT"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_REFUSAL_RECONNECT_RATE_LIMIT",
    localName: "RECONNECT_RATE_LIMIT"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_REFUSAL_AUTH_INVALID",
    localName: "AUTH_INVALID"
  }]),
  kcn = t.makeMessageType("agent.v1.GetWorkerIdResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  vcn = t.makeMessageType("agent.v1.WatchStatusResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Tcn)
  }, {
    no: 3,
    name: "connected",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "claimed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "reports_bridge_acceptance",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "refusal",
    kind: "enum",
    T: t.getEnumType(gcn)
  }, {
    no: 7,
    name: "refusal_detail",
    kind: "scalar",
    T: 9
  }]),
  hcn = {
    typeName: "agent.v1.PrivateWorkerApiService",
    methods: {
      getWorkerId: {
        name: "GetWorkerId",
        I: aa,
        O: kcn,
        kind: c.Unary
      },
      watchStatus: {
        name: "WatchStatus",
        I: aa,
        O: vcn,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();