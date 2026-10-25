const GroupMemberChangeType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GroupMemberChangeType", [{
      no: 0,
      name: "GROUP_MEMBER_CHANGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GROUP_MEMBER_CHANGE_TYPE_ADD",
      localName: "ADD"
    }, {
      no: 2,
      name: "GROUP_MEMBER_CHANGE_TYPE_REMOVE",
      localName: "REMOVE"
    }]);

    /**
     * @generated from enum aiserver.v1.ScimDirectoryOwnerType
     */
    const ScimDirectoryOwnerType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimDirectoryOwnerType", [{
      no: 0,
      name: "SCIM_DIRECTORY_OWNER_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_DIRECTORY_OWNER_TYPE_ORGANIZATION",
      localName: "ORGANIZATION"
    }, {
      no: 2,
      name: "SCIM_DIRECTORY_OWNER_TYPE_TEAM",
      localName: "TEAM"
    }]);

    /**
     * @generated from enum aiserver.v1.ScimDirectoryProvider
     */
    const ScimDirectoryProvider = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimDirectoryProvider", [{
      no: 0,
      name: "SCIM_DIRECTORY_PROVIDER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_DIRECTORY_PROVIDER_WORKOS",
      localName: "WORKOS"
    }]);

    /**
     * @generated from enum aiserver.v1.ScimTargetMappingTargetType
     */
    const ScimTargetMappingTargetType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimTargetMappingTargetType", [{
      no: 0,
      name: "SCIM_TARGET_MAPPING_TARGET_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_TARGET_MAPPING_TARGET_TYPE_GROUP",
      localName: "GROUP"
    }, {
      no: 2,
      name: "SCIM_TARGET_MAPPING_TARGET_TYPE_TEAM",
      localName: "TEAM"
    }]);

    /**
     * @generated from enum aiserver.v1.ScimTargetMappingSyncState
     */
    const ScimTargetMappingSyncState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimTargetMappingSyncState", [{
      no: 0,
      name: "SCIM_TARGET_MAPPING_SYNC_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_TARGET_MAPPING_SYNC_STATE_PENDING",
      localName: "PENDING"
    }, {
      no: 2,
      name: "SCIM_TARGET_MAPPING_SYNC_STATE_SYNCED",
      localName: "SYNCED"
    }, {
      no: 3,
      name: "SCIM_TARGET_MAPPING_SYNC_STATE_ERRORED",
      localName: "ERRORED"
    }]);

    /**
     * Which kind of group source feeds a target: a SCIM directory group (WorkOS) or
     * a Cursor organization group. Gated behind `use_cursor_group_as_scim`.
     *
     * @generated from enum aiserver.v1.ScimTargetMappingSourceType
     */
    const ScimTargetMappingSourceType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimTargetMappingSourceType", [{
      no: 0,
      name: "SCIM_TARGET_MAPPING_SOURCE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_TARGET_MAPPING_SOURCE_TYPE_SCIM_DIRECTORY_GROUP",
      localName: "SCIM_DIRECTORY_GROUP"
    }, {
      no: 2,
      name: "SCIM_TARGET_MAPPING_SOURCE_TYPE_CURSOR_GROUP",
      localName: "CURSOR_GROUP"
    }]);

    /**
     * The team role granted to users supplied by a mapping. UNSPECIFIED means the
     * mapping is unopinionated about role (stored as NULL): members are added as
     * MEMBER but their role is not reconciled/managed.
     *
     * @generated from enum aiserver.v1.ScimTargetMappingRole
     */
    const ScimTargetMappingRole = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ScimTargetMappingRole", [{
      no: 0,
      name: "SCIM_TARGET_MAPPING_ROLE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_TARGET_MAPPING_ROLE_MEMBER",
      localName: "MEMBER"
    }, {
      no: 2,
      name: "SCIM_TARGET_MAPPING_ROLE_ADMIN",
      localName: "ADMIN"
    }, {
      no: 3,
      name: "SCIM_TARGET_MAPPING_ROLE_UNPAID_ADMIN",
      localName: "UNPAID_ADMIN"
    }]);

    /**
     * @generated from enum aiserver.v1.AdminNotificationRequestType
     */
    const AdminNotificationRequestType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AdminNotificationRequestType", [{
      no: 0,
      name: "ADMIN_NOTIFICATION_REQUEST_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ADMIN_NOTIFICATION_REQUEST_TYPE_PRIVACY_MODE",
      localName: "PRIVACY_MODE"
    }, {
      no: 2,
      name: "ADMIN_NOTIFICATION_REQUEST_TYPE_BUGBOT",
      localName: "BUGBOT"
    }, {
      no: 3,
      name: "ADMIN_NOTIFICATION_REQUEST_TYPE_BUGBOT_ENABLE_REPOS",
      localName: "BUGBOT_ENABLE_REPOS"
    }, {
      no: 4,
      name: "ADMIN_NOTIFICATION_REQUEST_TYPE_ORIGIN",
      localName: "ORIGIN"
    }]);

    /**
     * @generated from enum aiserver.v1.TeamCustomerTelemetryDestinationKind
     */
    const TeamCustomerTelemetryDestinationKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationKind", [{
      no: 0,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_OTLP_HTTP",
      localName: "OTLP_HTTP"
    }]);

    /**
     * Which OTLP/HTTP signal endpoint the probe targets. Defaults to logs (the
     * retryable canonical usage path) when unspecified.
     *
     * @generated from enum aiserver.v1.TeamCustomerTelemetryDestinationTestSignal
     */
    const TeamCustomerTelemetryDestinationTestSignal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestSignal", [{
      no: 0,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_SIGNAL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_SIGNAL_LOGS",
      localName: "LOGS"
    }, {
      no: 2,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_SIGNAL_METRICS",
      localName: "METRICS"
    }]);

    /**
     * Coarse, secret-free classification of a test-connection outcome.
     *
     * @generated from enum aiserver.v1.TeamCustomerTelemetryDestinationTestOutcome
     */
    const TeamCustomerTelemetryDestinationTestOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestOutcome", [{
      no: 0,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_VALIDATION_ERROR",
      localName: "VALIDATION_ERROR"
    }, {
      no: 3,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_HTTP_ERROR",
      localName: "HTTP_ERROR"
    }, {
      no: 4,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_REDIRECT",
      localName: "REDIRECT"
    }, {
      no: 5,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_TIMED_OUT",
      localName: "TIMED_OUT"
    }, {
      no: 6,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_TLS_ERROR",
      localName: "TLS_ERROR"
    }, {
      no: 7,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_TEST_OUTCOME_NETWORK_ERROR",
      localName: "NETWORK_ERROR"
    }]);

    /**
     * Server-derived rollup of one destination's delivery health.
     *
     * @generated from enum aiserver.v1.TeamCustomerTelemetryDestinationHealthStatus
     */
    const TeamCustomerTelemetryDestinationHealthStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationHealthStatus", [{
      no: 0,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_HEALTH_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_HEALTH_STATUS_HEALTHY",
      localName: "HEALTHY"
    }, {
      no: 2,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_HEALTH_STATUS_DEGRADED",
      localName: "DEGRADED"
    }, {
      no: 3,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_HEALTH_STATUS_FAILING",
      localName: "FAILING"
    }, {
      no: 4,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_HEALTH_STATUS_IDLE",
      localName: "IDLE"
    }]);

    /**
     * What happens to a governed request when the verdict is not a clean allow.
     *
     * @generated from enum aiserver.v1.InferenceHookMode
     */
    const InferenceHookMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.InferenceHookMode", [{
      no: 0,
      name: "INFERENCE_HOOK_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INFERENCE_HOOK_MODE_ALLOW",
      localName: "ALLOW"
    }, {
      no: 2,
      name: "INFERENCE_HOOK_MODE_BLOCK",
      localName: "BLOCK"
    }, {
      no: 3,
      name: "INFERENCE_HOOK_MODE_SHADOW",
      localName: "SHADOW"
    }]);

    /**
     * A product surface the hook can govern. Each maps to the frame's
     * `source.application`: grok-bot, cursor-cloud-agent, cursor-editor,
     * cursor-cli, cursor-sdk.
     *
     * @generated from enum aiserver.v1.InferenceHookSurface
     */
    const InferenceHookSurface = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.InferenceHookSurface", [{
      no: 0,
      name: "INFERENCE_HOOK_SURFACE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INFERENCE_HOOK_SURFACE_GROK_BOT",
      localName: "GROK_BOT"
    }, {
      no: 2,
      name: "INFERENCE_HOOK_SURFACE_CLOUD_AGENT",
      localName: "CLOUD_AGENT"
    }, {
      no: 3,
      name: "INFERENCE_HOOK_SURFACE_EDITOR",
      localName: "EDITOR"
    }, {
      no: 4,
      name: "INFERENCE_HOOK_SURFACE_CLI",
      localName: "CLI"
    }, {
      no: 5,
      name: "INFERENCE_HOOK_SURFACE_SDK",
      localName: "SDK"
    }]);

    /**
     * The spec's monitor-panel endpoint status.
     *
     * @generated from enum aiserver.v1.InferenceHookEndpointStatus
     */
    const InferenceHookEndpointStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.InferenceHookEndpointStatus", [{
      no: 0,
      name: "INFERENCE_HOOK_ENDPOINT_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INFERENCE_HOOK_ENDPOINT_STATUS_NOT_CONFIGURED",
      localName: "NOT_CONFIGURED"
    }, {
      no: 2,
      name: "INFERENCE_HOOK_ENDPOINT_STATUS_NOT_ENFORCING",
      localName: "NOT_ENFORCING"
    }, {
      no: 3,
      name: "INFERENCE_HOOK_ENDPOINT_STATUS_HEALTHY",
      localName: "HEALTHY"
    }, {
      no: 4,
      name: "INFERENCE_HOOK_ENDPOINT_STATUS_TRIPPED",
      localName: "TRIPPED"
    }]);

    /**
     * @generated from enum aiserver.v1.BugbotMode
     */
    const BugbotMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugbotMode", [{
      no: 0,
      name: "BUGBOT_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUGBOT_MODE_DEFAULT",
      localName: "DEFAULT"
    }, {
      no: 2,
      name: "BUGBOT_MODE_HIGH",
      localName: "HIGH"
    }, {
      no: 3,
      name: "BUGBOT_MODE_AUTO",
      localName: "AUTO"
    }, {
      no: 5,
      name: "BUGBOT_MODE_LOW",
      localName: "LOW"
    }]);

    /**
     * @generated from enum aiserver.v1.EventCodeClaimState
     */
    const EventCodeClaimState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EventCodeClaimState", [{
      no: 0,
      name: "EVENT_CODE_CLAIM_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EVENT_CODE_CLAIM_STATE_UPCOMING",
      localName: "UPCOMING"
    }, {
      no: 2,
      name: "EVENT_CODE_CLAIM_STATE_OPEN",
      localName: "OPEN"
    }, {
      no: 3,
      name: "EVENT_CODE_CLAIM_STATE_FULL",
      localName: "FULL"
    }, {
      no: 4,
      name: "EVENT_CODE_CLAIM_STATE_CLOSED",
      localName: "CLOSED"
    }, {
      no: 5,
      name: "EVENT_CODE_CLAIM_STATE_DISABLED",
      localName: "DISABLED"
    }]);

    /**
     * Where a claim's credit lands. Older servers omit the field, which clients
     * must read as USAGE_GRANT.
     *
     * @generated from enum aiserver.v1.EventCodeCreditDestination
     */
    const EventCodeCreditDestination = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EventCodeCreditDestination", [{
      no: 0,
      name: "EVENT_CODE_CREDIT_DESTINATION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EVENT_CODE_CREDIT_DESTINATION_USAGE_GRANT",
      localName: "USAGE_GRANT"
    }, {
      no: 2,
      name: "EVENT_CODE_CREDIT_DESTINATION_STRIPE_CUSTOMER_BALANCE",
      localName: "STRIPE_CUSTOMER_BALANCE"
    }]);

    /**
     * Which agent surfaces a team rule should apply to.
     * Persistence / dashboard selection only; runtime consumers are wired separately.
     *
     * @generated from enum aiserver.v1.TeamRuleAgentType
     */
    const TeamRuleAgentType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamRuleAgentType", [{
      no: 0,
      name: "TEAM_RULE_AGENT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_RULE_AGENT_TYPE_ALL",
      localName: "ALL"
    }, {
      no: 2,
      name: "TEAM_RULE_AGENT_TYPE_SAND",
      localName: "SAND"
    }, {
      no: 3,
      name: "TEAM_RULE_AGENT_TYPE_CURSOR",
      localName: "CURSOR"
    }]);

    /**
     * @generated from enum aiserver.v1.GlobalCommandAvailability
     */
    const GlobalCommandAvailability = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GlobalCommandAvailability", [{
      no: 0,
      name: "GLOBAL_COMMAND_AVAILABILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GLOBAL_COMMAND_AVAILABILITY_ALL_AGENTS",
      localName: "ALL_AGENTS"
    }, {
      no: 2,
      name: "GLOBAL_COMMAND_AVAILABILITY_CLOUD_ONLY",
      localName: "CLOUD_ONLY"
    }, {
      no: 3,
      name: "GLOBAL_COMMAND_AVAILABILITY_LOCAL_ONLY",
      localName: "LOCAL_ONLY"
    }]);

    /**
     * @generated from enum aiserver.v1.GlobalCommandSurface
     */
    const GlobalCommandSurface = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GlobalCommandSurface", [{
      no: 0,
      name: "GLOBAL_COMMAND_SURFACE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GLOBAL_COMMAND_SURFACE_CLASSIC",
      localName: "CLASSIC"
    }, {
      no: 2,
      name: "GLOBAL_COMMAND_SURFACE_GLASS",
      localName: "GLASS"
    }, {
      no: 3,
      name: "GLOBAL_COMMAND_SURFACE_CLI",
      localName: "CLI"
    }]);

    /**
     * @generated from enum aiserver.v1.DiamondToBugbotMigrationMode
     */
    const DiamondToBugbotMigrationMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.DiamondToBugbotMigrationMode", [{
      no: 0,
      name: "DIAMOND_TO_BUGBOT_MIGRATION_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DIAMOND_TO_BUGBOT_MIGRATION_MODE_DRY_RUN",
      localName: "DRY_RUN"
    }, {
      no: 2,
      name: "DIAMOND_TO_BUGBOT_MIGRATION_MODE_APPLY",
      localName: "APPLY"
    }]);

    /**
     * @generated from enum aiserver.v1.SharedConversationVisibility
     */
    const SharedConversationVisibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SharedConversationVisibility", [{
      no: 0,
      name: "SHARED_CONVERSATION_VISIBILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SHARED_CONVERSATION_VISIBILITY_PRIVATE",
      localName: "PRIVATE"
    }, {
      no: 2,
      name: "SHARED_CONVERSATION_VISIBILITY_TEAM",
      localName: "TEAM"
    }, {
      no: 3,
      name: "SHARED_CONVERSATION_VISIBILITY_PUBLIC",
      localName: "PUBLIC"
    }]);

    /**
     * Visibility model for shared canvases. Mirrors
     * `SharedConversationVisibility` so admin-settings UIs and viewer
     * permissions stay in lockstep. v1 only honors TEAM at the handler
     * layer; PRIVATE / PUBLIC exist for forward compatibility.
     *
     * @generated from enum aiserver.v1.SharedCanvasVisibility
     */
    const SharedCanvasVisibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SharedCanvasVisibility", [{
      no: 0,
      name: "SHARED_CANVAS_VISIBILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SHARED_CANVAS_VISIBILITY_PRIVATE",
      localName: "PRIVATE"
    }, {
      no: 2,
      name: "SHARED_CANVAS_VISIBILITY_TEAM",
      localName: "TEAM"
    }, {
      no: 3,
      name: "SHARED_CANVAS_VISIBILITY_PUBLIC",
      localName: "PUBLIC"
    }]);

    /**
     * @generated from enum aiserver.v1.CanvasBrand
     */
    const CanvasBrand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CanvasBrand", [{
      no: 0,
      name: "CANVAS_BRAND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CANVAS_BRAND_CURSOR",
      localName: "CURSOR"
    }, {
      no: 2,
      name: "CANVAS_BRAND_GROK",
      localName: "GROK"
    }]);

    /**
     * @generated from enum aiserver.v1.CanvasVisibility
     */
    const CanvasVisibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CanvasVisibility", [{
      no: 0,
      name: "CANVAS_VISIBILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CANVAS_VISIBILITY_PRIVATE",
      localName: "PRIVATE"
    }, {
      no: 2,
      name: "CANVAS_VISIBILITY_TEAM_VIEW",
      localName: "TEAM_VIEW"
    }, {
      no: 3,
      name: "CANVAS_VISIBILITY_PUBLIC",
      localName: "PUBLIC"
    }]);

    /**
     * @generated from enum aiserver.v1.ImposedModel
     */
    const ImposedModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ImposedModel", [{
      no: 0,
      name: "IMPOSED_MODEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "IMPOSED_MODEL_LATEST_CURSOR_MODEL",
      localName: "LATEST_CURSOR_MODEL"
    }]);

    /**
     * @generated from enum aiserver.v1.ImposedModelMode
     */
    const ImposedModelMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ImposedModelMode", [{
      no: 0,
      name: "IMPOSED_MODEL_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "IMPOSED_MODEL_MODE_OFF",
      localName: "OFF"
    }, {
      no: 2,
      name: "IMPOSED_MODEL_MODE_SOFT",
      localName: "SOFT"
    }, {
      no: 3,
      name: "IMPOSED_MODEL_MODE_HARD",
      localName: "HARD"
    }]);

    /**
     * Severity of a model that smart auto routing depends on. Required models are
     * needed for routing to work at all (blocking one is a hard error); recommended
     * models only degrade routing if unavailable (surfaced as a warning).
     *
     * @generated from enum aiserver.v1.SmartAutoModelSeverity
     */
    const SmartAutoModelSeverity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SmartAutoModelSeverity", [{
      no: 0,
      name: "SMART_AUTO_MODEL_SEVERITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SMART_AUTO_MODEL_SEVERITY_REQUIRED",
      localName: "REQUIRED"
    }, {
      no: 2,
      name: "SMART_AUTO_MODEL_SEVERITY_RECOMMENDED",
      localName: "RECOMMENDED"
    }]);

    /**
     * Team policy for the Anthropic prompt-cache lifetime on Cursor-managed Claude
     * requests. UNSPECIFIED is the real "no team policy" state (Cursor's rollout
     * decides), not a missing value; the enum's zero maps to the stored "unset".
     *
     * @generated from enum aiserver.v1.ClaudeCacheTtlPolicy
     */
    const ClaudeCacheTtlPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ClaudeCacheTtlPolicy", [{
      no: 0,
      name: "CLAUDE_CACHE_TTL_POLICY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CLAUDE_CACHE_TTL_POLICY_STANDARD_5M",
      localName: "STANDARD_5M"
    }, {
      no: 2,
      name: "CLAUDE_CACHE_TTL_POLICY_EXTENDED_1H",
      localName: "EXTENDED_1H"
    }]);

    /**
     * @generated from enum aiserver.v1.IndividualLimitsOptOutOutcome
     */
    const IndividualLimitsOptOutOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.IndividualLimitsOptOutOutcome", [{
      no: 0,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 2,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_ALREADY_ALLOWED",
      localName: "ALREADY_ALLOWED"
    }, {
      no: 3,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_ENTERPRISE",
      localName: "ENTERPRISE"
    }, {
      no: 4,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_NOT_ADMIN",
      localName: "NOT_ADMIN"
    }, {
      no: 5,
      name: "INDIVIDUAL_LIMITS_OPT_OUT_OUTCOME_CREATED_AFTER_CUTOFF",
      localName: "CREATED_AFTER_CUTOFF"
    }]);

    /**
     * @generated from enum aiserver.v1.SlackConversationType
     */
    const SlackConversationType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SlackConversationType", [{
      no: 0,
      name: "SLACK_CONVERSATION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SLACK_CONVERSATION_TYPE_CHANNEL",
      localName: "CHANNEL"
    }, {
      no: 2,
      name: "SLACK_CONVERSATION_TYPE_DM",
      localName: "DM"
    }, {
      no: 3,
      name: "SLACK_CONVERSATION_TYPE_GROUP_DM",
      localName: "GROUP_DM"
    }]);

    /**
     * @generated from enum aiserver.v1.PluginStatus
     */
    const PluginStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PluginStatus", [{
      no: 0,
      name: "PLUGIN_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLUGIN_STATUS_DRAFT",
      localName: "DRAFT"
    }, {
      no: 2,
      name: "PLUGIN_STATUS_PENDING_APPROVAL",
      localName: "PENDING_APPROVAL"
    }, {
      no: 3,
      name: "PLUGIN_STATUS_APPROVED",
      localName: "APPROVED"
    }, {
      no: 4,
      name: "PLUGIN_STATUS_REJECTED",
      localName: "REJECTED"
    }, {
      no: 5,
      name: "PLUGIN_STATUS_UNLISTED",
      localName: "UNLISTED"
    }]);

    /**
     * Server-derived plugin visibility state. Prefer this over re-deriving from
     * status/is_published/etc. UNSPECIFIED = backend predates the field.
     *
     * @generated from enum aiserver.v1.PluginLifecycleState
     */
    const PluginLifecycleState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PluginLifecycleState", [{
      no: 0,
      name: "PLUGIN_LIFECYCLE_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_LISTED",
      localName: "PUBLIC_LISTED"
    }, {
      no: 2,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_UNLISTED",
      localName: "PUBLIC_UNLISTED"
    }, {
      no: 3,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_DRAFT",
      localName: "PUBLIC_DRAFT"
    }, {
      no: 4,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_PENDING",
      localName: "PUBLIC_PENDING"
    }, {
      no: 5,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_REJECTED",
      localName: "PUBLIC_REJECTED"
    }, {
      no: 6,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLISHER_SUBMISSION",
      localName: "PUBLISHER_SUBMISSION"
    }, {
      no: 7,
      name: "PLUGIN_LIFECYCLE_STATE_PRIVATE_ACTIVE",
      localName: "PRIVATE_ACTIVE"
    }, {
      no: 10,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_DEPRECATED",
      localName: "PUBLIC_DEPRECATED"
    }, {
      no: 11,
      name: "PLUGIN_LIFECYCLE_STATE_PRIVATE_DEPRECATED",
      localName: "PRIVATE_DEPRECATED"
    }, {
      no: 12,
      name: "PLUGIN_LIFECYCLE_STATE_PUBLIC_INVALID",
      localName: "PUBLIC_INVALID"
    }, {
      no: 13,
      name: "PLUGIN_LIFECYCLE_STATE_PRIVATE_INVALID",
      localName: "PRIVATE_INVALID"
    }, {
      no: 14,
      name: "PLUGIN_LIFECYCLE_STATE_PRIVATE_PUBLISHED",
      localName: "PRIVATE_PUBLISHED"
    }]);

    /**
     * @generated from enum aiserver.v1.XaiEmailEligibilityResultKind
     */
    const XaiEmailEligibilityResultKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiEmailEligibilityResultKind", [{
      no: 0,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_MISSING_EMAIL",
      localName: "MISSING_EMAIL"
    }, {
      no: 3,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_NOT_CONFIGURED",
      localName: "NOT_CONFIGURED"
    }, {
      no: 4,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_UNAVAILABLE",
      localName: "UNAVAILABLE"
    }, {
      no: 5,
      name: "XAI_EMAIL_ELIGIBILITY_RESULT_KIND_REFUSED",
      localName: "REFUSED"
    }]);

    /**
     * @generated from enum aiserver.v1.XaiEmailUnificationStatus
     */
    const XaiEmailUnificationStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiEmailUnificationStatus", [{
      no: 0,
      name: "XAI_EMAIL_UNIFICATION_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "XAI_EMAIL_UNIFICATION_STATUS_AVAILABLE",
      localName: "AVAILABLE"
    }, {
      no: 2,
      name: "XAI_EMAIL_UNIFICATION_STATUS_ALREADY_UNIFIED_WITH_CALLER",
      localName: "ALREADY_UNIFIED_WITH_CALLER"
    }, {
      no: 3,
      name: "XAI_EMAIL_UNIFICATION_STATUS_UNIFIED_WITH_OTHER_CURSOR_USER",
      localName: "UNIFIED_WITH_OTHER_CURSOR_USER"
    }]);

    /**
     * Marketplace Leaderboard: per-team plugin primitive usage rollup.
     *
     * @generated from enum aiserver.v1.PluginPrimitiveType
     */
    const PluginPrimitiveType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PluginPrimitiveType", [{
      no: 0,
      name: "PLUGIN_PRIMITIVE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLUGIN_PRIMITIVE_TYPE_SKILL",
      localName: "SKILL"
    }, {
      no: 2,
      name: "PLUGIN_PRIMITIVE_TYPE_MCP",
      localName: "MCP"
    }, {
      no: 3,
      name: "PLUGIN_PRIMITIVE_TYPE_SUBAGENT",
      localName: "SUBAGENT"
    }, {
      no: 4,
      name: "PLUGIN_PRIMITIVE_TYPE_COMMAND",
      localName: "COMMAND"
    }]);

    /**
     * @generated from enum aiserver.v1.PluginPrimitiveUsageInterval
     */
    const PluginPrimitiveUsageInterval = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PluginPrimitiveUsageInterval", [{
      no: 0,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_LAST_1W",
      localName: "LAST_1W"
    }, {
      no: 2,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_ALL_TIME",
      localName: "ALL_TIME"
    }, {
      no: 3,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_LAST_1D",
      localName: "LAST_1D"
    }, {
      no: 4,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_LAST_14D",
      localName: "LAST_14D"
    }, {
      no: 5,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_LAST_90D",
      localName: "LAST_90D"
    }, {
      no: 6,
      name: "PLUGIN_PRIMITIVE_USAGE_INTERVAL_LAST_30D",
      localName: "LAST_30D"
    }]);

    /**
     * How an effective plugin became installed for the user. Install provenance
     * is mutually exclusive: either the user installed the plugin themselves
     * (including opting in to an OPTIONAL team marketplace policy) or a team
     * policy pushed it onto them.
     *
     * @generated from enum aiserver.v1.EffectivePluginInstallMode
     */
    const EffectivePluginInstallMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EffectivePluginInstallMode", [{
      no: 0,
      name: "EFFECTIVE_PLUGIN_INSTALL_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EFFECTIVE_PLUGIN_INSTALL_MODE_USER",
      localName: "USER"
    }, {
      no: 2,
      name: "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_DEFAULT",
      localName: "TEAM_DEFAULT"
    }, {
      no: 3,
      name: "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_REQUIRED",
      localName: "TEAM_REQUIRED"
    }]);

    /**
     * Polymorphic marketplace access principal. Mirrors the access-relevant subset
     * of Origin's auth_grant.principal_kind so a marketplace access grant maps 1:1
     * to an Origin repo grant.
     *
     * @generated from enum aiserver.v1.MarketplaceAccessPrincipalKind
     */
    const MarketplaceAccessPrincipalKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MarketplaceAccessPrincipalKind", [{
      no: 0,
      name: "MARKETPLACE_ACCESS_PRINCIPAL_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MARKETPLACE_ACCESS_PRINCIPAL_KIND_USER",
      localName: "USER"
    }, {
      no: 2,
      name: "MARKETPLACE_ACCESS_PRINCIPAL_KIND_TEAM_MEMBER_GROUP",
      localName: "TEAM_MEMBER_GROUP"
    }, {
      no: 3,
      name: "MARKETPLACE_ACCESS_PRINCIPAL_KIND_TEAM_ADMIN_GROUP",
      localName: "TEAM_ADMIN_GROUP"
    }, {
      no: 4,
      name: "MARKETPLACE_ACCESS_PRINCIPAL_KIND_GROUP",
      localName: "GROUP"
    }]);

    /**
     * Zero is OPTIONAL (no separate UNSPECIFIED); wire default matches optional installs.
     * buf:lint:ignore ENUM_ZERO_VALUE_SUFFIX
     *
     * @generated from enum aiserver.v1.TeamMarketplacePluginInstallMode
     */
    const TeamMarketplacePluginInstallMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamMarketplacePluginInstallMode", [{
      no: 0,
      name: "TEAM_MARKETPLACE_PLUGIN_INSTALL_MODE_OPTIONAL",
      localName: "OPTIONAL"
    }, {
      no: 1,
      name: "TEAM_MARKETPLACE_PLUGIN_INSTALL_MODE_DEFAULT",
      localName: "DEFAULT"
    }, {
      no: 2,
      name: "TEAM_MARKETPLACE_PLUGIN_INSTALL_MODE_REQUIRED",
      localName: "REQUIRED"
    }]);

    /**
     * @generated from message aiserver.v1.ConnectGithubCallbackRequest
     */
    const ConnectGithubCallbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectGithubCallbackRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "setup_action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "cursor_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConnectGithubCallbackRequest_Source)
    }, {
      no: 7,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.ConnectGithubCallbackRequest.Source
     */
    const ConnectGithubCallbackRequest_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ConnectGithubCallbackRequest.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_APP",
      localName: "APP"
    }, {
      no: 2,
      name: "SOURCE_SLACK",
      localName: "SLACK"
    }]);

    /**
     * @generated from message aiserver.v1.ConnectGithubCallbackResponse
     */
    const ConnectGithubCallbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectGithubCallbackResponse", () => [{
      no: 1,
      name: "need_confirmation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "confirmation_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "github_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "pending_approval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "github_user_database_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "github_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "github_avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ScmConnectIntentTarget
     */
    const ScmConnectIntentTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScmConnectIntentTarget", () => [{
      no: 1,
      name: "user",
      kind: "message",
      T: ScmConnectIntentTarget_User,
      oneof: "target"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "target"
    }]);

    /**
     * @generated from message aiserver.v1.ScmConnectIntentTarget.User
     */
    const ScmConnectIntentTarget_User = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScmConnectIntentTarget.User", [], {
      localName: "ScmConnectIntentTarget_User"
    });