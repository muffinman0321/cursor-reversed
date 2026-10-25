fD = $e.makeMessageType("aiserver.v1.MutateProjectTrackedTasksResponse", () => [{
      no: 1,
      name: "as_of_seq",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "tasks",
      kind: "message",
      T: TD,
      repeated: !0
    }]),
    yD = $e.makeMessageType("aiserver.v1.ClearWorkerManagerRequest", () => [{
      no: 1,
      name: "worker_bc_id",
      kind: "scalar",
      T: 9
    }]),
    SD = $e.makeMessageType("aiserver.v1.ClearWorkerManagerResponse", []),
    RD = $e.makeMessageType("aiserver.v1.ListWorkersForManagerRequest", () => [{
      no: 1,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9
    }]),
    ID = $e.makeMessageType("aiserver.v1.WorkerManagerMembership", () => [{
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
      T: $e.getEnumType(Bh)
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
      T: $e.getEnumType(Kh)
    }]),
    OD = $e.makeMessageType("aiserver.v1.ListWorkersForManagerResponse", () => [{
      no: 1,
      name: "memberships",
      kind: "message",
      T: ID,
      repeated: !0
    }]),
    AD = $e.makeMessageType("aiserver.v1.ListProjectSubtreesRequest", () => [{
      no: 1,
      name: "root_bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    CD = $e.makeMessageType("aiserver.v1.ProjectSubtreeStatusCount", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(Kh)
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5
    }]),
    hD = $e.makeMessageType("aiserver.v1.ProjectSubtreeNode", () => [{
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
      T: $e.getEnumType(Kh)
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
      T: $e.getEnumType(Kh),
      opt: !0
    }]),
    MD = $e.makeMessageType("aiserver.v1.ProjectSubtree", () => [{
      no: 1,
      name: "root_bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status_counts",
      kind: "message",
      T: CD,
      repeated: !0
    }, {
      no: 3,
      name: "nodes",
      kind: "message",
      T: hD,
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
      T: $e.getEnumType(Kh),
      opt: !0
    }, {
      no: 8,
      name: "omitted_active_count",
      kind: "scalar",
      T: 5
    }]),
    PD = $e.makeMessageType("aiserver.v1.ListProjectSubtreesResponse", () => [{
      no: 1,
      name: "subtrees",
      kind: "message",
      T: MD,
      repeated: !0
    }]),
    DD = $e.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestFile", () => [{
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
    bD = $e.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestAuthor", () => [{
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
    UD = $e.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequest", () => [{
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
      T: bD,
      opt: !0
    }, {
      no: 13,
      name: "file_entries",
      kind: "message",
      T: DD,
      repeated: !0
    }, {
      no: 14,
      name: "merge_method",
      kind: "scalar",
      T: 9
    }]),
    LD = $e.makeMessageType("aiserver.v1.BackgroundComposerApprovalUpdate", () => [{
      no: 1,
      name: "approval_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(qh)
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(Yh)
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
      T: UD,
      opt: !0
    }]),
    FD = $e.makeMessageType("aiserver.v1.BackgroundComposerUpdateEvent", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(xh)
    }, {
      no: 3,
      name: "workflow_status",
      kind: "enum",
      T: $e.getEnumType(Wh)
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
      T: $e.getEnumType(jh)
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
      T: LD,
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
      T: $e.getEnumType(Vh),
      opt: !0
    }, {
      no: 18,
      name: "is_subtree_rollup",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    wD = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesRequest", () => [{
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
      T: $e.getEnumType(jh),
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
    BD = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesResponse", () => [{
      no: 1,
      name: "snapshot",
      kind: "message",
      T: GD,
      oneof: "response"
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: xD,
      oneof: "response"
    }, {
      no: 3,
      name: "heartbeat",
      kind: "message",
      T: VD,
      oneof: "response"
    }]),
    GD = $e.makeMessageType("aiserver.v1.BackgroundComposerUpdatesSnapshot", () => [{
      no: 1,
      name: "list",
      kind: "message",
      T: HU
    }, {
      no: 2,
      name: "resume_cursor",
      kind: "scalar",
      T: 9
    }]),
    xD = $e.makeMessageType("aiserver.v1.BackgroundComposerUpdateEventWithCursor", () => [{
      no: 1,
      name: "event",
      kind: "message",
      T: FD
    }, {
      no: 2,
      name: "resume_cursor",
      kind: "scalar",
      T: 9
    }]),
    VD = $e.makeMessageType("aiserver.v1.BackgroundComposerUpdatesHeartbeat", () => [{
      no: 1,
      name: "resume_cursor",
      kind: "scalar",
      T: 9
    }]),
    qD = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest", () => [{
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
    YD = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse", []),
    JD = $e.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    KD = $e.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse", []),
    WD = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerPodRequest", () => [{
      no: 1,
      name: "devcontainer_starting_point",
      kind: "message",
      T: ZU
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
    jD = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerPodResponse", () => [{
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
    HD = $e.makeMessageType("aiserver.v1.PreWarmPodRequest", () => [{
      no: 1,
      name: "start_request",
      kind: "message",
      T: sL
    }]),
    XD = $e.makeMessageType("aiserver.v1.PreWarmPodResponse", []),
    $D = $e.makeMessageType("aiserver.v1.WakeBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(Jh)
    }]),
    QD = $e.makeMessageType("aiserver.v1.WakeBackgroundComposerResponse", () => [{
      no: 1,
      name: "signaled",
      kind: "scalar",
      T: 8
    }]),
    zD = $e.makeMessageType("aiserver.v1.AttachBackgroundComposerPodRequest", () => [{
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
    ZD = $e.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse", () => [{
      no: 1,
      name: "event",
      kind: "message",
      T: eb
    }, {
      no: 2,
      name: "updated_status",
      kind: "message",
      T: Zs
    }]),
    eb = $e.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse.Event", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: Os
    }], {
      localName: "AttachBackgroundComposerPodResponse_Event"
    }),
    ab = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotRequest", () => [{
      no: 1,
      name: "pod_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sb)
    }, {
      no: 3,
      name: "bc_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    nb = $e.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    ob = $e.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sb)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }]),
    sb = $e.makeEnum("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [{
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
    tb = $e.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse", []),
    rb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    ib = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sb)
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
    mb = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest", () => [{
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
    lb = $e.makeMessageType("aiserver.v1.BackgroundComposerSnapshotSummary", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sb)
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 1
    }]),
    db = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse", () => [{
      no: 1,
      name: "snapshots",
      kind: "message",
      T: lb,
      repeated: !0
    }]),
    cb = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest", () => [{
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
    Tb = $e.makeMessageType("aiserver.v1.BackgroundComposerSnapshotStatusByBcId", () => [{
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
      T: $e.getEnumType(sb),
      opt: !0
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 1,
      opt: !0
    }]),
    _b = $e.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse", () => [{
      no: 1,
      name: "snapshot_statuses",
      kind: "message",
      T: Tb,
      repeated: !0
    }]),
    pb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    kb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(lt)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ub = $e.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    gb = $e.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(lt)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Eb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashRequest", () => [{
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
    vb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashResponse", () => [{
      no: 1,
      name: "hash",
      kind: "scalar",
      T: 9
    }]),
    Nb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsRequest", () => [{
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
    fb = $e.makeMessageType("aiserver.v1.BackgroundComposerFullDiff", () => [{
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
      T: Oo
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
    yb = $e.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsResponse", () => [{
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
      T: fb,
      repeated: !0
    }, {
      no: 4,
      name: "git_diffs",
      kind: "message",
      T: Oo,
      repeated: !0
    }]),
    Sb = $e.makeMessageType("aiserver.v1.SideChatInfo", () => [{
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
    Rb = $e.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerRequest", () => [{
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
      T: $e.getEnumType(jh)
    }, {
      no: 4,
      name: "creation_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ib = $e.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: NU
    }]),
    Ob = $e.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenRequest", () => [{
      no: 1,
      name: "parent_bc_id",
      kind: "scalar",
      T: 9
    }]),
    Ab = $e.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenResponse", () => [{
      no: 1,
      name: "composers",
      kind: "message",
      T: NU,
      repeated: !0
    }]),
    Cb = $e.makeMessageType("aiserver.v1.OwnerIdentifier", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "owner_type",
      kind: "enum",
      T: $e.getEnumType(Hh)
    }]),
    hb = $e.makeMessageType("aiserver.v1.OwnerFilter", () => [{
      no: 1,
      name: "owners",
      kind: "message",
      T: Cb,
      repeated: !0
    }]),
    Mb = $e.makeMessageType("aiserver.v1.PrAgentView", () => [{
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
      T: Ut,
      opt: !0
    }]),
    Pb = $e.makeMessageType("aiserver.v1.ListPrBackgroundComposersRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expected_scope",
      kind: "message",
      T: Bt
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
    Db = $e.makeMessageType("aiserver.v1.ListPrBackgroundComposersResponse", () => [{
      no: 1,
      name: "involved_composers",
      kind: "message",
      T: NU,
      repeated: !0
    }, {
      no: 2,
      name: "other_composers",
      kind: "message",
      T: NU,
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
      T: NU,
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
      T: fU,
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
      T: NU,
      repeated: !0
    }, {
      no: 13,
      name: "coordinator_composers",
      kind: "message",
      T: NU,
      repeated: !0
    }]),
    bb = $e.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersRequest", () => [{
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
      T: hb,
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
      T: Bt
    }, {
      no: 13,
      name: "descendant_prs_as_refs",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Ub = $e.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersResponse", () => [{
      no: 1,
      name: "composers",
      kind: "message",
      T: GF,
      repeated: !0
    }, {
      no: 2,
      name: "participants",
      kind: "message",
      T: fU,
      repeated: !0
    }]),
    Lb = $e.makeMessageType("aiserver.v1.CloudAgentDashboardRunSort", () => [{
      no: 1,
      name: "field",
      kind: "enum",
      T: $e.getEnumType($h)
    }, {
      no: 2,
      name: "direction",
      kind: "enum",
      T: $e.getEnumType(Qh)
    }]),
    Fb = $e.makeMessageType("aiserver.v1.CloudAgentRunsCursor", () => [{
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
    wb = $e.makeMessageType("aiserver.v1.CloudAgentDashboardRunFilter", () => [{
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
      T: $e.getEnumType(xt),
      repeated: !0
    }, {
      no: 5,
      name: "statuses",
      kind: "enum",
      T: $e.getEnumType(Xh),
      repeated: !0
    }, {
      no: 6,
      name: "created_by_user_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    Bb = $e.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardRequest", () => [{
      no: 1,
      name: "filter",
      kind: "message",
      T: wb
    }, {
      no: 2,
      name: "sort",
      kind: "message",
      T: Lb
    }, {
      no: 3,
      name: "cursor",
      kind: "message",
      T: Fb,
      opt: !0
    }]),
    Gb = $e.makeMessageType("aiserver.v1.CloudAgentDashboardRunRow", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "trigger",
      kind: "enum",
      T: $e.getEnumType(xt)
    }, {
      no: 4,
      name: "created_by_user_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "created_by_display",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "repo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(Xh)
    }]),
    xb = $e.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: Gb,
      repeated: !0
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "next_cursor",
      kind: "message",
      T: Fb,
      opt: !0
    }]),
    Vb = $e.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardRequest", () => [{
      no: 1,
      name: "filter",
      kind: "message",
      T: wb
    }, {
      no: 2,
      name: "tz_offset_minutes",
      kind: "scalar",
      T: 5
    }]),
    qb = $e.makeMessageType("aiserver.v1.CloudAgentDashboardRunDayBucket", () => [{
      no: 1,
      name: "day_start_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "success_count",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "warning_count",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "failure_count",
      kind: "scalar",
      T: 3
    }]),
    Yb = $e.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardResponse", () => [{
      no: 1,
      name: "buckets",
      kind: "message",
      T: qb,
      repeated: !0
    }]),
    Jb = $e.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Kb = $e.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: Gb
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    Wb = $e.makeMessageType("aiserver.v1.CloudAgentRunEvent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "category",
      kind: "enum",
      T: $e.getEnumType(zh)
    }, {
      no: 4,
      name: "log_level",
      kind: "enum",
      T: $e.getEnumType(Zh)
    }, {
      no: 5,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "detail",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "link_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    jb = $e.makeMessageType("aiserver.v1.ListCloudAgentRunEventsForDashboardRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Hb = $e.makeMessageType("aiserver.v1.ListCloudAgentRunEventsForDashboardResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: Wb,
      repeated: !0
    }]),
    Xb = $e.makeMessageType("aiserver.v1.PauseBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(jh)
    }, {
      no: 4,
      name: "run_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "expected_scope",
      kind: "message",
      T: Bt
    }]),
    $b = $e.makeMessageType("aiserver.v1.PauseBackgroundComposerResponse", []),
    Qb = $e.makeMessageType("aiserver.v1.CancelBackgroundComposerToolCallRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(jh)
    }]),
    zb = $e.makeMessageType("aiserver.v1.CancelBackgroundComposerToolCallResponse", () => [{
      no: 1,
      name: "accepted",
      kind: "scalar",
      T: 8
    }]),
    Zb = $e.makeMessageType("aiserver.v1.ArchiveBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "unarchive",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "only_notify_runner",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(jh)
    }, {
      no: 5,
      name: "close_pull_request",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    eU = $e.makeMessageType("aiserver.v1.ArchiveBackgroundComposerResponse", () => [{
      no: 1,
      name: "closed_pull_request",
      kind: "scalar",
      T: 8
    }]),
    aU = $e.makeMessageType("aiserver.v1.ArchiveRepoBackgroundComposersRequest", () => [{
      no: 1,
      name: "repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(jh)
    }, {
      no: 4,
      name: "dry_run",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "remove_repo_environment_json",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "environment_scope",
      kind: "message",
      T: nU,
      opt: !0
    }, {
      no: 7,
      name: "include_sources",
      kind: "enum",
      T: $e.getEnumType(jh),
      repeated: !0
    }]),
    nU = $e.makeMessageType("aiserver.v1.RepoArchiveEnvironmentScope", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      oneof: "selector"
    }, {
      no: 2,
      name: "none",
      kind: "scalar",
      T: 8,
      oneof: "selector"
    }, {
      no: 3,
      name: "unnamed_or_none",
      kind: "scalar",
      T: 8,
      oneof: "selector"
    }]),
    oU = $e.makeMessageType("aiserver.v1.ArchiveRepoBackgroundComposersResponse", () => [{
      no: 1,
      name: "archived_bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "remaining_count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "running_count",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "has_repo_environment_json",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "removed_repo_environment_json",
      kind: "scalar",
      T: 8
    }]),
    sU = $e.makeMessageType("aiserver.v1.DeleteBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    tU = $e.makeMessageType("aiserver.v1.DeleteBackgroundComposerResponse", []),
    rU = $e.makeMessageType("aiserver.v1.ResumeBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    iU = $e.makeMessageType("aiserver.v1.ResumeBackgroundComposerResponse", []),
    mU = $e.makeMessageType("aiserver.v1.GetCursorServerUrlRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "connection_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    lU = $e.makeMessageType("aiserver.v1.GetCursorServerUrlResponse", () => [{
      no: 1,
      name: "host",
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
    }, {
      no: 4,
      name: "headers",
      kind: "message",
      T: dU,
      repeated: !0
    }, {
      no: 5,
      name: "upgrade_path",
      kind: "scalar",
      T: 9
    }]),
    dU = $e.makeMessageType("aiserver.v1.GetCursorServerUrlResponse.Header", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetCursorServerUrlResponse_Header"
    }),
    cU = $e.makeMessageType("aiserver.v1.WarmCursorServerDownloadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9
    }]),
    TU = $e.makeMessageType("aiserver.v1.WarmCursorServerDownloadResponse", () => [{
      no: 1,
      name: "already_downloaded",
      kind: "scalar",
      T: 8
    }])