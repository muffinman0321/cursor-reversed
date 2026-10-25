yU = $e.makeEnum("aiserver.v1.LabelFilterMode", [{
      no: 0,
      name: "LABEL_FILTER_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LABEL_FILTER_MODE_AND",
      localName: "AND"
    }, {
      no: 2,
      name: "LABEL_FILTER_MODE_OR",
      localName: "OR"
    }]),
    SU = $e.makeEnum("aiserver.v1.LinearIssuesOrderBy", [{
      no: 0,
      name: "LINEAR_ISSUES_ORDER_BY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LINEAR_ISSUES_ORDER_BY_UPDATED_AT",
      localName: "UPDATED_AT"
    }, {
      no: 2,
      name: "LINEAR_ISSUES_ORDER_BY_CREATED_AT",
      localName: "CREATED_AT"
    }]),
    RU = $e.makeEnum("aiserver.v1.LinearIssueSummariesUnavailableReason", [{
      no: 0,
      name: "LINEAR_ISSUE_SUMMARIES_UNAVAILABLE_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LINEAR_ISSUE_SUMMARIES_UNAVAILABLE_REASON_NOT_CONNECTED",
      localName: "NOT_CONNECTED"
    }, {
      no: 2,
      name: "LINEAR_ISSUE_SUMMARIES_UNAVAILABLE_REASON_WORKSPACE_MISMATCH",
      localName: "WORKSPACE_MISMATCH"
    }, {
      no: 3,
      name: "LINEAR_ISSUE_SUMMARIES_UNAVAILABLE_REASON_BUDGET_RESERVED",
      localName: "BUDGET_RESERVED"
    }, {
      no: 4,
      name: "LINEAR_ISSUE_SUMMARIES_UNAVAILABLE_REASON_RATE_LIMITED",
      localName: "RATE_LIMITED"
    }]),
    IU = $e.makeEnum("aiserver.v1.SlackRoutingRuleTargetType", [{
      no: 0,
      name: "SLACK_ROUTING_RULE_TARGET_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SLACK_ROUTING_RULE_TARGET_TYPE_REPOSITORY",
      localName: "REPOSITORY"
    }, {
      no: 2,
      name: "SLACK_ROUTING_RULE_TARGET_TYPE_ENVIRONMENT",
      localName: "ENVIRONMENT"
    }]),
    NU = $e.makeEnum("aiserver.v1.GroupType", [{
      no: 0,
      name: "GROUP_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GROUP_TYPE_BILLING",
      localName: "BILLING"
    }, {
      no: 2,
      name: "GROUP_TYPE_PRODUCT",
      localName: "PRODUCT"
    }]),
    fU = $e.makeEnum("aiserver.v1.SpendGroupByCategory", [{
      no: 0,
      name: "SPEND_GROUP_BY_CATEGORY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SPEND_GROUP_BY_CATEGORY_MODEL",
      localName: "MODEL"
    }, {
      no: 2,
      name: "SPEND_GROUP_BY_CATEGORY_USAGE_TYPE",
      localName: "USAGE_TYPE"
    }, {
      no: 3,
      name: "SPEND_GROUP_BY_CATEGORY_ORIGINATING_FLOW",
      localName: "ORIGINATING_FLOW"
    }, {
      no: 4,
      name: "SPEND_GROUP_BY_CATEGORY_GROK_BOT",
      localName: "GROK_BOT"
    }, {
      no: 5,
      name: "SPEND_GROUP_BY_CATEGORY_PRODUCT",
      localName: "PRODUCT"
    }]),
    OU = $e.makeEnum("aiserver.v1.SpendType", [{
      no: 0,
      name: "SPEND_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SPEND_TYPE_ON_DEMAND",
      localName: "ON_DEMAND"
    }, {
      no: 2,
      name: "SPEND_TYPE_INCLUDED",
      localName: "INCLUDED"
    }, {
      no: 3,
      name: "SPEND_TYPE_ALL",
      localName: "ALL"
    }]),
    hU = $e.makeEnum("aiserver.v1.GroupMemberChangeType", [{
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
    }]),
    AU = $e.makeEnum("aiserver.v1.ScimDirectoryOwnerType", [{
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
    }]),
    MU = $e.makeEnum("aiserver.v1.ScimDirectoryProvider", [{
      no: 0,
      name: "SCIM_DIRECTORY_PROVIDER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCIM_DIRECTORY_PROVIDER_WORKOS",
      localName: "WORKOS"
    }]),
    CU = $e.makeEnum("aiserver.v1.ScimTargetMappingTargetType", [{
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
    }]),
    bU = $e.makeEnum("aiserver.v1.ScimTargetMappingSyncState", [{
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
    }]),
    UU = $e.makeEnum("aiserver.v1.ScimTargetMappingSourceType", [{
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
    }]),
    PU = $e.makeEnum("aiserver.v1.ScimTargetMappingRole", [{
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
    }]),
    DU = $e.makeEnum("aiserver.v1.AdminNotificationRequestType", [{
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
    }]),
    LU = $e.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationKind", [{
      no: 0,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_OTLP_HTTP",
      localName: "OTLP_HTTP"
    }]),
    GU = $e.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestSignal", [{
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
    }]),
    wU = $e.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestOutcome", [{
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
    }]),
    FU = $e.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationHealthStatus", [{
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
    }]),
    BU = $e.makeEnum("aiserver.v1.InferenceHookMode", [{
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
    }]),
    qU = $e.makeEnum("aiserver.v1.InferenceHookSurface", [{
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
    }]),
    xU = $e.makeEnum("aiserver.v1.InferenceHookEndpointStatus", [{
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
    }]),
    VU = $e.makeEnum("aiserver.v1.BugbotMode", [{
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
    }]),
    KU = $e.makeEnum("aiserver.v1.EventCodeClaimState", [{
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
    }]),
    YU = $e.makeEnum("aiserver.v1.EventCodeCreditDestination", [{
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
    }]),
    jU = $e.makeEnum("aiserver.v1.TeamRuleAgentType", [{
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
    }]),
    WU = $e.makeEnum("aiserver.v1.GlobalCommandAvailability", [{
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
    }]),
    HU = $e.makeEnum("aiserver.v1.GlobalCommandSurface", [{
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
    }]),
    JU = $e.makeEnum("aiserver.v1.DiamondToBugbotMigrationMode", [{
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
    }]),
    zU = $e.makeEnum("aiserver.v1.SharedConversationVisibility", [{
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
    }]),
    XU = $e.makeEnum("aiserver.v1.SharedCanvasVisibility", [{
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
    }]),
    $U = $e.makeEnum("aiserver.v1.CanvasBrand", [{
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
    }]),
    QU = $e.makeEnum("aiserver.v1.CanvasVisibility", [{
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
    }]),
    ZU = $e.makeEnum("aiserver.v1.ImposedModel", [{
      no: 0,
      name: "IMPOSED_MODEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "IMPOSED_MODEL_LATEST_CURSOR_MODEL",
      localName: "LATEST_CURSOR_MODEL"
    }]),
    eP = $e.makeEnum("aiserver.v1.ImposedModelMode", [{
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
    }]),
    aP = $e.makeEnum("aiserver.v1.SmartAutoModelSeverity", [{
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
    }]),
    nP = $e.makeEnum("aiserver.v1.ClaudeCacheTtlPolicy", [{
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
    }]),
    sP = $e.makeEnum("aiserver.v1.IndividualLimitsOptOutOutcome", [{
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
    }]),
    oP = $e.makeEnum("aiserver.v1.SlackConversationType", [{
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
    }]),
    rP = $e.makeEnum("aiserver.v1.PluginStatus", [{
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
    }]),
    tP = $e.makeEnum("aiserver.v1.PluginLifecycleState", [{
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
    }]),
    iP = $e.makeEnum("aiserver.v1.XaiEmailEligibilityResultKind", [{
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
    }]),
    mP = $e.makeEnum("aiserver.v1.XaiEmailUnificationStatus", [{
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
    }]),
    lP = $e.makeEnum("aiserver.v1.PluginPrimitiveType", [{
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
    }]),
    dP = $e.makeEnum("aiserver.v1.PluginPrimitiveUsageInterval", [{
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
    }]),
    cP = $e.makeEnum("aiserver.v1.EffectivePluginInstallMode", [{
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
    }]),
    TP = $e.makeEnum("aiserver.v1.MarketplaceAccessPrincipalKind", [{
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
    }]),
    pP = $e.makeEnum("aiserver.v1.TeamMarketplacePluginInstallMode", [{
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
    }]),
    _P = $e.makeMessageType("aiserver.v1.ConnectGithubCallbackRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "setup_action",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "cursor_code",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(kP)
    }, {
      no: 7,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    kP = $e.makeEnum("aiserver.v1.ConnectGithubCallbackRequest.Source", [{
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
    }]),
    uP = $e.makeMessageType("aiserver.v1.ConnectGithubCallbackResponse", () => [{
      no: 1,
      name: "need_confirmation",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "confirmation_code",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "github_login",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "pending_approval",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "github_user_database_id",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "github_name",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "github_avatar_url",
      kind: "scalar",
      T: 9
    }]),
    gP = $e.makeMessageType("aiserver.v1.ScmConnectIntentTarget", () => [{
      no: 1,
      name: "user",
      kind: "message",
      T: EP,
      oneof: "target"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "target"
    }]),
    EP = $e.makeMessageType("aiserver.v1.ScmConnectIntentTarget.User", [], {
      localName: "ScmConnectIntentTarget_User"
    }),
    vP = $e.makeMessageType("aiserver.v1.PrepareGithubConnectFlowRequest", () => [{
      no: 1,
      name: "github_repo",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(yP)
    }, {
      no: 4,
      name: "verifier_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "force_oauth",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "connect_target",
      kind: "message",
      T: gP,
      opt: !0
    }, {
      no: 7,
      name: "connect_source",
      kind: "enum",
      T: $e.getEnumType(sC),
      opt: !0
    }, {
      no: 8,
      name: "completion_binding",
      kind: "enum",
      T: $e.getEnumType(SP)
    }, {
      no: 9,
      name: "grok_bot_callback_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yP = $e.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_GLASS_CLOUD_AGENT",
      localName: "GLASS_CLOUD_AGENT"
    }, {
      no: 2,
      name: "SOURCE_GLASS_DIFF",
      localName: "GLASS_DIFF"
    }, {
      no: 3,
      name: "SOURCE_GLASS_AUTOMATIONS",
      localName: "GLASS_AUTOMATIONS"
    }, {
      no: 4,
      name: "SOURCE_GROK_BOT",
      localName: "GROK_BOT"
    }]),
    SP = $e.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.CompletionBinding", [{
      no: 0,
      name: "COMPLETION_BINDING_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "COMPLETION_BINDING_CLIENT_VERIFIER",
      localName: "CLIENT_VERIFIER"
    }, {
      no: 2,
      name: "COMPLETION_BINDING_ACCOUNT",
      localName: "ACCOUNT"
    }]),
    RP = $e.makeMessageType("aiserver.v1.PrepareGithubConnectFlowResponse", () => [{
      no: 1,
      name: "flow_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "github_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "should_install",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    IP = $e.makeMessageType("aiserver.v1.CompleteGithubConnectFlowRequest", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "verifier",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "setup_action",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    NP = $e.makeMessageType("aiserver.v1.CompleteGithubConnectFlowResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(fP)
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "confirmation_code",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "github_login",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fP = $e.makeEnum("aiserver.v1.CompleteGithubConnectFlowResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_CONNECTED",
      localName: "CONNECTED"
    }, {
      no: 2,
      name: "OUTCOME_PENDING_APPROVAL",
      localName: "PENDING_APPROVAL"
    }, {
      no: 3,
      name: "OUTCOME_NEEDS_CONFIRMATION",
      localName: "NEEDS_CONFIRMATION"
    }]),
    OP = $e.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "external_host",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    hP = $e.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppResponse", () => [{
      no: 1,
      name: "pending_app_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "serialized_manifest",
      kind: "scalar",
      T: 9
    }]),
    AP = $e.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "installation_code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "pending_app_uuid",
      kind: "scalar",
      T: 9
    }]),
    MP = $e.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppResponse", () => [{
      no: 1,
      name: "install_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    CP = $e.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    bP = $e.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse", () => [{
      no: 1,
      name: "apps",
      kind: "message",
      T: UP,
      repeated: !0
    }, {
      no: 2,
      name: "can_manage",
      kind: "scalar",
      T: 8
    }]),
    UP = $e.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse.GithubEnterpriseApp", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "slug",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "html_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ListGithubEnterpriseAppsResponse_GithubEnterpriseApp"
    }),
    PP = $e.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }]),
    DP = $e.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppResponse", []),
    LP = $e.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "group_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "slug",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "client_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "client_secret",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "external_host",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    GP = $e.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceResponse", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }]),
    wP = $e.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    FP = $e.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse", () => [{
      no: 1,
      name: "instances",
      kind: "message",
      T: BP,
      repeated: !0
    }, {
      no: 2,
      name: "gitlab_service_account_token_configured",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "can_manage_gitlab_service_account_token",
      kind: "scalar",
      T: 8
    }]),
    BP = $e.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "username",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "host_controlled_webhook_url",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "host_controlled_webhook_secret",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "host_controlled_service_account_token_configured",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "external_host",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance"
    }),
    qP = $e.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "clear_token",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    xP = $e.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenResponse", []),
    VP = $e.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    KP = $e.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretResponse", []),
    YP = $e.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }])