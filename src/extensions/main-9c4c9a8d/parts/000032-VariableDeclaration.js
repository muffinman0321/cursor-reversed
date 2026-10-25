const GetBackgroundComposerRepositoryInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerRepositoryInfoResponse", () => [{
      no: 1,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_20__.RepositoryInfo
    }, {
      no: 2,
      name: "path_encryption_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "query_only_repo_access",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_20__.QueryOnlyRepoAccess
    }]);

    /**
     * Request to get the machine reference for a background composer
     *
     * @generated from message aiserver.v1.GetMachineRequest
     */
    const GetMachineRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMachineRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mint_desktop_ticket",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * A reference to a pod running on anyrun
     *
     * @generated from message aiserver.v1.PodReference
     */
    const PodReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PodReference", () => [{
      no: 1,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tenant_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "network_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "cluster",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "exec_daemon_auth_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "pty_auth_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A reference to a private worker machine
     *
     * @generated from message aiserver.v1.WorkerReference
     */
    const WorkerReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerReference", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "desktop",
      kind: "message",
      T: WorkerDesktopCapability,
      opt: true
    }, {
      no: 4,
      name: "cursor_server",
      kind: "message",
      T: WorkerCursorServerCapability,
      opt: true
    }]);

    /**
     * cursor-server capability returned by getMachine for a private worker.
     *
     * @generated from message aiserver.v1.WorkerCursorServerCapability
     */
    const WorkerCursorServerCapability = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerCursorServerCapability", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "unavailable_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Desktop-sharing capability returned by getMachine for a private worker.
     *
     * @generated from message aiserver.v1.WorkerDesktopCapability
     */
    const WorkerDesktopCapability = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerDesktopCapability", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "ws_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "session_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "protocol",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "display_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "auth_scheme",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "control_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "unavailable_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A reference to a machine running a background composer
     *
     * @generated from message aiserver.v1.MachineReference
     */
    const MachineReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MachineReference", () => [{
      no: 1,
      name: "pod",
      kind: "message",
      T: PodReference,
      oneof: "reference"
    }, {
      no: 2,
      name: "worker",
      kind: "message",
      T: WorkerReference,
      oneof: "reference"
    }]);

    /**
     * Response with the machine reference for a background composer
     *
     * @generated from message aiserver.v1.GetMachineResponse
     */
    const GetMachineResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMachineResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: MachineReference
    }]);

    /**
     * Request to list the workspace files of a private-worker-backed cloud agent.
     *
     * @generated from message aiserver.v1.ListWorkspaceFilesRequest
     */
    const ListWorkspaceFilesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListWorkspaceFilesRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response with workspace-root-relative file paths.
     *
     * @generated from message aiserver.v1.ListWorkspaceFilesResponse
     */
    const ListWorkspaceFilesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListWorkspaceFilesResponse", () => [{
      no: 1,
      name: "relative_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMachineResourceUsageRequest
     */
    const GetMachineResourceUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMachineResourceUsageRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "omit_history",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Error detail attached to GetMachineResourceUsage's Unavailable ConnectError.
     *
     * @generated from message aiserver.v1.MachineResourceUnavailableDetail
     */
    const MachineResourceUnavailableDetail = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MachineResourceUnavailableDetail", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MachineResourceUnavailableReason)
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerDesktopLeaseRequest
     */
    const BackgroundComposerDesktopLeaseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerDesktopLeaseRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "action",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerDesktopLeaseAction)
    }, {
      no: 3,
      name: "surface_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerDesktopLeaseResponse
     */
    const BackgroundComposerDesktopLeaseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerDesktopLeaseResponse", () => [{
      no: 1,
      name: "held",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubAccessTokenForReposRequest
     */
    const GetGithubAccessTokenForReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposRequest", () => [{
      no: 1,
      name: "mandatory_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "optional_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubAccessTokenForReposResponse
     */
    const GetGithubAccessTokenForReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse", () => [{
      no: 1,
      name: "has_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "repo_url_statuses",
      kind: "message",
      T: GetGithubAccessTokenForReposResponse_Status,
      repeated: true
    }, {
      no: 4,
      name: "error_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GithubAccessErrorType)
    }, {
      no: 5,
      name: "github_redirect_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubAccessTokenForReposResponse.Status
     */
    const GetGithubAccessTokenForReposResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubAccessTokenForReposResponse.Status", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "has_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetGithubAccessTokenForReposResponse_Status"
    });

    /**
     * @generated from message aiserver.v1.MakeGithubRequestRequest
     */
    const MakeGithubRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MakeGithubRequestRequest", () => [{
      no: 1,
      name: "method",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "body_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "github_user_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "caller",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "path_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "accept_header",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MakeGithubRequestResponse
     */
    const MakeGithubRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MakeGithubRequestResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "status_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "headers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 3,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerConversationRequest
     */
    const GetBackgroundComposerConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerConversationRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "exchange_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerConversationResponse
     */
    const GetBackgroundComposerConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerConversationResponse", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage,
      repeated: true
    }]);

    /**
     * Request/response for GetBackgroundComposerPullRequest
     *
     * @generated from message aiserver.v1.GetBackgroundComposerPullRequestRequest
     */
    const GetBackgroundComposerPullRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerPullRequestResponse
     */
    const GetBackgroundComposerPullRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPullRequestResponse", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CommitBackgroundComposerRequest
     */
    const CommitBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CommitBackgroundComposerResponse
     */
    const CommitBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitBackgroundComposerResponse", () => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Result of attempting to push the saved environment egress policy onto the
     * currently running cloud-agent pod. Persistence always succeeds independently
     * of this field.
     *
     * @generated from message aiserver.v1.LiveEgressReapplyResult
     */
    const LiveEgressReapplyResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LiveEgressReapplyResult", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LiveEgressReapplyResult_Outcome)
    }]);

    /**
     * @generated from enum aiserver.v1.LiveEgressReapplyResult.Outcome
     */
    const LiveEgressReapplyResult_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LiveEgressReapplyResult.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_APPLIED",
      localName: "APPLIED"
    }, {
      no: 2,
      name: "OUTCOME_NOT_APPLICABLE",
      localName: "NOT_APPLICABLE"
    }, {
      no: 3,
      name: "OUTCOME_STORED_NOT_APPLIED",
      localName: "STORED_NOT_APPLIED"
    }, {
      no: 4,
      name: "OUTCOME_FAILED",
      localName: "FAILED"
    }]);

    /**
     * @generated from message aiserver.v1.SetPersonalEnvironmentJsonRequest
     */
    const SetPersonalEnvironmentJsonRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonRequest", () => [{
      no: 1,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "write_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource)
    }, {
      no: 4,
      name: "source_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 7,
      name: "environment_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "create_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "apply_rename",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetPersonalEnvironmentJsonResponse
     */
    const SetPersonalEnvironmentJsonResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetPersonalEnvironmentJsonResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment,
      opt: true
    }, {
      no: 2,
      name: "live_egress_reapply",
      kind: "message",
      T: LiveEgressReapplyResult,
      opt: true
    }, {
      no: 3,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPersonalEnvironmentJsonRequest
     */
    const GetPersonalEnvironmentJsonRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPersonalEnvironmentJsonResponse
     */
    const GetPersonalEnvironmentJsonResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPersonalEnvironmentJsonResponse", () => [{
      no: 1,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentJsonCandidatesRequest
     */
    const GetEnvironmentJsonCandidatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentJsonCandidatesResponse
     */
    const GetEnvironmentJsonCandidatesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentJsonCandidatesResponse", () => [{
      no: 1,
      name: "repo_environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "personal_environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "team_environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPersonalEnvironmentsRequest
     */
    const ListPersonalEnvironmentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPersonalEnvironmentsRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PersonalEnvironment
     */
    const PersonalEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PersonalEnvironment", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPersonalEnvironmentsResponse
     */
    const ListPersonalEnvironmentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPersonalEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: PersonalEnvironment,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeletePersonalEnvironmentJsonRequest
     */
    const DeletePersonalEnvironmentJsonRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "write_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeletePersonalEnvironmentJsonResponse
     */
    const DeletePersonalEnvironmentJsonResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePersonalEnvironmentJsonResponse", []);

    /**
     * Request to publish an environment (personal or team) to GitHub via a PR
     *
     * @generated from message aiserver.v1.PublishEnvironmentRequest
     */
    const PublishEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishEnvironmentRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "environment_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentType)
    }]);

    /**
     * @generated from message aiserver.v1.PublishEnvironmentResponse
     */
    const PublishEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishEnvironmentResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @deprecated Use PublishEnvironmentRequest instead
     *
     * @generated from message aiserver.v1.PublishPersonalEnvironmentRequest
     */
    const PublishPersonalEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishPersonalEnvironmentRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @deprecated Use PublishEnvironmentResponse instead
     *
     * @generated from message aiserver.v1.PublishPersonalEnvironmentResponse
     */
    const PublishPersonalEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishPersonalEnvironmentResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Team environment messages
     *
     * @generated from message aiserver.v1.ListTeamEnvironmentsRequest
     */
    const ListTeamEnvironmentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamEnvironmentsRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "existence_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamEnvironment
     */
    const TeamEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_by_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamEnvironmentsResponse
     */
    const ListTeamEnvironmentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: TeamEnvironment,
      repeated: true
    }, {
      no: 2,
      name: "has_environments_hidden_by_repo_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "has_any_team_environment",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListEnvironmentsRequest
     */
    const ListEnvironmentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "include_environment_json",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "repository_scope_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "include_repository_scope_environments",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "include_environments_without_repo_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "filter_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * A logical environment row (from the `environment` table). The repo_config
     * captures the full multi-repo configuration when present; single-repo
     * environments are the degenerate case with one entry in repo_config.repos.
     *
     * @generated from message aiserver.v1.LogicalEnvironment
     */
    const LogicalEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogicalEnvironmentScope)
    }, {
      no: 5,
      name: "owning_team",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "owning_user",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 8,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "latest_environment_version_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "ineligibility_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentIneligibilityReason),
      opt: true
    }, {
      no: 13,
      name: "ineligible_repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListEnvironmentsResponse
     */
    const ListEnvironmentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: LogicalEnvironment,
      repeated: true
    }, {
      no: 2,
      name: "dashboard_scope_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentRequest
     */
    const GetEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "include_environment_json",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentResponse
     */
    const GetEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RenameEnvironmentRequest
     */
    const RenameEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "write_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RenameEnvironmentResponse
     */
    const RenameEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []);

    /**
     * @generated from message aiserver.v1.MigrateEnvironmentToOriginRequest
     */
    const MigrateEnvironmentToOriginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);