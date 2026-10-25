yoe = t.makeMessageType("aiserver.v1.AdminListSandBoxStoreManifestVersionsResponse", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: pMa,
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
  Coe = t.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "s3_link",
    kind: "scalar",
    T: 9
  }]),
  Ioe = t.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectResponse", () => [{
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
    T: _Ma
  }]),
  _Ma = t.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: t.getEnumType(TMa)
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
  TMa = t.makeEnum("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey.Source", [{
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
  Aoe = t.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotRequest", () => [{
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
  Noe = t.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotResponse", () => [{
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
  Moe = t.makeMessageType("aiserver.v1.AdminHibernateSandBoxRequest", () => [{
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
  Ooe = t.makeMessageType("aiserver.v1.AdminHibernateSandBoxResponse", () => [{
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
  Poe = t.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressRequest", () => [{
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
    T: t.getEnumType($Na)
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  boe = t.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(zNa)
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
    T: t.getEnumType(YNa)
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
  Doe = t.makeMessageType("aiserver.v1.AdminListSandAgentsRequest", () => [{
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
  Uoe = t.makeMessageType("aiserver.v1.AdminListSandAgentsResponse", () => [{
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
  woe = t.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageRequest", () => [{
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
  Loe = t.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageResponse", () => [{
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
  Goe = t.makeMessageType("aiserver.v1.WatchSandBoxMigrationRequest", () => [{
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
  xoe = t.makeMessageType("aiserver.v1.AdminWatchSandBoxMigrationRequest", () => [{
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
  Ng = t.makeMessageType("aiserver.v1.SandBoxMigrationEvent", () => [{
    no: 1,
    name: "phase",
    kind: "enum",
    T: t.getEnumType(jNa)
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
  Boe = t.makeMessageType("aiserver.v1.GetSandBoxRunStateRequest", []),
  Foe = t.makeMessageType("aiserver.v1.GetSandBoxRunStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(ZL)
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
    T: a0
  }]),
  a0 = t.makeMessageType("aiserver.v1.SandBoxImageInfo", () => [{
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
  MC = t.makeMessageType("aiserver.v1.SandBoxUpgradeSchedule", () => [{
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
    T: t.getEnumType(XNa)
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
  qoe = t.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleRequest", []),
  Hoe = t.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: MC
  }]),
  Voe = t.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeRequest", () => [{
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
  Woe = t.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: MC
  }]),
  Koe = t.makeMessageType("aiserver.v1.CancelSandBoxUpgradeRequest", () => [{
    no: 1,
    name: "dismiss_terminal_outcome",
    kind: "scalar",
    T: 8
  }]),
  $oe = t.makeMessageType("aiserver.v1.CancelSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: MC
  }]),
  zoe = t.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeRequest", () => [{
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
  Yoe = t.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: MC
  }]),
  gMa = t.makeMessageType("aiserver.v1.SandBoxDescriptor", () => [{
    no: 2,
    name: "running",
    kind: "scalar",
    T: 8
  }]),
  joe = t.makeMessageType("aiserver.v1.ListSandBoxesRequest", []),
  Xoe = t.makeMessageType("aiserver.v1.ListSandBoxesResponse", () => [{
    no: 1,
    name: "boxes",
    kind: "message",
    T: gMa,
    repeated: !0
  }]),
  kMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartPart", () => [{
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
  vMa = t.makeMessageType("aiserver.v1.SandBoxStoreWriteFile", () => [{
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
    T: kMa,
    repeated: !0
  }]),
  Joe = t.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: vMa,
    repeated: !0
  }]),
  hMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadPartInstruction", () => [{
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
  t0 = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadContext", () => [{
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
  fMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteInstruction", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: t0
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: hMa,
    repeated: !0
  }, {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  EMa = t.makeMessageType("aiserver.v1.SandBoxStoreWriteInstruction", () => [{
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
    T: fMa,
    opt: !0
  }]),
  Qoe = t.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: EMa,
    repeated: !0
  }]),
  RMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadedPart", () => [{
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
  SMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteCompletion", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: t0
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: RMa,
    repeated: !0
  }]),
  Zoe = t.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "completions",
    kind: "message",
    T: SMa,
    repeated: !0
  }]),
  yMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteSuccess", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  eie = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartOperationFailure", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: t.getEnumType(JNa)
  }]),
  CMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteResult", () => [{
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
    T: yMa,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: eie,
    oneof: "outcome"
  }]),
  nie = t.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: CMa,
    repeated: !0
  }]),
  aie = t.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestRequest", () => [{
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
  tie = t.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(QNa)
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  IMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteAbort", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: t0
  }]),
  rie = t.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: IMa,
    repeated: !0
  }]),
  AMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortSuccess", () => [{
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
  }]),
  NMa = t.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortResult", () => [{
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
    T: AMa,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: eie,
    oneof: "outcome"
  }]),
  sie = t.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: NMa,
    repeated: !0
  }]),
  oie = t.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsRequest", () => [{
    no: 1,
    name: "rel_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  MMa = t.makeMessageType("aiserver.v1.SandBoxStoreReadInstruction", () => [{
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
  iie = t.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: MMa,
    repeated: !0
  }]),
  lie = t.makeMessageType("aiserver.v1.StatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }]),
  mie = t.makeMessageType("aiserver.v1.StatSandBoxStoreObjectResponse", () => [{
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
  cie = t.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsRequest", () => [{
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
  OMa = t.makeMessageType("aiserver.v1.SandBoxStoreObjectEntry", () => [{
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
  die = t.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: OMa,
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
  uie = t.makeMessageType("aiserver.v1.MintSandVoiceCallSecretRequest", () => [{
    no: 1,
    name: "model",
    kind: "scalar",
    T: 9
  }]),
  pie = t.makeMessageType("aiserver.v1.MintSandVoiceCallSecretResponse", () => [{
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
  }]),
  PMa = {
    typeName: "aiserver.v1.SandBoxService",
    methods: {
      ensureSandBox: {
        name: "EnsureSandBox",
        I: moe,
        O: NC,
        kind: c.Unary
      },
      ensureSandBoxWindow: {
        name: "EnsureSandBoxWindow",
        I: coe,
        O: NC,
        kind: c.Unary
      },
      recreateSandBox: {
        name: "RecreateSandBox",
        I: doe,
        O: ro,
        kind: c.Unary
      },
      forceRecreateSandBox: {
        name: "ForceRecreateSandBox",
        I: uoe,
        O: ro,
        kind: c.Unary
      },
      adminRecreateSandBox: {
        name: "AdminRecreateSandBox",
        I: poe,
        O: ro,
        kind: c.Unary
      },
      adminForceRecreateSandBox: {
        name: "AdminForceRecreateSandBox",
        I: _oe,
        O: ro,
        kind: c.Unary
      },
      adminBreakGlassDeleteSandBoxPod: {
        name: "AdminBreakGlassDeleteSandBoxPod",
        I: Toe,
        O: goe,
        kind: c.Unary
      },
      presignSandBoxStoreWrites: {
        name: "PresignSandBoxStoreWrites",
        I: Joe,
        O: Qoe,
        kind: c.Unary
      },
      completeSandBoxStoreMultipartWrites: {
        name: "CompleteSandBoxStoreMultipartWrites",
        I: Zoe,
        O: nie,
        kind: c.Unary
      },
      commitSandBoxStoreManifest: {
        name: "CommitSandBoxStoreManifest",
        I: aie,
        O: tie,
        kind: c.Unary
      },
      abortSandBoxStoreMultipartWrites: {
        name: "AbortSandBoxStoreMultipartWrites",
        I: rie,
        O: sie,
        kind: c.Unary
      },
      presignSandBoxStoreReads: {
        name: "PresignSandBoxStoreReads",
        I: oie,
        O: iie,
        kind: c.Unary
      },
      statSandBoxStoreObject: {
        name: "StatSandBoxStoreObject",
        I: lie,
        O: mie,
        kind: c.Unary
      },
      listSandBoxStoreObjects: {
        name: "ListSandBoxStoreObjects",
        I: cie,
        O: die,
        kind: c.Unary
      },
      adminGetSandBoxStoreStatus: {
        name: "AdminGetSandBoxStoreStatus",
        I: koe,
        O: e0,
        kind: c.Unary
      },
      adminUpdateSandBoxHost: {
        name: "AdminUpdateSandBoxHost",
        I: voe,
        O: hoe,
        kind: c.Unary
      },
      adminGetSandBoxHostStatus: {
        name: "AdminGetSandBoxHostStatus",
        I: foe,
        O: n0,
        kind: c.Unary
      },
      adminSnapshotSandBoxStore: {
        name: "AdminSnapshotSandBoxStore",
        I: Eoe,
        O: Roe,
        kind: c.Unary
      },
      adminListSandBoxStoreManifestVersions: {
        name: "AdminListSandBoxStoreManifestVersions",
        I: Soe,
        O: yoe,
        kind: c.Unary
      },
      adminStatSandBoxStoreObject: {
        name: "AdminStatSandBoxStoreObject",
        I: Coe,
        O: Ioe,
        kind: c.Unary
      },
      adminRestoreSandBoxStoreSnapshot: {
        name: "AdminRestoreSandBoxStoreSnapshot",
        I: Aoe,
        O: Noe,
        kind: c.Unary
      },
      adminHibernateSandBox: {
        name: "AdminHibernateSandBox",
        I: Moe,
        O: Ooe,
        kind: c.Unary
      },
      adminRefreshSandBoxEgress: {
        name: "AdminRefreshSandBoxEgress",
        I: Poe,
        O: boe,
        kind: c.Unary
      },
      adminListSandAgents: {
        name: "AdminListSandAgents",
        I: Doe,
        O: Uoe,
        kind: c.Unary
      },
      adminGetSandAgentTranscriptPage: {
        name: "AdminGetSandAgentTranscriptPage",
        I: woe,
        O: Loe,
        kind: c.Unary
      },
      watchSandBoxMigration: {
        name: "WatchSandBoxMigration",
        I: Goe,
        O: Ng,
        kind: c.ServerStreaming
      },
      adminWatchSandBoxMigration: {
        name: "AdminWatchSandBoxMigration",
        I: xoe,
        O: Ng,
        kind: c.ServerStreaming
      },
      getSandBoxRunState: {
        name: "GetSandBoxRunState",
        I: Boe,
        O: Foe,
        kind: c.Unary
      },
      getSandBoxUpgradeSchedule: {
        name: "GetSandBoxUpgradeSchedule",
        I: qoe,
        O: Hoe,
        kind: c.Unary
      },
      scheduleSandBoxUpgrade: {
        name: "ScheduleSandBoxUpgrade",
        I: Voe,
        O: Woe,
        kind: c.Unary
      },
      cancelSandBoxUpgrade: {
        name: "CancelSandBoxUpgrade",
        I: Koe,
        O: $oe,
        kind: c.Unary
      },
      rescheduleSandBoxUpgrade: {
        name: "RescheduleSandBoxUpgrade",
        I: zoe,
        O: Yoe,
        kind: c.Unary
      },
      listSandBoxes: {
        name: "ListSandBoxes",
        I: joe,
        O: Xoe,
        kind: c.Unary
      },
      notifySandAgentTurnFinished: {
        name: "NotifySandAgentTurnFinished",
        I: Hse,
        O: Vse,
        kind: c.Unary
      },
      listSandSetupManifests: {
        name: "ListSandSetupManifests",
        I: Wse,
        O: Kse,
        kind: c.Unary
      },
      listTeamSandSetupManifests: {
        name: "ListTeamSandSetupManifests",
        I: $se,
        O: zse,
        kind: c.Unary
      },
      saveTeamSandSetupManifest: {
        name: "SaveTeamSandSetupManifest",
        I: Yse,
        O: jse,
        kind: c.Unary
      },
      deleteTeamSandSetupManifest: {
        name: "DeleteTeamSandSetupManifest",
        I: Xse,
        O: Jse,
        kind: c.Unary
      },
      listTeamMemberSandBoxes: {
        name: "ListTeamMemberSandBoxes",
        I: Qse,
        O: Zse,
        kind: c.Unary
      },
      killTeamMemberSandBox: {
        name: "KillTeamMemberSandBox",
        I: eoe,
        O: noe,
        kind: c.Unary
      },
      recreateTeamMemberSandBox: {
        name: "RecreateTeamMemberSandBox",
        I: aoe,
        O: ro,
        kind: c.Unary
      },
      getTeamMemberSandBoxMigrationStatus: {
        name: "GetTeamMemberSandBoxMigrationStatus",
        I: toe,
        O: roe,
        kind: c.Unary
      },
      startBulkTeamMemberSandBoxOperation: {
        name: "StartBulkTeamMemberSandBoxOperation",
        I: soe,
        O: ooe,
        kind: c.Unary
      },
      getBulkTeamMemberSandBoxOperationStatus: {
        name: "GetBulkTeamMemberSandBoxOperationStatus",
        I: ioe,
        O: loe,
        kind: c.Unary
      },
      mintSandVoiceCallSecret: {
        name: "MintSandVoiceCallSecret",
        I: uie,
        O: pie,
        kind: c.Unary
      },
      beginOnePasswordConnection: {
        name: "BeginOnePasswordConnection",
        I: Use,
        O: wse,
        kind: c.Unary
      },
      completeOnePasswordConnection: {
        name: "CompleteOnePasswordConnection",
        I: Lse,
        O: to,
        kind: c.Unary
      },
      getOnePasswordState: {
        name: "GetOnePasswordState",
        I: Gse,
        O: to,
        kind: c.Unary
      },
      syncOnePasswordConnections: {
        name: "SyncOnePasswordConnections",
        I: xse,
        O: to,
        kind: c.Unary
      },
      deleteOnePasswordConnection: {
        name: "DeleteOnePasswordConnection",
        I: Bse,
        O: to,
        kind: c.Unary
      },
      startOnePasswordOAuth: {
        name: "StartOnePasswordOAuth",
        I: Mse,
        O: Ose,
        kind: c.Unary
      },
      storeOnePasswordIntegrationKey: {
        name: "StoreOnePasswordIntegrationKey",
        I: Pse,
        O: bse,
        kind: c.Unary
      },
      completeOnePasswordOAuth: {
        name: "CompleteOnePasswordOAuth",
        I: Dse,
        O: to,
        kind: c.Unary
      },
      approveOnePasswordCredentialRequest: {
        name: "ApproveOnePasswordCredentialRequest",
        I: Fse,
        O: CC,
        kind: c.Unary
      },
      denyOnePasswordCredentialRequest: {
        name: "DenyOnePasswordCredentialRequest",
        I: qse,
        O: CC,
        kind: c.Unary
      }
    }
  }