T();
var obe = t.makeMessageType("aiserver.v1.LspSubgraphPosition", () => [{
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
  ibe = t.makeMessageType("aiserver.v1.LspSubgraphRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_character",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_character",
    kind: "scalar",
    T: 5
  }]),
  lbe = t.makeMessageType("aiserver.v1.LspSubgraphContextItem", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "range",
    kind: "message",
    T: ibe,
    opt: !0
  }]),
  yb = t.makeMessageType("aiserver.v1.LspSubgraphFullContext", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "symbol_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "positions",
    kind: "message",
    T: obe,
    repeated: !0
  }, {
    no: 4,
    name: "context_items",
    kind: "message",
    T: lbe,
    repeated: !0
  }, {
    no: 5,
    name: "score",
    kind: "scalar",
    T: 2
  }]);
T();
var mbe = t.makeEnum("aiserver.v1.FSUploadErrorType", [{
    no: 0,
    name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"
  }]),
  cbe = t.makeEnum("aiserver.v1.FSSyncErrorType", [{
    no: 0,
    name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"
  }]),
  iH = t.makeMessageType("aiserver.v1.FSUploadFileRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lH = t.makeMessageType("aiserver.v1.FSUploadFileResponse", () => [{
    no: 1,
    name: "error",
    kind: "enum",
    T: t.getEnumType(mbe)
  }]),
  iT = t.makeMessageType("aiserver.v1.FilesyncUpdateWithModelVersion", () => [{
    no: 1,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "updates",
    kind: "message",
    T: dbe,
    repeated: !0
  }, {
    no: 4,
    name: "expected_file_length",
    kind: "scalar",
    T: 5
  }]),
  dbe = t.makeMessageType("aiserver.v1.SingleUpdateRequest", () => [{
    no: 1,
    name: "start_position",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_position",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "change_length",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "replaced_string",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "range",
    kind: "message",
    T: Ot
  }]),
  mH = t.makeMessageType("aiserver.v1.FSSyncFileRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "filesync_updates",
    kind: "message",
    T: iT,
    repeated: !0
  }, {
    no: 5,
    name: "sha256_hash",
    kind: "scalar",
    T: 9
  }]),
  cH = t.makeMessageType("aiserver.v1.FSSyncFileResponse", () => [{
    no: 1,
    name: "error",
    kind: "enum",
    T: t.getEnumType(cbe)
  }]),
  ube = t.makeMessageType("aiserver.v1.FSIsEnabledForUserRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  pbe = t.makeMessageType("aiserver.v1.FSIsEnabledForUserResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  _be = t.makeMessageType("aiserver.v1.FSGetFileContentsRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "filesync_updates",
    kind: "message",
    T: iT,
    repeated: !0
  }, {
    no: 6,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "earliest_time",
    kind: "message",
    T: D,
    opt: !0
  }]),
  Tbe = t.makeMessageType("aiserver.v1.FSGetFileContentsResponse", () => [{
    no: 1,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gbe = t.makeMessageType("aiserver.v1.FileRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requested_version",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "sha256_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "required",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "earliest_time",
    kind: "message",
    T: D,
    opt: !0
  }]),
  kbe = t.makeMessageType("aiserver.v1.FSGetMultiFileContentsRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "filesync_updates",
    kind: "message",
    T: iT,
    repeated: !0
  }, {
    no: 3,
    name: "file_requests",
    kind: "message",
    T: gbe,
    repeated: !0
  }, {
    no: 4,
    name: "get_all_recent_files",
    kind: "scalar",
    T: 8
  }]),
  vbe = t.makeMessageType("aiserver.v1.FileRetrieved", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "last_modified",
    kind: "message",
    T: D
  }]),
  hbe = t.makeMessageType("aiserver.v1.FSGetMultiFileContentsResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: vbe,
    repeated: !0
  }]),
  fbe = t.makeMessageType("aiserver.v1.FSInternalHealthCheckRequest", () => [{
    no: 1,
    name: "from_server",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Ebe = t.makeMessageType("aiserver.v1.FSInternalHealthCheckResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Rbe = t.makeMessageType("aiserver.v1.FSConfigRequest", []),
  Sbe = t.makeMessageType("aiserver.v1.FSConfigResponse", () => [{
    no: 1,
    name: "check_filesync_hash_percent",
    kind: "scalar",
    T: 2
  }, {
    no: 2,
    name: "rate_limiter_breaker_reset_time_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "rate_limiter_rps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "rate_limiter_burst_capacity",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "max_recent_updates_stored",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "max_model_version_cache_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "max_file_size_to_sync_bytes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "sync_retry_max_attempts",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "sync_retry_initial_delay_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "sync_retry_time_multiplier",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "file_sync_status_max_cache_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "successive_syncs_required_for_reliance",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "extra_successful_syncs_needed_after_errors",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "big_change_stripping_threshold_bytes",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "last_n_updates_to_send",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "file_sync_status_ttl_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "sync_debounce_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "sync_update_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }]);
T(), T();