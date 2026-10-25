OpenInteractionState = proto3.makeEnum("aiserver.v1.OpenInteractionState", [{
    no: 0,
    name: "OPEN_INTERACTION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OPEN_INTERACTION_STATE_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "OPEN_INTERACTION_STATE_ANSWERED",
    localName: "ANSWERED"
  }, {
    no: 3,
    name: "OPEN_INTERACTION_STATE_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 4,
    name: "OPEN_INTERACTION_STATE_RETRACTED",
    localName: "RETRACTED"
  }, {
    no: 5,
    name: "OPEN_INTERACTION_STATE_SUPERSEDED",
    localName: "SUPERSEDED"
  }, {
    no: 6,
    name: "OPEN_INTERACTION_STATE_EXPIRED",
    localName: "EXPIRED"
  }]),
  CloudAgentStartupWarningType = proto3.makeEnum("aiserver.v1.CloudAgentStartupWarningType", [{
    no: 0,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_EXPIRED",
    localName: "SNAPSHOT_EXPIRED"
  }, {
    no: 2,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_INVALID",
    localName: "SNAPSHOT_INVALID"
  }, {
    no: 3,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_NOT_FOUND_OR_NO_ACCESS",
    localName: "SNAPSHOT_NOT_FOUND_OR_NO_ACCESS"
  }, {
    no: 4,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_COPY_FAILED",
    localName: "SNAPSHOT_COPY_FAILED"
  }, {
    no: 5,
    name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_POD_CREATE_FAILED_AFTER_TURN",
    localName: "POD_CREATE_FAILED_AFTER_TURN"
  }]),
  ModelRoutingLoadTestCancelOutcome = proto3.makeEnum("aiserver.v1.ModelRoutingLoadTestCancelOutcome", [{
    no: 0,
    name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_CANCEL_REQUESTED",
    localName: "CANCEL_REQUESTED"
  }, {
    no: 2,
    name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 3,
    name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_ALREADY_CLOSED",
    localName: "ALREADY_CLOSED"
  }]),
  CloudAgentMemoryDbLogSource = proto3.makeEnum("aiserver.v1.CloudAgentMemoryDbLogSource", [{
    no: 0,
    name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_DOCKER_BUILD",
    localName: "DOCKER_BUILD"
  }, {
    no: 2,
    name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_SETUP",
    localName: "SETUP"
  }]),
  PrivateWorkerListScope = proto3.makeEnum("aiserver.v1.PrivateWorkerListScope", [{
    no: 0,
    name: "PRIVATE_WORKER_LIST_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_LIST_SCOPE_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_LIST_SCOPE_TEAM_POOL",
    localName: "TEAM_POOL"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_LIST_SCOPE_PERSONAL",
    localName: "PERSONAL"
  }]),
  AdminKillBackgroundComposerSignalOutcome = proto3.makeEnum("aiserver.v1.AdminKillBackgroundComposerSignalOutcome", [{
    no: 0,
    name: "ADMIN_KILL_BACKGROUND_COMPOSER_SIGNAL_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADMIN_KILL_BACKGROUND_COMPOSER_SIGNAL_OUTCOME_DELIVERED",
    localName: "DELIVERED"
  }, {
    no: 2,
    name: "ADMIN_KILL_BACKGROUND_COMPOSER_SIGNAL_OUTCOME_NOT_RUNNING",
    localName: "NOT_RUNNING"
  }, {
    no: 3,
    name: "ADMIN_KILL_BACKGROUND_COMPOSER_SIGNAL_OUTCOME_FAILED",
    localName: "FAILED"
  }]),
  AdminActiveBackgroundComposerExecutionEnvironment = proto3.makeEnum("aiserver.v1.AdminActiveBackgroundComposerExecutionEnvironment", [{
    no: 0,
    name: "ADMIN_ACTIVE_BACKGROUND_COMPOSER_EXECUTION_ENVIRONMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADMIN_ACTIVE_BACKGROUND_COMPOSER_EXECUTION_ENVIRONMENT_CURSOR_CLOUD",
    localName: "CURSOR_CLOUD"
  }, {
    no: 2,
    name: "ADMIN_ACTIVE_BACKGROUND_COMPOSER_EXECUTION_ENVIRONMENT_SELF_HOSTED_PRIVATE_WORKER",
    localName: "SELF_HOSTED_PRIVATE_WORKER"
  }]),
  PendingPrivateWorkerRequestEventType = proto3.makeEnum("aiserver.v1.PendingPrivateWorkerRequestEventType", [{
    no: 0,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_CLAIMED",
    localName: "CLAIMED"
  }, {
    no: 3,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_EXPIRED",
    localName: "EXPIRED"
  }, {
    no: 4,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_HEARTBEAT",
    localName: "HEARTBEAT"
  }, {
    no: 5,
    name: "PENDING_PRIVATE_WORKER_REQUEST_EVENT_TYPE_CLAIMED_OFFLINE",
    localName: "CLAIMED_OFFLINE"
  }]),
  PrivateWorkerPoolScope = proto3.makeEnum("aiserver.v1.PrivateWorkerPoolScope", [{
    no: 0,
    name: "PRIVATE_WORKER_POOL_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_POOL_SCOPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_POOL_SCOPE_TEAM",
    localName: "TEAM"
  }]),
  PrivateWorkerStatusFilter = proto3.makeEnum("aiserver.v1.PrivateWorkerStatusFilter", [{
    no: 0,
    name: "PRIVATE_WORKER_STATUS_FILTER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_STATUS_FILTER_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_STATUS_FILTER_IN_USE",
    localName: "IN_USE"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_STATUS_FILTER_IDLE",
    localName: "IDLE"
  }]),
  WriteCanvasFailReason2 = proto3.makeEnum("aiserver.v1.WriteCanvasFailReason", [{
    no: 0,
    name: "WRITE_CANVAS_FAIL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "WRITE_CANVAS_FAIL_REASON_TYPECHECK_FAILED",
    localName: "TYPECHECK_FAILED"
  }, {
    no: 2,
    name: "WRITE_CANVAS_FAIL_REASON_COMPILE_FAILED",
    localName: "COMPILE_FAILED"
  }, {
    no: 3,
    name: "WRITE_CANVAS_FAIL_REASON_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 4,
    name: "WRITE_CANVAS_FAIL_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 5,
    name: "WRITE_CANVAS_FAIL_REASON_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 6,
    name: "WRITE_CANVAS_FAIL_REASON_REFUSED",
    localName: "REFUSED"
  }, {
    no: 7,
    name: "WRITE_CANVAS_FAIL_REASON_CONFLICT",
    localName: "CONFLICT"
  }]),
  ReadCanvasFailReason2 = proto3.makeEnum("aiserver.v1.ReadCanvasFailReason", [{
    no: 0,
    name: "READ_CANVAS_FAIL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "READ_CANVAS_FAIL_REASON_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "READ_CANVAS_FAIL_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 3,
    name: "READ_CANVAS_FAIL_REASON_REFUSED",
    localName: "REFUSED"
  }]),
  PromptUploadCompletionStatus = proto3.makeEnum("aiserver.v1.PromptUploadCompletionStatus", [{
    no: 0,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 2,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 3,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_NO_PARTS",
    localName: "NO_PARTS"
  }, {
    no: 5,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_INVALID_PARTS",
    localName: "INVALID_PARTS"
  }, {
    no: 4,
    name: "PROMPT_UPLOAD_COMPLETION_STATUS_SIZE_MISMATCH",
    localName: "SIZE_MISMATCH"
  }]),
  KeyringScope = proto3.makeEnum("aiserver.v1.KeyringScope", [{
    no: 0,
    name: "KEYRING_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEYRING_SCOPE_PERSONAL",
    localName: "PERSONAL"
  }, {
    no: 2,
    name: "KEYRING_SCOPE_TEAM",
    localName: "TEAM"
  }]),
  KeyringListMode = proto3.makeEnum("aiserver.v1.KeyringListMode", [{
    no: 0,
    name: "KEYRING_LIST_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEYRING_LIST_MODE_MANAGE",
    localName: "MANAGE"
  }, {
    no: 2,
    name: "KEYRING_LIST_MODE_ATTACH",
    localName: "ATTACH"
  }, {
    no: 3,
    name: "KEYRING_LIST_MODE_ANY_ACCESS",
    localName: "ANY_ACCESS"
  }]),
  KeyringPrincipalType = proto3.makeEnum("aiserver.v1.KeyringPrincipalType", [{
    no: 0,
    name: "KEYRING_PRINCIPAL_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEYRING_PRINCIPAL_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "KEYRING_PRINCIPAL_TYPE_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "KEYRING_PRINCIPAL_TYPE_GROUP",
    localName: "GROUP"
  }]),
  KeyringAccessLevel = proto3.makeEnum("aiserver.v1.KeyringAccessLevel", [{
    no: 0,
    name: "KEYRING_ACCESS_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEYRING_ACCESS_LEVEL_ATTACH",
    localName: "ATTACH"
  }, {
    no: 2,
    name: "KEYRING_ACCESS_LEVEL_MANAGE",
    localName: "MANAGE"
  }]),
  UpdateBackgroundComposerEnvironmentRequest = proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "replace",
    kind: "scalar",
    T: 8
  }]),
  UpdateBackgroundComposerEnvironmentResponse = proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentResponse", () => [{
    no: 1,
    name: "applied",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "removed",
    kind: "scalar",
    T: 13
  }]),
  GetOptimizedDiffDetailsRequest = proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exclude_before_after_diffs",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "committed_only",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetOptimizedDiffDetailsResponse = proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse", () => [{
    no: 1,
    name: "diff",
    kind: "message",
    T: GitDiff
  }, {
    no: 2,
    name: "submodule_diffs",
    kind: "message",
    T: GetOptimizedDiffDetailsResponse_SubmoduleDiff,
    repeated: !0
  }]),
  GetOptimizedDiffDetailsResponse_SubmoduleDiff = proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse.SubmoduleDiff", () => [{
    no: 1,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: GitDiff
  }, {
    no: 3,
    name: "errored",
    kind: "scalar",
    T: 8
  }], {
    localName: "GetOptimizedDiffDetailsResponse_SubmoduleDiff"
  }),
  NotifyBackgroundComposerShownRequest = proto3.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  NotifyBackgroundComposerShownResponse = proto3.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownResponse", []),
  RenameBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.RenameBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_name",
    kind: "scalar",
    T: 9
  }]),
  RenameBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.RenameBackgroundComposerResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  ProjectAppearance = proto3.makeMessageType("aiserver.v1.ProjectAppearance", () => [{
    no: 1,
    name: "icon",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "color_id",
    kind: "scalar",
    T: 9
  }]),
  ProjectMetadata = proto3.makeMessageType("aiserver.v1.ProjectMetadata", () => [{
    no: 1,
    name: "appearance",
    kind: "message",
    T: ProjectAppearance,
    opt: !0
  }]),
  UpdateProjectAppearanceRequest = proto3.makeMessageType("aiserver.v1.UpdateProjectAppearanceRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "appearance",
    kind: "message",
    T: ProjectAppearance
  }]),
  UpdateProjectAppearanceResponse = proto3.makeMessageType("aiserver.v1.UpdateProjectAppearanceResponse", () => [{
    no: 1,
    name: "project_metadata",
    kind: "message",
    T: ProjectMetadata
  }]),
  StagedProject = proto3.makeMessageType("aiserver.v1.StagedProject", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "appearance",
    kind: "message",
    T: ProjectAppearance
  }, {
    no: 5,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "environment_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "instant_create_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "instant_create_ineligible_reason",
    kind: "enum",
    T: proto3.getEnumType(StagedProject_InstantCreateIneligibleReason)
  }]),
  StagedProject_InstantCreateIneligibleReason = proto3.makeEnum("aiserver.v1.StagedProject.InstantCreateIneligibleReason", [{
    no: 0,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_ENVIRONMENT_NOT_USABLE",
    localName: "ENVIRONMENT_NOT_USABLE"
  }, {
    no: 2,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_NOT_IN_ENVIRONMENT",
    localName: "REPO_NOT_IN_ENVIRONMENT"
  }, {
    no: 3,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_ACCOUNT_CANNOT_START",
    localName: "ACCOUNT_CANNOT_START"
  }, {
    no: 4,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_ACCESS_UNVERIFIED",
    localName: "REPO_ACCESS_UNVERIFIED"
  }, {
    no: 5,
    name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_PROTECTED_SCOPE",
    localName: "REPO_PROTECTED_SCOPE"
  }]),
  LocalChatEvidence = proto3.makeMessageType("aiserver.v1.LocalChatEvidence", () => [{
    no: 1,
    name: "alias",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "last_active_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "local_conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "cloud_lineage_bc_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LocalEvidencePayload = proto3.makeMessageType("aiserver.v1.LocalEvidencePayload", () => [{
    no: 1,
    name: "schema_version",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "consent",
    kind: "enum",
    T: proto3.getEnumType(LocalEvidencePayload_Consent)
  }, {
    no: 3,
    name: "chats",
    kind: "message",
    T: LocalChatEvidence,
    repeated: !0
  }, {
    no: 4,
    name: "eligible_count",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "dropped_not_top_level",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "dropped_project_lineage",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "dropped_cloud_lineage",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "dropped_no_remote",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "dropped_ambiguous_repo",
    kind: "scalar",
    T: 13
  }, {
    no: 10,
    name: "dropped_stale",
    kind: "scalar",
    T: 13
  }, {
    no: 11,
    name: "dropped_untitled",
    kind: "scalar",
    T: 13
  }, {
    no: 12,
    name: "client_filter_version",
    kind: "scalar",
    T: 9
  }]),
  LocalEvidencePayload_Consent = proto3.makeEnum("aiserver.v1.LocalEvidencePayload.Consent", [{
    no: 0,
    name: "CONSENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONSENT_HEADERS_ONLY",
    localName: "HEADERS_ONLY"
  }]),
  SeedStagedProjectsRequest = proto3.makeMessageType("aiserver.v1.SeedStagedProjectsRequest", () => [{
    no: 1,
    name: "local_evidence",
    kind: "message",
    T: LocalEvidencePayload
  }, {
    no: 2,
    name: "allow_existing_projects",
    kind: "scalar",
    T: 8
  }]),
  SeedStagedProjectsResponse = proto3.makeMessageType("aiserver.v1.SeedStagedProjectsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(SeedStagedProjectsResponse_Outcome)
  }, {
    no: 2,
    name: "staged_projects",
    kind: "message",
    T: StagedProject,
    repeated: !0
  }]),
  SeedStagedProjectsResponse_Outcome = proto3.makeEnum("aiserver.v1.SeedStagedProjectsResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_SEEDED",
    localName: "SEEDED"
  }, {
    no: 2,
    name: "OUTCOME_ALREADY_SEEDED",
    localName: "ALREADY_SEEDED"
  }, {
    no: 3,
    name: "OUTCOME_INELIGIBLE_GATE",
    localName: "INELIGIBLE_GATE"
  }, {
    no: 4,
    name: "OUTCOME_INELIGIBLE_PRIVACY",
    localName: "INELIGIBLE_PRIVACY"
  }, {
    no: 5,
    name: "OUTCOME_INELIGIBLE_HAS_PROJECTS",
    localName: "INELIGIBLE_HAS_PROJECTS"
  }, {
    no: 6,
    name: "OUTCOME_INELIGIBLE_NO_EVIDENCE",
    localName: "INELIGIBLE_NO_EVIDENCE"
  }, {
    no: 7,
    name: "OUTCOME_INELIGIBLE_NO_SCM_CONNECTION",
    localName: "INELIGIBLE_NO_SCM_CONNECTION"
  }, {
    no: 8,
    name: "OUTCOME_INELIGIBLE_PLAN",
    localName: "INELIGIBLE_PLAN"
  }]),
  ListStagedProjectsRequest = proto3.makeMessageType("aiserver.v1.ListStagedProjectsRequest", []),
  ListStagedProjectsResponse = proto3.makeMessageType("aiserver.v1.ListStagedProjectsResponse", () => [{
    no: 1,
    name: "staged_projects",
    kind: "message",
    T: StagedProject,
    repeated: !0
  }]),
  DismissStagedProjectRequest = proto3.makeMessageType("aiserver.v1.DismissStagedProjectRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  DismissStagedProjectResponse = proto3.makeMessageType("aiserver.v1.DismissStagedProjectResponse", []),
  PreviewStagedProjectsRequest = proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsRequest", () => [{
    no: 1,
    name: "local_evidence",
    kind: "message",
    T: LocalEvidencePayload
  }]),
  DeleteStagedProjectsRequest = proto3.makeMessageType("aiserver.v1.DeleteStagedProjectsRequest", []),
  DeleteStagedProjectsResponse = proto3.makeMessageType("aiserver.v1.DeleteStagedProjectsResponse", () => [{
    no: 1,
    name: "deleted_staged_projects",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "deleted_seeds",
    kind: "scalar",
    T: 13
  }]),
  PreviewStagedProjectCandidate = proto3.makeMessageType("aiserver.v1.PreviewStagedProjectCandidate", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "icon",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "init_description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_label",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "environment_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "target_key",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "evidence_aliases",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "evidence_count",
    kind: "scalar",
    T: 13
  }]),
  PreviewStagedProjectsDiagnostics = proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsDiagnostics", () => [{
    no: 1,
    name: "prompt_attribution",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "latency_ms",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "evidence_chat_count",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "group_count",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "denied_group_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "selected_chat_count",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "result_text_count",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "rejected_count",
    kind: "scalar",
    T: 13
  }, {
    no: 10,
    name: "result_text_policy",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_ResultTextPolicy)
  }, {
    no: 11,
    name: "guidance_source",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_GuidanceSource)
  }, {
    no: 12,
    name: "has_root_projects",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "already_seeded",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "malformed_shape",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_MalformedShape)
  }, {
    no: 15,
    name: "malformed_has_projects_key",
    kind: "scalar",
    T: 8
  }, {
    no: 16,
    name: "malformed_top_level_key_count",
    kind: "scalar",
    T: 13
  }, {
    no: 17,
    name: "reply_length",
    kind: "scalar",
    T: 13
  }, {
    no: 18,
    name: "reply_sha8",
    kind: "scalar",
    T: 9
  }, {
    no: 19,
    name: "rejected_unknown_group",
    kind: "scalar",
    T: 13
  }, {
    no: 20,
    name: "rejected_bad_field",
    kind: "scalar",
    T: 13
  }, {
    no: 21,
    name: "rejected_too_few_chats",
    kind: "scalar",
    T: 13
  }, {
    no: 22,
    name: "rejected_overlapping_chats",
    kind: "scalar",
    T: 13
  }, {
    no: 23,
    name: "rejected_duplicate_name",
    kind: "scalar",
    T: 13
  }, {
    no: 24,
    name: "local_evidence_policy",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_LocalEvidencePolicy)
  }, {
    no: 25,
    name: "local_payload_rejection",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_LocalPayloadRejection)
  }, {
    no: 26,
    name: "local_chat_count_received",
    kind: "scalar",
    T: 13
  }, {
    no: 27,
    name: "local_chat_count_admitted",
    kind: "scalar",
    T: 13
  }, {
    no: 28,
    name: "local_dropped_cloud_lineage",
    kind: "scalar",
    T: 13
  }, {
    no: 29,
    name: "local_dropped_bad_title",
    kind: "scalar",
    T: 13
  }, {
    no: 30,
    name: "local_dropped_unsafe_text",
    kind: "scalar",
    T: 13
  }, {
    no: 31,
    name: "local_dropped_bad_repo",
    kind: "scalar",
    T: 13
  }, {
    no: 32,
    name: "local_dropped_stale",
    kind: "scalar",
    T: 13
  }, {
    no: 33,
    name: "local_dropped_duplicate",
    kind: "scalar",
    T: 13
  }, {
    no: 34,
    name: "local_dropped_moved_to_cloud",
    kind: "scalar",
    T: 13
  }, {
    no: 35,
    name: "local_dropped_not_owned",
    kind: "scalar",
    T: 13
  }, {
    no: 36,
    name: "local_selected_chat_count",
    kind: "scalar",
    T: 13
  }, {
    no: 37,
    name: "mixed_group_count",
    kind: "scalar",
    T: 13
  }, {
    no: 38,
    name: "local_only_group_count",
    kind: "scalar",
    T: 13
  }, {
    no: 39,
    name: "no_evidence_reason",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsDiagnostics_NoEvidenceReason)
  }, {
    no: 40,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }]),
  PreviewStagedProjectsDiagnostics_ResultTextPolicy = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.ResultTextPolicy", [{
    no: 0,
    name: "RESULT_TEXT_POLICY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESULT_TEXT_POLICY_TRAINING_ALLOWED",
    localName: "TRAINING_ALLOWED"
  }, {
    no: 2,
    name: "RESULT_TEXT_POLICY_HEADER_ONLY",
    localName: "HEADER_ONLY"
  }]),
  PreviewStagedProjectsDiagnostics_GuidanceSource = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.GuidanceSource", [{
    no: 0,
    name: "GUIDANCE_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GUIDANCE_SOURCE_DEFAULT",
    localName: "DEFAULT"
  }, {
    no: 2,
    name: "GUIDANCE_SOURCE_CONFIG",
    localName: "CONFIG"
  }, {
    no: 3,
    name: "GUIDANCE_SOURCE_MIXED",
    localName: "MIXED"
  }]),
  PreviewStagedProjectsDiagnostics_MalformedShape = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.MalformedShape", [{
    no: 0,
    name: "MALFORMED_SHAPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MALFORMED_SHAPE_NO_OBJECT",
    localName: "NO_OBJECT"
  }, {
    no: 2,
    name: "MALFORMED_SHAPE_UNTERMINATED_OBJECT",
    localName: "UNTERMINATED_OBJECT"
  }, {
    no: 3,
    name: "MALFORMED_SHAPE_INVALID_JSON",
    localName: "INVALID_JSON"
  }, {
    no: 4,
    name: "MALFORMED_SHAPE_NO_PROJECTS_ARRAY",
    localName: "NO_PROJECTS_ARRAY"
  }]),
  PreviewStagedProjectsDiagnostics_LocalEvidencePolicy = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [{
    no: 0,
    name: "LOCAL_EVIDENCE_POLICY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_EVIDENCE_POLICY_DISALLOWED",
    localName: "DISALLOWED"
  }, {
    no: 2,
    name: "LOCAL_EVIDENCE_POLICY_HEADERS",
    localName: "HEADERS"
  }]),
  PreviewStagedProjectsDiagnostics_LocalPayloadRejection = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [{
    no: 0,
    name: "LOCAL_PAYLOAD_REJECTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_PAYLOAD_REJECTION_POLICY",
    localName: "POLICY"
  }, {
    no: 2,
    name: "LOCAL_PAYLOAD_REJECTION_UNKNOWN_SCHEMA",
    localName: "UNKNOWN_SCHEMA"
  }, {
    no: 3,
    name: "LOCAL_PAYLOAD_REJECTION_TOO_MANY_CHATS",
    localName: "TOO_MANY_CHATS"
  }, {
    no: 4,
    name: "LOCAL_PAYLOAD_REJECTION_PAYLOAD_TOO_LARGE",
    localName: "PAYLOAD_TOO_LARGE"
  }, {
    no: 5,
    name: "LOCAL_PAYLOAD_REJECTION_DEDUPE_UNAVAILABLE",
    localName: "DEDUPE_UNAVAILABLE"
  }]),
  PreviewStagedProjectsDiagnostics_NoEvidenceReason = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.NoEvidenceReason", [{
    no: 0,
    name: "NO_EVIDENCE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "NO_EVIDENCE_REASON_TOO_FEW_CHATS",
    localName: "TOO_FEW_CHATS"
  }, {
    no: 2,
    name: "NO_EVIDENCE_REASON_NO_REPO_GROUP",
    localName: "NO_REPO_GROUP"
  }, {
    no: 3,
    name: "NO_EVIDENCE_REASON_ALL_GROUPS_DENIED",
    localName: "ALL_GROUPS_DENIED"
  }]),
  PreviewStagedProjectsResponse = proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(PreviewStagedProjectsResponse_Outcome)
  }, {
    no: 2,
    name: "candidates",
    kind: "message",
    T: PreviewStagedProjectCandidate,
    repeated: !0
  }, {
    no: 3,
    name: "diagnostics",
    kind: "message",
    T: PreviewStagedProjectsDiagnostics
  }]),
  PreviewStagedProjectsResponse_Outcome = proto3.makeEnum("aiserver.v1.PreviewStagedProjectsResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_GENERATED",
    localName: "GENERATED"
  }, {
    no: 2,
    name: "OUTCOME_NO_EVIDENCE",
    localName: "NO_EVIDENCE"
  }, {
    no: 3,
    name: "OUTCOME_MALFORMED",
    localName: "MALFORMED"
  }, {
    no: 4,
    name: "OUTCOME_INELIGIBLE_GATE",
    localName: "INELIGIBLE_GATE"
  }, {
    no: 5,
    name: "OUTCOME_INELIGIBLE_PRIVACY",
    localName: "INELIGIBLE_PRIVACY"
  }]),
  PublishBackgroundComposerTempRepoRequest = proto3.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(PublishBackgroundComposerTempRepoRequest_Visibility)
  }]),
  PublishBackgroundComposerTempRepoRequest_Visibility = proto3.makeEnum("aiserver.v1.PublishBackgroundComposerTempRepoRequest.Visibility", [{
    no: 0,
    name: "VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }, {
    no: 2,
    name: "VISIBILITY_INTERNAL",
    localName: "INTERNAL"
  }]),
  PublishBackgroundComposerTempRepoResponse = proto3.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoResponse", () => [{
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
    name: "canonical_repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "published",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(PublishBackgroundComposerTempRepoRequest_Visibility)
  }]),
  ReparentBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.ReparentBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parent_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parent_agent_type",
    kind: "enum",
    T: proto3.getEnumType(CloudSubagentParentAgentType)
  }, {
    no: 4,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }]),
  ReparentBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.ReparentBackgroundComposerResponse", []),
  SetWorkerManagerRequest = proto3.makeMessageType("aiserver.v1.SetWorkerManagerRequest", () => [{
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
  }]),
  SetWorkerManagerResponse = proto3.makeMessageType("aiserver.v1.SetWorkerManagerResponse", []),
  CreateProjectWorkerRequest = proto3.makeMessageType("aiserver.v1.CreateProjectWorkerRequest", () => [{
    no: 1,
    name: "manager_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "creation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_request",
    kind: "message",
    T: StartBackgroundComposerFromSnapshotRequest
  }]),
  CreateProjectWorkerResponse = proto3.makeMessageType("aiserver.v1.CreateProjectWorkerResponse", () => [{
    no: 1,
    name: "composer",
    kind: "message",
    T: BackgroundComposer
  }, {
    no: 2,
    name: "was_swapped_to_default",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "initial_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JoinProjectRequest = proto3.makeMessageType("aiserver.v1.JoinProjectRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "first_message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kickoff",
    kind: "scalar",
    T: 8
  }]),
  JoinProjectResponse = proto3.makeMessageType("aiserver.v1.JoinProjectResponse", () => [{
    no: 1,
    name: "session_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  ListProjectSessionsRequest = proto3.makeMessageType("aiserver.v1.ListProjectSessionsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  ProjectSessionInfo = proto3.makeMessageType("aiserver.v1.ProjectSessionInfo", () => [{
    no: 1,
    name: "session_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_root",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_caller",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ProjectInviteeInfo = proto3.makeMessageType("aiserver.v1.ProjectInviteeInfo", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListProjectSessionsResponse = proto3.makeMessageType("aiserver.v1.ListProjectSessionsResponse", () => [{
    no: 1,
    name: "project_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sessions",
    kind: "message",
    T: ProjectSessionInfo,
    repeated: !0
  }, {
    no: 3,
    name: "joinable",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "not_joinable_reason",
    kind: "enum",
    T: proto3.getEnumType(ProjectNotJoinableReason),
    opt: !0
  }, {
    no: 5,
    name: "invitees",
    kind: "message",
    T: ProjectInviteeInfo,
    repeated: !0
  }]),
  InviteToProjectRequest = proto3.makeMessageType("aiserver.v1.InviteToProjectRequest", () => [{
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
  InviteToProjectResponse = proto3.makeMessageType("aiserver.v1.InviteToProjectResponse", () => [{
    no: 1,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  ListMyProjectInvitesRequest = proto3.makeMessageType("aiserver.v1.ListMyProjectInvitesRequest", []),
  MyProjectInvite = proto3.makeMessageType("aiserver.v1.MyProjectInvite", () => [{
    no: 1,
    name: "project_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_metadata",
    kind: "message",
    T: ProjectMetadata,
    opt: !0
  }, {
    no: 4,
    name: "invited_by_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ListMyProjectInvitesResponse = proto3.makeMessageType("aiserver.v1.ListMyProjectInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: MyProjectInvite,
    repeated: !0
  }]),
  DeclineProjectInviteRequest = proto3.makeMessageType("aiserver.v1.DeclineProjectInviteRequest", () => [{
    no: 1,
    name: "project_bc_id",
    kind: "scalar",
    T: 9
  }]),
  DeclineProjectInviteResponse = proto3.makeMessageType("aiserver.v1.DeclineProjectInviteResponse", []),
  RemoveFromProjectRequest = proto3.makeMessageType("aiserver.v1.RemoveFromProjectRequest", () => [{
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
  RemoveFromProjectResponse = proto3.makeMessageType("aiserver.v1.RemoveFromProjectResponse", () => [{
    no: 1,
    name: "removed",
    kind: "scalar",
    T: 8
  }]),
  GetProjectTrackedTasksRequest = proto3.makeMessageType("aiserver.v1.GetProjectTrackedTasksRequest", () => [{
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
  GetProjectTrackedTasksResponse = proto3.makeMessageType("aiserver.v1.GetProjectTrackedTasksResponse", () => [{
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
  }]),
  ProjectTrackedTasks = proto3.makeMessageType("aiserver.v1.ProjectTrackedTasks", () => [{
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
    T: TrackedTaskStatus,
    repeated: !0
  }, {
    no: 5,
    name: "members",
    kind: "message",
    T: TrackedTaskMember,
    repeated: !0
  }, {
    no: 6,
    name: "tasks",
    kind: "message",
    T: TrackedTask,
    repeated: !0
  }])