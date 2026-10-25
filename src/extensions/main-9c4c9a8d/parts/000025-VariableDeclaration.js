const ListProjectSessionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListProjectSessionsResponse", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sessions",
      kind: "message",
      T: ProjectSessionInfo,
      repeated: true
    }, {
      no: 3,
      name: "joinable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "not_joinable_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProjectNotJoinableReason),
      opt: true
    }, {
      no: 5,
      name: "invitees",
      kind: "message",
      T: ProjectInviteeInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.InviteToProjectRequest
     */
    const InviteToProjectRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InviteToProjectRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.InviteToProjectResponse
     */
    const InviteToProjectResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InviteToProjectResponse", () => [{
      no: 1,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListMyProjectInvitesRequest
     */
    const ListMyProjectInvitesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMyProjectInvitesRequest", []);

    /**
     * A Project the caller is invited to and hasn't joined.
     *
     * @generated from message aiserver.v1.MyProjectInvite
     */
    const MyProjectInvite = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MyProjectInvite", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "project_metadata",
      kind: "message",
      T: ProjectMetadata,
      opt: true
    }, {
      no: 4,
      name: "invited_by_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListMyProjectInvitesResponse
     */
    const ListMyProjectInvitesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListMyProjectInvitesResponse", () => [{
      no: 1,
      name: "invites",
      kind: "message",
      T: MyProjectInvite,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeclineProjectInviteRequest
     */
    const DeclineProjectInviteRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeclineProjectInviteRequest", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeclineProjectInviteResponse
     */
    const DeclineProjectInviteResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeclineProjectInviteResponse", []);

    /**
     * @generated from message aiserver.v1.RemoveFromProjectRequest
     */
    const RemoveFromProjectRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveFromProjectRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveFromProjectResponse
     */
    const RemoveFromProjectResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveFromProjectResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetProjectTrackedTasksRequest
     */
    const GetProjectTrackedTasksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProjectTrackedTasksRequest", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "since_seq",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetProjectTrackedTasksResponse
     */
    const GetProjectTrackedTasksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProjectTrackedTasksResponse", () => [{
      no: 1,
      name: "snapshot",
      kind: "message",
      T: ProjectTrackedTasks,
      oneof: "result"
    }, {
      no: 2,
      name: "not_available",
      kind: "message",
      T: TrackedTasksNotAvailable,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.ProjectTrackedTasks
     */
    const ProjectTrackedTasks = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectTrackedTasks", () => [{
      no: 1,
      name: "as_of_seq",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "full",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "key_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "statuses",
      kind: "message",
      T: TrackedTaskStatus,
      repeated: true
    }, {
      no: 5,
      name: "members",
      kind: "message",
      T: TrackedTaskMember,
      repeated: true
    }, {
      no: 6,
      name: "tasks",
      kind: "message",
      T: TrackedTask,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTasksNotAvailable
     */
    const TrackedTasksNotAvailable = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTasksNotAvailable", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TrackedTasksNotAvailable_Reason)
    }]);

    /**
     * @generated from enum aiserver.v1.TrackedTasksNotAvailable.Reason
     */
    const TrackedTasksNotAvailable_Reason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TrackedTasksNotAvailable.Reason", [{
      no: 0,
      name: "REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REASON_NOT_ENABLED",
      localName: "NOT_ENABLED"
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTask
     */
    const TrackedTask = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTask", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "owner_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "parent_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "order_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "links",
      kind: "message",
      T: TrackedTaskLink,
      repeated: true
    }, {
      no: 9,
      name: "status_changed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "updated_seq",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 12,
      name: "deleted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskLink
     */
    const TrackedTaskLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskLink", () => [{
      no: 1,
      name: "agent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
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
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskPrLink
     */
    const TrackedTaskPrLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskPrLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "opened_by_agent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "counts_for_completion",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskDocumentLink
     */
    const TrackedTaskDocumentLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskDocumentLink", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskUrlLink
     */
    const TrackedTaskUrlLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskUrlLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskStatus
     */
    const TrackedTaskStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskStatus", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TrackedTaskMember
     */
    const TrackedTaskMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_project_owner",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.MutateProjectTrackedTasksRequest
     */
    const MutateProjectTrackedTasksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MutateProjectTrackedTasksRequest", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "edits",
      kind: "message",
      T: TrackedTaskEdit,
      repeated: true
    }]);

    /**
     * Status only for now.
     *
     * @generated from message aiserver.v1.TrackedTaskEdit
     */
    const TrackedTaskEdit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TrackedTaskEdit", () => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "status_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MutateProjectTrackedTasksResponse
     */
    const MutateProjectTrackedTasksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MutateProjectTrackedTasksResponse", () => [{
      no: 1,
      name: "as_of_seq",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "tasks",
      kind: "message",
      T: TrackedTask,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ClearWorkerManagerRequest
     */
    const ClearWorkerManagerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClearWorkerManagerRequest", () => [{
      no: 1,
      name: "worker_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClearWorkerManagerResponse
     */
    const ClearWorkerManagerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClearWorkerManagerResponse", []);

    /**
     * @generated from message aiserver.v1.ListWorkersForManagerRequest
     */
    const ListWorkersForManagerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListWorkersForManagerRequest", () => [{
      no: 1,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One worker→manager membership row (mirrors the fields SetWorkerManager
     * writes) plus the worker's current status projection.
     *
     * @generated from message aiserver.v1.WorkerManagerMembership
     */
    const WorkerManagerMembership = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerManagerMembership", () => [{
      no: 1,
      name: "worker_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "spawn_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ManagerSpawnKind)
    }, {
      no: 4,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }]);

    /**
     * @generated from message aiserver.v1.ListWorkersForManagerResponse
     */
    const ListWorkersForManagerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListWorkersForManagerResponse", () => [{
      no: 1,
      name: "memberships",
      kind: "message",
      T: WorkerManagerMembership,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListProjectSubtreesRequest
     */
    const ListProjectSubtreesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListProjectSubtreesRequest", () => [{
      no: 1,
      name: "root_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ProjectSubtreeStatusCount
     */
    const ProjectSubtreeStatusCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectSubtreeStatusCount", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A worker shown in a coordinator's tree.
     *
     * @generated from message aiserver.v1.ProjectSubtreeNode
     */
    const ProjectSubtreeNode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectSubtreeNode", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 5,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "last_activity_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "depth",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "subagents_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ProjectSubtree
     */
    const ProjectSubtree = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectSubtree", () => [{
      no: 1,
      name: "root_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status_counts",
      kind: "message",
      T: ProjectSubtreeStatusCount,
      repeated: true
    }, {
      no: 3,
      name: "nodes",
      kind: "message",
      T: ProjectSubtreeNode,
      repeated: true
    }, {
      no: 4,
      name: "omitted_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "subagents_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus),
      opt: true
    }, {
      no: 8,
      name: "omitted_active_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListProjectSubtreesResponse
     */
    const ListProjectSubtreesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListProjectSubtreesResponse", () => [{
      no: 1,
      name: "subtrees",
      kind: "message",
      T: ProjectSubtree,
      repeated: true
    }]);

    /**
     * Compact projection of a parked human approval for APPROVAL_CHANGED
     * events. Deliberately excludes the request body (MCP args, PR title):
     * clients fetch it on demand with GetOriginAgentApproval.
     * Pull request facts resolved from Origin when the ask was created, for the
     * consent UI to show what a repository write touches. Every field is
     * best-effort: absent when the lookup failed or the ask is not about a PR.
     * One touched path of the pull request's latest version. Line counts are
     * present only when git-forge computed them (`has_stats`).
     *
     * @generated from message aiserver.v1.BackgroundComposerApprovalPullRequestFile
     */
    const BackgroundComposerApprovalPullRequestFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestFile", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "additions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "deletions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "has_stats",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * The pull request's author as Origin displays it. `login` is the public
     * actor id (`user_…`, `app_…`, `sa_…`); Origin has no GitHub-style handle.
     *
     * @generated from message aiserver.v1.BackgroundComposerApprovalPullRequestAuthor
     */
    const BackgroundComposerApprovalPullRequestAuthor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequestAuthor", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerApprovalPullRequest
     */
    const BackgroundComposerApprovalPullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalPullRequest", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "base_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "head_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "additions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "deletions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "changed_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "repository",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "author",
      kind: "message",
      T: BackgroundComposerApprovalPullRequestAuthor,
      opt: true
    }, {
      no: 13,
      name: "file_entries",
      kind: "message",
      T: BackgroundComposerApprovalPullRequestFile,
      repeated: true
    }, {
      no: 14,
      name: "merge_method",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerApprovalUpdate
     */
    const BackgroundComposerApprovalUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerApprovalUpdate", () => [{
      no: 1,
      name: "approval_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerApprovalState)
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerApprovalKind)
    }, {
      no: 4,
      name: "headline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "operation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "target",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "pull_request",
      kind: "message",
      T: BackgroundComposerApprovalPullRequest,
      opt: true
    }]);

    /**
     * Compact, content-free list update. Fields beyond bc_id/kind are a
     * best-effort projection of the row at publish time so the common status
     * flip needs no follow-up fetch.
     *
     * @generated from message aiserver.v1.BackgroundComposerUpdateEvent
     */
    const BackgroundComposerUpdateEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdateEvent", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerUpdateKind)
    }, {
      no: 3,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus)
    }, {
      no: 4,
      name: "is_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "is_unread",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "last_message_activity_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 9,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "parent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "owning_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 12,
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "has_pending_interaction",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "manager_spawn_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "approval",
      kind: "message",
      T: BackgroundComposerApprovalUpdate,
      opt: true
    }, {
      no: 16,
      name: "last_read_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 17,
      name: "machine_pressure",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerMachinePressure),
      opt: true
    }, {
      no: 18,
      name: "is_subtree_rollup",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamBackgroundComposerUpdatesRequest
     */
    const StreamBackgroundComposerUpdatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesRequest", () => [{
      no: 1,
      name: "resume_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "snapshot_n",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "snapshot_include_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "snapshot_include_hidden_sources",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      repeated: true
    }, {
      no: 6,
      name: "snapshot_include_pinned_state",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "snapshot_include_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "snapshot_include_subagents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamBackgroundComposerUpdatesResponse
     */
    const StreamBackgroundComposerUpdatesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerUpdatesResponse", () => [{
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
    }]);

    /**
     * Fresh-attach seed: byte-for-byte the same shape the polling list RPC
     * returns so clients reuse their existing apply path, plus the cursor the
     * live tail starts from (anchored before the list query ran).
     *
     * @generated from message aiserver.v1.BackgroundComposerUpdatesSnapshot
     */
    const BackgroundComposerUpdatesSnapshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdatesSnapshot", () => [{
      no: 1,
      name: "list",
      kind: "message",
      T: ListBackgroundComposersResponse
    }, {
      no: 2,
      name: "resume_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerUpdateEventWithCursor
     */
    const BackgroundComposerUpdateEventWithCursor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdateEventWithCursor", () => [{
      no: 1,
      name: "event",
      kind: "message",
      T: BackgroundComposerUpdateEvent
    }, {
      no: 2,
      name: "resume_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerUpdatesHeartbeat
     */
    const BackgroundComposerUpdatesHeartbeat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerUpdatesHeartbeat", () => [{
      no: 1,
      name: "resume_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest
     */
    const UpdateBackgroundComposerExperimentalModelOptOutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse
     */
    const UpdateBackgroundComposerExperimentalModelOptOutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse", []);

    /**
     * @generated from message aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest
     */
    const RefreshGithubAccessTokenInBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse
     */
    const RefreshGithubAccessTokenInBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse", []);

    /**
     * @generated from message aiserver.v1.BackgroundComposerFollowupContent
     */
    const BackgroundComposerFollowupContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerFollowupContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * THIS IS FOR ENV SETUP FLOW ONLY
     *
     * @generated from message aiserver.v1.CreateBackgroundComposerPodRequest
     */
    const CreateBackgroundComposerPodRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodRequest", () => [{
      no: 1,
      name: "devcontainer_starting_point",
      kind: "message",
      T: DevcontainerStartingPoint
    }, {
      no: 2,
      name: "include_secrets",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "force_cluster",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "force_machine_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 32,
      name: "client_ip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerPodResponse
     */
    const CreateBackgroundComposerPodResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodResponse", () => [{
      no: 1,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Kept for released PreWarmPod clients; the server ignores it.
     *
     * @generated from message aiserver.v1.PreWarmPodRequest
     * @deprecated
     */
    const PreWarmPodRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreWarmPodRequest", () => [{
      no: 1,
      name: "start_request",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest
    }]);