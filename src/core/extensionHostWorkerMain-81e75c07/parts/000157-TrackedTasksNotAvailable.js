TrackedTasksNotAvailable = proto3.makeMessageType("aiserver.v1.TrackedTasksNotAvailable", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(TrackedTasksNotAvailable_Reason)
  }]),
  TrackedTasksNotAvailable_Reason = proto3.makeEnum("aiserver.v1.TrackedTasksNotAvailable.Reason", [{
    no: 0,
    name: "REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REASON_NOT_ENABLED",
    localName: "NOT_ENABLED"
  }]),
  TrackedTask = proto3.makeMessageType("aiserver.v1.TrackedTask", () => [{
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
    T: TrackedTaskLink,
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
  TrackedTaskLink = proto3.makeMessageType("aiserver.v1.TrackedTaskLink", () => [{
    no: 1,
    name: "agent_bc_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr",
    kind: "message",
    T: TrackedTaskPrLink,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: TrackedTaskDocumentLink,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: TrackedTaskUrlLink,
    oneof: "target"
  }]),
  TrackedTaskPrLink = proto3.makeMessageType("aiserver.v1.TrackedTaskPrLink", () => [{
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
  TrackedTaskDocumentLink = proto3.makeMessageType("aiserver.v1.TrackedTaskDocumentLink", () => [{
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
  TrackedTaskUrlLink = proto3.makeMessageType("aiserver.v1.TrackedTaskUrlLink", () => [{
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
  TrackedTaskStatus = proto3.makeMessageType("aiserver.v1.TrackedTaskStatus", () => [{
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
  TrackedTaskMember = proto3.makeMessageType("aiserver.v1.TrackedTaskMember", () => [{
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
  MutateProjectTrackedTasksRequest = proto3.makeMessageType("aiserver.v1.MutateProjectTrackedTasksRequest", () => [{
    no: 1,
    name: "project_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "edits",
    kind: "message",
    T: TrackedTaskEdit,
    repeated: !0
  }]),
  TrackedTaskEdit = proto3.makeMessageType("aiserver.v1.TrackedTaskEdit", () => [{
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
  MutateProjectTrackedTasksResponse = proto3.makeMessageType("aiserver.v1.MutateProjectTrackedTasksResponse", () => [{
    no: 1,
    name: "as_of_seq",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "tasks",
    kind: "message",
    T: TrackedTask,
    repeated: !0
  }]),
  ClearWorkerManagerRequest = proto3.makeMessageType("aiserver.v1.ClearWorkerManagerRequest", () => [{
    no: 1,
    name: "worker_bc_id",
    kind: "scalar",
    T: 9
  }]),
  ClearWorkerManagerResponse = proto3.makeMessageType("aiserver.v1.ClearWorkerManagerResponse", []),
  ListWorkersForManagerRequest = proto3.makeMessageType("aiserver.v1.ListWorkersForManagerRequest", () => [{
    no: 1,
    name: "manager_bc_id",
    kind: "scalar",
    T: 9
  }]),
  WorkerManagerMembership = proto3.makeMessageType("aiserver.v1.WorkerManagerMembership", () => [{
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
    T: proto3.getEnumType(ManagerSpawnKind)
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
    T: proto3.getEnumType(BackgroundComposerStatus)
  }]),
  ListWorkersForManagerResponse = proto3.makeMessageType("aiserver.v1.ListWorkersForManagerResponse", () => [{
    no: 1,
    name: "memberships",
    kind: "message",
    T: WorkerManagerMembership,
    repeated: !0
  }]),
  ListProjectSubtreesRequest = proto3.makeMessageType("aiserver.v1.ListProjectSubtreesRequest", () => [{
    no: 1,
    name: "root_bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ProjectSubtreeStatusCount = proto3.makeMessageType("aiserver.v1.ProjectSubtreeStatusCount", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerStatus)
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
  }]),
  ProjectSubtreeNode = proto3.makeMessageType("aiserver.v1.ProjectSubtreeNode", () => [{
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
    T: proto3.getEnumType(BackgroundComposerStatus)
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
    T: proto3.getEnumType(BackgroundComposerStatus),
    opt: !0
  }]),
  ProjectSubtree = proto3.makeMessageType("aiserver.v1.ProjectSubtree", () => [{
    no: 1,
    name: "root_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status_counts",
    kind: "message",
    T: ProjectSubtreeStatusCount,
    repeated: !0
  }, {
    no: 3,
    name: "nodes",
    kind: "message",
    T: ProjectSubtreeNode,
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
    T: proto3.getEnumType(BackgroundComposerStatus),
    opt: !0
  }, {
    no: 8,
    name: "omitted_active_count",
    kind: "scalar",
    T: 5
  }]),
  ListProjectSubtreesResponse = proto3.makeMessageType("aiserver.v1.ListProjectSubtreesResponse", () => [{
    no: 1,
    name: "subtrees",
    kind: "message",
    T: ProjectSubtree,
    repeated: !0
  }]),
  BackgroundComposerApprovalPullRequestFile = proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestFile", () => [{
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
  BackgroundComposerApprovalPullRequestAuthor = proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestAuthor", () => [{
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
  BackgroundComposerApprovalPullRequest = proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequest", () => [{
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
    T: BackgroundComposerApprovalPullRequestAuthor,
    opt: !0
  }, {
    no: 13,
    name: "file_entries",
    kind: "message",
    T: BackgroundComposerApprovalPullRequestFile,
    repeated: !0
  }, {
    no: 14,
    name: "merge_method",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerApprovalUpdate = proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalUpdate", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerApprovalState)
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerApprovalKind)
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
    T: BackgroundComposerApprovalPullRequest,
    opt: !0
  }]),
  BackgroundComposerUpdateEvent = proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdateEvent", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerUpdateKind)
  }, {
    no: 3,
    name: "workflow_status",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentWorkflowStatus)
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
    T: proto3.getEnumType(BackgroundComposerSource)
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
    T: BackgroundComposerApprovalUpdate,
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
    T: proto3.getEnumType(BackgroundComposerMachinePressure),
    opt: !0
  }, {
    no: 18,
    name: "is_subtree_rollup",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  StreamBackgroundComposerUpdatesRequest = proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesRequest", () => [{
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
    T: proto3.getEnumType(BackgroundComposerSource),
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
  StreamBackgroundComposerUpdatesResponse = proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesResponse", () => [{
    no: 1,
    name: "snapshot",
    kind: "message",
    T: BackgroundComposerUpdatesSnapshot,
    oneof: "response"
  }, {
    no: 2,
    name: "event",
    kind: "message",
    T: BackgroundComposerUpdateEventWithCursor,
    oneof: "response"
  }, {
    no: 3,
    name: "heartbeat",
    kind: "message",
    T: BackgroundComposerUpdatesHeartbeat,
    oneof: "response"
  }]),
  BackgroundComposerUpdatesSnapshot = proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdatesSnapshot", () => [{
    no: 1,
    name: "list",
    kind: "message",
    T: ListBackgroundComposersResponse
  }, {
    no: 2,
    name: "resume_cursor",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerUpdateEventWithCursor = proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdateEventWithCursor", () => [{
    no: 1,
    name: "event",
    kind: "message",
    T: BackgroundComposerUpdateEvent
  }, {
    no: 2,
    name: "resume_cursor",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerUpdatesHeartbeat = proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdatesHeartbeat", () => [{
    no: 1,
    name: "resume_cursor",
    kind: "scalar",
    T: 9
  }]),
  UpdateBackgroundComposerExperimentalModelOptOutRequest = proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest", () => [{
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
  UpdateBackgroundComposerExperimentalModelOptOutResponse = proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse", []),
  RefreshGithubAccessTokenInBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  RefreshGithubAccessTokenInBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse", []),
  CreateBackgroundComposerPodRequest = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodRequest", () => [{
    no: 1,
    name: "devcontainer_starting_point",
    kind: "message",
    T: DevcontainerStartingPoint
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
  CreateBackgroundComposerPodResponse = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodResponse", () => [{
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
  PreWarmPodRequest = proto3.makeMessageType("aiserver.v1.PreWarmPodRequest", () => [{
    no: 1,
    name: "start_request",
    kind: "message",
    T: StartBackgroundComposerFromSnapshotRequest
  }]),
  PreWarmPodResponse = proto3.makeMessageType("aiserver.v1.PreWarmPodResponse", []),
  WakeBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.WakeBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(WakeBackgroundComposerReason)
  }]),
  WakeBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.WakeBackgroundComposerResponse", () => [{
    no: 1,
    name: "signaled",
    kind: "scalar",
    T: 8
  }]),
  AttachBackgroundComposerPodRequest = proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodRequest", () => [{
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
  AttachBackgroundComposerPodResponse = proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse", () => [{
    no: 1,
    name: "event",
    kind: "message",
    T: AttachBackgroundComposerPodResponse_Event
  }, {
    no: 2,
    name: "updated_status",
    kind: "message",
    T: PodStatus
  }]),
  AttachBackgroundComposerPodResponse_Event = proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse.Event", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event",
    kind: "message",
    T: PodEvent
  }], {
    localName: "AttachBackgroundComposerPodResponse_Event"
  }),
  CreateBackgroundComposerPodSnapshotRequest = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotRequest", () => [{
    no: 1,
    name: "pod_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
  }, {
    no: 3,
    name: "bc_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateBackgroundComposerPodSnapshotResponse = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  ChangeBackgroundComposerSnapshotVisibilityRequest = proto3.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }]),
  ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility = proto3.makeEnum("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [{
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
  ChangeBackgroundComposerSnapshotVisibilityResponse = proto3.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse", []),
  GetBackgroundComposerSnapshotInfoRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoRequest", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerSnapshotInfoResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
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
  ListBackgroundComposerSnapshotsByBcIdRequest = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest", () => [{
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
  BackgroundComposerSnapshotSummary = proto3.makeMessageType("aiserver.v1.BackgroundComposerSnapshotSummary", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
  }, {
    no: 3,
    name: "created_at_ms",
    kind: "scalar",
    T: 1
  }]),
  ListBackgroundComposerSnapshotsByBcIdResponse = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse", () => [{
    no: 1,
    name: "snapshots",
    kind: "message",
    T: BackgroundComposerSnapshotSummary,
    repeated: !0
  }]),
  ListBackgroundComposerSnapshotStatusesByBcIdsRequest = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest", () => [{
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
  BackgroundComposerSnapshotStatusByBcId = proto3.makeMessageType("aiserver.v1.BackgroundComposerSnapshotStatusByBcId", () => [{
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
    T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility),
    opt: !0
  }, {
    no: 4,
    name: "created_at_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  ListBackgroundComposerSnapshotStatusesByBcIdsResponse = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse", () => [{
    no: 1,
    name: "snapshot_statuses",
    kind: "message",
    T: BackgroundComposerSnapshotStatusByBcId,
    repeated: !0
  }]),
  GetBackgroundComposerSnapshotStateRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateRequest", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerSnapshotStateResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(SnapshotState)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WatchBackgroundComposerSnapshotStateRequest = proto3.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateRequest", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  WatchBackgroundComposerSnapshotStateResponse = proto3.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(SnapshotState)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetBackgroundComposerChangesHashRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashRequest", () => [{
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
  GetBackgroundComposerChangesHashResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerDiffDetailsRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsRequest", () => [{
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
  BackgroundComposerFullDiff = proto3.makeMessageType("aiserver.v1.BackgroundComposerFullDiff", () => [{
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
    T: GitDiff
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
  GetBackgroundComposerDiffDetailsResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsResponse", () => [{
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
    T: BackgroundComposerFullDiff,
    repeated: !0
  }, {
    no: 4,
    name: "git_diffs",
    kind: "message",
    T: GitDiff,
    repeated: !0
  }]),
  SideChatInfo = proto3.makeMessageType("aiserver.v1.SideChatInfo", () => [{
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
  StartSideChatBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerRequest", () => [{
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
    T: proto3.getEnumType(BackgroundComposerSource)
  }, {
    no: 4,
    name: "creation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StartSideChatBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerResponse", () => [{
    no: 1,
    name: "composer",
    kind: "message",
    T: BackgroundComposer
  }]),
  ListBackgroundComposerChildrenRequest = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenRequest", () => [{
    no: 1,
    name: "parent_bc_id",
    kind: "scalar",
    T: 9
  }]),
  ListBackgroundComposerChildrenResponse = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenResponse", () => [{
    no: 1,
    name: "composers",
    kind: "message",
    T: BackgroundComposer,
    repeated: !0
  }]),
  OwnerIdentifier = proto3.makeMessageType("aiserver.v1.OwnerIdentifier", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(OwnerType)
  }]),
  OwnerFilter = proto3.makeMessageType("aiserver.v1.OwnerFilter", () => [{
    no: 1,
    name: "owners",
    kind: "message",
    T: OwnerIdentifier,
    repeated: !0
  }]),
  PrAgentView = proto3.makeMessageType("aiserver.v1.PrAgentView", () => [{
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
    T: ComposerCapabilityContext_GithubPRContext_CodeTourContext,
    opt: !0
  }]),
  ListPrBackgroundComposersRequest = proto3.makeMessageType("aiserver.v1.ListPrBackgroundComposersRequest", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_scope",
    kind: "message",
    T: CloudAgentRequestScope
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
  ListPrBackgroundComposersResponse = proto3.makeMessageType("aiserver.v1.ListPrBackgroundComposersResponse", () => [{
    no: 1,
    name: "involved_composers",
    kind: "message",
    T: BackgroundComposer,
    repeated: !0
  }, {
    no: 2,
    name: "other_composers",
    kind: "message",
    T: BackgroundComposer,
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
    T: BackgroundComposer,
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
    T: BackgroundComposerParticipant,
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
    T: BackgroundComposer,
    repeated: !0
  }, {
    no: 13,
    name: "coordinator_composers",
    kind: "message",
    T: BackgroundComposer,
    repeated: !0
  }]),
  ListDetailedBackgroundComposersRequest = proto3.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersRequest", () => [{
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
    T: OwnerFilter,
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
    T: CloudAgentRequestScope
  }, {
    no: 13,
    name: "descendant_prs_as_refs",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ListDetailedBackgroundComposersResponse = proto3.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersResponse", () => [{
    no: 1,
    name: "composers",
    kind: "message",
    T: DetailedBackgroundComposer,
    repeated: !0
  }, {
    no: 2,
    name: "participants",
    kind: "message",
    T: BackgroundComposerParticipant,
    repeated: !0
  }]),
  CloudAgentDashboardRunSort = proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunSort", () => [{
    no: 1,
    name: "field",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentDashboardRunSortField)
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentDashboardRunSortDirection)
  }]),
  CloudAgentRunsCursor = proto3.makeMessageType("aiserver.v1.CloudAgentRunsCursor", () => [{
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
  CloudAgentDashboardRunFilter = proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunFilter", () => [{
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
    T: proto3.getEnumType(CloudAgentSourceCategory),
    repeated: !0
  }, {
    no: 5,
    name: "statuses",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentDashboardRunStatus),
    repeated: !0
  }, {
    no: 6,
    name: "created_by_user_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ListCloudAgentRunsForDashboardRequest = proto3.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardRequest", () => [{
    no: 1,
    name: "filter",
    kind: "message",
    T: CloudAgentDashboardRunFilter
  }, {
    no: 2,
    name: "sort",
    kind: "message",
    T: CloudAgentDashboardRunSort
  }, {
    no: 3,
    name: "cursor",
    kind: "message",
    T: CloudAgentRunsCursor,
    opt: !0
  }]),
  CloudAgentDashboardRunRow = proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunRow", () => [{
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
    T: proto3.getEnumType(CloudAgentSourceCategory)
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
    T: proto3.getEnumType(CloudAgentDashboardRunStatus)
  }]),
  ListCloudAgentRunsForDashboardResponse = proto3.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: CloudAgentDashboardRunRow,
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
    T: CloudAgentRunsCursor,
    opt: !0
  }]),
  AggregateCloudAgentRunsForDashboardRequest = proto3.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardRequest", () => [{
    no: 1,
    name: "filter",
    kind: "message",
    T: CloudAgentDashboardRunFilter
  }, {
    no: 2,
    name: "tz_offset_minutes",
    kind: "scalar",
    T: 5
  }]),
  CloudAgentDashboardRunDayBucket = proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunDayBucket", () => [{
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
  AggregateCloudAgentRunsForDashboardResponse = proto3.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardResponse", () => [{
    no: 1,
    name: "buckets",
    kind: "message",
    T: CloudAgentDashboardRunDayBucket,
    repeated: !0
  }]),
  GetCloudAgentRunForDashboardRequest = proto3.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GetCloudAgentRunForDashboardResponse = proto3.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: CloudAgentDashboardRunRow
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }])