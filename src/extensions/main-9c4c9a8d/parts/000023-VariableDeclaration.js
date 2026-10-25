const EnvironmentBuildRowSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnvironmentBuildRowSource", [{
      no: 0,
      name: "ENVIRONMENT_BUILD_ROW_SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ENVIRONMENT_BUILD_ROW_SOURCE_SYSTEM",
      localName: "SYSTEM"
    }, {
      no: 2,
      name: "ENVIRONMENT_BUILD_ROW_SOURCE_WEBSITE",
      localName: "WEBSITE"
    }, {
      no: 3,
      name: "ENVIRONMENT_BUILD_ROW_SOURCE_API",
      localName: "API"
    }, {
      no: 4,
      name: "ENVIRONMENT_BUILD_ROW_SOURCE_AGENT",
      localName: "AGENT"
    }]);

    /**
     * @generated from enum aiserver.v1.EnvironmentBuildRowFailureType
     */
    const EnvironmentBuildRowFailureType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnvironmentBuildRowFailureType", [{
      no: 0,
      name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_INSTALL_FAILED",
      localName: "INSTALL_FAILED"
    }, {
      no: 2,
      name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_TERMINAL_FAILURE",
      localName: "TERMINAL_FAILURE"
    }]);

    /**
     * Retention state of a build's snapshot. Superseded builds have their snapshot
     * TTL shortened to a short grace window once a newer build is promoted.
     *
     * @generated from enum aiserver.v1.EnvironmentBuildSnapshotReapState
     */
    const EnvironmentBuildSnapshotReapState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnvironmentBuildSnapshotReapState", [{
      no: 0,
      name: "ENVIRONMENT_BUILD_SNAPSHOT_REAP_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ENVIRONMENT_BUILD_SNAPSHOT_REAP_STATE_ACTIVE",
      localName: "ACTIVE"
    }, {
      no: 2,
      name: "ENVIRONMENT_BUILD_SNAPSHOT_REAP_STATE_REAP_REQUESTED",
      localName: "REAP_REQUESTED"
    }, {
      no: 3,
      name: "ENVIRONMENT_BUILD_SNAPSHOT_REAP_STATE_DELETED",
      localName: "DELETED"
    }]);

    /**
     * @generated from enum aiserver.v1.MultiRepoEnvironmentReusePolicy
     */
    const MultiRepoEnvironmentReusePolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MultiRepoEnvironmentReusePolicy", [{
      no: 0,
      name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_SAME_SCOPE_ONLY",
      localName: "SAME_SCOPE_ONLY"
    }, {
      no: 2,
      name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_ALLOW_TEAM_NAMED_FOR_PERSONAL",
      localName: "ALLOW_TEAM_NAMED_FOR_PERSONAL"
    }]);

    /**
     * Source family for an EnvironmentVersion. Mirrors the database
     * EnvironmentVersionSourceKind enum but is exposed to clients via this
     * proto-level enum.
     *
     * @generated from enum aiserver.v1.EnvironmentVersionSourceKind
     */
    const EnvironmentVersionSourceKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnvironmentVersionSourceKind", [{
      no: 0,
      name: "ENVIRONMENT_VERSION_SOURCE_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ENVIRONMENT_VERSION_SOURCE_KIND_REPO_FILE",
      localName: "REPO_FILE"
    }, {
      no: 2,
      name: "ENVIRONMENT_VERSION_SOURCE_KIND_DATABASE_USER",
      localName: "DATABASE_USER"
    }, {
      no: 3,
      name: "ENVIRONMENT_VERSION_SOURCE_KIND_DATABASE_TEAM",
      localName: "DATABASE_TEAM"
    }, {
      no: 4,
      name: "ENVIRONMENT_VERSION_SOURCE_KIND_REQUEST_OVERRIDE",
      localName: "REQUEST_OVERRIDE"
    }]);

    /**
     * Mirrors the database EnvironmentUpdateEventKind enum.
     *
     * @generated from enum aiserver.v1.EnvironmentUpdateEventKind
     */
    const EnvironmentUpdateEventKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnvironmentUpdateEventKind", [{
      no: 0,
      name: "ENVIRONMENT_UPDATE_EVENT_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ENVIRONMENT_UPDATE_EVENT_KIND_CREATED",
      localName: "CREATED"
    }, {
      no: 2,
      name: "ENVIRONMENT_UPDATE_EVENT_KIND_UPDATED",
      localName: "UPDATED"
    }, {
      no: 3,
      name: "ENVIRONMENT_UPDATE_EVENT_KIND_DELETED",
      localName: "DELETED"
    }, {
      no: 4,
      name: "ENVIRONMENT_UPDATE_EVENT_KIND_FORWARD_FILLED",
      localName: "FORWARD_FILLED"
    }]);

    /**
     * Enum for auto create PR setting
     *
     * @generated from enum aiserver.v1.AutoCreatePrSetting
     */
    const AutoCreatePrSetting = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AutoCreatePrSetting", [{
      no: 0,
      name: "AUTO_CREATE_PR_SETTING_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "AUTO_CREATE_PR_SETTING_ALWAYS",
      localName: "ALWAYS"
    }, {
      no: 2,
      name: "AUTO_CREATE_PR_SETTING_SINGLE",
      localName: "SINGLE"
    }, {
      no: 3,
      name: "AUTO_CREATE_PR_SETTING_NEVER",
      localName: "NEVER"
    }]);

    /**
     * @generated from enum aiserver.v1.BackgroundComposerQuickActionExecutionMode
     */
    const BackgroundComposerQuickActionExecutionMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerQuickActionExecutionMode", [{
      no: 0,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_SUBAGENT",
      localName: "SUBAGENT"
    }, {
      no: 2,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_PARENT_AGENT",
      localName: "PARENT_AGENT"
    }]);

    /**
     * @generated from enum aiserver.v1.BackgroundComposerQuickActionSubagentTemplateScope
     */
    const BackgroundComposerQuickActionSubagentTemplateScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerQuickActionSubagentTemplateScope", [{
      no: 0,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_BUILTIN",
      localName: "BUILTIN"
    }, {
      no: 2,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_USER",
      localName: "USER"
    }, {
      no: 3,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_TEAM",
      localName: "TEAM"
    }]);

    /**
     * @generated from enum aiserver.v1.BackgroundComposerQuickActionSubagentTemplateOperation
     */
    const BackgroundComposerQuickActionSubagentTemplateOperation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerQuickActionSubagentTemplateOperation", [{
      no: 0,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_CREATE",
      localName: "CREATE"
    }, {
      no: 2,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_UPDATE",
      localName: "UPDATE"
    }, {
      no: 3,
      name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_DELETE",
      localName: "DELETE"
    }]);

    /**
     * From Github docs: https://docs.github.com/en/graphql/reference/enums#deploymentstate
     *
     * @generated from enum aiserver.v1.PRDeploymentState
     */
    const PRDeploymentState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PRDeploymentState", [{
      no: 0,
      name: "PR_DEPLOYMENT_STATE_UNSPECIFIED"
    }, {
      no: 1,
      name: "PR_DEPLOYMENT_STATE_UNKNOWN"
    }, {
      no: 2,
      name: "PR_DEPLOYMENT_STATE_PENDING"
    }, {
      no: 3,
      name: "PR_DEPLOYMENT_STATE_QUEUED"
    }, {
      no: 4,
      name: "PR_DEPLOYMENT_STATE_IN_PROGRESS"
    }, {
      no: 5,
      name: "PR_DEPLOYMENT_STATE_SUCCESS"
    }, {
      no: 6,
      name: "PR_DEPLOYMENT_STATE_FAILURE"
    }, {
      no: 7,
      name: "PR_DEPLOYMENT_STATE_ERROR"
    }, {
      no: 8,
      name: "PR_DEPLOYMENT_STATE_INACTIVE"
    }, {
      no: 9,
      name: "PR_DEPLOYMENT_STATE_WAITING"
    }, {
      no: 10,
      name: "PR_DEPLOYMENT_STATE_ACTIVE"
    }, {
      no: 11,
      name: "PR_DEPLOYMENT_STATE_ABANDONED"
    }, {
      no: 12,
      name: "PR_DEPLOYMENT_STATE_DESTROYED"
    }, {
      no: 13,
      name: "PR_DEPLOYMENT_STATE_BLOCKED"
    }, {
      no: 14,
      name: "PR_DEPLOYMENT_STATE_CANCELED"
    }]);

    /**
     * From Github docs: https://docs.github.com/en/graphql/reference/enums#deploymentstatusstate
     *
     * @generated from enum aiserver.v1.PRDeploymentStatusState
     */
    const PRDeploymentStatusState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PRDeploymentStatusState", [{
      no: 0,
      name: "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED"
    }, {
      no: 1,
      name: "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN"
    }, {
      no: 2,
      name: "PR_DEPLOYMENT_STATUS_STATE_PENDING"
    }, {
      no: 3,
      name: "PR_DEPLOYMENT_STATUS_STATE_QUEUED"
    }, {
      no: 4,
      name: "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS"
    }, {
      no: 5,
      name: "PR_DEPLOYMENT_STATUS_STATE_SUCCESS"
    }, {
      no: 6,
      name: "PR_DEPLOYMENT_STATUS_STATE_FAILURE"
    }, {
      no: 7,
      name: "PR_DEPLOYMENT_STATUS_STATE_ERROR"
    }, {
      no: 8,
      name: "PR_DEPLOYMENT_STATUS_STATE_INACTIVE"
    }, {
      no: 9,
      name: "PR_DEPLOYMENT_STATUS_STATE_WAITING"
    }, {
      no: 10,
      name: "PR_DEPLOYMENT_STATUS_STATE_BLOCKED"
    }, {
      no: 11,
      name: "PR_DEPLOYMENT_STATUS_STATE_CANCELED"
    }]);

    /**
     * Enum specifying the platform that the push token belongs to
     *
     * @generated from enum aiserver.v1.PushPlatform
     */
    const PushPlatform = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PushPlatform", [{
      no: 0,
      name: "PUSH_PLATFORM_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PUSH_PLATFORM_IOS",
      localName: "IOS"
    }, {
      no: 2,
      name: "PUSH_PLATFORM_ANDROID",
      localName: "ANDROID"
    }, {
      no: 3,
      name: "PUSH_PLATFORM_WEB",
      localName: "WEB"
    }]);

    /**
     * @generated from enum aiserver.v1.OriginAgentApprovalResolution
     */
    const OriginAgentApprovalResolution = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.OriginAgentApprovalResolution", [{
      no: 0,
      name: "ORIGIN_AGENT_APPROVAL_RESOLUTION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ORIGIN_AGENT_APPROVAL_RESOLUTION_APPROVED",
      localName: "APPROVED"
    }, {
      no: 2,
      name: "ORIGIN_AGENT_APPROVAL_RESOLUTION_DENIED",
      localName: "DENIED"
    }]);

    /**
     * Why VerifyBackgroundComposerAccess denied access. Unspecified when granted.
     *
     * @generated from enum aiserver.v1.BackgroundComposerAccessDenialReason
     */
    const BackgroundComposerAccessDenialReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerAccessDenialReason", [{
      no: 0,
      name: "BACKGROUND_COMPOSER_ACCESS_DENIAL_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BACKGROUND_COMPOSER_ACCESS_DENIAL_REASON_OTHER_OWNER",
      localName: "OTHER_OWNER"
    }, {
      no: 2,
      name: "BACKGROUND_COMPOSER_ACCESS_DENIAL_REASON_TEAM_POLICY",
      localName: "TEAM_POLICY"
    }]);

    /**
     * Enum for specifying how to start a background composer message
     *
     * @generated from enum aiserver.v1.StartingMessageType
     */
    const StartingMessageType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StartingMessageType", [{
      no: 0,
      name: "STARTING_MESSAGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STARTING_MESSAGE_TYPE_USER_MESSAGE",
      localName: "USER_MESSAGE"
    }, {
      no: 2,
      name: "STARTING_MESSAGE_TYPE_PLAN_START",
      localName: "PLAN_START"
    }, {
      no: 3,
      name: "STARTING_MESSAGE_TYPE_PLAN_EXECUTE",
      localName: "PLAN_EXECUTE"
    }]);

    /**
     * How a CarriedRequestContext blob was produced.
     *
     * @generated from enum aiserver.v1.CarriedRequestContextSource
     */
    const CarriedRequestContextSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CarriedRequestContextSource", [{
      no: 0,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_TURN_PERSIST",
      localName: "TURN_PERSIST"
    }, {
      no: 2,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_POST_JOIN_RECOMPUTE",
      localName: "POST_JOIN_RECOMPUTE"
    }, {
      no: 3,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_POST_TURN_RECOMPUTE",
      localName: "POST_TURN_RECOMPUTE"
    }, {
      no: 4,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_STEP0_LIVE",
      localName: "STEP0_LIVE"
    }, {
      no: 5,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_STEP0_BAKE_OVERLAY",
      localName: "STEP0_BAKE_OVERLAY"
    }, {
      no: 6,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_TURN_DONE_RECOMPUTE",
      localName: "TURN_DONE_RECOMPUTE"
    }, {
      no: 7,
      name: "CARRIED_REQUEST_CONTEXT_SOURCE_STEP0_CARRIED_STALE_MCP",
      localName: "STEP0_CARRIED_STALE_MCP"
    }]);

    /**
     * @generated from enum aiserver.v1.NextTurnSystemReminderKind
     */
    const NextTurnSystemReminderKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.NextTurnSystemReminderKind", [{
      no: 0,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_PR_TITLE_EDITED",
      localName: "PR_TITLE_EDITED"
    }, {
      no: 2,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_PR_DESCRIPTION_EDITED",
      localName: "PR_DESCRIPTION_EDITED"
    }, {
      no: 4,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_CARRIED_CONTEXT_CORRECTION",
      localName: "CARRIED_CONTEXT_CORRECTION"
    }, {
      no: 5,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_REPARENTED",
      localName: "REPARENTED"
    }, {
      no: 6,
      name: "NEXT_TURN_SYSTEM_REMINDER_KIND_PROJECT_UPDATE",
      localName: "PROJECT_UPDATE"
    }]);

    /**
     * How a queued follow-up relates to the agent's open questions. Declared by
     * the producer; admission and pop read it instead of inferring intent.
     *
     * @generated from enum aiserver.v1.OpenQuestionPolicy
     */
    const OpenQuestionPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.OpenQuestionPolicy", [{
      no: 0,
      name: "OPEN_QUESTION_POLICY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OPEN_QUESTION_POLICY_HUMAN_MESSAGE",
      localName: "HUMAN_MESSAGE"
    }, {
      no: 2,
      name: "OPEN_QUESTION_POLICY_HOLD",
      localName: "HOLD"
    }, {
      no: 3,
      name: "OPEN_QUESTION_POLICY_INTERACTION_ANSWER",
      localName: "INTERACTION_ANSWER"
    }]);

    /**
     * @generated from enum aiserver.v1.OpenInteractionKind
     */
    const OpenInteractionKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.OpenInteractionKind", [{
      no: 0,
      name: "OPEN_INTERACTION_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OPEN_INTERACTION_KIND_ASK_QUESTION",
      localName: "ASK_QUESTION"
    }, {
      no: 2,
      name: "OPEN_INTERACTION_KIND_REQUEST_ACCESS",
      localName: "REQUEST_ACCESS"
    }, {
      no: 3,
      name: "OPEN_INTERACTION_KIND_MCP_AUTH",
      localName: "MCP_AUTH"
    }, {
      no: 4,
      name: "OPEN_INTERACTION_KIND_CONNECT_SCM",
      localName: "CONNECT_SCM"
    }]);

    /**
     * @generated from enum aiserver.v1.OpenInteractionMode
     */
    const OpenInteractionMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.OpenInteractionMode", [{
      no: 0,
      name: "OPEN_INTERACTION_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OPEN_INTERACTION_MODE_END_TURN",
      localName: "END_TURN"
    }, {
      no: 2,
      name: "OPEN_INTERACTION_MODE_CONTINUE",
      localName: "CONTINUE"
    }]);

    /**
     * @generated from enum aiserver.v1.OpenInteractionState
     */
    const OpenInteractionState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.OpenInteractionState", [{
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
    }]);

    /**
     * Classification of a non-fatal startup degradation.
     *
     * @generated from enum aiserver.v1.CloudAgentStartupWarningType
     */
    const CloudAgentStartupWarningType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentStartupWarningType", [{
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
    }]);

    /**
     * Distinguishes the idempotent cancel cases so callers (anytool abort and the
     * run reconciler) can update the durable run row without re-deriving Temporal
     * state themselves.
     *
     * @generated from enum aiserver.v1.ModelRoutingLoadTestCancelOutcome
     */
    const ModelRoutingLoadTestCancelOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ModelRoutingLoadTestCancelOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.CloudAgentMemoryDbLogSource
     */
    const CloudAgentMemoryDbLogSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentMemoryDbLogSource", [{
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
    }]);

    /**
     * Subset of workers to return when listing (pagination applies within the subset).
     * UNSPECIFIED preserves legacy behavior: one combined list of all accessible workers.
     *
     * @generated from enum aiserver.v1.PrivateWorkerListScope
     */
    const PrivateWorkerListScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrivateWorkerListScope", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.AdminKillBackgroundComposerSignalOutcome
     */
    const AdminKillBackgroundComposerSignalOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AdminKillBackgroundComposerSignalOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.AdminActiveBackgroundComposerExecutionEnvironment
     */
    const AdminActiveBackgroundComposerExecutionEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AdminActiveBackgroundComposerExecutionEnvironment", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.PendingPrivateWorkerRequestEventType
     */
    const PendingPrivateWorkerRequestEventType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PendingPrivateWorkerRequestEventType", [{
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
    }]);

    /**
     * Scope that owns a durable self-hosted worker pool (private_worker_pool).
     *
     * @generated from enum aiserver.v1.PrivateWorkerPoolScope
     */
    const PrivateWorkerPoolScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrivateWorkerPoolScope", [{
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
    }]);

    /**
     * Filter for worker status in list requests
     *
     * @generated from enum aiserver.v1.PrivateWorkerStatusFilter
     */
    const PrivateWorkerStatusFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrivateWorkerStatusFilter", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.WriteCanvasFailReason
     */
    const WriteCanvasFailReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.WriteCanvasFailReason", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.ReadCanvasFailReason
     */
    const ReadCanvasFailReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReadCanvasFailReason", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.PromptUploadCompletionStatus
     */
    const PromptUploadCompletionStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PromptUploadCompletionStatus", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.KeyringScope
     */
    const KeyringScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.KeyringScope", [{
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
    }]);

    /**
     * Ignored by ListKeyrings, which always returns the whole containment.
     *
     * @generated from enum aiserver.v1.KeyringListMode
     */
    const KeyringListMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.KeyringListMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.KeyringPrincipalType
     */
    const KeyringPrincipalType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.KeyringPrincipalType", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.KeyringAccessLevel
     */
    const KeyringAccessLevel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.KeyringAccessLevel", [{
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
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerEnvironmentRequest
     */
    const UpdateBackgroundComposerEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "replace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerEnvironmentResponse
     */
    const UpdateBackgroundComposerEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerEnvironmentResponse", () => [{
      no: 1,
      name: "applied",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "removed",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetOptimizedDiffDetailsRequest
     */
    const GetOptimizedDiffDetailsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "exclude_before_after_diffs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "committed_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOptimizedDiffDetailsResponse
     */
    const GetOptimizedDiffDetailsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse", () => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }, {
      no: 2,
      name: "submodule_diffs",
      kind: "message",
      T: GetOptimizedDiffDetailsResponse_SubmoduleDiff,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOptimizedDiffDetailsResponse.SubmoduleDiff
     */
    const GetOptimizedDiffDetailsResponse_SubmoduleDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOptimizedDiffDetailsResponse.SubmoduleDiff", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }, {
      no: 3,
      name: "errored",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GetOptimizedDiffDetailsResponse_SubmoduleDiff"
    });

    /**
     * @generated from message aiserver.v1.NotifyBackgroundComposerShownRequest
     */
    const NotifyBackgroundComposerShownRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.NotifyBackgroundComposerShownResponse
     */
    const NotifyBackgroundComposerShownResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NotifyBackgroundComposerShownResponse", []);

    /**
     * Request to rename a background composer
     *
     * @generated from message aiserver.v1.RenameBackgroundComposerRequest
     */
    const RenameBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "new_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response after renaming a background composer
     *
     * @generated from message aiserver.v1.RenameBackgroundComposerResponse
     */
    const RenameBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameBackgroundComposerResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ProjectAppearance
     */
    const ProjectAppearance = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectAppearance", () => [{
      no: 1,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "color_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Server-owned identity + appearance for a root Project conversation.
     * Presence on a BackgroundComposer means the row is a server-managed root
     * Project. Absent means an ordinary agent or a legacy root that is still
     * client-owned.
     *
     * @generated from message aiserver.v1.ProjectMetadata
     */
    const ProjectMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectMetadata", () => [{
      no: 1,
      name: "appearance",
      kind: "message",
      T: ProjectAppearance,
      opt: true
    }]);