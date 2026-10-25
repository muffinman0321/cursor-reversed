XaiTeamPlanChangeOutcome = proto3.makeEnum("aiserver.v1.XaiTeamPlanChangeOutcome", [{
    no: 0,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_DONE",
    localName: "DONE"
  }, {
    no: 2,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_PLAN_CANCELLING",
    localName: "PLAN_CANCELLING"
  }, {
    no: 3,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_MANAGE_ON_GROK",
    localName: "MANAGE_ON_GROK"
  }, {
    no: 4,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_TRY_AGAIN",
    localName: "TRY_AGAIN"
  }, {
    no: 5,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_REQUIRES_ACTION",
    localName: "REQUIRES_ACTION"
  }, {
    no: 6,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_PAYMENT_FAILED",
    localName: "PAYMENT_FAILED"
  }, {
    no: 7,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_CHARGE_IN_FLIGHT",
    localName: "CHARGE_IN_FLIGHT"
  }, {
    no: 8,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_CHECK_GONE",
    localName: "CHECK_GONE"
  }, {
    no: 9,
    name: "XAI_TEAM_PLAN_CHANGE_OUTCOME_ADD_PAYMENT_METHOD",
    localName: "ADD_PAYMENT_METHOD"
  }]),
  AllowlistConfig = proto3.makeEnum("aiserver.v1.AllowlistConfig", [{
    no: 0,
    name: "ALLOWLIST_CONFIG_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ALLOWLIST_CONFIG_ALLOWLIST",
    localName: "ALLOWLIST"
  }, {
    no: 2,
    name: "ALLOWLIST_CONFIG_BLOCKLIST",
    localName: "BLOCKLIST"
  }]),
  BugbotAutofixMode = proto3.makeEnum("aiserver.v1.BugbotAutofixMode", [{
    no: 0,
    name: "BUGBOT_AUTOFIX_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_AUTOFIX_MODE_OFF",
    localName: "OFF"
  }, {
    no: 2,
    name: "BUGBOT_AUTOFIX_MODE_MANUAL",
    localName: "MANUAL"
  }, {
    no: 3,
    name: "BUGBOT_AUTOFIX_MODE_AUTO_PR",
    localName: "AUTO_PR"
  }, {
    no: 4,
    name: "BUGBOT_AUTOFIX_MODE_AUTO_MERGE",
    localName: "AUTO_MERGE"
  }]),
  BugbotBackfillStatus = proto3.makeEnum("aiserver.v1.BugbotBackfillStatus", [{
    no: 0,
    name: "BUGBOT_BACKFILL_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_BACKFILL_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "BUGBOT_BACKFILL_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 3,
    name: "BUGBOT_BACKFILL_STATUS_FAILED",
    localName: "FAILED"
  }]),
  BugbotUsageTier = proto3.makeEnum("aiserver.v1.BugbotUsageTier", [{
    no: 0,
    name: "BUGBOT_USAGE_TIER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_USAGE_TIER_FREE_TIER",
    localName: "FREE_TIER"
  }, {
    no: 2,
    name: "BUGBOT_USAGE_TIER_TRIAL",
    localName: "TRIAL"
  }, {
    no: 3,
    name: "BUGBOT_USAGE_TIER_PAID",
    localName: "PAID"
  }]),
  BugbotBillingMode = proto3.makeEnum("aiserver.v1.BugbotBillingMode", [{
    no: 0,
    name: "BUGBOT_BILLING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_BILLING_MODE_SEAT",
    localName: "SEAT"
  }, {
    no: 2,
    name: "BUGBOT_BILLING_MODE_TOKEN",
    localName: "TOKEN"
  }]),
  TeamPendingInvitePurchaseState = proto3.makeEnum("aiserver.v1.TeamPendingInvitePurchaseState", [{
    no: 0,
    name: "TEAM_PENDING_INVITE_PURCHASE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_PENDING_INVITE_PURCHASE_STATE_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "TEAM_PENDING_INVITE_PURCHASE_STATE_RETRY_NEEDED",
    localName: "RETRY_NEEDED"
  }, {
    no: 3,
    name: "TEAM_PENDING_INVITE_PURCHASE_STATE_WAITING_ON_GROK",
    localName: "WAITING_ON_GROK"
  }]),
  UnifiedInvoiceKind = proto3.makeEnum("aiserver.v1.UnifiedInvoiceKind", [{
    no: 0,
    name: "UNIFIED_INVOICE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFIED_INVOICE_KIND_SUBSCRIPTION",
    localName: "SUBSCRIPTION"
  }, {
    no: 2,
    name: "UNIFIED_INVOICE_KIND_TOP_UP",
    localName: "TOP_UP"
  }]),
  UnifiedInvoiceStatus = proto3.makeEnum("aiserver.v1.UnifiedInvoiceStatus", [{
    no: 0,
    name: "UNIFIED_INVOICE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFIED_INVOICE_STATUS_PAID",
    localName: "PAID"
  }, {
    no: 2,
    name: "UNIFIED_INVOICE_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "UNIFIED_INVOICE_STATUS_FAILED",
    localName: "FAILED"
  }]),
  UnifiedInvoiceSource = proto3.makeEnum("aiserver.v1.UnifiedInvoiceSource", [{
    no: 0,
    name: "UNIFIED_INVOICE_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFIED_INVOICE_SOURCE_COMMERCE_PLATFORM",
    localName: "COMMERCE_PLATFORM"
  }, {
    no: 2,
    name: "UNIFIED_INVOICE_SOURCE_MC_BILLING",
    localName: "MC_BILLING"
  }, {
    no: 3,
    name: "UNIFIED_INVOICE_SOURCE_STRIPE",
    localName: "STRIPE"
  }]),
  LinearActor = proto3.makeEnum("aiserver.v1.LinearActor", [{
    no: 0,
    name: "LINEAR_ACTOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LINEAR_ACTOR_APP",
    localName: "APP"
  }, {
    no: 2,
    name: "LINEAR_ACTOR_USER",
    localName: "USER"
  }]),
  XaiCursorTeamMergeCheckoutState = proto3.makeEnum("aiserver.v1.XaiCursorTeamMergeCheckoutState", [{
    no: 0,
    name: "XAI_CURSOR_TEAM_MERGE_CHECKOUT_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_CURSOR_TEAM_MERGE_CHECKOUT_STATE_NOT_STARTED",
    localName: "NOT_STARTED"
  }, {
    no: 2,
    name: "XAI_CURSOR_TEAM_MERGE_CHECKOUT_STATE_AWAITING_PAYMENT",
    localName: "AWAITING_PAYMENT"
  }, {
    no: 3,
    name: "XAI_CURSOR_TEAM_MERGE_CHECKOUT_STATE_PAID",
    localName: "PAID"
  }, {
    no: 4,
    name: "XAI_CURSOR_TEAM_MERGE_CHECKOUT_STATE_MERGED",
    localName: "MERGED"
  }]),
  XaiCursorTeamMemberRole = proto3.makeEnum("aiserver.v1.XaiCursorTeamMemberRole", [{
    no: 0,
    name: "XAI_CURSOR_TEAM_MEMBER_ROLE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_CURSOR_TEAM_MEMBER_ROLE_MEMBER",
    localName: "MEMBER"
  }, {
    no: 2,
    name: "XAI_CURSOR_TEAM_MEMBER_ROLE_ADMIN",
    localName: "ADMIN"
  }]),
  XaiCursorTeamMergeGrokTeamsState = proto3.makeEnum("aiserver.v1.XaiCursorTeamMergeGrokTeamsState", [{
    no: 0,
    name: "XAI_CURSOR_TEAM_MERGE_GROK_TEAMS_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_CURSOR_TEAM_MERGE_GROK_TEAMS_STATE_NOT_SIGNED_IN",
    localName: "NOT_SIGNED_IN"
  }, {
    no: 2,
    name: "XAI_CURSOR_TEAM_MERGE_GROK_TEAMS_STATE_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 3,
    name: "XAI_CURSOR_TEAM_MERGE_GROK_TEAMS_STATE_MISSING_SCOPE",
    localName: "MISSING_SCOPE"
  }, {
    no: 4,
    name: "XAI_CURSOR_TEAM_MERGE_GROK_TEAMS_STATE_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  EnsureXaiCursorTeamForMergeOutcome = proto3.makeEnum("aiserver.v1.EnsureXaiCursorTeamForMergeOutcome", [{
    no: 0,
    name: "ENSURE_XAI_CURSOR_TEAM_FOR_MERGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ENSURE_XAI_CURSOR_TEAM_FOR_MERGE_OUTCOME_ENSURED",
    localName: "ENSURED"
  }, {
    no: 2,
    name: "ENSURE_XAI_CURSOR_TEAM_FOR_MERGE_OUTCOME_GROK_ACCOUNT_EXISTS",
    localName: "GROK_ACCOUNT_EXISTS"
  }]),
  XaiCreditTransferOutcome = proto3.makeEnum("aiserver.v1.XaiCreditTransferOutcome", [{
    no: 0,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 2,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_NOT_CONFIGURED",
    localName: "NOT_CONFIGURED"
  }, {
    no: 3,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_FAILED",
    localName: "FAILED"
  }, {
    no: 4,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_NEEDS_RECONCILIATION",
    localName: "NEEDS_RECONCILIATION"
  }, {
    no: 5,
    name: "XAI_CREDIT_TRANSFER_OUTCOME_PENDING",
    localName: "PENDING"
  }]),
  LinearRunOption = proto3.makeEnum("aiserver.v1.LinearRunOption", [{
    no: 0,
    name: "LINEAR_RUN_OPTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LINEAR_RUN_OPTION_AUTOMATICALLY",
    localName: "AUTOMATICALLY"
  }, {
    no: 2,
    name: "LINEAR_RUN_OPTION_BASED_ON_CONDITIONS",
    localName: "BASED_ON_CONDITIONS"
  }, {
    no: 3,
    name: "LINEAR_RUN_OPTION_MANUALLY",
    localName: "MANUALLY"
  }]),
  LabelFilterMode = proto3.makeEnum("aiserver.v1.LabelFilterMode", [{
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
  LinearIssuesOrderBy = proto3.makeEnum("aiserver.v1.LinearIssuesOrderBy", [{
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
  LinearIssueSummariesUnavailableReason = proto3.makeEnum("aiserver.v1.LinearIssueSummariesUnavailableReason", [{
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
  SlackRoutingRuleTargetType = proto3.makeEnum("aiserver.v1.SlackRoutingRuleTargetType", [{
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
  GroupType = proto3.makeEnum("aiserver.v1.GroupType", [{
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
  SpendGroupByCategory = proto3.makeEnum("aiserver.v1.SpendGroupByCategory", [{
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
  SpendType = proto3.makeEnum("aiserver.v1.SpendType", [{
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
  GroupMemberChangeType = proto3.makeEnum("aiserver.v1.GroupMemberChangeType", [{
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
  ScimDirectoryOwnerType = proto3.makeEnum("aiserver.v1.ScimDirectoryOwnerType", [{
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
  ScimDirectoryProvider = proto3.makeEnum("aiserver.v1.ScimDirectoryProvider", [{
    no: 0,
    name: "SCIM_DIRECTORY_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCIM_DIRECTORY_PROVIDER_WORKOS",
    localName: "WORKOS"
  }]),
  ScimTargetMappingTargetType = proto3.makeEnum("aiserver.v1.ScimTargetMappingTargetType", [{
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
  ScimTargetMappingSyncState = proto3.makeEnum("aiserver.v1.ScimTargetMappingSyncState", [{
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
  ScimTargetMappingSourceType = proto3.makeEnum("aiserver.v1.ScimTargetMappingSourceType", [{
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
  ScimTargetMappingRole = proto3.makeEnum("aiserver.v1.ScimTargetMappingRole", [{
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
  AdminNotificationRequestType = proto3.makeEnum("aiserver.v1.AdminNotificationRequestType", [{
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
  TeamCustomerTelemetryDestinationKind = proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationKind", [{
    no: 0,
    name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_OTLP_HTTP",
    localName: "OTLP_HTTP"
  }]),
  TeamCustomerTelemetryDestinationTestSignal = proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestSignal", [{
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
  TeamCustomerTelemetryDestinationTestOutcome = proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestOutcome", [{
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
  TeamCustomerTelemetryDestinationHealthStatus = proto3.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationHealthStatus", [{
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
  InferenceHookMode = proto3.makeEnum("aiserver.v1.InferenceHookMode", [{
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
  InferenceHookSurface = proto3.makeEnum("aiserver.v1.InferenceHookSurface", [{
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
  InferenceHookEndpointStatus = proto3.makeEnum("aiserver.v1.InferenceHookEndpointStatus", [{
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
  BugbotMode = proto3.makeEnum("aiserver.v1.BugbotMode", [{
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
  EventCodeClaimState = proto3.makeEnum("aiserver.v1.EventCodeClaimState", [{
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
  EventCodeCreditDestination = proto3.makeEnum("aiserver.v1.EventCodeCreditDestination", [{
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
  TeamRuleAgentType = proto3.makeEnum("aiserver.v1.TeamRuleAgentType", [{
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
  GlobalCommandAvailability = proto3.makeEnum("aiserver.v1.GlobalCommandAvailability", [{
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
  GlobalCommandSurface = proto3.makeEnum("aiserver.v1.GlobalCommandSurface", [{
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
  DiamondToBugbotMigrationMode = proto3.makeEnum("aiserver.v1.DiamondToBugbotMigrationMode", [{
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
  SharedConversationVisibility = proto3.makeEnum("aiserver.v1.SharedConversationVisibility", [{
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
  SharedCanvasVisibility = proto3.makeEnum("aiserver.v1.SharedCanvasVisibility", [{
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
  CanvasBrand = proto3.makeEnum("aiserver.v1.CanvasBrand", [{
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
  CanvasVisibility = proto3.makeEnum("aiserver.v1.CanvasVisibility", [{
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
  ImposedModel = proto3.makeEnum("aiserver.v1.ImposedModel", [{
    no: 0,
    name: "IMPOSED_MODEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "IMPOSED_MODEL_LATEST_CURSOR_MODEL",
    localName: "LATEST_CURSOR_MODEL"
  }]),
  ImposedModelMode = proto3.makeEnum("aiserver.v1.ImposedModelMode", [{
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
  SmartAutoModelSeverity = proto3.makeEnum("aiserver.v1.SmartAutoModelSeverity", [{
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
  ClaudeCacheTtlPolicy = proto3.makeEnum("aiserver.v1.ClaudeCacheTtlPolicy", [{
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
  IndividualLimitsOptOutOutcome = proto3.makeEnum("aiserver.v1.IndividualLimitsOptOutOutcome", [{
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
  SlackConversationType = proto3.makeEnum("aiserver.v1.SlackConversationType", [{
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
  PluginStatus = proto3.makeEnum("aiserver.v1.PluginStatus", [{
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
  PluginLifecycleState = proto3.makeEnum("aiserver.v1.PluginLifecycleState", [{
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
  XaiEmailEligibilityResultKind = proto3.makeEnum("aiserver.v1.XaiEmailEligibilityResultKind", [{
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
  XaiEmailUnificationStatus = proto3.makeEnum("aiserver.v1.XaiEmailUnificationStatus", [{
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
  PluginPrimitiveType = proto3.makeEnum("aiserver.v1.PluginPrimitiveType", [{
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
  PluginPrimitiveUsageInterval = proto3.makeEnum("aiserver.v1.PluginPrimitiveUsageInterval", [{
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
  EffectivePluginInstallMode = proto3.makeEnum("aiserver.v1.EffectivePluginInstallMode", [{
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
  MarketplaceAccessPrincipalKind = proto3.makeEnum("aiserver.v1.MarketplaceAccessPrincipalKind", [{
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
  TeamMarketplacePluginInstallMode = proto3.makeEnum("aiserver.v1.TeamMarketplacePluginInstallMode", [{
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
  ConnectGithubCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectGithubCallbackRequest", () => [{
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
    T: proto3.getEnumType(ConnectGithubCallbackRequest_Source)
  }, {
    no: 7,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConnectGithubCallbackRequest_Source = proto3.makeEnum("aiserver.v1.ConnectGithubCallbackRequest.Source", [{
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
  ConnectGithubCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectGithubCallbackResponse", () => [{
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
  ScmConnectIntentTarget = proto3.makeMessageType("aiserver.v1.ScmConnectIntentTarget", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: ScmConnectIntentTarget_User,
    oneof: "target"
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    oneof: "target"
  }]),
  ScmConnectIntentTarget_User = proto3.makeMessageType("aiserver.v1.ScmConnectIntentTarget.User", [], {
    localName: "ScmConnectIntentTarget_User"
  }),
  PrepareGithubConnectFlowRequest = proto3.makeMessageType("aiserver.v1.PrepareGithubConnectFlowRequest", () => [{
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
    T: proto3.getEnumType(PrepareGithubConnectFlowRequest_Source)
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
    T: ScmConnectIntentTarget,
    opt: !0
  }, {
    no: 7,
    name: "connect_source",
    kind: "enum",
    T: proto3.getEnumType(ScmConnectIntentSource),
    opt: !0
  }, {
    no: 8,
    name: "completion_binding",
    kind: "enum",
    T: proto3.getEnumType(PrepareGithubConnectFlowRequest_CompletionBinding)
  }, {
    no: 9,
    name: "grok_bot_callback_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PrepareGithubConnectFlowRequest_Source = proto3.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.Source", [{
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
  PrepareGithubConnectFlowRequest_CompletionBinding = proto3.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.CompletionBinding", [{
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
  }])