const ListCloudAgentRunEventsForDashboardRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCloudAgentRunEventsForDashboardRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListCloudAgentRunEventsForDashboardResponse
     */
    const ListCloudAgentRunEventsForDashboardResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCloudAgentRunEventsForDashboardResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: CloudAgentRunEvent,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PauseBackgroundComposerRequest
     */
    const PauseBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PauseBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.PauseBackgroundComposerResponse
     */
    const PauseBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PauseBackgroundComposerResponse", []);

    /**
     * @generated from message aiserver.v1.CancelBackgroundComposerToolCallRequest
     */
    const CancelBackgroundComposerToolCallRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelBackgroundComposerToolCallRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }]);

    /**
     * @generated from message aiserver.v1.CancelBackgroundComposerToolCallResponse
     */
    const CancelBackgroundComposerToolCallResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelBackgroundComposerToolCallResponse", () => [{
      no: 1,
      name: "accepted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ArchiveBackgroundComposerRequest
     */
    const ArchiveBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "unarchive",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "only_notify_runner",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 5,
      name: "close_pull_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ArchiveBackgroundComposerResponse
     */
    const ArchiveBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveBackgroundComposerResponse", () => [{
      no: 1,
      name: "closed_pull_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ArchiveRepoBackgroundComposersRequest
     */
    const ArchiveRepoBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveRepoBackgroundComposersRequest", () => [{
      no: 1,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "dry_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "remove_repo_environment_json",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "environment_scope",
      kind: "message",
      T: RepoArchiveEnvironmentScope,
      opt: true
    }, {
      no: 7,
      name: "include_sources",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      repeated: true
    }]);

    /**
     * Which of a repository's composers a bulk archive may touch, keyed the way
     * the Glass sidebar buckets them. A composer's environment is the logical
     * environment linked to its current environment version, when any. Every
     * selector also leaves out what a sidebar group never shows: what the list
     * would hide for include_sources, Named Agents, and the caller's pins. The
     * none / unnamed_or_none selectors are one repository's own bare chats, so
     * they additionally leave out multi-repo composers (their own sidebar group)
     * and composers on a private worker or a pool (their own target-keyed
     * sections).
     *
     * @generated from message aiserver.v1.RepoArchiveEnvironmentScope
     */
    const RepoArchiveEnvironmentScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoArchiveEnvironmentScope", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "selector"
    }, {
      no: 2,
      name: "none",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "selector"
    }, {
      no: 3,
      name: "unnamed_or_none",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "selector"
    }]);

    /**
     * @generated from message aiserver.v1.ArchiveRepoBackgroundComposersResponse
     */
    const ArchiveRepoBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveRepoBackgroundComposersResponse", () => [{
      no: 1,
      name: "archived_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "remaining_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "running_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "has_repo_environment_json",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "removed_repo_environment_json",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteBackgroundComposerRequest
     */
    const DeleteBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteBackgroundComposerResponse
     */
    const DeleteBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBackgroundComposerResponse", []);

    /**
     * @generated from message aiserver.v1.ResumeBackgroundComposerRequest
     */
    const ResumeBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResumeBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ResumeBackgroundComposerResponse
     */
    const ResumeBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResumeBackgroundComposerResponse", []);

    /**
     * @generated from message aiserver.v1.GetCursorServerUrlRequest
     */
    const GetCursorServerUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorServerUrlRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "connection_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorServerUrlResponse
     */
    const GetCursorServerUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorServerUrlResponse", () => [{
      no: 1,
      name: "host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "port",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "connection_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "headers",
      kind: "message",
      T: GetCursorServerUrlResponse_Header,
      repeated: true
    }, {
      no: 5,
      name: "upgrade_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorServerUrlResponse.Header
     */
    const GetCursorServerUrlResponse_Header = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorServerUrlResponse.Header", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetCursorServerUrlResponse_Header"
    });

    /**
     * @generated from message aiserver.v1.WarmCursorServerDownloadRequest
     */
    const WarmCursorServerDownloadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmCursorServerDownloadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.WarmCursorServerDownloadResponse
     */
    const WarmCursorServerDownloadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmCursorServerDownloadResponse", () => [{
      no: 1,
      name: "already_downloaded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.MakePRBackgroundComposerRequest
     */
    const MakePRBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MakePRBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MakePRBackgroundComposerResponse
     */
    const MakePRBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MakePRBackgroundComposerResponse", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "has_commits",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OpenPRBackgroundComposerRequest
     */
    const OpenPRBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OpenPRBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "open_as_cursor_github_app",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "skip_reviewer_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "agent_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 9,
      name: "workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OpenPRBackgroundComposerResponse
     */
    const OpenPRBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OpenPRBackgroundComposerResponse", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pr_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposersRequest
     */
    const ListBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposersRequest", () => [{
      no: 1,
      name: "n",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "include_team_wide",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "preferred_repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "additional_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "include_status",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "include_sources",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      repeated: true
    }, {
      no: 8,
      name: "owner_filter",
      kind: "message",
      T: OwnerFilter,
      opt: true
    }, {
      no: 9,
      name: "last_message_activity_at_ms_offset",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 10,
      name: "include_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "should_include_collaborators",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "include_hidden_sources",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      repeated: true
    }, {
      no: 14,
      name: "preferred_workspace_binding_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "include_pinned_state",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "include_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "include_subagents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "use_page_tokens",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "include_background_agent_access_aggregate",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 22,
      name: "inbox_section_runs_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "project_filter",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ListBackgroundComposersRequest_ProjectFilter),
      opt: true
    }, {
      no: 24,
      name: "archived_filter",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ListBackgroundComposersRequest_ArchivedFilter),
      opt: true
    }, {
      no: 25,
      name: "include_stored_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Project roots are composers with a Project metadata row (the rows that
     * carry BackgroundComposer.project_metadata).
     *
     * @generated from enum aiserver.v1.ListBackgroundComposersRequest.ProjectFilter
     */
    const ListBackgroundComposersRequest_ProjectFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ListBackgroundComposersRequest.ProjectFilter", [{
      no: 0,
      name: "PROJECT_FILTER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PROJECT_FILTER_PROJECTS_ONLY",
      localName: "PROJECTS_ONLY"
    }, {
      no: 2,
      name: "PROJECT_FILTER_EXCLUDE_PROJECTS",
      localName: "EXCLUDE_PROJECTS"
    }]);

    /**
     * @generated from enum aiserver.v1.ListBackgroundComposersRequest.ArchivedFilter
     */
    const ListBackgroundComposersRequest_ArchivedFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ListBackgroundComposersRequest.ArchivedFilter", [{
      no: 0,
      name: "ARCHIVED_FILTER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ARCHIVED_FILTER_EXCLUDE_ARCHIVED",
      localName: "EXCLUDE_ARCHIVED"
    }, {
      no: 2,
      name: "ARCHIVED_FILTER_ARCHIVED_ONLY",
      localName: "ARCHIVED_ONLY"
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposer
     */
    const BackgroundComposer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposer", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 20,
      name: "updated_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "is_owned_by_different_team_member",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "has_started_vm",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "is_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "n_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "is_killed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 77,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus)
    }, {
      no: 13,
      name: "is_unread",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 24,
      name: "github_issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 16,
      name: "slack_message_timestamp",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "slack_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "linear_issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 19,
      name: "linear_org_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 21,
      name: "prompt_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 23,
      name: "is_pr_merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 25,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 26,
      name: "lines_removed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 27,
      name: "files_changed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 28,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails,
      opt: true
    }, {
      no: 29,
      name: "triggered_principal_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 30,
      name: "triggered_principal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 31,
      name: "visibility",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 32,
      name: "ensemble_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnsembleStatus)
    }, {
      no: 33,
      name: "workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 34,
      name: "agent_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 35,
      name: "kickoff_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 36,
      name: "grind_phase",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 37,
      name: "commit_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 38,
      name: "latest_commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 39,
      name: "latest_commit_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 40,
      name: "last_message_activity_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 41,
      name: "owning_service_account",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 42,
      name: "owning_service_account_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 43,
      name: "pr_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PRStatus),
      opt: true
    }, {
      no: 57,
      name: "external_source_metadata",
      kind: "message",
      T: ExternalSourceMetadata,
      opt: true
    }, {
      no: 58,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 59,
      name: "requested_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      opt: true
    }, {
      no: 60,
      name: "use_private_worker",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 45,
      name: "participant_user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 61,
      name: "cloud_subagent_parent",
      kind: "message",
      T: CloudSubagentParentReference,
      opt: true
    }, {
      no: 62,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 63,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 64,
      name: "private_workspace_identifier",
      kind: "message",
      T: PrivateWorkspaceIdentifier,
      opt: true
    }, {
      no: 65,
      name: "private_worker_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 66,
      name: "workspace_binding",
      kind: "message",
      T: AgentWorkspaceBinding,
      opt: true
    }, {
      no: 67,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 68,
      name: "side_chat_info",
      kind: "message",
      T: SideChatInfo,
      opt: true
    }, {
      no: 69,
      name: "manager_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 70,
      name: "initiated_env_setup",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 71,
      name: "started_as_new_project",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 72,
      name: "project_metadata",
      kind: "message",
      T: ProjectMetadata,
      opt: true
    }, {
      no: 73,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 74,
      name: "publish_button_hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 75,
      name: "publish_button_reconnect",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 76,
      name: "has_pending_interaction",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 78,
      name: "last_read_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 79,
      name: "runs_on_another_agents_machine",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 80,
      name: "stored_prs",
      kind: "message",
      T: BackgroundComposerPr,
      repeated: true
    }, {
      no: 81,
      name: "shared_project_root_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 82,
      name: "read_only_for_viewer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 83,
      name: "uses_tracked_tasks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerParticipant
     */
    const BackgroundComposerParticipant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerParticipant", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.NamedAgentProfile
     */
    const NamedAgentProfile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NamedAgentProfile", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.NamedAgentSession
     */
    const NamedAgentSession = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NamedAgentSession", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "session_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "session_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 11,
      name: "updated_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 12,
      name: "last_awakened_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 13,
      name: "slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "slack_channel_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "slack_permalink",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.NamedAgent
     */
    const NamedAgent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NamedAgent", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "home_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "creator",
      kind: "message",
      T: BackgroundComposerParticipant,
      opt: true
    }, {
      no: 5,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 6,
      name: "updated_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "pinned",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "profile",
      kind: "message",
      T: NamedAgentProfile,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListNamedAgentsRequest
     */
    const ListNamedAgentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListNamedAgentsRequest", []);

    /**
     * @generated from message aiserver.v1.ListNamedAgentsResponse
     */
    const ListNamedAgentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListNamedAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: NamedAgent,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListNamedAgentSessionsRequest
     */
    const ListNamedAgentSessionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListNamedAgentSessionsRequest", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListNamedAgentSessionsResponse
     */
    const ListNamedAgentSessionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListNamedAgentSessionsResponse", () => [{
      no: 1,
      name: "sessions",
      kind: "message",
      T: NamedAgentSession,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);