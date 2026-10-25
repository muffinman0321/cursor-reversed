SaveTeamGroupSandSetupManifestRequest = proto3.makeMessageType("aiserver.v1.SaveTeamGroupSandSetupManifestRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_etag",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "entries",
    kind: "message",
    T: SandSetupManifestEntry,
    repeated: !0
  }]),
  SaveTeamGroupSandSetupManifestResponse = proto3.makeMessageType("aiserver.v1.SaveTeamGroupSandSetupManifestResponse", () => [{
    no: 1,
    name: "manifest",
    kind: "message",
    T: SandTeamSetupManifest
  }]),
  DeleteTeamGroupSandSetupManifestRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupSandSetupManifestRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_etag",
    kind: "scalar",
    T: 9
  }]),
  DeleteTeamGroupSandSetupManifestResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupSandSetupManifestResponse", []),
  ListTeamMemberSandBoxesRequest = proto3.makeMessageType("aiserver.v1.ListTeamMemberSandBoxesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  TeamMemberSandBoxPod = proto3.makeMessageType("aiserver.v1.TeamMemberSandBoxPod", () => [{
    no: 1,
    name: "cluster",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "flavor",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "run_state",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "image_tag",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "created_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "last_active_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "failure_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "image",
    kind: "message",
    T: SandBoxImageInfo
  }]),
  ListTeamMemberSandBoxesResponse = proto3.makeMessageType("aiserver.v1.ListTeamMemberSandBoxesResponse", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "boxes",
    kind: "message",
    T: TeamMemberSandBoxPod,
    repeated: !0
  }, {
    no: 5,
    name: "scan_incomplete",
    kind: "scalar",
    T: 8
  }]),
  KillTeamMemberSandBoxRequest = proto3.makeMessageType("aiserver.v1.KillTeamMemberSandBoxRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cluster",
    kind: "scalar",
    T: 9
  }]),
  KillTeamMemberSandBoxResponse = proto3.makeMessageType("aiserver.v1.KillTeamMemberSandBoxResponse", () => [{
    no: 1,
    name: "killed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "deleted_count",
    kind: "scalar",
    T: 13
  }]),
  RecreateTeamMemberSandBoxRequest = proto3.makeMessageType("aiserver.v1.RecreateTeamMemberSandBoxRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "force",
    kind: "scalar",
    T: 8
  }]),
  GetTeamMemberSandBoxMigrationStatusRequest = proto3.makeMessageType("aiserver.v1.GetTeamMemberSandBoxMigrationStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }]),
  GetTeamMemberSandBoxMigrationStatusResponse = proto3.makeMessageType("aiserver.v1.GetTeamMemberSandBoxMigrationStatusResponse", () => [{
    no: 1,
    name: "event",
    kind: "message",
    T: SandBoxMigrationEvent,
    opt: !0
  }]),
  StartBulkTeamMemberSandBoxOperationRequest = proto3.makeMessageType("aiserver.v1.StartBulkTeamMemberSandBoxOperationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 3,
    name: "action",
    kind: "enum",
    T: proto3.getEnumType(BulkTeamMemberSandBoxAction)
  }, {
    no: 4,
    name: "force",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "clear_sand_box_restart_required",
    kind: "scalar",
    T: 8
  }]),
  StartBulkTeamMemberSandBoxOperationResponse = proto3.makeMessageType("aiserver.v1.StartBulkTeamMemberSandBoxOperationResponse", () => [{
    no: 1,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }]),
  GetBulkTeamMemberSandBoxOperationStatusRequest = proto3.makeMessageType("aiserver.v1.GetBulkTeamMemberSandBoxOperationStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }]),
  BulkTeamMemberSandBoxOperationItem = proto3.makeMessageType("aiserver.v1.BulkTeamMemberSandBoxOperationItem", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(BulkTeamMemberSandBoxItemState)
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "recreate_operation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetBulkTeamMemberSandBoxOperationStatusResponse = proto3.makeMessageType("aiserver.v1.GetBulkTeamMemberSandBoxOperationStatusResponse", () => [{
    no: 1,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "enum",
    T: proto3.getEnumType(BulkTeamMemberSandBoxAction)
  }, {
    no: 3,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(BulkTeamMemberSandBoxOperationState)
  }, {
    no: 4,
    name: "total_count",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "queued_count",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "running_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "succeeded_count",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "skipped_count",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "failed_count",
    kind: "scalar",
    T: 13
  }, {
    no: 10,
    name: "items",
    kind: "message",
    T: BulkTeamMemberSandBoxOperationItem,
    repeated: !0
  }, {
    no: 11,
    name: "no_box_skipped_count",
    kind: "scalar",
    T: 13
  }, {
    no: 12,
    name: "items_truncated",
    kind: "scalar",
    T: 8
  }]),
  EnsureSandBoxRequest = proto3.makeMessageType("aiserver.v1.EnsureSandBoxRequest", () => [{
    no: 2,
    name: "wake",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "supports_asleep_box",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  EnsureSandBoxWindowRequest = proto3.makeMessageType("aiserver.v1.EnsureSandBoxWindowRequest", () => [{
    no: 2,
    name: "window_index",
    kind: "scalar",
    T: 5
  }]),
  EnsureSandBoxResponse = proto3.makeMessageType("aiserver.v1.EnsureSandBoxResponse", () => [{
    no: 1,
    name: "cluster",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "network_token",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "exec_daemon_auth_token",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "exec_daemon_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "vnc_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "terminals_folder",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "fork_vnc_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "image_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "gateway_url",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "gateway_token",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "run_state",
    kind: "enum",
    T: proto3.getEnumType(SandBoxRunState)
  }, {
    no: 14,
    name: "egress_tunnel_ownership",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "image",
    kind: "message",
    T: SandBoxImageInfo
  }]),
  RecreateSandBoxRequest = proto3.makeMessageType("aiserver.v1.RecreateSandBoxRequest", () => [{
    no: 1,
    name: "preserve_data",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "force",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "acknowledge_terminal_upgrade_schedule",
    kind: "scalar",
    T: 8
  }]),
  ForceRecreateSandBoxRequest = proto3.makeMessageType("aiserver.v1.ForceRecreateSandBoxRequest", []),
  RecreateSandBoxResponse = proto3.makeMessageType("aiserver.v1.RecreateSandBoxResponse", () => [{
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
  }]),
  AdminRecreateSandBoxRequest = proto3.makeMessageType("aiserver.v1.AdminRecreateSandBoxRequest", () => [{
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
    name: "preserve_data",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "force",
    kind: "scalar",
    T: 8
  }]),
  AdminForceRecreateSandBoxRequest = proto3.makeMessageType("aiserver.v1.AdminForceRecreateSandBoxRequest", () => [{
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
  AdminBreakGlassDeleteSandBoxPodRequest = proto3.makeMessageType("aiserver.v1.AdminBreakGlassDeleteSandBoxPodRequest", () => [{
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
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cluster",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "actor_email",
    kind: "scalar",
    T: 9
  }]),
  AdminBreakGlassDeleteSandBoxPodResponse = proto3.makeMessageType("aiserver.v1.AdminBreakGlassDeleteSandBoxPodResponse", () => [{
    no: 1,
    name: "deleted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "recreate_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "operation_id",
    kind: "scalar",
    T: 9
  }]),
  AdminSandBoxStoreStatusRequest = proto3.makeMessageType("aiserver.v1.AdminSandBoxStoreStatusRequest", () => [{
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
  AdminSandBoxStoreStatusResponse = proto3.makeMessageType("aiserver.v1.AdminSandBoxStoreStatusResponse", () => [{
    no: 1,
    name: "durable",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entry_count",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "last_snapshot_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "reachable",
    kind: "scalar",
    T: 8
  }]),
  AdminUpdateSandBoxHostRequest = proto3.makeMessageType("aiserver.v1.AdminUpdateSandBoxHostRequest", () => [{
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
  AdminUpdateSandBoxHostResponse = proto3.makeMessageType("aiserver.v1.AdminUpdateSandBoxHostResponse", () => [{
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
    name: "version",
    kind: "scalar",
    T: 9
  }]),
  AdminSandBoxHostStatusRequest = proto3.makeMessageType("aiserver.v1.AdminSandBoxHostStatusRequest", () => [{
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
  AdminSandBoxHostStatusResponse = proto3.makeMessageType("aiserver.v1.AdminSandBoxHostStatusResponse", () => [{
    no: 1,
    name: "gateway_reachable",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "host_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "latest_host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "is_busy",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "last_busy_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  AdminSnapshotSandBoxStoreRequest = proto3.makeMessageType("aiserver.v1.AdminSnapshotSandBoxStoreRequest", () => [{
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
  AdminSnapshotSandBoxStoreResponse = proto3.makeMessageType("aiserver.v1.AdminSnapshotSandBoxStoreResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "manifest_entries",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "files_uploaded",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  AdminListSandBoxStoreManifestVersionsRequest = proto3.makeMessageType("aiserver.v1.AdminListSandBoxStoreManifestVersionsRequest", () => [{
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
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_versions",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "parse_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "before_timestamp_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SandBoxStoreManifestVersion = proto3.makeMessageType("aiserver.v1.SandBoxStoreManifestVersion", () => [{
    no: 1,
    name: "version_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "is_latest",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "entry_count",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "total_bytes",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "fully_hydrated",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "parse_error",
    kind: "scalar",
    T: 9
  }]),
  AdminListSandBoxStoreManifestVersionsResponse = proto3.makeMessageType("aiserver.v1.AdminListSandBoxStoreManifestVersionsResponse", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: SandBoxStoreManifestVersion,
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
  AdminStatSandBoxStoreObjectRequest = proto3.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "s3_link",
    kind: "scalar",
    T: 9
  }]),
  AdminStatSandBoxStoreObjectResponse = proto3.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectResponse", () => [{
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
    T: AdminStatSandBoxStoreObjectExpectedKey
  }]),
  AdminStatSandBoxStoreObjectExpectedKey = proto3.makeMessageType("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey", () => [{
    no: 1,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(AdminStatSandBoxStoreObjectExpectedKey_Source)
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
  AdminStatSandBoxStoreObjectExpectedKey_Source = proto3.makeEnum("aiserver.v1.AdminStatSandBoxStoreObjectExpectedKey.Source", [{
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
  AdminRestoreSandBoxStoreSnapshotRequest = proto3.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotRequest", () => [{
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
  AdminRestoreSandBoxStoreSnapshotResponse = proto3.makeMessageType("aiserver.v1.AdminRestoreSandBoxStoreSnapshotResponse", () => [{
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
  AdminHibernateSandBoxRequest = proto3.makeMessageType("aiserver.v1.AdminHibernateSandBoxRequest", () => [{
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
  AdminHibernateSandBoxResponse = proto3.makeMessageType("aiserver.v1.AdminHibernateSandBoxResponse", () => [{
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
  AdminRefreshSandBoxEgressRequest = proto3.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressRequest", () => [{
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
    T: proto3.getEnumType(AdminRefreshSandBoxEgressTrigger)
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  AdminRefreshSandBoxEgressResponse = proto3.makeMessageType("aiserver.v1.AdminRefreshSandBoxEgressResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(AdminRefreshSandBoxEgressStatus)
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
    T: proto3.getEnumType(AdminRefreshSandBoxEgressLabelOutcome)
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
  AdminListSandAgentsRequest = proto3.makeMessageType("aiserver.v1.AdminListSandAgentsRequest", () => [{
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
  AdminListSandAgentsResponse = proto3.makeMessageType("aiserver.v1.AdminListSandAgentsResponse", () => [{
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
  AdminGetSandAgentTranscriptPageRequest = proto3.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageRequest", () => [{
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
  AdminGetSandAgentTranscriptPageResponse = proto3.makeMessageType("aiserver.v1.AdminGetSandAgentTranscriptPageResponse", () => [{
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
  WatchSandBoxMigrationRequest = proto3.makeMessageType("aiserver.v1.WatchSandBoxMigrationRequest", () => [{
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
  AdminWatchSandBoxMigrationRequest = proto3.makeMessageType("aiserver.v1.AdminWatchSandBoxMigrationRequest", () => [{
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
  SandBoxMigrationEvent = proto3.makeMessageType("aiserver.v1.SandBoxMigrationEvent", () => [{
    no: 1,
    name: "phase",
    kind: "enum",
    T: proto3.getEnumType(SandBoxMigrationPhase)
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
  GetSandBoxRunStateRequest = proto3.makeMessageType("aiserver.v1.GetSandBoxRunStateRequest", []),
  GetSandBoxRunStateResponse = proto3.makeMessageType("aiserver.v1.GetSandBoxRunStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(SandBoxRunState)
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
    T: SandBoxImageInfo
  }]),
  SandBoxImageInfo = proto3.makeMessageType("aiserver.v1.SandBoxImageInfo", () => [{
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
  SandBoxUpgradeSchedule = proto3.makeMessageType("aiserver.v1.SandBoxUpgradeSchedule", () => [{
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
    T: proto3.getEnumType(SandBoxUpgradeScheduleState)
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
  GetSandBoxUpgradeScheduleRequest = proto3.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleRequest", []),
  GetSandBoxUpgradeScheduleResponse = proto3.makeMessageType("aiserver.v1.GetSandBoxUpgradeScheduleResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: SandBoxUpgradeSchedule
  }]),
  ScheduleSandBoxUpgradeRequest = proto3.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeRequest", () => [{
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
  ScheduleSandBoxUpgradeResponse = proto3.makeMessageType("aiserver.v1.ScheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: SandBoxUpgradeSchedule
  }]),
  CancelSandBoxUpgradeRequest = proto3.makeMessageType("aiserver.v1.CancelSandBoxUpgradeRequest", () => [{
    no: 1,
    name: "dismiss_terminal_outcome",
    kind: "scalar",
    T: 8
  }]),
  CancelSandBoxUpgradeResponse = proto3.makeMessageType("aiserver.v1.CancelSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: SandBoxUpgradeSchedule
  }]),
  RescheduleSandBoxUpgradeRequest = proto3.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeRequest", () => [{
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
  RescheduleSandBoxUpgradeResponse = proto3.makeMessageType("aiserver.v1.RescheduleSandBoxUpgradeResponse", () => [{
    no: 1,
    name: "schedule",
    kind: "message",
    T: SandBoxUpgradeSchedule
  }]),
  SandBoxDescriptor = proto3.makeMessageType("aiserver.v1.SandBoxDescriptor", () => [{
    no: 2,
    name: "running",
    kind: "scalar",
    T: 8
  }]),
  ListSandBoxesRequest = proto3.makeMessageType("aiserver.v1.ListSandBoxesRequest", []),
  ListSandBoxesResponse = proto3.makeMessageType("aiserver.v1.ListSandBoxesResponse", () => [{
    no: 1,
    name: "boxes",
    kind: "message",
    T: SandBoxDescriptor,
    repeated: !0
  }]),
  SandBoxStoreMultipartPart = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartPart", () => [{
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
  SandBoxStoreWriteFile = proto3.makeMessageType("aiserver.v1.SandBoxStoreWriteFile", () => [{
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
    T: SandBoxStoreMultipartPart,
    repeated: !0
  }]),
  PresignSandBoxStoreWritesRequest = proto3.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: SandBoxStoreWriteFile,
    repeated: !0
  }]),
  SandBoxStoreMultipartUploadPartInstruction = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadPartInstruction", () => [{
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
  SandBoxStoreMultipartUploadContext = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadContext", () => [{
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
  SandBoxStoreMultipartWriteInstruction = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteInstruction", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: SandBoxStoreMultipartUploadContext
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: SandBoxStoreMultipartUploadPartInstruction,
    repeated: !0
  }, {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  SandBoxStoreWriteInstruction = proto3.makeMessageType("aiserver.v1.SandBoxStoreWriteInstruction", () => [{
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
    T: SandBoxStoreMultipartWriteInstruction,
    opt: !0
  }]),
  PresignSandBoxStoreWritesResponse = proto3.makeMessageType("aiserver.v1.PresignSandBoxStoreWritesResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: SandBoxStoreWriteInstruction,
    repeated: !0
  }]),
  SandBoxStoreMultipartUploadedPart = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartUploadedPart", () => [{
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
  SandBoxStoreMultipartWriteCompletion = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteCompletion", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: SandBoxStoreMultipartUploadContext
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: SandBoxStoreMultipartUploadedPart,
    repeated: !0
  }]),
  CompleteSandBoxStoreMultipartWritesRequest = proto3.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "completions",
    kind: "message",
    T: SandBoxStoreMultipartWriteCompletion,
    repeated: !0
  }]),
  SandBoxStoreMultipartWriteSuccess = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteSuccess", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  SandBoxStoreMultipartOperationFailure = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartOperationFailure", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: proto3.getEnumType(SandBoxStoreMultipartOperationFailureCode)
  }]),
  SandBoxStoreMultipartWriteResult = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteResult", () => [{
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
    T: SandBoxStoreMultipartWriteSuccess,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: SandBoxStoreMultipartOperationFailure,
    oneof: "outcome"
  }]),
  CompleteSandBoxStoreMultipartWritesResponse = proto3.makeMessageType("aiserver.v1.CompleteSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: SandBoxStoreMultipartWriteResult,
    repeated: !0
  }]),
  CommitSandBoxStoreManifestRequest = proto3.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestRequest", () => [{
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
  CommitSandBoxStoreManifestResponse = proto3.makeMessageType("aiserver.v1.CommitSandBoxStoreManifestResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(SandBoxStoreManifestCommitStatus)
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  SandBoxStoreMultipartWriteAbort = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartWriteAbort", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: SandBoxStoreMultipartUploadContext
  }]),
  AbortSandBoxStoreMultipartWritesRequest = proto3.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: SandBoxStoreMultipartWriteAbort,
    repeated: !0
  }]),
  SandBoxStoreMultipartAbortSuccess = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortSuccess", () => [{
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
  }]),
  SandBoxStoreMultipartAbortResult = proto3.makeMessageType("aiserver.v1.SandBoxStoreMultipartAbortResult", () => [{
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
    T: SandBoxStoreMultipartAbortSuccess,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: SandBoxStoreMultipartOperationFailure,
    oneof: "outcome"
  }]),
  AbortSandBoxStoreMultipartWritesResponse = proto3.makeMessageType("aiserver.v1.AbortSandBoxStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: SandBoxStoreMultipartAbortResult,
    repeated: !0
  }]),
  PresignSandBoxStoreReadsRequest = proto3.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsRequest", () => [{
    no: 1,
    name: "rel_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SandBoxStoreReadInstruction = proto3.makeMessageType("aiserver.v1.SandBoxStoreReadInstruction", () => [{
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
  }])