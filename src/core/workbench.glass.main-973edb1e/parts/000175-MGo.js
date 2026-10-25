MGo = L({
    "filesyncserver_pb.js"() {
      "use strict";

      E(), hr(), qu(), v4d = x.makeEnum("aiserver.v1.FSUploadErrorType", [{
        no: 0,
        name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"
      }, {
        no: 1,
        name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"
      }, {
        no: 2,
        name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"
      }]), _4d = x.makeEnum("aiserver.v1.FSSyncErrorType", [{
        no: 0,
        name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED"
      }, {
        no: 1,
        name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT"
      }, {
        no: 2,
        name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"
      }]), xGo = x.makeMessageType("aiserver.v1.FSUploadFileRequest", () => [{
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
      }]), AGo = x.makeMessageType("aiserver.v1.FSUploadFileResponse", () => [{
        no: 1,
        name: "error",
        kind: "enum",
        T: x.getEnumType(v4d)
      }]), pvn = x.makeMessageType("aiserver.v1.FilesyncUpdateWithModelVersion", () => [{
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
        T: b4d,
        repeated: !0
      }, {
        no: 4,
        name: "expected_file_length",
        kind: "scalar",
        T: 5
      }]), b4d = x.makeMessageType("aiserver.v1.SingleUpdateRequest", () => [{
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
        T: C8
      }]), RGo = x.makeMessageType("aiserver.v1.FSSyncFileRequest", () => [{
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
        T: pvn,
        repeated: !0
      }, {
        no: 5,
        name: "sha256_hash",
        kind: "scalar",
        T: 9
      }]), PGo = x.makeMessageType("aiserver.v1.FSSyncFileResponse", () => [{
        no: 1,
        name: "error",
        kind: "enum",
        T: x.getEnumType(_4d)
      }]), y4d = x.makeMessageType("aiserver.v1.FSIsEnabledForUserRequest", () => [{
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
      }]), S4d = x.makeMessageType("aiserver.v1.FSIsEnabledForUserResponse", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }]), k4d = x.makeMessageType("aiserver.v1.FSGetFileContentsRequest", () => [{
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
        T: pvn,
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
        T: Fs,
        opt: !0
      }]), w4d = x.makeMessageType("aiserver.v1.FSGetFileContentsResponse", () => [{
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
      }]), C4d = x.makeMessageType("aiserver.v1.FileRequest", () => [{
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
        T: Fs,
        opt: !0
      }]), T4d = x.makeMessageType("aiserver.v1.FSGetMultiFileContentsRequest", () => [{
        no: 1,
        name: "auth_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "filesync_updates",
        kind: "message",
        T: pvn,
        repeated: !0
      }, {
        no: 3,
        name: "file_requests",
        kind: "message",
        T: C4d,
        repeated: !0
      }, {
        no: 4,
        name: "get_all_recent_files",
        kind: "scalar",
        T: 8
      }]), E4d = x.makeMessageType("aiserver.v1.FileRetrieved", () => [{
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
        T: Fs
      }]), I4d = x.makeMessageType("aiserver.v1.FSGetMultiFileContentsResponse", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: E4d,
        repeated: !0
      }]), x4d = x.makeMessageType("aiserver.v1.FSInternalHealthCheckRequest", () => [{
        no: 1,
        name: "from_server",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), A4d = x.makeMessageType("aiserver.v1.FSInternalHealthCheckResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), R4d = x.makeMessageType("aiserver.v1.FSConfigRequest", []), P4d = x.makeMessageType("aiserver.v1.FSConfigResponse", () => [{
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
    }
  }),
  voi,
  $Ae,
  DGo,
  M4d,
  D4d,
  N4d,
  L4d,
  TEr,
  Xke,
  O4d,
  F4d,
  B4d,
  EEr,
  U4d,
  n7t,
  j4d,
  $4d,
  H4d,
  W4d,
  IEr,
  NGo,
  G4d,
  q4d,
  xEr,
  LGo,
  OGo,
  z4d,
  V4d,
  K4d,
  Y4d,
  X4d,
  Bte,
  Q4d,
  Z4d,
  AEr,
  J4d,
  e9d,
  t9d,
  n9d,
  i9d,
  FGo,
  r9d,
  Ive,
  mvn,
  s9d,
  REr,
  _oi,
  o9d,
  BGo,
  a9d,
  l9d,
  c9d,
  u9d,
  d9d,
  h9d,
  PEr,
  boi,
  p9d,
  m9d,
  f9d,
  MEr,
  v4,
  g9d,
  v9d,
  DEr,
  _9d,
  b9d,
  y9d,
  S9d,
  UGo,
  yoi,
  k9d,
  w9d,
  C9d,
  T9d,
  E9d,
  I9d,
  x9d,
  A9d,
  R9d,
  P9d,
  M9d,
  D9d,
  N9d,
  L9d,
  O9d,
  F9d,
  B9d,
  U9d,
  j9d,
  $9d,
  H9d,
  W9d,
  G9d,
  q9d,
  z9d,
  V9d,
  K9d,
  Y9d,
  X9d,
  Q9d,
  Z9d,
  J9d,
  eBd,
  tBd,
  nBd,
  iBd,
  rBd,
  sBd,
  oBd,
  aBd,
  fvn,
  xve,
  lBd,
  cBd,
  uBd,
  dBd,
  hBd,
  pBd,
  mBd,
  fBd,
  gBd,
  vBd,
  _Bd,
  jGo,
  bBd,
  yBd,
  SBd,
  Soi,
  koi,
  kBd,
  $Go,
  HGo,
  NEr,
  wBd,
  CBd,
  TBd,
  EBd,
  IBd,
  xBd,
  WGo,
  ABd,
  RBd,
  PBd,
  MBd,
  DBd,
  NBd,
  GGo,
  qGo,
  zGo,
  VGo,
  KGo,
  LBd,
  OBd,
  HAe,
  FBd,
  BBd,
  UBd,
  gvn,
  jBd,
  $Bd,
  YGo,
  HBd,
  WBd,
  GBd,
  qBd