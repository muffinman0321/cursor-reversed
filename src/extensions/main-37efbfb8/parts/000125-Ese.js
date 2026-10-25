Ese = ws.makeMessageType("aiserver.v1.AdminNamedAgentSession", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "session_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "session_kind",
        kind: "scalar",
        T: 9
      }]),
      yse = ws.makeMessageType("aiserver.v1.AdminNamedAgent", () => [{
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "profile_picture_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "owning_user",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "owning_team",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "created_at",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "updated_at",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "sessions",
        kind: "message",
        T: Ese,
        repeated: !0
      }]),
      Sse = ws.makeMessageType("aiserver.v1.AdminListTeamNamedAgentsResponse", () => [{
        no: 1,
        name: "named_agents",
        kind: "message",
        T: yse,
        repeated: !0
      }]),
      Rse = ws.makeMessageType("aiserver.v1.AdminDeleteNamedAgentRequest", () => [{
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5
      }]),
      Nse = ws.makeMessageType("aiserver.v1.AdminDeleteNamedAgentResponse", () => [{
        no: 1,
        name: "deleted_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "failed_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Cse = ws.makeMessageType("aiserver.v1.GetCloudAgentMemoryDbLogsRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "worker_index",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      Ise = ws.makeMessageType("aiserver.v1.GetCloudAgentMemoryDbLogsResponse", () => [{
        no: 1,
        name: "entries",
        kind: "message",
        T: bse,
        repeated: !0
      }, {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
      }]),
      bse = ws.makeMessageType("aiserver.v1.CloudAgentMemoryDbLogEntry", () => [{
        no: 2,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(N9)
      }, {
        no: 3,
        name: "worker_index",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 4,
        name: "event",
        kind: "message",
        T: nZ,
        oneof: "log"
      }, {
        no: 5,
        name: "waterfall_update",
        kind: "message",
        T: A0,
        oneof: "log"
      }]),
      wse = ws.makeMessageType("aiserver.v1.CreateAgentShareRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      Ase = ws.makeMessageType("aiserver.v1.CreateAgentShareResponse", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "share_url",
        kind: "scalar",
        T: 9
      }]),
      Ose = ws.makeMessageType("aiserver.v1.GetAgentSharePreviewRequest", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "include_preview_image",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Mse = ws.makeMessageType("aiserver.v1.GetAgentSharePreviewResponse", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "status",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "repo_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "branch_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "artifact_image_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "preview_image_png",
        kind: "scalar",
        T: 12,
        opt: !0
      }]),
      Pse = ws.makeMessageType("aiserver.v1.ListPrivateWorkersRequest", () => [{
        no: 1,
        name: "status_filter",
        kind: "enum",
        T: ws.getEnumType(O9)
      }, {
        no: 2,
        name: "page_size",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "list_scope",
        kind: "enum",
        T: ws.getEnumType(C9)
      }]),
      Dse = ws.makeMessageType("aiserver.v1.ListPrivateWorkersResponse", () => [{
        no: 1,
        name: "workers",
        kind: "message",
        T: moe,
        repeated: !0
      }, {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "total_count",
        kind: "scalar",
        T: 5
      }]),
      Use = ws.makeMessageType("aiserver.v1.AdminListUserPrivateWorkersRequest", () => [{
        no: 1,
        name: "auth_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "email",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Fse = ws.makeMessageType("aiserver.v1.AdminListUserPrivateWorkersResponse", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "auth_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "email",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "team_ids",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 5,
        name: "private_workers",
        kind: "message",
        T: moe,
        repeated: !0
      }, {
        no: 7,
        name: "remote_control_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "team_remote_control_allowed",
        kind: "scalar",
        T: 8
      }]),
      Lse = ws.makeMessageType("aiserver.v1.AdminKillBackgroundComposerRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "expected_owning_user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "operator_email",
        kind: "scalar",
        T: 9
      }]),
      xse = ws.makeMessageType("aiserver.v1.AdminKillBackgroundComposerResponse", () => [{
        no: 1,
        name: "signal_outcome",
        kind: "enum",
        T: ws.getEnumType(I9)
      }, {
        no: 2,
        name: "worker_release_succeeded",
        kind: "scalar",
        T: 8
      }]),
      Gse = ws.makeMessageType("aiserver.v1.AdminSettleInteractionRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "state",
        kind: "enum",
        T: ws.getEnumType(y9)
      }]),
      Bse = ws.makeMessageType("aiserver.v1.AdminSettleInteractionResponse", []),
      qse = ws.makeMessageType("aiserver.v1.AdminUnparkFollowupsRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      Vse = ws.makeMessageType("aiserver.v1.AdminUnparkFollowupsResponse", []),
      Wse = ws.makeMessageType("aiserver.v1.AdminActiveBackgroundComposer", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "created_at",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "workflow_status",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "execution_environment",
        kind: "enum",
        T: ws.getEnumType(b9)
      }, {
        no: 6,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Hse = ws.makeMessageType("aiserver.v1.AdminListActiveBackgroundComposersRequest", () => [{
        no: 1,
        name: "expected_owning_user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "page_size",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "page_token",
        kind: "scalar",
        T: 9
      }]),
      $se = ws.makeMessageType("aiserver.v1.AdminListActiveBackgroundComposersResponse", () => [{
        no: 1,
        name: "agents",
        kind: "message",
        T: Wse,
        repeated: !0
      }, {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
      }]),
      Kse = ws.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposersRequest", () => [{
        no: 1,
        name: "expected_owning_user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "operator_email",
        kind: "scalar",
        T: 9
      }]),
      jse = ws.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposerFailure", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      Yse = ws.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposersResponse", () => [{
        no: 1,
        name: "matched_count",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "killed_count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "already_killed_count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "partial_cleanup_count",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "failures",
        kind: "message",
        T: jse,
        repeated: !0
      }]),
      Jse = ws.makeMessageType("aiserver.v1.ListPendingPrivateWorkerRequestsRequest", () => [{
        no: 1,
        name: "page_size",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "page_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "repository",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "pool",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      zse = ws.makeMessageType("aiserver.v1.ListPendingPrivateWorkerRequestsResponse", () => [{
        no: 1,
        name: "requests",
        kind: "message",
        T: Xse,
        repeated: !0
      }, {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "total_count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "stream_cursor",
        kind: "scalar",
        T: 9
      }]),
      Xse = ws.makeMessageType("aiserver.v1.PendingPrivateWorkerRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "service_account_id",
        kind: "scalar",
        T: 9,
        opt: !0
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
        name: "labels",
        kind: "message",
        T: doe,
        repeated: !0
      }, {
        no: 8,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 9,
        name: "user_email",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "repo_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 11,
        name: "claimed_worker_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "wake_timeout_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 13,
        name: "repos",
        kind: "message",
        T: Qse,
        repeated: !0
      }]),
      Qse = ws.makeMessageType("aiserver.v1.PrivateWorkerRequestRepo", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "primary",
        kind: "scalar",
        T: 8
      }]),
      Zse = ws.makeMessageType("aiserver.v1.StreamPendingPrivateWorkerRequestsRequest", () => [{
        no: 1,
        name: "repository",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "pool",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      eoe = ws.makeMessageType("aiserver.v1.StreamPendingPrivateWorkerRequestsResponse", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(w9)
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Xse
      }, {
        no: 3,
        name: "cursor",
        kind: "scalar",
        T: 9
      }]),
      aoe = ws.makeMessageType("aiserver.v1.ClaimPendingPrivateWorkerRequestRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      noe = ws.makeMessageType("aiserver.v1.ClaimPendingPrivateWorkerRequestResponse", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      toe = ws.makeMessageType("aiserver.v1.ReleasePrivateWorkerClaimRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      soe = ws.makeMessageType("aiserver.v1.ReleasePrivateWorkerClaimResponse", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      ooe = ws.makeMessageType("aiserver.v1.FailPrivateWorkerClaimRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      roe = ws.makeMessageType("aiserver.v1.FailPrivateWorkerClaimResponse", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      ioe = ws.makeMessageType("aiserver.v1.PrivateWorkerRepo", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "url",
        kind: "scalar",
        T: 9
      }]),
      moe = ws.makeMessageType("aiserver.v1.PrivateWorker", () => [{
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "connected_at_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 6,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "service_account_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "is_in_use",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "active_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "labels",
        kind: "message",
        T: doe,
        repeated: !0
      }, {
        no: 12,
        name: "repo_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "display_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "machine_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "machine_display_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "repos",
        kind: "message",
        T: ioe,
        repeated: !0
      }]),
      doe = ws.makeMessageType("aiserver.v1.PrivateWorkerLabel", () => [{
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
      loe = ws.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(A9)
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
        T: poe,
        opt: !0
      }]),
      poe = ws.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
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
      coe = ws.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
        no: 1,
        name: "list_scope",
        kind: "enum",
        T: ws.getEnumType(C9)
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
      uoe = ws.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
        no: 1,
        name: "pools",
        kind: "message",
        T: loe,
        repeated: !0
      }]),
      Toe = ws.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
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
      _oe = ws.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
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
      goe = ws.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []),
      koe = ws.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
        no: 1,
        name: "connected_worker_count",
        kind: "scalar",
        T: 13
      }]),
      hoe = ws.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []),
      foe = ws.makeMessageType("aiserver.v1.PlacementGrantRepo", []),
      voe = ws.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
        no: 1,
        name: "target",
        kind: "message",
        T: Toe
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
        T: _oe,
        oneof: "connection"
      }, {
        no: 5,
        name: "offline",
        kind: "message",
        T: goe,
        oneof: "connection"
      }, {
        no: 6,
        name: "pool",
        kind: "message",
        T: koe,
        oneof: "connection"
      }, {
        no: 7,
        name: "environment",
        kind: "message",
        T: hoe,
        oneof: "connection"
      }, {
        no: 8,
        name: "repo",
        kind: "message",
        T: foe,
        oneof: "connection"
      }]),
      Eoe = ws.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "entries",
        kind: "message",
        T: voe,
        repeated: !0
      }]),
      yoe = ws.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      Soe = ws.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
        no: 1,
        name: "view",
        kind: "message",
        T: Eoe
      }]),
      Roe = ws.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "allow",
        kind: "message",
        T: Toe,
        repeated: !0
      }, {
        no: 3,
        name: "revoke",
        kind: "message",
        T: Toe,
        repeated: !0
      }]),
      Noe = ws.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
        no: 1,
        name: "view",
        kind: "message",
        T: Eoe
      }]),
      Coe = ws.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(A9)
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
      Ioe = ws.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
        no: 1,
        name: "registered",
        kind: "scalar",
        T: 8
      }]),
      boe = ws.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
        no: 1,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(A9)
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
      woe = ws.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
        no: 1,
        name: "deregistered",
        kind: "scalar",
        T: 8
      }]),
      Aoe = ws.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
        no: 1,
        name: "owner_cursor_user_id",
        kind: "scalar",
        T: 5
      }]),
      Ooe = ws.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []),
      Moe = ws.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
        no: 1,
        name: "user_summary",
        kind: "message",
        T: Poe,
        opt: !0
      }, {
        no: 2,
        name: "team_summary",
        kind: "message",
        T: Doe,
        opt: !0
      }, {
        no: 3,
        name: "team_limit_summary",
        kind: "message",
        T: Uoe,
        opt: !0
      }]),
      Poe = ws.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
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
      Doe = ws.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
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
      Uoe = ws.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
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
      Foe = ws.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      Loe = ws.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
        no: 1,
        name: "worker",
        kind: "message",
        T: moe
      }]),
      xoe = ws.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
      }]),
      Goe = ws.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []),
      Boe = ws.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
        no: 1,
        name: "bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      qoe = ws.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
        no: 1,
        name: "results",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: Gne
        }
      }, {
        no: 2,
        name: "failed_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Voe = ws.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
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
      Woe = ws.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "trace_event",
        kind: "message",
        T: h2
      }]),
      Hoe = ws.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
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
        T: $oe,
        opt: !0
      }]),
      $oe = ws.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: Koe
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: Koe
      }]),
      Koe = ws.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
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
      joe = ws.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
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
      Yoe = ws.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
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
      Joe = ws.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(M9)
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: Hoe,
        repeated: !0
      }, {
        no: 3,
        name: "detail",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      zoe = ws.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
        no: 1,
        name: "ok",
        kind: "message",
        T: Yoe,
        oneof: "outcome"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Joe,
        oneof: "outcome"
      }]),
      Xoe = ws.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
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
      Qoe = ws.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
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
      Zoe = ws.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(P9)
      }, {
        no: 2,
        name: "detail",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      ere = ws.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
        no: 1,
        name: "ok",
        kind: "message",
        T: Qoe,
        oneof: "outcome"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Zoe,
        oneof: "outcome"
      }]),
      are = ws.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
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
      nre = ws.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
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
      tre = ws.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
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
        T: sre,
        oneof: "upload"
      }]),
      sre = ws.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
        no: 1,
        name: "s3_upload_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parts",
        kind: "message",
        T: are,
        repeated: !0
      }, {
        no: 3,
        name: "part_size_bytes",
        kind: "scalar",
        T: 3
      }], {
        localName: "PresignPromptUploadResponse_Multipart"
      }),
      ore = ws.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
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
      rre = ws.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(D9)
      }, {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
      }]),
      ire = ws.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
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
      mre = ws.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []),
      dre = ws.makeMessageType("aiserver.v1.Keyring", () => [{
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
        T: ws.getEnumType(U9)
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
      }])