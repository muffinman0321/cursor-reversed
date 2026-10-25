qM = $e.makeEnum("aiserver.v1.AdminActiveBackgroundComposerExecutionEnvironment", [{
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
    YM = $e.makeEnum("aiserver.v1.PendingPrivateWorkerRequestEventType", [{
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
    JM = $e.makeEnum("aiserver.v1.PrivateWorkerPoolScope", [{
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
    KM = $e.makeEnum("aiserver.v1.PrivateWorkerStatusFilter", [{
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
    WM = $e.makeEnum("aiserver.v1.WriteCanvasFailReason", [{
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
    jM = $e.makeEnum("aiserver.v1.ReadCanvasFailReason", [{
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
    HM = $e.makeEnum("aiserver.v1.PromptUploadCompletionStatus", [{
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
    XM = $e.makeEnum("aiserver.v1.KeyringScope", [{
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
    $M = $e.makeEnum("aiserver.v1.KeyringListMode", [{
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
    QM = $e.makeEnum("aiserver.v1.KeyringPrincipalType", [{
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
    zM = $e.makeEnum("aiserver.v1.KeyringAccessLevel", [{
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
    ZM = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentRequest", () => [{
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
    eP = $e.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentResponse", () => [{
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
    aP = $e.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsRequest", () => [{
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
    nP = $e.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse", () => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: Oo
    }, {
      no: 2,
      name: "submodule_diffs",
      kind: "message",
      T: oP,
      repeated: !0
    }]),
    oP = $e.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse.SubmoduleDiff", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: Oo
    }, {
      no: 3,
      name: "errored",
      kind: "scalar",
      T: 8
    }], {
      localName: "GetOptimizedDiffDetailsResponse_SubmoduleDiff"
    }),
    sP = $e.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    tP = $e.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownResponse", []),
    rP = $e.makeMessageType("aiserver.v1.RenameBackgroundComposerRequest", () => [{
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
    iP = $e.makeMessageType("aiserver.v1.RenameBackgroundComposerResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    mP = $e.makeMessageType("aiserver.v1.ProjectAppearance", () => [{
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
    lP = $e.makeMessageType("aiserver.v1.ProjectMetadata", () => [{
      no: 1,
      name: "appearance",
      kind: "message",
      T: mP,
      opt: !0
    }]),
    dP = $e.makeMessageType("aiserver.v1.UpdateProjectAppearanceRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "appearance",
      kind: "message",
      T: mP
    }]),
    cP = $e.makeMessageType("aiserver.v1.UpdateProjectAppearanceResponse", () => [{
      no: 1,
      name: "project_metadata",
      kind: "message",
      T: lP
    }]),
    TP = $e.makeMessageType("aiserver.v1.StagedProject", () => [{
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
      T: mP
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
      T: $e.getEnumType(_P)
    }]),
    _P = $e.makeEnum("aiserver.v1.StagedProject.InstantCreateIneligibleReason", [{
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
    pP = $e.makeMessageType("aiserver.v1.LocalChatEvidence", () => [{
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
    kP = $e.makeMessageType("aiserver.v1.LocalEvidencePayload", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 13
    }, {
      no: 2,
      name: "consent",
      kind: "enum",
      T: $e.getEnumType(uP)
    }, {
      no: 3,
      name: "chats",
      kind: "message",
      T: pP,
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
    uP = $e.makeEnum("aiserver.v1.LocalEvidencePayload.Consent", [{
      no: 0,
      name: "CONSENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CONSENT_HEADERS_ONLY",
      localName: "HEADERS_ONLY"
    }]),
    gP = $e.makeMessageType("aiserver.v1.SeedStagedProjectsRequest", () => [{
      no: 1,
      name: "local_evidence",
      kind: "message",
      T: kP
    }, {
      no: 2,
      name: "allow_existing_projects",
      kind: "scalar",
      T: 8
    }]),
    EP = $e.makeMessageType("aiserver.v1.SeedStagedProjectsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(vP)
    }, {
      no: 2,
      name: "staged_projects",
      kind: "message",
      T: TP,
      repeated: !0
    }]),
    vP = $e.makeEnum("aiserver.v1.SeedStagedProjectsResponse.Outcome", [{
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
    NP = $e.makeMessageType("aiserver.v1.ListStagedProjectsRequest", []),
    fP = $e.makeMessageType("aiserver.v1.ListStagedProjectsResponse", () => [{
      no: 1,
      name: "staged_projects",
      kind: "message",
      T: TP,
      repeated: !0
    }]),
    yP = $e.makeMessageType("aiserver.v1.DismissStagedProjectRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    SP = $e.makeMessageType("aiserver.v1.DismissStagedProjectResponse", []),
    RP = $e.makeMessageType("aiserver.v1.PreviewStagedProjectsRequest", () => [{
      no: 1,
      name: "local_evidence",
      kind: "message",
      T: kP
    }]),
    IP = $e.makeMessageType("aiserver.v1.DeleteStagedProjectsRequest", []),
    OP = $e.makeMessageType("aiserver.v1.DeleteStagedProjectsResponse", () => [{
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
    AP = $e.makeMessageType("aiserver.v1.PreviewStagedProjectCandidate", () => [{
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
    CP = $e.makeMessageType("aiserver.v1.PreviewStagedProjectsDiagnostics", () => [{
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
      T: $e.getEnumType(hP)
    }, {
      no: 11,
      name: "guidance_source",
      kind: "enum",
      T: $e.getEnumType(MP)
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
      T: $e.getEnumType(PP)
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
      T: $e.getEnumType(DP)
    }, {
      no: 25,
      name: "local_payload_rejection",
      kind: "enum",
      T: $e.getEnumType(bP)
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
      T: $e.getEnumType(UP)
    }, {
      no: 40,
      name: "privacy_mode",
      kind: "enum",
      T: $e.getEnumType(fs)
    }]),
    hP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.ResultTextPolicy", [{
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
    MP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.GuidanceSource", [{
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
    PP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.MalformedShape", [{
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
    DP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [{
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
    bP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [{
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
    UP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.NoEvidenceReason", [{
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
    LP = $e.makeMessageType("aiserver.v1.PreviewStagedProjectsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(FP)
    }, {
      no: 2,
      name: "candidates",
      kind: "message",
      T: AP,
      repeated: !0
    }, {
      no: 3,
      name: "diagnostics",
      kind: "message",
      T: CP
    }]),
    FP = $e.makeEnum("aiserver.v1.PreviewStagedProjectsResponse.Outcome", [{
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
    wP = $e.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoRequest", () => [{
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
      T: $e.getEnumType(BP)
    }]),
    BP = $e.makeEnum("aiserver.v1.PublishBackgroundComposerTempRepoRequest.Visibility", [{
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
    GP = $e.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoResponse", () => [{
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
      T: $e.getEnumType(BP)
    }]),
    xP = $e.makeMessageType("aiserver.v1.ReparentBackgroundComposerRequest", () => [{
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
      T: $e.getEnumType(aM)
    }, {
      no: 4,
      name: "subagent_type",
      kind: "scalar",
      T: 9
    }]),
    VP = $e.makeMessageType("aiserver.v1.ReparentBackgroundComposerResponse", []),
    qP = $e.makeMessageType("aiserver.v1.SetWorkerManagerRequest", () => [{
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
    }]),
    YP = $e.makeMessageType("aiserver.v1.SetWorkerManagerResponse", []),
    JP = $e.makeMessageType("aiserver.v1.CreateProjectWorkerRequest", () => [{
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
      T: sL
    }]),
    KP = $e.makeMessageType("aiserver.v1.CreateProjectWorkerResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: NU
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
    WP = $e.makeMessageType("aiserver.v1.JoinProjectRequest", () => [{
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
    jP = $e.makeMessageType("aiserver.v1.JoinProjectResponse", () => [{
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
    HP = $e.makeMessageType("aiserver.v1.ListProjectSessionsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    XP = $e.makeMessageType("aiserver.v1.ProjectSessionInfo", () => [{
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
    $P = $e.makeMessageType("aiserver.v1.ProjectInviteeInfo", () => [{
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
    QP = $e.makeMessageType("aiserver.v1.ListProjectSessionsResponse", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "sessions",
      kind: "message",
      T: XP,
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
      T: $e.getEnumType(Gh),
      opt: !0
    }, {
      no: 5,
      name: "invitees",
      kind: "message",
      T: $P,
      repeated: !0
    }]),
    zP = $e.makeMessageType("aiserver.v1.InviteToProjectRequest", () => [{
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
    ZP = $e.makeMessageType("aiserver.v1.InviteToProjectResponse", () => [{
      no: 1,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    eD = $e.makeMessageType("aiserver.v1.ListMyProjectInvitesRequest", []),
    aD = $e.makeMessageType("aiserver.v1.MyProjectInvite", () => [{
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
      T: lP,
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
    nD = $e.makeMessageType("aiserver.v1.ListMyProjectInvitesResponse", () => [{
      no: 1,
      name: "invites",
      kind: "message",
      T: aD,
      repeated: !0
    }]),
    oD = $e.makeMessageType("aiserver.v1.DeclineProjectInviteRequest", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9
    }]),
    sD = $e.makeMessageType("aiserver.v1.DeclineProjectInviteResponse", []),
    tD = $e.makeMessageType("aiserver.v1.RemoveFromProjectRequest", () => [{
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
    rD = $e.makeMessageType("aiserver.v1.RemoveFromProjectResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8
    }]),
    iD = $e.makeMessageType("aiserver.v1.GetProjectTrackedTasksRequest", () => [{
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
    mD = $e.makeMessageType("aiserver.v1.GetProjectTrackedTasksResponse", () => [{
      no: 1,
      name: "snapshot",
      kind: "message",
      T: lD,
      oneof: "result"
    }, {
      no: 2,
      name: "not_available",
      kind: "message",
      T: dD,
      oneof: "result"
    }]),
    lD = $e.makeMessageType("aiserver.v1.ProjectTrackedTasks", () => [{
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
      T: gD,
      repeated: !0
    }, {
      no: 5,
      name: "members",
      kind: "message",
      T: ED,
      repeated: !0
    }, {
      no: 6,
      name: "tasks",
      kind: "message",
      T: TD,
      repeated: !0
    }]),
    dD = $e.makeMessageType("aiserver.v1.TrackedTasksNotAvailable", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(cD)
    }]),
    cD = $e.makeEnum("aiserver.v1.TrackedTasksNotAvailable.Reason", [{
      no: 0,
      name: "REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REASON_NOT_ENABLED",
      localName: "NOT_ENABLED"
    }]),
    TD = $e.makeMessageType("aiserver.v1.TrackedTask", () => [{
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
      T: _D,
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
    _D = $e.makeMessageType("aiserver.v1.TrackedTaskLink", () => [{
      no: 1,
      name: "agent_bc_id",
      kind: "scalar",
      T: 9,
      oneof: "target"
    }, {
      no: 2,
      name: "pr",
      kind: "message",
      T: pD,
      oneof: "target"
    }, {
      no: 3,
      name: "document",
      kind: "message",
      T: kD,
      oneof: "target"
    }, {
      no: 4,
      name: "url",
      kind: "message",
      T: uD,
      oneof: "target"
    }]),
    pD = $e.makeMessageType("aiserver.v1.TrackedTaskPrLink", () => [{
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
    kD = $e.makeMessageType("aiserver.v1.TrackedTaskDocumentLink", () => [{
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
    uD = $e.makeMessageType("aiserver.v1.TrackedTaskUrlLink", () => [{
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
    gD = $e.makeMessageType("aiserver.v1.TrackedTaskStatus", () => [{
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
    ED = $e.makeMessageType("aiserver.v1.TrackedTaskMember", () => [{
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
    vD = $e.makeMessageType("aiserver.v1.MutateProjectTrackedTasksRequest", () => [{
      no: 1,
      name: "project_bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "edits",
      kind: "message",
      T: ND,
      repeated: !0
    }]),
    ND = $e.makeMessageType("aiserver.v1.TrackedTaskEdit", () => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "status_id",
      kind: "scalar",
      T: 9
    }])