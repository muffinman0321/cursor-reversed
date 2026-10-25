var k8b = S.makeEnum("agent.v1.EntryType", [{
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
  w8b = S.makeEnum("agent.v1.BatchGetDiffErrorKind", [{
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
  C8b = S.makeEnum("agent.v1.ArtifactUploadStatus", [{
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
  T8b = S.makeEnum("agent.v1.ArtifactPathErrorKind", [{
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
  E8b = S.makeEnum("agent.v1.ArtifactRootKind", [{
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
  I8b = S.makeEnum("agent.v1.ArtifactUploadDispatchStatus", [{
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
  x8b = S.makeEnum("agent.v1.PersistArtifactToAgentStoreStatus", [{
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
  A8b = S.makeEnum("agent.v1.ArtifactRestoreStatus", [{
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
  R8b = S.makeEnum("agent.v1.DesktopLeaseActorKind", [{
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
  M8b = S.makeEnum("agent.v1.DesktopLeaseStatus", [{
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
  D8b = S.makeEnum("agent.v1.ResourceScope", [{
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
  P8b = S.makeEnum("agent.v1.ResourcePressure", [{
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
  L8b = S.makeMessageType("agent.v1.PingRequest", []),
  N8b = S.makeMessageType("agent.v1.PingResponse", []),
  O8b = S.makeMessageType("agent.v1.GetCapabilitiesRequest", []),
  F8b = S.makeMessageType("agent.v1.GetCapabilitiesResponse", () => [{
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
  B8b = S.makeMessageType("agent.v1.ReloadAgentSkillsRequest", []),
  U8b = S.makeMessageType("agent.v1.ReloadAgentSkillsResponse", []),
  $8b = S.makeMessageType("agent.v1.ReloadPluginsRequest", () => [{
    no: 1,
    name: "reload_targets",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  H8b = S.makeMessageType("agent.v1.ReloadPluginsResponse", []),
  W8b = S.makeMessageType("agent.v1.ExecRequest", () => [{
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
  G8b = S.makeMessageType("agent.v1.ExecResponse", () => [{
    no: 1,
    name: "stdout_event",
    kind: "message",
    T: j8b,
    oneof: "event"
  }, {
    no: 2,
    name: "stderr_event",
    kind: "message",
    T: V8b,
    oneof: "event"
  }, {
    no: 3,
    name: "exit_event",
    kind: "message",
    T: q8b,
    oneof: "event"
  }]),
  j8b = S.makeMessageType("agent.v1.StdoutEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  V8b = S.makeMessageType("agent.v1.StderrEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  q8b = S.makeMessageType("agent.v1.ExitEvent", () => [{
    no: 1,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }]),
  z8b = S.makeMessageType("agent.v1.ListDirectoryRequest", () => [{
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
  K8b = S.makeMessageType("agent.v1.ListDirectoryResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: Y8b,
    repeated: !0
  }]),
  Y8b = S.makeMessageType("agent.v1.DirectoryEntry", () => [{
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
    T: S.getEnumType(k8b)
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
  X8b = S.makeMessageType("agent.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  Z8b = S.makeMessageType("agent.v1.ReadTextFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  Q8b = S.makeMessageType("agent.v1.WriteTextFileRequest", () => [{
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
  J8b = S.makeMessageType("agent.v1.WriteTextFileResponse", []),
  e7b = S.makeMessageType("agent.v1.ReadBinaryFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  t7b = S.makeMessageType("agent.v1.ReadBinaryFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  n7b = S.makeMessageType("agent.v1.ExportFileRequest", () => [{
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
  i7b = S.makeMessageType("agent.v1.ExportFileMetadata", () => [{
    no: 1,
    name: "total_bytes",
    kind: "scalar",
    T: 4
  }]),
  r7b = S.makeMessageType("agent.v1.ExportFileResponse", () => [{
    no: 1,
    name: "content_chunk",
    kind: "scalar",
    T: 12,
    oneof: "payload"
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: i7b,
    oneof: "payload"
  }]),
  s7b = S.makeMessageType("agent.v1.WriteBinaryFileRequest", () => [{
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
  o7b = S.makeMessageType("agent.v1.WriteBinaryFileResponse", []),
  a7b = S.makeMessageType("agent.v1.GetWorkspaceChangesHashRequest", () => [{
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
  c7b = S.makeMessageType("agent.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  l7b = S.makeMessageType("agent.v1.BatchGetDiffRequest", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: u7b,
    repeated: !0
  }]),
  u7b = S.makeMessageType("agent.v1.BatchGetDiffItem", () => [{
    no: 1,
    name: "diff_request",
    kind: "message",
    T: rDe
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
  d7b = S.makeMessageType("agent.v1.BatchGetDiffResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: h7b,
    repeated: !0
  }]),
  h7b = S.makeMessageType("agent.v1.BatchGetDiffResult", () => [{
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
    T: Hue,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: m7b,
    oneof: "result"
  }, {
    no: 6,
    name: "unchanged",
    kind: "message",
    T: p7b,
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
  p7b = S.makeMessageType("agent.v1.BatchGetDiffUnchanged", []),
  m7b = S.makeMessageType("agent.v1.BatchGetDiffError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(w8b)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  q9p = S.makeMessageType("agent.v1.RefreshGithubAccessTokenRequest", () => [{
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
  z9p = S.makeMessageType("agent.v1.RefreshGithubAccessTokenResponse", () => [{
    no: 1,
    name: "exact_repo_path_applied",
    kind: "scalar",
    T: 8
  }]),
  g7b = S.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensRequest", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: q9p,
    repeated: !0
  }]),
  f7b = S.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: v7b,
    repeated: !0
  }]),
  v7b = S.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: z9p,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: _7b,
    oneof: "result"
  }]),
  _7b = S.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenError", []),
  b7b = S.makeMessageType("agent.v1.WarmRemoteAccessServerRequest", () => [{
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
  y7b = S.makeMessageType("agent.v1.WarmRemoteAccessServerResponse", []),
  S7b = S.makeMessageType("agent.v1.ListArtifactsRequest", () => [{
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
  k7b = S.makeMessageType("agent.v1.ArtifactUploadMetadata", () => [{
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
    T: S.getEnumType(C8b)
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
  w7b = S.makeMessageType("agent.v1.ArtifactPathError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(T8b)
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
  C7b = S.makeMessageType("agent.v1.ListArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: k7b,
    repeated: !0
  }, {
    no: 2,
    name: "path_errors",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: w7b
    }
  }, {
    no: 3,
    name: "root_kind",
    kind: "enum",
    T: S.getEnumType(E8b)
  }, {
    no: 4,
    name: "root_walk_skipped",
    kind: "scalar",
    T: 8
  }]),
  T7b = S.makeMessageType("agent.v1.UploadArtifactsRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: E7b,
    repeated: !0
  }, {
    no: 2,
    name: "wait_for_completion",
    kind: "scalar",
    T: 8
  }]),
  E7b = S.makeMessageType("agent.v1.ArtifactUploadInstruction", () => [{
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
  I7b = S.makeMessageType("agent.v1.ArtifactUploadDispatchResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(I8b)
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
  x7b = S.makeMessageType("agent.v1.UploadArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: I7b,
    repeated: !0
  }]),
  K9p = S.makeMessageType("agent.v1.PersistArtifactToAgentStoreInstruction", () => [{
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
  A7b = S.makeMessageType("agent.v1.PersistArtifactsToAgentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: K9p,
    repeated: !0
  }]),
  Y9p = S.makeMessageType("agent.v1.PersistArtifactToAgentStoreResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(x8b)
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  R7b = S.makeMessageType("agent.v1.PersistArtifactsToAgentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Y9p,
    repeated: !0
  }]),
  M7b = S.makeMessageType("agent.v1.PersistArtifactsToParentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: K9p,
    repeated: !0
  }]),
  D7b = S.makeMessageType("agent.v1.PersistArtifactsToParentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Y9p,
    repeated: !0
  }]),
  P7b = S.makeMessageType("agent.v1.RestoreArtifactInstruction", () => [{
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
  L7b = S.makeMessageType("agent.v1.RestoreArtifactResult", () => [{
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(A8b)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  N7b = S.makeMessageType("agent.v1.RestoreArtifactsRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: P7b,
    repeated: !0
  }]),
  O7b = S.makeMessageType("agent.v1.RestoreArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: L7b,
    repeated: !0
  }]),
  F7b = S.makeMessageType("agent.v1.GetMcpRefreshTokensRequest", []),
  B7b = S.makeMessageType("agent.v1.GetMcpRefreshTokensResponse", () => [{
    no: 1,
    name: "refresh_tokens",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  U7b = S.makeMessageType("agent.v1.UpdateEnvironmentVariablesRequest", () => [{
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
    T: $7b
  }]),
  $7b = S.makeMessageType("agent.v1.RunScopedOverlay", () => [{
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
  H7b = S.makeMessageType("agent.v1.UpdateEnvironmentVariablesResponse", () => [{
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
  W7b = S.makeMessageType("agent.v1.ScopedSecretValues", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  G7b = S.makeMessageType("agent.v1.SyncScopedSecretsRequest", () => [{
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
    T: W7b,
    opt: !0
  }]),
  j7b = S.makeMessageType("agent.v1.SyncScopedSecretsResponse", () => [{
    no: 1,
    name: "revision",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  V7b = S.makeMessageType("agent.v1.DownloadCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }]),
  q7b = S.makeMessageType("agent.v1.DownloadCursorServerResponse", () => [{
    no: 1,
    name: "already_downloaded",
    kind: "scalar",
    T: 8
  }]),
  z7b = S.makeMessageType("agent.v1.InstallPluginArtifactRequest", () => [{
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
  K7b = S.makeMessageType("agent.v1.InstallPluginArtifactResponse", []),
  Y7b = S.makeMessageType("agent.v1.LoadMcpServersRequest", () => [{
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
  X7b = S.makeMessageType("agent.v1.LoadMcpServersResponse", () => [{
    no: 1,
    name: "loaded_server_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Z7b = S.makeMessageType("agent.v1.DesktopLeaseAcquire", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  Q7b = S.makeMessageType("agent.v1.DesktopLeaseRelease", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  J7b = S.makeMessageType("agent.v1.DesktopLeaseGetState", []),
  e$b = S.makeMessageType("agent.v1.DesktopLeaseRequest", () => [{
    no: 1,
    name: "acquire",
    kind: "message",
    T: Z7b,
    oneof: "action"
  }, {
    no: 2,
    name: "release",
    kind: "message",
    T: Q7b,
    oneof: "action"
  }, {
    no: 3,
    name: "get_state",
    kind: "message",
    T: J7b,
    oneof: "action"
  }]),
  t$b = S.makeMessageType("agent.v1.DesktopLeaseOwner", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(R8b)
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
  n$b = S.makeMessageType("agent.v1.DesktopLeaseResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(M8b)
  }, {
    no: 2,
    name: "owner",
    kind: "message",
    T: t$b,
    opt: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  i$b = S.makeMessageType("agent.v1.ResourceLimits", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: S.getEnumType(D8b)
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
  X9p = S.makeMessageType("agent.v1.ResourceSample", () => [{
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
    T: S.getEnumType(P8b)
  }]),
  r$b = S.makeMessageType("agent.v1.GetResourceUsageRequest", () => [{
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
  Z9p = S.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
    no: 1,
    name: "limits",
    kind: "message",
    T: i$b
  }, {
    no: 2,
    name: "current",
    kind: "message",
    T: X9p
  }, {
    no: 3,
    name: "history",
    kind: "message",
    T: X9p,
    repeated: !0
  }, {
    no: 4,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }]);
yi(), Su();
var s$b = {
  typeName: "agent.v1.ControlService",
  methods: {
    ping: {
      name: "Ping",
      I: L8b,
      O: N8b,
      kind: se.Unary
    },
    getCapabilities: {
      name: "GetCapabilities",
      I: O8b,
      O: F8b,
      kind: se.Unary
    },
    exec: {
      name: "Exec",
      I: W8b,
      O: G8b,
      kind: se.ServerStreaming
    },
    listDirectory: {
      name: "ListDirectory",
      I: z8b,
      O: K8b,
      kind: se.Unary
    },
    readTextFile: {
      name: "ReadTextFile",
      I: X8b,
      O: Z8b,
      kind: se.Unary
    },
    writeTextFile: {
      name: "WriteTextFile",
      I: Q8b,
      O: J8b,
      kind: se.Unary
    },
    readBinaryFile: {
      name: "ReadBinaryFile",
      I: e7b,
      O: t7b,
      kind: se.Unary
    },
    writeBinaryFile: {
      name: "WriteBinaryFile",
      I: s7b,
      O: o7b,
      kind: se.Unary
    },
    exportFile: {
      name: "ExportFile",
      I: n7b,
      O: r7b,
      kind: se.ServerStreaming
    },
    getDiff: {
      name: "GetDiff",
      I: rDe,
      O: Hue,
      kind: se.Unary
    },
    batchGetDiff: {
      name: "BatchGetDiff",
      I: l7b,
      O: d7b,
      kind: se.Unary
    },
    getWorkspaceChangesHash: {
      name: "GetWorkspaceChangesHash",
      I: a7b,
      O: c7b,
      kind: se.Unary
    },
    refreshGithubAccessToken: {
      name: "RefreshGithubAccessToken",
      I: q9p,
      O: z9p,
      kind: se.Unary
    },
    batchRefreshGithubAccessTokens: {
      name: "BatchRefreshGithubAccessTokens",
      I: g7b,
      O: f7b,
      kind: se.Unary
    },
    warmRemoteAccessServer: {
      name: "WarmRemoteAccessServer",
      I: b7b,
      O: y7b,
      kind: se.Unary
    },
    listArtifacts: {
      name: "ListArtifacts",
      I: S7b,
      O: C7b,
      kind: se.Unary
    },
    uploadArtifacts: {
      name: "UploadArtifacts",
      I: T7b,
      O: x7b,
      kind: se.Unary
    },
    persistArtifactsToAgentStore: {
      name: "PersistArtifactsToAgentStore",
      I: A7b,
      O: R7b,
      kind: se.Unary
    },
    persistArtifactsToParentStore: {
      name: "PersistArtifactsToParentStore",
      I: M7b,
      O: D7b,
      kind: se.Unary
    },
    restoreArtifacts: {
      name: "RestoreArtifacts",
      I: N7b,
      O: O7b,
      kind: se.Unary
    },
    getMcpRefreshTokens: {
      name: "GetMcpRefreshTokens",
      I: F7b,
      O: B7b,
      kind: se.Unary
    },
    downloadCursorServer: {
      name: "DownloadCursorServer",
      I: V7b,
      O: q7b,
      kind: se.Unary
    },
    updateEnvironmentVariables: {
      name: "UpdateEnvironmentVariables",
      I: U7b,
      O: H7b,
      kind: se.Unary
    },
    syncScopedSecrets: {
      name: "SyncScopedSecrets",
      I: G7b,
      O: j7b,
      kind: se.Unary
    },
    reloadAgentSkills: {
      name: "ReloadAgentSkills",
      I: B8b,
      O: U8b,
      kind: se.Unary
    },
    reloadPlugins: {
      name: "ReloadPlugins",
      I: $8b,
      O: H8b,
      kind: se.Unary
    },
    installPluginArtifact: {
      name: "InstallPluginArtifact",
      I: z7b,
      O: K7b,
      kind: se.Unary
    },
    loadMcpServers: {
      name: "LoadMcpServers",
      I: Y7b,
      O: X7b,
      kind: se.Unary
    },
    desktopLease: {
      name: "DesktopLease",
      I: e$b,
      O: n$b,
      kind: se.Unary
    },
    getResourceUsage: {
      name: "GetResourceUsage",
      I: r$b,
      O: Z9p,
      kind: se.Unary
    }
  }
};
I(), uZ(), I(), yi(), uZ();
var o$b = S.makeMessageType("agent.v1.ExecStreamElement", () => [{
    no: 1,
    name: "exec_client_message",
    kind: "message",
    T: cTe,
    oneof: "element"
  }, {
    no: 2,
    name: "exec_client_control_message",
    kind: "message",
    T: Ioe,
    oneof: "element"
  }]),
  a$b = S.makeMessageType("agent.v1.ReadFileRequest", () => [{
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
  c$b = S.makeMessageType("agent.v1.ReadFileHeader", () => [{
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
  l$b = S.makeMessageType("agent.v1.ReadFileComplete", () => [{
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
  u$b = S.makeMessageType("agent.v1.ReadFileResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: c$b,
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
    T: l$b,
    oneof: "payload"
  }]);
yi();
var d$b = {
  typeName: "agent.v1.ExecService",
  methods: {
    exec: {
      name: "Exec",
      I: wte,
      O: o$b,
      kind: se.ServerStreaming
    },
    readFile: {
      name: "ReadFile",
      I: a$b,
      O: u$b,
      kind: se.ServerStreaming
    }
  }
};
I(), yi(), I(), yi();
var h$b = S.makeEnum("agent.v1.PrivateWorkerStatus", [{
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
  p$b = S.makeEnum("agent.v1.PrivateWorkerRefusal", [{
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
  m$b = S.makeMessageType("agent.v1.GetWorkerIdResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  g$b = S.makeMessageType("agent.v1.WatchStatusResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(h$b)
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
    T: S.getEnumType(p$b)
  }, {
    no: 7,
    name: "refusal_detail",
    kind: "scalar",
    T: 9
  }]),
  f$b = {
    typeName: "agent.v1.PrivateWorkerApiService",
    methods: {
      getWorkerId: {
        name: "GetWorkerId",
        I: JP,
        O: m$b,
        kind: se.Unary
      },
      watchStatus: {
        name: "WatchStatus",
        I: JP,
        O: g$b,
        kind: se.ServerStreaming
      }
    }
  };
I(), I(), yi();