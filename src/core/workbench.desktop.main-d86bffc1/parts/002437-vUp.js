vUp = S.makeMessageType("aiserver.v1.AdminListSandBoxStoreManifestVersionsResponse", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: fYb,
    repeated: !0
  }, {
    no: 3,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "time_scan_capped",
    kind: "scalar",
    T: 8
  }]),
  _Up = S.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "s3_link",
    kind: "scalar",
    T: 9
  }]),
  bUp = S.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectResponse", () => [{
    no: 1,
    name: "bucket",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "exists",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "server_side_encryption",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "kms_key_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "bucket_key_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "storage_class",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "bucket_default_server_side_encryption",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "bucket_default_kms_key_id",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "bucket_default_error",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "expected_key",
    kind: "message",
    T: vYb
  }]),
  vYb = S.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: S.getEnumType(_Yb)
  }, {
    no: 2,
    name: "kms_key_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "note",
    kind: "scalar",
    T: 9
  }]),
  _Yb = S.makeEnum("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey.Source", [{
    no: 0,
    name: "SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SOURCE_UNRESOLVED",
    localName: "UNRESOLVED"
  }, {
    no: 2,
    name: "SOURCE_BUCKET_DEFAULT",
    localName: "BUCKET_DEFAULT"
  }, {
    no: 3,
    name: "SOURCE_ORG_KEY",
    localName: "ORG_KEY"
  }]),
  yUp = S.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "manifest_version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expected_entry_count",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SUp = S.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotResponse", () => [{
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "current_entry_count",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "target_entry_count",
    kind: "scalar",
    T: 3
  }]),
  kUp = S.makeMessageType("aiserver.v1.AdminHibernateSandBoxRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "force",
    kind: "scalar",
    T: 8
  }]),
  wUp = S.makeMessageType("aiserver.v1.AdminHibernateSandBoxResponse", () => [{
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  CUp = S.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trigger",
    kind: "enum",
    T: S.getEnumType(YKb)
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  TUp = S.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(XKb)
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cluster",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "runtime_applied",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "http_proxy_rule_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "http_proxy_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "label_outcome",
    kind: "enum",
    T: S.getEnumType(ZKb)
  }, {
    no: 10,
    name: "label_applied",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "label_persisted",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "label_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  EUp = S.makeMessageType("aiserver.v1.AdminListSandAgentsRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }]),
  IUp = S.makeMessageType("aiserver.v1.AdminListSandAgentsResponse", () => [{
    no: 1,
    name: "reachable",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "agents_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  xUp = S.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "before_seq",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "limit",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "since_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "until_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  AUp = S.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageResponse", () => [{
    no: 1,
    name: "reachable",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "next_before_seq",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  RUp = S.makeMessageType("aiserver.v1.WatchSandBoxMigrationRequest", () => [{
    no: 1,
    name: "from_offset_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_finished",
    kind: "scalar",
    T: 8
  }]),
  MUp = S.makeMessageType("aiserver.v1.AdminWatchSandBoxMigrationRequest", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "from_offset_key",
    kind: "scalar",
    T: 9
  }]),
  sGn = S.makeMessageType("aiserver.v1.SandBoxMigrationEvent", () => [{
    no: 1,
    name: "phase",
    kind: "enum",
    T: S.getEnumType(QKb)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "offset_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }]),
  DUp = S.makeMessageType("aiserver.v1.GetSandBoxRunStateRequest", []),
  PUp = S.makeMessageType("aiserver.v1.GetSandBoxRunStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: S.getEnumType(LJo)
  }, {
    no: 2,
    name: "image_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "egress_tunnel_ownership",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "image",
    kind: "message",
    T: FJo
  }]),
  FJo = S.makeMessageType("aiserver.v1.SandBoxImageInfo", () => [{
    no: 1,
    name: "registry_tag",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "static_snapshot_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hbr = S.makeMessageType("aiserver.v1.SandBoxUpgradeSchedule", () => [{
    no: 1,
    name: "timezone",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_time",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recurring",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "target_image_tag",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "next_fire_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "state",
    kind: "enum",
    T: S.getEnumType(JKb)
  }, {
    no: 7,
    name: "last_completed_image_tag",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "failure_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "target_artifact_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "last_completed_artifact_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LUp = S.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleRequest", []),
  NUp = S.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: hbr
  }]),
  OUp = S.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeRequest", () => [{
    no: 1,
    name: "timezone",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_time",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recurring",
    kind: "scalar",
    T: 8
  }]),
  FUp = S.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: hbr
  }]),
  BUp = S.makeMessageType("aiserver.v1.CancelSandBoxUpgradeRequest", () => [{
    no: 1,
    name: "dismiss_terminal_outcome",
    kind: "scalar",
    T: 8
  }]),
  UUp = S.makeMessageType("aiserver.v1.CancelSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: hbr
  }]),
  $Up = S.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeRequest", () => [{
    no: 1,
    name: "timezone",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_time",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recurring",
    kind: "scalar",
    T: 8
  }]),
  HUp = S.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: hbr
  }]),
  bYb = S.makeMessageType("aiserver.v1.SandBoxDescriptor", () => [{
    no: 2,
    name: "running",
    kind: "scalar",
    T: 8
  }]),
  WUp = S.makeMessageType("aiserver.v1.ListSandBoxesRequest", []),
  GUp = S.makeMessageType("aiserver.v1.ListSandBoxesResponse", () => [{
    no: 1,
    name: "boxes",
    kind: "message",
    T: bYb,
    repeated: !0
  }]),
  yYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartPart", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "sha256",
    kind: "scalar",
    T: 9
  }]),
  SYb = S.makeMessageType("aiserver.v1.SandBoxStoreWriteFile", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "content_addressed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "if_match_etag",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "expect_absent",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "multipart_parts",
    kind: "message",
    T: yYb,
    repeated: !0
  }]),
  jUp = S.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: SYb,
    repeated: !0
  }]),
  kYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadPartInstruction", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "offset_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  BJo = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadContext", () => [{
    no: 1,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "expected_part_count",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "part_sha256s",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "if_match_etag",
    kind: "scalar",
    T: 9,
    oneof: "precondition"
  }, {
    no: 8,
    name: "expect_absent",
    kind: "scalar",
    T: 8,
    oneof: "precondition"
  }, {
    no: 9,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  wYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteInstruction", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: BJo
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: kYb,
    repeated: !0
  }, {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  CYb = S.makeMessageType("aiserver.v1.SandBoxStoreWriteInstruction", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "multipart",
    kind: "message",
    T: wYb,
    opt: !0
  }]),
  VUp = S.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: CYb,
    repeated: !0
  }]),
  TYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadedPart", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  EYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteCompletion", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: BJo
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: TYb,
    repeated: !0
  }]),
  qUp = S.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "completions",
    kind: "message",
    T: EYb,
    repeated: !0
  }]),
  IYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteSuccess", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  zUp = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartOperationFailure", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: S.getEnumType(eYb)
  }]),
  xYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteResult", () => [{
    no: 1,
    name: "input_index",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "message",
    T: IYb,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: zUp,
    oneof: "outcome"
  }]),
  KUp = S.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: xYb,
    repeated: !0
  }]),
  YUp = S.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestRequest", () => [{
    no: 1,
    name: "manifest",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "base_etag",
    kind: "scalar",
    T: 9
  }]),
  XUp = S.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(tYb)
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  AYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteAbort", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: BJo
  }]),
  ZUp = S.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: AYb,
    repeated: !0
  }]),
  RYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortSuccess", () => [{
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
  }]),
  MYb = S.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortResult", () => [{
    no: 1,
    name: "input_index",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "message",
    T: RYb,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: zUp,
    oneof: "outcome"
  }]),
  QUp = S.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: MYb,
    repeated: !0
  }]),
  JUp = S.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsRequest", () => [{
    no: 1,
    name: "rel_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  DYb = S.makeMessageType("aiserver.v1.SandBoxStoreReadInstruction", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  e8p = S.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: DYb,
    repeated: !0
  }]),
  t8p = S.makeMessageType("aiserver.v1.StatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }]),
  n8p = S.makeMessageType("aiserver.v1.StatSandBoxStoreObjectResponse", () => [{
    no: 1,
    name: "exists",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3
  }]),
  i8p = S.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsRequest", () => [{
    no: 1,
    name: "prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_entries",
    kind: "scalar",
    T: 5
  }]),
  PYb = S.makeMessageType("aiserver.v1.SandBoxStoreObjectEntry", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3
  }]),
  r8p = S.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: PYb,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  s8p = S.makeMessageType("aiserver.v1.MintSandVoiceCallSecretRequest", () => [{
    no: 1,
    name: "model",
    kind: "scalar",
    T: 9
  }]),
  o8p = S.makeMessageType("aiserver.v1.MintSandVoiceCallSecretResponse", () => [{
    no: 1,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at_unix_seconds",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "websocket_url",
    kind: "scalar",
    T: 9
  }])