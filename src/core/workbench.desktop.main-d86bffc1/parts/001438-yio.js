yio = W({
    "filesyncserver_pb.js"() {
      "use strict";

      I(), yi(), Su(), eKu = S.makeEnum("aiserver.v1.FSUploadErrorType", [{
        no: 0,
        name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"
      }, {
        no: 1,
        name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"
      }, {
        no: 2,
        name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"
      }]), tKu = S.makeEnum("aiserver.v1.FSSyncErrorType", [{
        no: 0,
        name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED"
      }, {
        no: 1,
        name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT"
      }, {
        no: 2,
        name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"
      }]), fio = S.makeMessageType("aiserver.v1.FSUploadFileRequest", () => [{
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
      }]), vio = S.makeMessageType("aiserver.v1.FSUploadFileResponse", () => [{
        no: 1,
        name: "error",
        kind: "enum",
        T: S.getEnumType(eKu)
      }]), QGt = S.makeMessageType("aiserver.v1.FilesyncUpdateWithModelVersion", () => [{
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
        T: nKu,
        repeated: !0
      }, {
        no: 4,
        name: "expected_file_length",
        kind: "scalar",
        T: 5
      }]), nKu = S.makeMessageType("aiserver.v1.SingleUpdateRequest", () => [{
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
        T: K3
      }]), _io = S.makeMessageType("aiserver.v1.FSSyncFileRequest", () => [{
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
        T: QGt,
        repeated: !0
      }, {
        no: 5,
        name: "sha256_hash",
        kind: "scalar",
        T: 9
      }]), bio = S.makeMessageType("aiserver.v1.FSSyncFileResponse", () => [{
        no: 1,
        name: "error",
        kind: "enum",
        T: S.getEnumType(tKu)
      }]), iKu = S.makeMessageType("aiserver.v1.FSIsEnabledForUserRequest", () => [{
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
      }]), rKu = S.makeMessageType("aiserver.v1.FSIsEnabledForUserResponse", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }]), sKu = S.makeMessageType("aiserver.v1.FSGetFileContentsRequest", () => [{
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
        T: QGt,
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
        T: Mr,
        opt: !0
      }]), oKu = S.makeMessageType("aiserver.v1.FSGetFileContentsResponse", () => [{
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
      }]), aKu = S.makeMessageType("aiserver.v1.FileRequest", () => [{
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
        T: Mr,
        opt: !0
      }]), cKu = S.makeMessageType("aiserver.v1.FSGetMultiFileContentsRequest", () => [{
        no: 1,
        name: "auth_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "filesync_updates",
        kind: "message",
        T: QGt,
        repeated: !0
      }, {
        no: 3,
        name: "file_requests",
        kind: "message",
        T: aKu,
        repeated: !0
      }, {
        no: 4,
        name: "get_all_recent_files",
        kind: "scalar",
        T: 8
      }]), lKu = S.makeMessageType("aiserver.v1.FileRetrieved", () => [{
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
        T: Mr
      }]), uKu = S.makeMessageType("aiserver.v1.FSGetMultiFileContentsResponse", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: lKu,
        repeated: !0
      }]), dKu = S.makeMessageType("aiserver.v1.FSInternalHealthCheckRequest", () => [{
        no: 1,
        name: "from_server",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), hKu = S.makeMessageType("aiserver.v1.FSInternalHealthCheckResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), pKu = S.makeMessageType("aiserver.v1.FSConfigRequest", []), mKu = S.makeMessageType("aiserver.v1.FSConfigResponse", () => [{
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
  C2n,
  gbe,
  Sio,
  gKu,
  fKu,
  vKu,
  _Ku,
  xji,
  yhe,
  bKu,
  yKu,
  SKu,
  Aji,
  kKu,
  qwt,
  wKu,
  CKu,
  TKu,
  EKu,
  Rji,
  kio,
  IKu,
  xKu,
  Mji,
  wio,
  Cio,
  AKu,
  RKu,
  MKu,
  DKu,
  PKu,
  Lq,
  LKu,
  NKu,
  Dji,
  OKu,
  FKu,
  BKu,
  UKu,
  $Ku,
  Tio,
  HKu,
  xoe,
  JGt,
  WKu,
  Pji,
  T2n,
  GKu,
  Eio,
  jKu,
  VKu,
  qKu,
  zKu,
  KKu,
  YKu,
  Lji,
  Nji,
  XKu,
  ZKu,
  QKu,
  Oji,
  P2,
  JKu,
  eYu,
  Fji,
  tYu,
  nYu,
  iYu,
  rYu,
  Iio,
  E2n,
  sYu,
  oYu,
  aYu,
  cYu,
  lYu,
  uYu,
  dYu,
  hYu,
  pYu,
  mYu,
  gYu,
  fYu,
  vYu,
  _Yu,
  bYu,
  yYu,
  SYu,
  kYu,
  wYu,
  CYu,
  TYu,
  EYu,
  IYu,
  xYu,
  AYu,
  RYu,
  MYu,
  DYu,
  PYu,
  LYu,
  NYu,
  OYu,
  FYu,
  BYu,
  UYu,
  $Yu,
  HYu,
  WYu,
  GYu,
  jYu,
  ejt,
  Aoe,
  VYu,
  qYu,
  zYu,
  KYu,
  YYu,
  XYu,
  ZYu,
  QYu,
  JYu,
  eXu,
  tXu,
  xio,
  nXu,
  iXu,
  rXu,
  I2n,
  x2n,
  sXu,
  Aio,
  Rio,
  Bji,
  oXu,
  aXu,
  cXu,
  lXu,
  uXu,
  dXu,
  Mio,
  hXu,
  pXu,
  mXu,
  gXu,
  fXu,
  vXu,
  Dio,
  Pio,
  Lio,
  Nio,
  Oio,
  _Xu,
  bXu,
  fbe,
  yXu,
  SXu,
  kXu,
  tjt,
  wXu,
  CXu,
  Fio,
  TXu,
  EXu,
  IXu,
  xXu