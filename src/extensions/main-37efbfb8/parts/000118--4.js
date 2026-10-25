$4 = ws.makeMessageType("aiserver.v1.RemoveFromProjectRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 5
      }]),
      K4 = ws.makeMessageType("aiserver.v1.RemoveFromProjectResponse", () => [{
        no: 1,
        name: "removed",
        kind: "scalar",
        T: 8
      }]),
      j4 = ws.makeMessageType("aiserver.v1.GetProjectTrackedTasksRequest", () => [{
        no: 1,
        name: "project_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "since_seq",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      Y4 = ws.makeMessageType("aiserver.v1.GetProjectTrackedTasksResponse", () => [{
        no: 1,
        name: "snapshot",
        kind: "message",
        T: J4,
        oneof: "result"
      }, {
        no: 2,
        name: "not_available",
        kind: "message",
        T: z4,
        oneof: "result"
      }]),
      J4 = ws.makeMessageType("aiserver.v1.ProjectTrackedTasks", () => [{
        no: 1,
        name: "as_of_seq",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "full",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "key_prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "statuses",
        kind: "message",
        T: t3,
        repeated: !0
      }, {
        no: 5,
        name: "members",
        kind: "message",
        T: s3,
        repeated: !0
      }, {
        no: 6,
        name: "tasks",
        kind: "message",
        T: Q4,
        repeated: !0
      }]),
      z4 = ws.makeMessageType("aiserver.v1.TrackedTasksNotAvailable", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(X4)
      }]),
      X4 = ws.makeEnum("aiserver.v1.TrackedTasksNotAvailable.Reason", [{
        no: 0,
        name: "REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "REASON_NOT_ENABLED",
        localName: "NOT_ENABLED"
      }]),
      Q4 = ws.makeMessageType("aiserver.v1.TrackedTask", () => [{
        no: 1,
        name: "key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "status_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "owner_user_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 6,
        name: "parent_number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "order_key",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "links",
        kind: "message",
        T: Z4,
        repeated: !0
      }, {
        no: 9,
        name: "status_changed_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 10,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 11,
        name: "updated_seq",
        kind: "scalar",
        T: 3
      }, {
        no: 12,
        name: "deleted",
        kind: "scalar",
        T: 8
      }]),
      Z4 = ws.makeMessageType("aiserver.v1.TrackedTaskLink", () => [{
        no: 1,
        name: "agent_bc_id",
        kind: "scalar",
        T: 9,
        oneof: "target"
      }, {
        no: 2,
        name: "pr",
        kind: "message",
        T: e3,
        oneof: "target"
      }, {
        no: 3,
        name: "document",
        kind: "message",
        T: a3,
        oneof: "target"
      }, {
        no: 4,
        name: "url",
        kind: "message",
        T: n3,
        oneof: "target"
      }]),
      e3 = ws.makeMessageType("aiserver.v1.TrackedTaskPrLink", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "opened_by_agent_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "counts_for_completion",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "number",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      a3 = ws.makeMessageType("aiserver.v1.TrackedTaskDocumentLink", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      n3 = ws.makeMessageType("aiserver.v1.TrackedTaskUrlLink", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      t3 = ws.makeMessageType("aiserver.v1.TrackedTaskStatus", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "icon",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "category",
        kind: "scalar",
        T: 9
      }]),
      s3 = ws.makeMessageType("aiserver.v1.TrackedTaskMember", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "avatar_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "is_project_owner",
        kind: "scalar",
        T: 8
      }]),
      o3 = ws.makeMessageType("aiserver.v1.MutateProjectTrackedTasksRequest", () => [{
        no: 1,
        name: "project_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "edits",
        kind: "message",
        T: r3,
        repeated: !0
      }]),
      r3 = ws.makeMessageType("aiserver.v1.TrackedTaskEdit", () => [{
        no: 1,
        name: "number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "status_id",
        kind: "scalar",
        T: 9
      }]),
      i3 = ws.makeMessageType("aiserver.v1.MutateProjectTrackedTasksResponse", () => [{
        no: 1,
        name: "as_of_seq",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "tasks",
        kind: "message",
        T: Q4,
        repeated: !0
      }]),
      m3 = ws.makeMessageType("aiserver.v1.ClearWorkerManagerRequest", () => [{
        no: 1,
        name: "worker_bc_id",
        kind: "scalar",
        T: 9
      }]),
      d3 = ws.makeMessageType("aiserver.v1.ClearWorkerManagerResponse", []),
      l3 = ws.makeMessageType("aiserver.v1.ListWorkersForManagerRequest", () => [{
        no: 1,
        name: "manager_bc_id",
        kind: "scalar",
        T: 9
      }]),
      p3 = ws.makeMessageType("aiserver.v1.WorkerManagerMembership", () => [{
        no: 1,
        name: "worker_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "manager_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "spawn_kind",
        kind: "enum",
        T: ws.getEnumType(R2)
      }, {
        no: 4,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(O2)
      }]),
      c3 = ws.makeMessageType("aiserver.v1.ListWorkersForManagerResponse", () => [{
        no: 1,
        name: "memberships",
        kind: "message",
        T: p3,
        repeated: !0
      }]),
      u3 = ws.makeMessageType("aiserver.v1.ListProjectSubtreesRequest", () => [{
        no: 1,
        name: "root_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      T3 = ws.makeMessageType("aiserver.v1.ProjectSubtreeStatusCount", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(O2)
      }, {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
      }]),
      _3 = ws.makeMessageType("aiserver.v1.ProjectSubtreeNode", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "manager_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(O2)
      }, {
        no: 5,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "last_activity_at_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 7,
        name: "depth",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "subagents_status",
        kind: "enum",
        T: ws.getEnumType(O2),
        opt: !0
      }]),
      g3 = ws.makeMessageType("aiserver.v1.ProjectSubtree", () => [{
        no: 1,
        name: "root_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status_counts",
        kind: "message",
        T: T3,
        repeated: !0
      }, {
        no: 3,
        name: "nodes",
        kind: "message",
        T: _3,
        repeated: !0
      }, {
        no: 4,
        name: "omitted_count",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "pr_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "subagents_status",
        kind: "enum",
        T: ws.getEnumType(O2),
        opt: !0
      }, {
        no: 8,
        name: "omitted_active_count",
        kind: "scalar",
        T: 5
      }]),
      k3 = ws.makeMessageType("aiserver.v1.ListProjectSubtreesResponse", () => [{
        no: 1,
        name: "subtrees",
        kind: "message",
        T: g3,
        repeated: !0
      }]),
      h3 = ws.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "additions",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "deletions",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "has_stats",
        kind: "scalar",
        T: 8
      }]),
      f3 = ws.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestAuthor", () => [{
        no: 1,
        name: "login",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "avatar_url",
        kind: "scalar",
        T: 9
      }]),
      v3 = ws.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequest", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_ref",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "head_ref",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "additions",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "deletions",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "changed_files",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "number",
        kind: "scalar",
        T: 5
      }, {
        no: 11,
        name: "repository",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "author",
        kind: "message",
        T: f3,
        opt: !0
      }, {
        no: 13,
        name: "file_entries",
        kind: "message",
        T: h3,
        repeated: !0
      }, {
        no: 14,
        name: "merge_method",
        kind: "scalar",
        T: 9
      }]),
      E3 = ws.makeMessageType("aiserver.v1.BackgroundComposerApprovalUpdate", () => [{
        no: 1,
        name: "approval_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "state",
        kind: "enum",
        T: ws.getEnumType(b2)
      }, {
        no: 3,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(w2)
      }, {
        no: 4,
        name: "headline",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "operation",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "target",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 8,
        name: "pull_request",
        kind: "message",
        T: v3,
        opt: !0
      }]),
      y3 = ws.makeMessageType("aiserver.v1.BackgroundComposerUpdateEvent", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(C2)
      }, {
        no: 3,
        name: "workflow_status",
        kind: "enum",
        T: ws.getEnumType(M2)
      }, {
        no: 4,
        name: "is_archived",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "is_unread",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 7,
        name: "last_message_activity_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 8,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(P2)
      }, {
        no: 9,
        name: "manager_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "owning_user_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 12,
        name: "owning_team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 13,
        name: "has_pending_interaction",
        kind: "scalar",
        T: 8
      }, {
        no: 14,
        name: "manager_spawn_kind",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "approval",
        kind: "message",
        T: E3,
        opt: !0
      }, {
        no: 16,
        name: "last_read_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 17,
        name: "machine_pressure",
        kind: "enum",
        T: ws.getEnumType(I2),
        opt: !0
      }, {
        no: 18,
        name: "is_subtree_rollup",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      S3 = ws.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesRequest", () => [{
        no: 1,
        name: "resume_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "snapshot_n",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "snapshot_include_archived",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "snapshot_include_hidden_sources",
        kind: "enum",
        T: ws.getEnumType(P2),
        repeated: !0
      }, {
        no: 6,
        name: "snapshot_include_pinned_state",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 7,
        name: "snapshot_include_workers",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "snapshot_include_subagents",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      R3 = ws.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesResponse", () => [{
        no: 1,
        name: "snapshot",
        kind: "message",
        T: N3,
        oneof: "response"
      }, {
        no: 2,
        name: "event",
        kind: "message",
        T: C3,
        oneof: "response"
      }, {
        no: 3,
        name: "heartbeat",
        kind: "message",
        T: I3,
        oneof: "response"
      }]),
      N3 = ws.makeMessageType("aiserver.v1.BackgroundComposerUpdatesSnapshot", () => [{
        no: 1,
        name: "list",
        kind: "message",
        T: D5
      }, {
        no: 2,
        name: "resume_cursor",
        kind: "scalar",
        T: 9
      }]),
      C3 = ws.makeMessageType("aiserver.v1.BackgroundComposerUpdateEventWithCursor", () => [{
        no: 1,
        name: "event",
        kind: "message",
        T: y3
      }, {
        no: 2,
        name: "resume_cursor",
        kind: "scalar",
        T: 9
      }]),
      I3 = ws.makeMessageType("aiserver.v1.BackgroundComposerUpdatesHeartbeat", () => [{
        no: 1,
        name: "resume_cursor",
        kind: "scalar",
        T: 9
      }]),
      b3 = ws.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "use_experimental_model_opt_out",
        kind: "scalar",
        T: 8
      }]),
      w3 = ws.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse", []),
      A3 = ws.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]),
      O3 = ws.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse", []),
      M3 = ws.makeMessageType("aiserver.v1.CreateBackgroundComposerPodRequest", () => [{
        no: 1,
        name: "devcontainer_starting_point",
        kind: "message",
        T: G5
      }, {
        no: 2,
        name: "include_secrets",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "force_cluster",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "force_machine_template",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 32,
        name: "client_ip",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      P3 = ws.makeMessageType("aiserver.v1.CreateBackgroundComposerPodResponse", () => [{
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
      }]),
      D3 = ws.makeMessageType("aiserver.v1.PreWarmPodRequest", () => [{
        no: 1,
        name: "start_request",
        kind: "message",
        T: H5
      }]),
      U3 = ws.makeMessageType("aiserver.v1.PreWarmPodResponse", []),
      F3 = ws.makeMessageType("aiserver.v1.WakeBackgroundComposerRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(A2)
      }]),
      L3 = ws.makeMessageType("aiserver.v1.WakeBackgroundComposerResponse", () => [{
        no: 1,
        name: "signaled",
        kind: "scalar",
        T: 8
      }]),
      x3 = ws.makeMessageType("aiserver.v1.AttachBackgroundComposerPodRequest", () => [{
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "last_event_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      G3 = ws.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse", () => [{
        no: 1,
        name: "event",
        kind: "message",
        T: B3
      }, {
        no: 2,
        name: "updated_status",
        kind: "message",
        T: wZ
      }]),
      B3 = ws.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse.Event", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "event",
        kind: "message",
        T: nZ
      }], {
        localName: "AttachBackgroundComposerPodResponse_Event"
      }),
      q3 = ws.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotRequest", () => [{
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(H3)
      }, {
        no: 3,
        name: "bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      V3 = ws.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotResponse", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }]),
      W3 = ws.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(H3)
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }]),
      H3 = ws.makeEnum("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [{
        no: 0,
        name: "VISIBILITY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "VISIBILITY_USER",
        localName: "USER"
      }, {
        no: 2,
        name: "VISIBILITY_REPO_READ_WRITE",
        localName: "REPO_READ_WRITE"
      }, {
        no: 4,
        name: "VISIBILITY_PUBLIC",
        localName: "PUBLIC"
      }, {
        no: 5,
        name: "VISIBILITY_TEAM",
        localName: "TEAM"
      }]),
      $3 = ws.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse", []),
      K3 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoRequest", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }]),
      j3 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoResponse", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(H3)
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
      }]),
      Y3 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "use_primary",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      J3 = ws.makeMessageType("aiserver.v1.BackgroundComposerSnapshotSummary", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(H3)
      }, {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
      }]),
      z3 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse", () => [{
        no: 1,
        name: "snapshots",
        kind: "message",
        T: J3,
        repeated: !0
      }]),
      X3 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest", () => [{
        no: 1,
        name: "bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "use_primary",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Q3 = ws.makeMessageType("aiserver.v1.BackgroundComposerSnapshotStatusByBcId", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "snapshot_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(H3),
        opt: !0
      }, {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }]),
      Z3 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse", () => [{
        no: 1,
        name: "snapshot_statuses",
        kind: "message",
        T: Q3,
        repeated: !0
      }]),
      e6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateRequest", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }]),
      a6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateResponse", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "state",
        kind: "enum",
        T: ws.getEnumType(GZ)
      }, {
        no: 3,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      n6 = ws.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateRequest", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }]),
      t6 = ws.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateResponse", () => [{
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "state",
        kind: "enum",
        T: ws.getEnumType(GZ)
      }, {
        no: 3,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      s6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      o6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashResponse", () => [{
        no: 1,
        name: "hash",
        kind: "scalar",
        T: 9
      }]),
      r6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      i6 = ws.makeMessageType("aiserver.v1.BackgroundComposerFullDiff", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "original_content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "modified_content",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "submodule_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "git_diff",
        kind: "message",
        T: pi
      }, {
        no: 6,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "base_ref",
        kind: "scalar",
        T: 9
      }]),
      m6 = ws.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsResponse", () => [{
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "base_branch",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "diffs",
        kind: "message",
        T: i6,
        repeated: !0
      }, {
        no: 4,
        name: "git_diffs",
        kind: "message",
        T: pi,
        repeated: !0
      }]),
      d6 = ws.makeMessageType("aiserver.v1.SideChatInfo", () => [{
        no: 1,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "seed_turn_count",
        kind: "scalar",
        T: 5
      }]),
      l6 = ws.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerRequest", () => [{
        no: 1,
        name: "parent_bc_id",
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
        name: "creation_source",
        kind: "enum",
        T: ws.getEnumType(P2)
      }, {
        no: 4,
        name: "creation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      p6 = ws.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerResponse", () => [{
        no: 1,
        name: "composer",
        kind: "message",
        T: r5
      }]),
      c6 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenRequest", () => [{
        no: 1,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9
      }]),
      u6 = ws.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenResponse", () => [{
        no: 1,
        name: "composers",
        kind: "message",
        T: r5,
        repeated: !0
      }]),
      T6 = ws.makeMessageType("aiserver.v1.OwnerIdentifier", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "owner_type",
        kind: "enum",
        T: ws.getEnumType(D2)
      }]),
      _6 = ws.makeMessageType("aiserver.v1.OwnerFilter", () => [{
        no: 1,
        name: "owners",
        kind: "message",
        T: T6,
        repeated: !0
      }]),
      g6 = ws.makeMessageType("aiserver.v1.PrAgentView", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "code_tour",
        kind: "message",
        T: Qf,
        opt: !0
      }]),
      k6 = ws.makeMessageType("aiserver.v1.ListPrBackgroundComposersRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "expected_scope",
        kind: "message",
        T: yq
      }, {
        no: 3,
        name: "page_size",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "involved_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "other_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "selected_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "include_agent_kinds",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "include_watchers",
        kind: "scalar",
        T: 8
      }]),
      h6 = ws.makeMessageType("aiserver.v1.ListPrBackgroundComposersResponse", () => [{
        no: 1,
        name: "involved_composers",
        kind: "message",
        T: r5,
        repeated: !0
      }, {
        no: 2,
        name: "other_composers",
        kind: "message",
        T: r5,
        repeated: !0
      }, {
        no: 3,
        name: "next_involved_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "next_other_page_token",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "involved_count_capped",
        kind: "scalar",
        T: 13
      }, {
        no: 6,
        name: "sole_involved_bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "selected_composer",
        kind: "message",
        T: r5,
        opt: !0
      }, {
        no: 8,
        name: "selected_has_direct_activity",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "participants",
        kind: "message",
        T: i5,
        repeated: !0
      }, {
        no: 10,
        name: "participant_details_unavailable",
        kind: "scalar",
        T: 8
      }, {
        no: 11,
        name: "subscribed_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 12,
        name: "watching_composers",
        kind: "message",
        T: r5,
        repeated: !0
      }, {
        no: 13,
        name: "coordinator_composers",
        kind: "message",
        T: r5,
        repeated: !0
      }]),
      f6 = ws.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersRequest", () => [{
        no: 1,
        name: "include_team_wide",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "n",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "include_diff",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "owner_filter",
        kind: "message",
        T: _6,
        opt: !0
      }, {
        no: 8,
        name: "repo_url_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "include_archived",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 11,
        name: "status_only",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "expected_scope",
        kind: "message",
        T: yq
      }, {
        no: 13,
        name: "descendant_prs_as_refs",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      v6 = ws.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersResponse", () => [{
        no: 1,
        name: "composers",
        kind: "message",
        T: N7,
        repeated: !0
      }, {
        no: 2,
        name: "participants",
        kind: "message",
        T: i5,
        repeated: !0
      }]),
      E6 = ws.makeMessageType("aiserver.v1.CloudAgentDashboardRunSort", () => [{
        no: 1,
        name: "field",
        kind: "enum",
        T: ws.getEnumType(F2)
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: ws.getEnumType(L2)
      }]),
      y6 = ws.makeMessageType("aiserver.v1.CloudAgentRunsCursor", () => [{
        no: 1,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "id",
        kind: "scalar",
        T: 3
      }]),
      S6 = ws.makeMessageType("aiserver.v1.CloudAgentDashboardRunFilter", () => [{
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "created_after_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "created_before_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "triggers",
        kind: "enum",
        T: ws.getEnumType(BZ),
        repeated: !0
      }, {
        no: 5,
        name: "statuses",
        kind: "enum",
        T: ws.getEnumType(U2),
        repeated: !0
      }, {
        no: 6,
        name: "created_by_user_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      R6 = ws.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardRequest", () => [{
        no: 1,
        name: "filter",
        kind: "message",
        T: S6
      }, {
        no: 2,
        name: "sort",
        kind: "message",
        T: E6
      }, {
        no: 3,
        name: "cursor",
        kind: "message",
        T: y6,
        opt: !0
      }])