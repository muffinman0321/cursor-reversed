MirrorRefComparison = proto3.makeMessageType("origin.v1.MirrorRefComparison", () => [{
    no: 1,
    name: "in_sync",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "total_mismatches",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "local_ref_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "remote_ref_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "diverged_refs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "diverged_ref_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "sample_complete",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "sampled_mismatch_count",
    kind: "scalar",
    T: 5
  }]),
  ReattachRepoMirrorResponse = proto3.makeMessageType("origin.v1.ReattachRepoMirrorResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }, {
    no: 2,
    name: "github_state",
    kind: "message",
    T: MirrorRefComparison
  }, {
    no: 3,
    name: "deploy_key_present",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "catch_up_dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "catch_up_completed",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "catch_up_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "github_state_skipped",
    kind: "scalar",
    T: 8
  }]),
  RepoMirrorDeployKeyInfo = proto3.makeMessageType("origin.v1.RepoMirrorDeployKeyInfo", () => [{
    no: 1,
    name: "public_key_openssh",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fingerprint_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 4,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  CreateRepoMirrorDeployKeyRequest = proto3.makeMessageType("origin.v1.CreateRepoMirrorDeployKeyRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "rotate",
    kind: "scalar",
    T: 8
  }]),
  CreateRepoMirrorDeployKeyResponse = proto3.makeMessageType("origin.v1.CreateRepoMirrorDeployKeyResponse", () => [{
    no: 1,
    name: "deploy_key",
    kind: "message",
    T: RepoMirrorDeployKeyInfo
  }]),
  GetRepoMirrorDeployKeyRequest = proto3.makeMessageType("origin.v1.GetRepoMirrorDeployKeyRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  GetRepoMirrorDeployKeyResponse = proto3.makeMessageType("origin.v1.GetRepoMirrorDeployKeyResponse", () => [{
    no: 1,
    name: "deploy_key",
    kind: "message",
    T: RepoMirrorDeployKeyInfo,
    opt: !0
  }]),
  DeleteRepoMirrorDeployKeyRequest = proto3.makeMessageType("origin.v1.DeleteRepoMirrorDeployKeyRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  DeleteRepoMirrorDeployKeyResponse = proto3.makeMessageType("origin.v1.DeleteRepoMirrorDeployKeyResponse", () => [{
    no: 1,
    name: "deleted",
    kind: "scalar",
    T: 8
  }]),
  TransitionRepoMirrorStatusRequest = proto3.makeMessageType("origin.v1.TransitionRepoMirrorStatusRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "transition",
    kind: "enum",
    T: proto3.getEnumType(RepoMirrorTransition)
  }]),
  TransitionRepoMirrorStatusResponse = proto3.makeMessageType("origin.v1.TransitionRepoMirrorStatusResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }, {
    no: 2,
    name: "active_job_info",
    kind: "message",
    T: RepoMirrorTransitionJob
  }]),
  ForceRepoMirrorCutoverRequest = proto3.makeMessageType("origin.v1.ForceRepoMirrorCutoverRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ForceRepoMirrorCutoverResponse = proto3.makeMessageType("origin.v1.ForceRepoMirrorCutoverResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }, {
    no: 2,
    name: "active_job_info",
    kind: "message",
    T: RepoMirrorTransitionJob
  }]),
  SyncMirrorRequest = proto3.makeMessageType("origin.v1.SyncMirrorRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "wait",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "sha",
    kind: "scalar",
    T: 9
  }]),
  SyncMirrorResponse = proto3.makeMessageType("origin.v1.SyncMirrorResponse", () => [{
    no: 1,
    name: "synced",
    kind: "scalar",
    T: 8
  }]),
  GetActiveMirrorTransitionJobRequest = proto3.makeMessageType("origin.v1.GetActiveMirrorTransitionJobRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  GetActiveMirrorTransitionJobResponse = proto3.makeMessageType("origin.v1.GetActiveMirrorTransitionJobResponse", () => [{
    no: 1,
    name: "active_job_info",
    kind: "message",
    T: RepoMirrorTransitionJob
  }, {
    no: 2,
    name: "last_job_info",
    kind: "message",
    T: RepoMirrorTransitionJob
  }]),
  GetMirrorTransitionJobRequest = proto3.makeMessageType("origin.v1.GetMirrorTransitionJobRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "job_id",
    kind: "scalar",
    T: 9
  }]),
  GetMirrorTransitionJobResponse = proto3.makeMessageType("origin.v1.GetMirrorTransitionJobResponse", () => [{
    no: 1,
    name: "job",
    kind: "message",
    T: RepoMirrorTransitionJob
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  MirrorFetchProgress = proto3.makeMessageType("origin.v1.MirrorFetchProgress", () => [{
    no: 1,
    name: "subphase",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bytes_received",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 3,
    name: "heartbeat_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  RepoMirrorTransitionJob = proto3.makeMessageType("origin.v1.RepoMirrorTransitionJob", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 3,
    name: "transition",
    kind: "enum",
    T: proto3.getEnumType(RepoMirrorTransition)
  }, {
    no: 4,
    name: "mirror_status",
    kind: "enum",
    T: proto3.getEnumType(MirrorStatus)
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RepoMirrorTransitionJobStatus)
  }, {
    no: 6,
    name: "phase",
    kind: "enum",
    T: proto3.getEnumType(RepoMirrorTransitionJobPhase)
  }, {
    no: 7,
    name: "attempt_count",
    kind: "scalar",
    T: 13
  }, {
    no: 11,
    name: "drain_until",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "last_error_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "last_error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "started_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "completed_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 18,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 19,
    name: "fetch_progress",
    kind: "message",
    T: MirrorFetchProgress,
    opt: !0
  }]),
  DeleteRepoClientRequest = proto3.makeMessageType("origin.v1.DeleteRepoClientRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  DeleteRepoClientResponse = proto3.makeMessageType("origin.v1.DeleteRepoClientResponse", () => [{
    no: 1,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }]),
  DeleteMirroredRepoRequest = proto3.makeMessageType("origin.v1.DeleteMirroredRepoRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  DeleteMirroredRepoResponse = proto3.makeMessageType("origin.v1.DeleteMirroredRepoResponse", () => [{
    no: 1,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }]),
  Repo = proto3.makeMessageType("origin.v1.Repo", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "github_node_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "github_enterprise_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "mirror_status",
    kind: "enum",
    T: proto3.getEnumType(MirrorStatus)
  }, {
    no: 7,
    name: "active_mirror_transition_job_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "github_installation_id",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 10,
    name: "created_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 11,
    name: "updated_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 12,
    name: "last_pushed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 13,
    name: "owner_entity_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "owner_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "forge_environment",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "allow_merge_commit",
    kind: "scalar",
    T: 8
  }, {
    no: 18,
    name: "allow_squash_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility)
  }, {
    no: 20,
    name: "delete_branch_on_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 21,
    name: "deleted_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UpdateRepoMergeSettingsRequest = proto3.makeMessageType("origin.v1.UpdateRepoMergeSettingsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "allow_merge_commit",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "allow_squash_merge",
    kind: "scalar",
    T: 8
  }]),
  UpdateRepoMergeSettingsResponse = proto3.makeMessageType("origin.v1.UpdateRepoMergeSettingsResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  UpdateRepoBranchDeletionSettingRequest = proto3.makeMessageType("origin.v1.UpdateRepoBranchDeletionSettingRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "delete_branch_on_merge",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateRepoBranchDeletionSettingResponse = proto3.makeMessageType("origin.v1.UpdateRepoBranchDeletionSettingResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  ListRepoCloneKitsRequest = proto3.makeMessageType("origin.v1.ListRepoCloneKitsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListRepoCloneKitsResponse = proto3.makeMessageType("origin.v1.ListRepoCloneKitsResponse", () => [{
    no: 1,
    name: "kits",
    kind: "message",
    T: RepoCloneKitGeneration,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "clone_kit_enabled",
    kind: "scalar",
    T: 8
  }]),
  RepoCloneKitGeneration = proto3.makeMessageType("origin.v1.RepoCloneKitGeneration", () => [{
    no: 1,
    name: "pack_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tip_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pack_size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "idx_size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "rev_size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "last_published_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "kit_version",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "is_current",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "pack_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "idx_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "rev_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "chunks_sha256",
    kind: "scalar",
    T: 9
  }]),
  UpdateRepoVisibilityRequest = proto3.makeMessageType("origin.v1.UpdateRepoVisibilityRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility),
    opt: !0
  }]),
  UpdateRepoVisibilityResponse = proto3.makeMessageType("origin.v1.UpdateRepoVisibilityResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  UpdateRepoDefaultBranchRequest = proto3.makeMessageType("origin.v1.UpdateRepoDefaultBranchRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }]),
  UpdateRepoDefaultBranchResponse = proto3.makeMessageType("origin.v1.UpdateRepoDefaultBranchResponse", () => [{
    no: 1,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "changed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "repository",
    kind: "message",
    T: Repo
  }]),
  GetRepoRequest = proto3.makeMessageType("origin.v1.GetRepoRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "include_authenticated_viewer",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "include_merge_queues",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "include_viewer_capabilities",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AuthenticatedOriginViewer = proto3.makeMessageType("origin.v1.AuthenticatedOriginViewer", () => [{
    no: 1,
    name: "identity",
    kind: "message",
    T: AuthenticatedOriginViewer_Identity
  }, {
    no: 2,
    name: "profile",
    kind: "message",
    T: AuthenticatedOriginViewer_Profile
  }, {
    no: 3,
    name: "gate",
    kind: "message",
    T: AuthenticatedOriginViewer_GateAttributes
  }, {
    no: 4,
    name: "policy",
    kind: "message",
    T: AuthenticatedOriginViewer_ReviewPolicy
  }]),
  AuthenticatedOriginViewer_OriginDisabledState = proto3.makeEnum("origin.v1.AuthenticatedOriginViewer.OriginDisabledState", [{
    no: 0,
    name: "ORIGIN_DISABLED_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_DISABLED_STATE_NOT_DISABLED",
    localName: "NOT_DISABLED"
  }, {
    no: 2,
    name: "ORIGIN_DISABLED_STATE_DISABLED",
    localName: "DISABLED"
  }, {
    no: 3,
    name: "ORIGIN_DISABLED_STATE_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  AuthenticatedOriginViewer_Identity = proto3.makeMessageType("origin.v1.AuthenticatedOriginViewer.Identity", () => [{
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "public_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "origin_author_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "AuthenticatedOriginViewer_Identity"
  }),
  AuthenticatedOriginViewer_Profile = proto3.makeMessageType("origin.v1.AuthenticatedOriginViewer.Profile", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "AuthenticatedOriginViewer_Profile"
  }),
  AuthenticatedOriginViewer_GateAttributes = proto3.makeMessageType("origin.v1.AuthenticatedOriginViewer.GateAttributes", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "created_at_iso",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "is_enterprise_user",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "email_domain_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "country",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "organization_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "is_team_admin",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "AuthenticatedOriginViewer_GateAttributes"
  }),
  AuthenticatedOriginViewer_ReviewPolicy = proto3.makeMessageType("origin.v1.AuthenticatedOriginViewer.ReviewPolicy", () => [{
    no: 1,
    name: "origin_disabled",
    kind: "enum",
    T: proto3.getEnumType(AuthenticatedOriginViewer_OriginDisabledState)
  }], {
    localName: "AuthenticatedOriginViewer_ReviewPolicy"
  }),
  GetRepoResponse = proto3.makeMessageType("origin.v1.GetRepoResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }, {
    no: 2,
    name: "github_mirror_info",
    kind: "message",
    T: RepoGithubMirrorInfo,
    opt: !0
  }, {
    no: 3,
    name: "merge_queue_target_refs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "merge_queue_available",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "viewer_can_write_changes",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "viewer_can_read_settings",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "viewer_can_review",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  RepoGithubMirrorInfo = proto3.makeMessageType("origin.v1.RepoGithubMirrorInfo", () => [{
    no: 1,
    name: "github_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "github_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "github_repo_url",
    kind: "scalar",
    T: 9
  }]),
  GetRepoWithMirrorInfoResponse = proto3.makeMessageType("origin.v1.GetRepoWithMirrorInfoResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Repo
  }, {
    no: 2,
    name: "github_mirror_info",
    kind: "message",
    T: RepoGithubMirrorInfo
  }, {
    no: 3,
    name: "viewer_can_write_changes",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "authenticated_viewer",
    kind: "message",
    T: AuthenticatedOriginViewer,
    opt: !0
  }, {
    no: 6,
    name: "viewer_can_read_settings",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "viewer_can_review",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetRepoByGithubMirrorRequest = proto3.makeMessageType("origin.v1.GetRepoByGithubMirrorRequest", () => [{
    no: 1,
    name: "github_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "github_enterprise_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CloneKitTimingsMs = proto3.makeMessageType("origin.v1.CloneKitTimingsMs", () => [{
    no: 1,
    name: "manifest_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "download_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "verify_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "fetch_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "checkout_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "total_ms",
    kind: "scalar",
    T: 5
  }]),
  RecordCloneKitUsageRequest = proto3.makeMessageType("origin.v1.RecordCloneKitUsageRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 3,
    name: "artifact_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "timings",
    kind: "message",
    T: CloneKitTimingsMs,
    opt: !0
  }]),
  RecordCloneKitUsageResponse = proto3.makeMessageType("origin.v1.RecordCloneKitUsageResponse", []),
  OriginNamespace = proto3.makeMessageType("origin.v1.OriginNamespace", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(OriginNamespaceOwnerType)
  }, {
    no: 3,
    name: "owner_entity_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "namespace",
    kind: "scalar",
    T: 9
  }]),
  CreateOriginNamespaceRequest = proto3.makeMessageType("origin.v1.CreateOriginNamespaceRequest", () => [{
    no: 1,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(OriginNamespaceOwnerType)
  }, {
    no: 2,
    name: "owner_entity_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "namespace",
    kind: "scalar",
    T: 9
  }]),
  CreateOriginNamespaceResponse = proto3.makeMessageType("origin.v1.CreateOriginNamespaceResponse", () => [{
    no: 1,
    name: "origin_namespace",
    kind: "message",
    T: OriginNamespace
  }]),
  SetupTeamNamespaceRequest = proto3.makeMessageType("origin.v1.SetupTeamNamespaceRequest", () => [{
    no: 1,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(OriginNamespaceOwnerType)
  }, {
    no: 2,
    name: "owner_entity_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "namespace",
    kind: "scalar",
    T: 9
  }]),
  SetupTeamNamespaceResponse = proto3.makeMessageType("origin.v1.SetupTeamNamespaceResponse", () => [{
    no: 1,
    name: "origin_namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "namespace_created",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "grants_changed",
    kind: "scalar",
    T: 8
  }]),
  SetupUserNamespaceRequest = proto3.makeMessageType("origin.v1.SetupUserNamespaceRequest", () => [{
    no: 1,
    name: "namespace",
    kind: "scalar",
    T: 9
  }]),
  SuggestOriginNamespaceRequest = proto3.makeMessageType("origin.v1.SuggestOriginNamespaceRequest", () => [{
    no: 1,
    name: "preferred_slug",
    kind: "scalar",
    T: 9
  }]),
  SuggestOriginNamespaceResponse = proto3.makeMessageType("origin.v1.SuggestOriginNamespaceResponse", () => [{
    no: 1,
    name: "available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "normalized_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "suggested_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  SetupUserNamespaceResponse = proto3.makeMessageType("origin.v1.SetupUserNamespaceResponse", () => [{
    no: 1,
    name: "origin_namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "namespace_created",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "grants_changed",
    kind: "scalar",
    T: 8
  }]),
  GetRepoNamespaceRequest = proto3.makeMessageType("origin.v1.GetRepoNamespaceRequest", () => [{
    no: 1,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(OriginNamespaceOwnerType)
  }, {
    no: 2,
    name: "owner_entity_id",
    kind: "scalar",
    T: 3
  }]),
  GetRepoNamespaceResponse = proto3.makeMessageType("origin.v1.GetRepoNamespaceResponse", () => [{
    no: 1,
    name: "origin_namespace",
    kind: "message",
    T: OriginNamespace
  }]),
  DoesNamespaceExistForTeamRequest = proto3.makeMessageType("origin.v1.DoesNamespaceExistForTeamRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 3
  }]),
  DoesNamespaceExistForTeamResponse = proto3.makeMessageType("origin.v1.DoesNamespaceExistForTeamResponse", () => [{
    no: 1,
    name: "exists",
    kind: "scalar",
    T: 8
  }]),
  GetAuthorizedNamespacesRequest = proto3.makeMessageType("origin.v1.GetAuthorizedNamespacesRequest", () => [{
    no: 1,
    name: "include_explicit_grant_namespaces",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "include_all_teams",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "include_granted_namespaces",
    kind: "scalar",
    T: 8
  }]),
  GetAuthorizedNamespacesResponse = proto3.makeMessageType("origin.v1.GetAuthorizedNamespacesResponse", () => [{
    no: 1,
    name: "namespaces",
    kind: "message",
    T: AuthorizedNamespace,
    repeated: !0
  }, {
    no: 2,
    name: "origin_disabled_for_team",
    kind: "scalar",
    T: 8
  }]),
  AuthorizedNamespace = proto3.makeMessageType("origin.v1.AuthorizedNamespace", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "access_reason",
    kind: "enum",
    T: proto3.getEnumType(AuthorizedNamespaceAccessReason)
  }, {
    no: 3,
    name: "origin_allow_public_repos",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "app_workload_identity_enabled",
    kind: "scalar",
    T: 8
  }]),
  AuthPolicyAppliesTo = proto3.makeEnum("origin.v1.AuthPolicyAppliesTo", [{
    no: 0,
    name: "AUTH_POLICY_APPLIES_TO_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTH_POLICY_APPLIES_TO_REPOSITORY",
    localName: "REPOSITORY"
  }, {
    no: 2,
    name: "AUTH_POLICY_APPLIES_TO_NAMESPACE",
    localName: "NAMESPACE"
  }, {
    no: 4,
    name: "AUTH_POLICY_APPLIES_TO_APP",
    localName: "APP"
  }]),
  GroupScope = proto3.makeEnum("origin.v1.GroupScope", [{
    no: 0,
    name: "GROUP_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROUP_SCOPE_ORG",
    localName: "ORG"
  }, {
    no: 2,
    name: "GROUP_SCOPE_TEAM",
    localName: "TEAM"
  }]),
  TeamGroupKind = proto3.makeEnum("origin.v1.TeamGroupKind", [{
    no: 0,
    name: "TEAM_GROUP_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_GROUP_KIND_ADMINS",
    localName: "ADMINS"
  }, {
    no: 2,
    name: "TEAM_GROUP_KIND_MEMBERS",
    localName: "MEMBERS"
  }]),
  AuthPolicyStatement = proto3.makeMessageType("origin.v1.AuthPolicyStatement", () => [{
    no: 1,
    name: "resource_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "scalar",
    T: 9
  }]),
  HasOriginPermissionRequest = proto3.makeMessageType("origin.v1.HasOriginPermissionRequest", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace_slug",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }, {
    no: 3,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier,
    oneof: "resource"
  }, {
    no: 4,
    name: "app_id",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }]),
  HasOriginPermissionResponse = proto3.makeMessageType("origin.v1.HasOriginPermissionResponse", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  AuthPolicySummary = proto3.makeMessageType("origin.v1.AuthPolicySummary", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "applies_to",
    kind: "enum",
    T: proto3.getEnumType(AuthPolicyAppliesTo)
  }, {
    no: 5,
    name: "is_origin_managed",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "is_custom",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "statements",
    kind: "message",
    T: AuthPolicyStatement,
    repeated: !0
  }, {
    no: 8,
    name: "user_facing_scope_count",
    kind: "scalar",
    T: 5
  }]),
  ListRepoAssignablePoliciesRequest = proto3.makeMessageType("origin.v1.ListRepoAssignablePoliciesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ListRepoAssignablePoliciesResponse = proto3.makeMessageType("origin.v1.ListRepoAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: AuthPolicySummary,
    repeated: !0
  }]),
  GrantPolicyRef = proto3.makeMessageType("origin.v1.GrantPolicyRef", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  TeamGroupAccess = proto3.makeMessageType("origin.v1.TeamGroupAccess", () => [{
    no: 1,
    name: "namespace_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 2,
    name: "repo_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 3,
    name: "effective_policy",
    kind: "message",
    T: GrantPolicyRef
  }]),
  GetRepoTeamAccessRequest = proto3.makeMessageType("origin.v1.GetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  GetRepoTeamAccessResponse = proto3.makeMessageType("origin.v1.GetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: TeamGroupAccess
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: TeamGroupAccess
  }]),
  GrantPrincipal = proto3.makeMessageType("origin.v1.GrantPrincipal", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "group_admin_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "group_member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "group_scope",
    kind: "enum",
    T: proto3.getEnumType(GroupScope)
  }, {
    no: 8,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }]),
  RepoGrantRow = proto3.makeMessageType("origin.v1.RepoGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: GrantPrincipal
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 5,
    name: "is_namespace_owned",
    kind: "scalar",
    T: 8
  }]),
  ListRepoGrantsRequest = proto3.makeMessageType("origin.v1.ListRepoGrantsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "search",
    kind: "scalar",
    T: 9
  }]),
  ListRepoGrantsResponse = proto3.makeMessageType("origin.v1.ListRepoGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: RepoGrantRow,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  SetRepoTeamAccessRequest = proto3.makeMessageType("origin.v1.SetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: proto3.getEnumType(TeamGroupKind)
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_override",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  SetRepoTeamAccessResponse = proto3.makeMessageType("origin.v1.SetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: TeamGroupAccess
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: TeamGroupAccess
  }]),
  SetRepoUserAccessRequest = proto3.makeMessageType("origin.v1.SetRepoUserAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  SetRepoUserAccessResponse = proto3.makeMessageType("origin.v1.SetRepoUserAccessResponse", []),
  SetRepoGroupAccessRequest = proto3.makeMessageType("origin.v1.SetRepoGroupAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  SetRepoGroupAccessResponse = proto3.makeMessageType("origin.v1.SetRepoGroupAccessResponse", []),
  NamespaceTeamGroupAccess = proto3.makeMessageType("origin.v1.NamespaceTeamGroupAccess", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: GrantPolicyRef
  }]),
  GetNamespaceTeamAccessRequest = proto3.makeMessageType("origin.v1.GetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  GetNamespaceTeamAccessResponse = proto3.makeMessageType("origin.v1.GetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: NamespaceTeamGroupAccess
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: NamespaceTeamGroupAccess
  }]),
  SetNamespaceTeamAccessRequest = proto3.makeMessageType("origin.v1.SetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: proto3.getEnumType(TeamGroupKind)
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }, {
    no: 5,
    name: "retain_self_admin",
    kind: "scalar",
    T: 8
  }]),
  SetNamespaceTeamAccessResponse = proto3.makeMessageType("origin.v1.SetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: NamespaceTeamGroupAccess
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: NamespaceTeamGroupAccess
  }, {
    no: 4,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  NamespaceGrantRow = proto3.makeMessageType("origin.v1.NamespaceGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: GrantPrincipal
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: GrantPolicyRef
  }]),
  ListNamespaceGrantsRequest = proto3.makeMessageType("origin.v1.ListNamespaceGrantsRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "search",
    kind: "scalar",
    T: 9
  }]),
  ListNamespaceGrantsResponse = proto3.makeMessageType("origin.v1.ListNamespaceGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: NamespaceGrantRow,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  SetNamespaceUserAccessRequest = proto3.makeMessageType("origin.v1.SetNamespaceUserAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }, {
    no: 5,
    name: "retain_self_admin",
    kind: "scalar",
    T: 8
  }])