J9n = t.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestSignal", [{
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
  Q9n = t.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationTestOutcome", [{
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
  Z9n = t.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationHealthStatus", [{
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
  Ly = t.makeEnum("aiserver.v1.InferenceHookMode", [{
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
  Bw = t.makeEnum("aiserver.v1.InferenceHookSurface", [{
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
  eUn = t.makeEnum("aiserver.v1.InferenceHookEndpointStatus", [{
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
  Cu = t.makeEnum("aiserver.v1.BugbotMode", [{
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
  Qee = t.makeEnum("aiserver.v1.EventCodeClaimState", [{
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
  Zee = t.makeEnum("aiserver.v1.EventCodeCreditDestination", [{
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
  vg = t.makeEnum("aiserver.v1.TeamRuleAgentType", [{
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
  nUn = t.makeEnum("aiserver.v1.GlobalCommandAvailability", [{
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
  ene = t.makeEnum("aiserver.v1.GlobalCommandSurface", [{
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
  aUn = t.makeEnum("aiserver.v1.DiamondToBugbotMigrationMode", [{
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
  Iu = t.makeEnum("aiserver.v1.SharedConversationVisibility", [{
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
  Fw = t.makeEnum("aiserver.v1.SharedCanvasVisibility", [{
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
  tUn = t.makeEnum("aiserver.v1.CanvasBrand", [{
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
  qw = t.makeEnum("aiserver.v1.CanvasVisibility", [{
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
  rUn = t.makeEnum("aiserver.v1.ImposedModel", [{
    no: 0,
    name: "IMPOSED_MODEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "IMPOSED_MODEL_LATEST_CURSOR_MODEL",
    localName: "LATEST_CURSOR_MODEL"
  }]),
  sUn = t.makeEnum("aiserver.v1.ImposedModelMode", [{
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
  oUn = t.makeEnum("aiserver.v1.SmartAutoModelSeverity", [{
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
  nne = t.makeEnum("aiserver.v1.ClaudeCacheTtlPolicy", [{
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
  iUn = t.makeEnum("aiserver.v1.IndividualLimitsOptOutOutcome", [{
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
  lUn = t.makeEnum("aiserver.v1.SlackConversationType", [{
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
  mUn = t.makeEnum("aiserver.v1.PluginStatus", [{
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
  cUn = t.makeEnum("aiserver.v1.PluginLifecycleState", [{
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
  dUn = t.makeEnum("aiserver.v1.XaiEmailEligibilityResultKind", [{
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
  uUn = t.makeEnum("aiserver.v1.XaiEmailUnificationStatus", [{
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
  ane = t.makeEnum("aiserver.v1.PluginPrimitiveType", [{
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
  pUn = t.makeEnum("aiserver.v1.PluginPrimitiveUsageInterval", [{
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
  _Un = t.makeEnum("aiserver.v1.EffectivePluginInstallMode", [{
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
  TUn = t.makeEnum("aiserver.v1.MarketplaceAccessPrincipalKind", [{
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
  Hw = t.makeEnum("aiserver.v1.TeamMarketplacePluginInstallMode", [{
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
  gUn = t.makeMessageType("aiserver.v1.ConnectGithubCallbackRequest", () => [{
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
    T: t.getEnumType(kUn)
  }, {
    no: 7,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  kUn = t.makeEnum("aiserver.v1.ConnectGithubCallbackRequest.Source", [{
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
  vUn = t.makeMessageType("aiserver.v1.ConnectGithubCallbackResponse", () => [{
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
  tne = t.makeMessageType("aiserver.v1.ScmConnectIntentTarget", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: hUn,
    oneof: "target"
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    oneof: "target"
  }]),
  hUn = t.makeMessageType("aiserver.v1.ScmConnectIntentTarget.User", [], {
    localName: "ScmConnectIntentTarget_User"
  }),
  fUn = t.makeMessageType("aiserver.v1.PrepareGithubConnectFlowRequest", () => [{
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
    T: t.getEnumType(EUn)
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
    T: tne,
    opt: !0
  }, {
    no: 7,
    name: "connect_source",
    kind: "enum",
    T: t.getEnumType(See),
    opt: !0
  }, {
    no: 8,
    name: "completion_binding",
    kind: "enum",
    T: t.getEnumType(RUn)
  }, {
    no: 9,
    name: "grok_bot_callback_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  EUn = t.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.Source", [{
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
  RUn = t.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.CompletionBinding", [{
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
  SUn = t.makeMessageType("aiserver.v1.PrepareGithubConnectFlowResponse", () => [{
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
  yUn = t.makeMessageType("aiserver.v1.CompleteGithubConnectFlowRequest", () => [{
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
  CUn = t.makeMessageType("aiserver.v1.CompleteGithubConnectFlowResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(IUn)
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
  IUn = t.makeEnum("aiserver.v1.CompleteGithubConnectFlowResponse.Outcome", [{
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
  AUn = t.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppRequest", () => [{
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
  NUn = t.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppResponse", () => [{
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
  MUn = t.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppRequest", () => [{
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
  OUn = t.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppResponse", () => [{
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PUn = t.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  bUn = t.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: DUn,
    repeated: !0
  }, {
    no: 2,
    name: "can_manage",
    kind: "scalar",
    T: 8
  }]),
  DUn = t.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse.GithubEnterpriseApp", () => [{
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
  UUn = t.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  wUn = t.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppResponse", []),
  LUn = t.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceRequest", () => [{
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
  GUn = t.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceResponse", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  xUn = t.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  BUn = t.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse", () => [{
    no: 1,
    name: "instances",
    kind: "message",
    T: FUn,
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
  FUn = t.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance", () => [{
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
  qUn = t.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenRequest", () => [{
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
  HUn = t.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenResponse", []),
  VUn = t.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretRequest", () => [{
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
  WUn = t.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretResponse", []),
  KUn = t.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceRequest", () => [{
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
  }]),
  $Un = t.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceResponse", []),
  zUn = t.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceRequest", () => [{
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
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  YUn = t.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceResponse", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  jUn = t.makeMessageType("aiserver.v1.ListBitbucketServerInstancesRequest", []),
  XUn = t.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse", () => [{
    no: 1,
    name: "instances",
    kind: "message",
    T: JUn,
    repeated: !0
  }]),
  JUn = t.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse.BitbucketServerInstance", () => [{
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
    name: "external_host",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "can_delete",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "service_account_token_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "browser_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "outbound_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "oauth_app_configured",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "current_user_connected",
    kind: "scalar",
    T: 8
  }], {
    localName: "ListBitbucketServerInstancesResponse_BitbucketServerInstance"
  }),
  QUn = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "set_token",
    kind: "message",
    T: ZUn,
    oneof: "action"
  }, {
    no: 3,
    name: "clear_token",
    kind: "message",
    T: ewn,
    oneof: "action"
  }]),
  ZUn = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.SetToken", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }], {
    localName: "UpdateBitbucketServerInstanceTokenRequest_SetToken"
  }),
  ewn = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.ClearToken", [], {
    localName: "UpdateBitbucketServerInstanceTokenRequest_ClearToken"
  }),
  nwn = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenResponse", []),
  awn = t.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }]),
  twn = t.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceResponse", []),
  rwn = t.makeMessageType("aiserver.v1.SyncGitlabReposRequest", () => [{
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
  swn = t.makeMessageType("aiserver.v1.SyncGitlabReposResponse", () => [{
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  own = t.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusRequest", () => [{
    no: 1,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9
  }]),
  iwn = t.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(yDn)
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repos_populated",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  lwn = t.makeMessageType("aiserver.v1.ConfirmGithubInstallationRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "confirmation_code",
    kind: "scalar",
    T: 9
  }]),
  mwn = t.makeMessageType("aiserver.v1.ConfirmGithubInstallationResponse", () => [{
    no: 1,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cwn = t.makeMessageType("aiserver.v1.RegisterGithubCursorCodeRequest", () => [{
    no: 1,
    name: "github_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "connect_target",
    kind: "message",
    T: tne,
    opt: !0
  }, {
    no: 5,
    name: "connect_source",
    kind: "enum",
    T: t.getEnumType(See),
    opt: !0
  }]),
  dwn = t.makeMessageType("aiserver.v1.RegisterGithubCursorCodeResponse", () => [{
    no: 1,
    name: "cursor_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "should_install",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "ghe_hostname",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "ghe_app_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "ghe_client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "github_oauth_client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "github_app_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "ghe_app_html_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uwn = t.makeMessageType("aiserver.v1.DisconnectGithubRequest", () => [{
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "user_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  pwn = t.makeMessageType("aiserver.v1.DisconnectGithubResponse", () => [{
    no: 1,
    name: "removed_connections_count",
    kind: "scalar",
    T: 5
  }]),
  _wn = t.makeMessageType("aiserver.v1.UpdateFastRequestsRequest", () => [{
    no: 1,
    name: "request_quota",
    kind: "scalar",
    T: 5
  }]),
  Twn = t.makeMessageType("aiserver.v1.UpdateFastRequestsResponse", []),
  gwn = t.makeMessageType("aiserver.v1.GetFastRequestsRequest", []),
  kwn = t.makeMessageType("aiserver.v1.GetFastRequestsResponse", () => [{
    no: 1,
    name: "request_quota",
    kind: "scalar",
    T: 5
  }]),
  vwn = t.makeMessageType("aiserver.v1.DeleteAccountRequest", []),
  hwn = t.makeMessageType("aiserver.v1.DeleteAccountResponse", []),
  fwn = t.makeMessageType("aiserver.v1.GetAccountSettingsRequest", []),
  Ewn = t.makeMessageType("aiserver.v1.AccountSettings", () => [{
    no: 1,
    name: "profile",
    kind: "message",
    T: Rwn
  }, {
    no: 2,
    name: "xai_link",
    kind: "message",
    T: Swn
  }, {
    no: 3,
    name: "cursor",
    kind: "message",
    T: ywn
  }]),
  Rwn = t.makeMessageType("aiserver.v1.AccountProfile", () => [{
    no: 1,
    name: "given_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "family_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "profile_image_url",
    kind: "scalar",
    T: 9
  }]),
  Swn = t.makeMessageType("aiserver.v1.AccountXaiLink", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(CDn)
  }]),
  ywn = t.makeMessageType("aiserver.v1.AccountCursorControls", () => [{
    no: 1,
    name: "on_paid_team",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pricing_opted_out",
    kind: "scalar",
    T: 8
  }]),
  Cwn = t.makeMessageType("aiserver.v1.CreateAccountHandoffRequest", () => [{
    no: 1,
    name: "target",
    kind: "enum",
    T: t.getEnumType(IDn)
  }]),
  Iwn = t.makeMessageType("aiserver.v1.CreateAccountHandoffResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signed_in",
    kind: "scalar",
    T: 8
  }]),
  Gy = t.makeMessageType("aiserver.v1.AccountCollapseRun", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sources",
    kind: "message",
    T: Awn,
    repeated: !0
  }, {
    no: 5,
    name: "created_at",
    kind: "message",
    T: D
  }, {
    no: 6,
    name: "updated_at",
    kind: "message",
    T: D
  }]),
  Awn = t.makeMessageType("aiserver.v1.AccountCollapseRunSource", () => [{
    no: 1,
    name: "source_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "steps",
    kind: "message",
    T: Nwn,
    repeated: !0
  }, {
    no: 4,
    name: "total_steps",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "done_steps",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "progress_percent",
    kind: "scalar",
    T: 5
  }]),
  Nwn = t.makeMessageType("aiserver.v1.AccountCollapseStep", () => [{
    no: 1,
    name: "step_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "attempt_count",
    kind: "scalar",
    T: 5
  }])