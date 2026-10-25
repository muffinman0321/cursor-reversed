BackgroundComposerSecretLevel = proto3.makeEnum("aiserver.v1.BackgroundComposerSecretLevel", [{
    no: 0,
    name: "BACKGROUND_COMPOSER_SECRET_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BACKGROUND_COMPOSER_SECRET_LEVEL_ENVIRONMENT_VARIABLE",
    localName: "ENVIRONMENT_VARIABLE"
  }, {
    no: 2,
    name: "BACKGROUND_COMPOSER_SECRET_LEVEL_INJECTED_SECRET",
    localName: "INJECTED_SECRET"
  }, {
    no: 3,
    name: "BACKGROUND_COMPOSER_SECRET_LEVEL_BUILD_SECRET",
    localName: "BUILD_SECRET"
  }]),
  BackgroundComposerSecretSurface = proto3.makeEnum("aiserver.v1.BackgroundComposerSecretSurface", [{
    no: 0,
    name: "BACKGROUND_COMPOSER_SECRET_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BACKGROUND_COMPOSER_SECRET_SURFACE_CLOUD_AGENT",
    localName: "CLOUD_AGENT"
  }, {
    no: 2,
    name: "BACKGROUND_COMPOSER_SECRET_SURFACE_GROK_BOT",
    localName: "GROK_BOT"
  }]),
  TeamMcpPlacementDefault = proto3.makeEnum("aiserver.v1.TeamMcpPlacementDefault", [{
    no: 0,
    name: "TEAM_MCP_PLACEMENT_DEFAULT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_MCP_PLACEMENT_DEFAULT_UNSET",
    localName: "UNSET"
  }, {
    no: 2,
    name: "TEAM_MCP_PLACEMENT_DEFAULT_CLIENT",
    localName: "CLIENT"
  }]),
  McpServedBy = proto3.makeEnum("aiserver.v1.McpServedBy", [{
    no: 0,
    name: "MCP_SERVED_BY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_SERVED_BY_CURSOR",
    localName: "CURSOR"
  }, {
    no: 2,
    name: "MCP_SERVED_BY_GROK",
    localName: "GROK"
  }]),
  McpOAuthRefreshLockExecutorKind = proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockExecutorKind", [{
    no: 0,
    name: "MCP_O_AUTH_REFRESH_LOCK_EXECUTOR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_O_AUTH_REFRESH_LOCK_EXECUTOR_KIND_LOCAL_IDE",
    localName: "LOCAL_IDE"
  }, {
    no: 2,
    name: "MCP_O_AUTH_REFRESH_LOCK_EXECUTOR_KIND_REMOTE_EXTENSION_HOST",
    localName: "REMOTE_EXTENSION_HOST"
  }]),
  McpOAuthRefreshLockBeginOutcome = proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockBeginOutcome", [{
    no: 0,
    name: "MCP_O_AUTH_REFRESH_LOCK_BEGIN_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_O_AUTH_REFRESH_LOCK_BEGIN_OUTCOME_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 2,
    name: "MCP_O_AUTH_REFRESH_LOCK_BEGIN_OUTCOME_WOULD_ACQUIRE",
    localName: "WOULD_ACQUIRE"
  }, {
    no: 3,
    name: "MCP_O_AUTH_REFRESH_LOCK_BEGIN_OUTCOME_WOULD_WAIT",
    localName: "WOULD_WAIT"
  }, {
    no: 4,
    name: "MCP_O_AUTH_REFRESH_LOCK_BEGIN_OUTCOME_REDIS_ERROR",
    localName: "REDIS_ERROR"
  }]),
  McpOAuthRefreshLockReleaseReason = proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockReleaseReason", [{
    no: 0,
    name: "MCP_O_AUTH_REFRESH_LOCK_RELEASE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_O_AUTH_REFRESH_LOCK_RELEASE_REASON_COMPLETE",
    localName: "COMPLETE"
  }, {
    no: 2,
    name: "MCP_O_AUTH_REFRESH_LOCK_RELEASE_REASON_ERROR",
    localName: "ERROR"
  }, {
    no: 3,
    name: "MCP_O_AUTH_REFRESH_LOCK_RELEASE_REASON_ABANDONED",
    localName: "ABANDONED"
  }]),
  McpConnectorAuthState = proto3.makeEnum("aiserver.v1.McpConnectorAuthState", [{
    no: 0,
    name: "MCP_CONNECTOR_AUTH_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_CONNECTOR_AUTH_STATE_SIGNED_IN",
    localName: "SIGNED_IN"
  }, {
    no: 2,
    name: "MCP_CONNECTOR_AUTH_STATE_SIGNED_OUT",
    localName: "SIGNED_OUT"
  }, {
    no: 3,
    name: "MCP_CONNECTOR_AUTH_STATE_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  CycleType = proto3.makeEnum("aiserver.v1.CycleType", [{
    no: 0,
    name: "CYCLE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CYCLE_TYPE_MONTH",
    localName: "MONTH"
  }, {
    no: 2,
    name: "CYCLE_TYPE_START_TIME",
    localName: "START_TIME"
  }]),
  SpendLimitPolicyScope = proto3.makeEnum("aiserver.v1.SpendLimitPolicyScope", [{
    no: 0,
    name: "SPEND_LIMIT_POLICY_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SPEND_LIMIT_POLICY_SCOPE_TEAM_TOTAL",
    localName: "TEAM_TOTAL"
  }, {
    no: 2,
    name: "SPEND_LIMIT_POLICY_SCOPE_TEAM_MEMBER_DEFAULT",
    localName: "TEAM_MEMBER_DEFAULT"
  }, {
    no: 3,
    name: "SPEND_LIMIT_POLICY_SCOPE_GROUP_MEMBER_DEFAULT",
    localName: "GROUP_MEMBER_DEFAULT"
  }]),
  SpendLimitPolicyType = proto3.makeEnum("aiserver.v1.SpendLimitPolicyType", [{
    no: 0,
    name: "SPEND_LIMIT_POLICY_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SPEND_LIMIT_POLICY_TYPE_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "SPEND_LIMIT_POLICY_TYPE_HARD",
    localName: "HARD"
  }, {
    no: 3,
    name: "SPEND_LIMIT_POLICY_TYPE_SOFT",
    localName: "SOFT"
  }]),
  TeamRole = proto3.makeEnum("aiserver.v1.TeamRole", [{
    no: 0,
    name: "TEAM_ROLE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_ROLE_OWNER",
    localName: "OWNER"
  }, {
    no: 2,
    name: "TEAM_ROLE_MEMBER",
    localName: "MEMBER"
  }, {
    no: 3,
    name: "TEAM_ROLE_FREE_OWNER",
    localName: "FREE_OWNER"
  }, {
    no: 4,
    name: "TEAM_ROLE_REMOVED",
    localName: "REMOVED"
  }]),
  TeamMemberBillingTier = proto3.makeEnum("aiserver.v1.TeamMemberBillingTier", [{
    no: 0,
    name: "TEAM_MEMBER_BILLING_TIER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_MEMBER_BILLING_TIER_TIER_1000",
    localName: "TIER_1000"
  }, {
    no: 2,
    name: "TEAM_MEMBER_BILLING_TIER_TIER_2000",
    localName: "TIER_2000"
  }]),
  MergedTeamSeatTier = proto3.makeEnum("aiserver.v1.MergedTeamSeatTier", [{
    no: 0,
    name: "MERGED_TEAM_SEAT_TIER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGED_TEAM_SEAT_TIER_FREE",
    localName: "FREE"
  }, {
    no: 2,
    name: "MERGED_TEAM_SEAT_TIER_PLUS",
    localName: "PLUS"
  }, {
    no: 3,
    name: "MERGED_TEAM_SEAT_TIER_SUPER",
    localName: "SUPER"
  }, {
    no: 4,
    name: "MERGED_TEAM_SEAT_TIER_ULTRA",
    localName: "ULTRA"
  }, {
    no: 5,
    name: "MERGED_TEAM_SEAT_TIER_PREMIUM",
    localName: "PREMIUM"
  }]),
  PrivateInferenceEnablement = proto3.makeEnum("aiserver.v1.PrivateInferenceEnablement", [{
    no: 0,
    name: "PRIVATE_INFERENCE_ENABLEMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_INFERENCE_ENABLEMENT_ENABLED",
    localName: "ENABLED"
  }, {
    no: 2,
    name: "PRIVATE_INFERENCE_ENABLEMENT_DISABLED",
    localName: "DISABLED"
  }]),
  PrepaidBillingMode = proto3.makeEnum("aiserver.v1.PrepaidBillingMode", [{
    no: 0,
    name: "PREPAID_BILLING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PREPAID_BILLING_MODE_ON_DEMAND",
    localName: "ON_DEMAND"
  }, {
    no: 2,
    name: "PREPAID_BILLING_MODE_PREPAID",
    localName: "PREPAID"
  }]),
  XaiCommerceBearerPurpose = proto3.makeEnum("aiserver.v1.XaiCommerceBearerPurpose", [{
    no: 0,
    name: "XAI_COMMERCE_BEARER_PURPOSE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_COMMERCE_BEARER_PURPOSE_BROWSER_COMMERCE",
    localName: "BROWSER_COMMERCE"
  }, {
    no: 2,
    name: "XAI_COMMERCE_BEARER_PURPOSE_PREPAID_TOP_UP",
    localName: "PREPAID_TOP_UP"
  }]),
  XaiCommerceBearerTokenSource = proto3.makeEnum("aiserver.v1.XaiCommerceBearerTokenSource", [{
    no: 0,
    name: "XAI_COMMERCE_BEARER_TOKEN_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_COMMERCE_BEARER_TOKEN_SOURCE_PARTNER_JWT",
    localName: "PARTNER_JWT"
  }, {
    no: 2,
    name: "XAI_COMMERCE_BEARER_TOKEN_SOURCE_DEV_OVERRIDE",
    localName: "DEV_OVERRIDE"
  }]),
  XaiCommerceBearerRefusalReason = proto3.makeEnum("aiserver.v1.XaiCommerceBearerRefusalReason", [{
    no: 0,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 2,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_INTERACTIVE_ONLY",
    localName: "INTERACTIVE_ONLY"
  }, {
    no: 3,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_NOT_CONFIGURED",
    localName: "NOT_CONFIGURED"
  }, {
    no: 4,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_NOT_LINKED",
    localName: "NOT_LINKED"
  }, {
    no: 5,
    name: "XAI_COMMERCE_BEARER_REFUSAL_REASON_RATE_LIMITED",
    localName: "RATE_LIMITED"
  }]),
  SlackConnectSource = proto3.makeEnum("aiserver.v1.SlackConnectSource", [{
    no: 0,
    name: "SLACK_CONNECT_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SLACK_CONNECT_SOURCE_LEGACY_UNKNOWN",
    localName: "LEGACY_UNKNOWN"
  }, {
    no: 2,
    name: "SLACK_CONNECT_SOURCE_GLASS_CHECKLIST",
    localName: "GLASS_CHECKLIST"
  }, {
    no: 3,
    name: "SLACK_CONNECT_SOURCE_GLASS_SETTINGS",
    localName: "GLASS_SETTINGS"
  }, {
    no: 4,
    name: "SLACK_CONNECT_SOURCE_GLASS_AUTOMATIONS",
    localName: "GLASS_AUTOMATIONS"
  }, {
    no: 5,
    name: "SLACK_CONNECT_SOURCE_IDE_SETTINGS",
    localName: "IDE_SETTINGS"
  }, {
    no: 6,
    name: "SLACK_CONNECT_SOURCE_IDE_IN_APP_AD",
    localName: "IDE_IN_APP_AD"
  }, {
    no: 7,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_INTEGRATIONS",
    localName: "DASHBOARD_INTEGRATIONS"
  }, {
    no: 8,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_OVERVIEW",
    localName: "DASHBOARD_OVERVIEW"
  }, {
    no: 9,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_SETUP_PROGRESS",
    localName: "DASHBOARD_SETUP_PROGRESS"
  }, {
    no: 10,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_CHECKLIST",
    localName: "DASHBOARD_CHECKLIST"
  }, {
    no: 11,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_AUTOMATIONS",
    localName: "DASHBOARD_AUTOMATIONS"
  }, {
    no: 12,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_SLACK_SETTINGS",
    localName: "DASHBOARD_SLACK_SETTINGS"
  }, {
    no: 13,
    name: "SLACK_CONNECT_SOURCE_DASHBOARD_SAND_SETUP",
    localName: "DASHBOARD_SAND_SETUP"
  }, {
    no: 14,
    name: "SLACK_CONNECT_SOURCE_CLOUD_ENVIRONMENT_ONBOARDING",
    localName: "CLOUD_ENVIRONMENT_ONBOARDING"
  }, {
    no: 15,
    name: "SLACK_CONNECT_SOURCE_MANAGED_AGENTS",
    localName: "MANAGED_AGENTS"
  }, {
    no: 16,
    name: "SLACK_CONNECT_SOURCE_REVIEW_SETTINGS",
    localName: "REVIEW_SETTINGS"
  }, {
    no: 17,
    name: "SLACK_CONNECT_SOURCE_SAND_LISTENER",
    localName: "SAND_LISTENER"
  }, {
    no: 18,
    name: "SLACK_CONNECT_SOURCE_EMAIL",
    localName: "EMAIL"
  }, {
    no: 19,
    name: "SLACK_CONNECT_SOURCE_PUBLIC_INSTALL",
    localName: "PUBLIC_INSTALL"
  }, {
    no: 20,
    name: "SLACK_CONNECT_SOURCE_PUBLIC_INSTALL_USER_SCOPES",
    localName: "PUBLIC_INSTALL_USER_SCOPES"
  }, {
    no: 21,
    name: "SLACK_CONNECT_SOURCE_SLACK_AUTH_PROMPT",
    localName: "SLACK_AUTH_PROMPT"
  }, {
    no: 22,
    name: "SLACK_CONNECT_SOURCE_SLACK_LINK_UNFURL",
    localName: "SLACK_LINK_UNFURL"
  }]),
  SlackConnectSite = proto3.makeEnum("aiserver.v1.SlackConnectSite", [{
    no: 0,
    name: "SLACK_CONNECT_SITE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SLACK_CONNECT_SITE_CURSOR",
    localName: "CURSOR"
  }, {
    no: 2,
    name: "SLACK_CONNECT_SITE_GROK",
    localName: "GROK"
  }]),
  ContactImportProvider = proto3.makeEnum("aiserver.v1.ContactImportProvider", [{
    no: 0,
    name: "CONTACT_IMPORT_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTACT_IMPORT_PROVIDER_SLACK",
    localName: "SLACK"
  }, {
    no: 2,
    name: "CONTACT_IMPORT_PROVIDER_GOOGLE",
    localName: "GOOGLE"
  }]),
  ContactImportSyncRunStatus = proto3.makeEnum("aiserver.v1.ContactImportSyncRunStatus", [{
    no: 0,
    name: "CONTACT_IMPORT_SYNC_RUN_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTACT_IMPORT_SYNC_RUN_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "CONTACT_IMPORT_SYNC_RUN_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 3,
    name: "CONTACT_IMPORT_SYNC_RUN_STATUS_SUPERSEDED",
    localName: "SUPERSEDED"
  }, {
    no: 4,
    name: "CONTACT_IMPORT_SYNC_RUN_STATUS_FAILED",
    localName: "FAILED"
  }]),
  GrokAdminOutcome = proto3.makeEnum("aiserver.v1.GrokAdminOutcome", [{
    no: 0,
    name: "GROK_ADMIN_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_OUTCOME_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "GROK_ADMIN_OUTCOME_TEAM_NOT_MERGED",
    localName: "TEAM_NOT_MERGED"
  }, {
    no: 3,
    name: "GROK_ADMIN_OUTCOME_ACCOUNT_NOT_LINKED",
    localName: "ACCOUNT_NOT_LINKED"
  }, {
    no: 4,
    name: "GROK_ADMIN_OUTCOME_NOT_ADMIN",
    localName: "NOT_ADMIN"
  }, {
    no: 5,
    name: "GROK_ADMIN_OUTCOME_BLOCKED_BY_SECURITY",
    localName: "BLOCKED_BY_SECURITY"
  }, {
    no: 6,
    name: "GROK_ADMIN_OUTCOME_NOT_AVAILABLE",
    localName: "NOT_AVAILABLE"
  }, {
    no: 7,
    name: "GROK_ADMIN_OUTCOME_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  GrokAdminFeatureControlField = proto3.makeEnum("aiserver.v1.GrokAdminFeatureControlField", [{
    no: 0,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_FILE_UPLOADS",
    localName: "ENABLE_FILE_UPLOADS"
  }, {
    no: 2,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_IMAGE_UPLOADS",
    localName: "ENABLE_IMAGE_UPLOADS"
  }, {
    no: 3,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_WEB_SEARCH",
    localName: "ENABLE_WEB_SEARCH"
  }, {
    no: 4,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_X_SEARCH",
    localName: "ENABLE_X_SEARCH"
  }, {
    no: 5,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_VOICE_MODE",
    localName: "ENABLE_VOICE_MODE"
  }, {
    no: 6,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_IMAGINE",
    localName: "ENABLE_IMAGINE"
  }, {
    no: 7,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_IMAGINE_CHAT",
    localName: "ENABLE_IMAGINE_CHAT"
  }, {
    no: 8,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_GROK_CHAT",
    localName: "ENABLE_GROK_CHAT"
  }, {
    no: 9,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_DICTATION",
    localName: "ENABLE_DICTATION"
  }, {
    no: 10,
    name: "GROK_ADMIN_FEATURE_CONTROL_FIELD_ENABLE_BOTS",
    localName: "ENABLE_BOTS"
  }]),
  GrokUserDataControlsStatus = proto3.makeEnum("aiserver.v1.GrokUserDataControlsStatus", [{
    no: 0,
    name: "GROK_USER_DATA_CONTROLS_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_USER_DATA_CONTROLS_STATUS_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 3,
    name: "GROK_USER_DATA_CONTROLS_STATUS_NOT_LINKED",
    localName: "NOT_LINKED"
  }, {
    no: 4,
    name: "GROK_USER_DATA_CONTROLS_STATUS_REFUSED",
    localName: "REFUSED"
  }, {
    no: 5,
    name: "GROK_USER_DATA_CONTROLS_STATUS_NO_ACCESS",
    localName: "NO_ACCESS"
  }, {
    no: 6,
    name: "GROK_USER_DATA_CONTROLS_STATUS_CURSOR_ONLY_ENTERPRISE",
    localName: "CURSOR_ONLY_ENTERPRISE"
  }]),
  GrokAdminConversationSharingScope = proto3.makeEnum("aiserver.v1.GrokAdminConversationSharingScope", [{
    no: 0,
    name: "GROK_ADMIN_CONVERSATION_SHARING_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_CONVERSATION_SHARING_SCOPE_PUBLIC",
    localName: "PUBLIC"
  }, {
    no: 2,
    name: "GROK_ADMIN_CONVERSATION_SHARING_SCOPE_ORGANIZATION",
    localName: "ORGANIZATION"
  }, {
    no: 3,
    name: "GROK_ADMIN_CONVERSATION_SHARING_SCOPE_TEAM",
    localName: "TEAM"
  }, {
    no: 4,
    name: "GROK_ADMIN_CONVERSATION_SHARING_SCOPE_PRIVATE",
    localName: "PRIVATE"
  }]),
  GrokAdminProjectSharingScope = proto3.makeEnum("aiserver.v1.GrokAdminProjectSharingScope", [{
    no: 0,
    name: "GROK_ADMIN_PROJECT_SHARING_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_PROJECT_SHARING_SCOPE_ORGANIZATION",
    localName: "ORGANIZATION"
  }, {
    no: 2,
    name: "GROK_ADMIN_PROJECT_SHARING_SCOPE_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "GROK_ADMIN_PROJECT_SHARING_SCOPE_PRIVATE",
    localName: "PRIVATE"
  }]),
  GrokAdminSkillSharingScope = proto3.makeEnum("aiserver.v1.GrokAdminSkillSharingScope", [{
    no: 0,
    name: "GROK_ADMIN_SKILL_SHARING_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_SKILL_SHARING_SCOPE_ORGANIZATION",
    localName: "ORGANIZATION"
  }, {
    no: 2,
    name: "GROK_ADMIN_SKILL_SHARING_SCOPE_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "GROK_ADMIN_SKILL_SHARING_SCOPE_PRIVATE",
    localName: "PRIVATE"
  }]),
  GrokAdminOrganizationRetentionUpdate = proto3.makeEnum("aiserver.v1.GrokAdminOrganizationRetentionUpdate", [{
    no: 0,
    name: "GROK_ADMIN_ORGANIZATION_RETENTION_UPDATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_ADMIN_ORGANIZATION_RETENTION_UPDATE_SET_DAYS",
    localName: "SET_DAYS"
  }, {
    no: 2,
    name: "GROK_ADMIN_ORGANIZATION_RETENTION_UPDATE_KEEP_FOREVER",
    localName: "KEEP_FOREVER"
  }, {
    no: 3,
    name: "GROK_ADMIN_ORGANIZATION_RETENTION_UPDATE_CLEAR",
    localName: "CLEAR"
  }]),
  ServiceTokenOwnerType = proto3.makeEnum("aiserver.v1.ServiceTokenOwnerType", [{
    no: 0,
    name: "SERVICE_TOKEN_OWNER_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SERVICE_TOKEN_OWNER_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "SERVICE_TOKEN_OWNER_TYPE_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "SERVICE_TOKEN_OWNER_TYPE_ORGANIZATION",
    localName: "ORGANIZATION"
  }]),
  ProtectedGitProvider = proto3.makeEnum("aiserver.v1.ProtectedGitProvider", [{
    no: 0,
    name: "PROTECTED_GIT_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROTECTED_GIT_PROVIDER_GITHUB",
    localName: "GITHUB"
  }, {
    no: 2,
    name: "PROTECTED_GIT_PROVIDER_GITLAB",
    localName: "GITLAB"
  }, {
    no: 3,
    name: "PROTECTED_GIT_PROVIDER_GITHUB_ENTERPRISE",
    localName: "GITHUB_ENTERPRISE"
  }, {
    no: 4,
    name: "PROTECTED_GIT_PROVIDER_GITLAB_SELF_HOSTED",
    localName: "GITLAB_SELF_HOSTED"
  }, {
    no: 5,
    name: "PROTECTED_GIT_PROVIDER_ORIGIN",
    localName: "ORIGIN"
  }, {
    no: 6,
    name: "PROTECTED_GIT_PROVIDER_BITBUCKET",
    localName: "BITBUCKET"
  }]),
  FirstPartyPluginMode = proto3.makeEnum("aiserver.v1.FirstPartyPluginMode", [{
    no: 0,
    name: "FIRST_PARTY_PLUGIN_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FIRST_PARTY_PLUGIN_MODE_ENABLE_ALL",
    localName: "ENABLE_ALL"
  }, {
    no: 2,
    name: "FIRST_PARTY_PLUGIN_MODE_ALLOWLIST",
    localName: "ALLOWLIST"
  }]),
  AutoCreatePrMode = proto3.makeEnum("aiserver.v1.AutoCreatePrMode", [{
    no: 0,
    name: "AUTO_CREATE_PR_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTO_CREATE_PR_MODE_ALWAYS",
    localName: "ALWAYS"
  }, {
    no: 2,
    name: "AUTO_CREATE_PR_MODE_SINGLE",
    localName: "SINGLE"
  }, {
    no: 3,
    name: "AUTO_CREATE_PR_MODE_NEVER",
    localName: "NEVER"
  }]),
  PrReviewOpenDestinationMode = proto3.makeEnum("aiserver.v1.PrReviewOpenDestinationMode", [{
    no: 0,
    name: "PR_REVIEW_OPEN_DESTINATION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PR_REVIEW_OPEN_DESTINATION_MODE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 2,
    name: "PR_REVIEW_OPEN_DESTINATION_MODE_GRAPHITE",
    localName: "GRAPHITE"
  }, {
    no: 3,
    name: "PR_REVIEW_OPEN_DESTINATION_MODE_REVIEW_CURSOR",
    localName: "REVIEW_CURSOR"
  }]),
  PrReviewOpenSurfaceMode = proto3.makeEnum("aiserver.v1.PrReviewOpenSurfaceMode", [{
    no: 0,
    name: "PR_REVIEW_OPEN_SURFACE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PR_REVIEW_OPEN_SURFACE_MODE_IN_APP",
    localName: "IN_APP"
  }, {
    no: 2,
    name: "PR_REVIEW_OPEN_SURFACE_MODE_EXTERNAL_BROWSER",
    localName: "EXTERNAL_BROWSER"
  }]),
  GithubArtifactPostingMode = proto3.makeEnum("aiserver.v1.GithubArtifactPostingMode", [{
    no: 0,
    name: "GITHUB_ARTIFACT_POSTING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GITHUB_ARTIFACT_POSTING_MODE_POST_ARTIFACT",
    localName: "POST_ARTIFACT"
  }, {
    no: 2,
    name: "GITHUB_ARTIFACT_POSTING_MODE_LINK_ONLY",
    localName: "LINK_ONLY"
  }]),
  PublicArtifactSharingMode = proto3.makeEnum("aiserver.v1.PublicArtifactSharingMode", [{
    no: 0,
    name: "PUBLIC_ARTIFACT_SHARING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLIC_ARTIFACT_SHARING_MODE_ALLOWED",
    localName: "ALLOWED"
  }, {
    no: 2,
    name: "PUBLIC_ARTIFACT_SHARING_MODE_DISABLED",
    localName: "DISABLED"
  }]),
  CloudAgentEgressProtectionMode = proto3.makeEnum("aiserver.v1.CloudAgentEgressProtectionMode", [{
    no: 0,
    name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_ALLOW_ALL",
    localName: "ALLOW_ALL"
  }, {
    no: 2,
    name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_DEFAULT_WITH_NETWORK_SETTINGS",
    localName: "DEFAULT_WITH_NETWORK_SETTINGS"
  }, {
    no: 3,
    name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_NETWORK_SETTINGS_ONLY",
    localName: "NETWORK_SETTINGS_ONLY"
  }, {
    no: 4,
    name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_PARENT_PLUS_NETWORK_SETTINGS",
    localName: "PARENT_PLUS_NETWORK_SETTINGS"
  }]),
  TeamFollowupEnabledMode = proto3.makeEnum("aiserver.v1.TeamFollowupEnabledMode", [{
    no: 0,
    name: "TEAM_FOLLOWUP_ENABLED_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_FOLLOWUP_ENABLED_MODE_DISABLED",
    localName: "DISABLED"
  }, {
    no: 2,
    name: "TEAM_FOLLOWUP_ENABLED_MODE_SERVICE_ACCOUNTS_ONLY",
    localName: "SERVICE_ACCOUNTS_ONLY"
  }, {
    no: 3,
    name: "TEAM_FOLLOWUP_ENABLED_MODE_ALL",
    localName: "ALL"
  }]),
  PreferredRepoSourceMode = proto3.makeEnum("aiserver.v1.PreferredRepoSourceMode", [{
    no: 0,
    name: "PREFERRED_REPO_SOURCE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PREFERRED_REPO_SOURCE_MODE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 2,
    name: "PREFERRED_REPO_SOURCE_MODE_ORIGIN",
    localName: "ORIGIN"
  }]),
  AutomationDefaultVisibility = proto3.makeEnum("aiserver.v1.AutomationDefaultVisibility", [{
    no: 0,
    name: "AUTOMATION_DEFAULT_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_DEFAULT_VISIBILITY_VISIBLE",
    localName: "VISIBLE"
  }, {
    no: 2,
    name: "AUTOMATION_DEFAULT_VISIBILITY_EDITABLE",
    localName: "EDITABLE"
  }, {
    no: 3,
    name: "AUTOMATION_DEFAULT_VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }]),
  SandboxingMode = proto3.makeEnum("aiserver.v1.SandboxingMode", [{
    no: 0,
    name: "SANDBOXING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SANDBOXING_MODE_ENABLED",
    localName: "ENABLED"
  }, {
    no: 2,
    name: "SANDBOXING_MODE_DISABLED",
    localName: "DISABLED"
  }]),
  NetworkingMode = proto3.makeEnum("aiserver.v1.NetworkingMode", [{
    no: 0,
    name: "NETWORKING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "NETWORKING_MODE_USER_CONTROLLED",
    localName: "USER_CONTROLLED"
  }, {
    no: 2,
    name: "NETWORKING_MODE_ALWAYS_DISABLED",
    localName: "ALWAYS_DISABLED"
  }]),
  GitMode = proto3.makeEnum("aiserver.v1.GitMode", [{
    no: 0,
    name: "GIT_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GIT_MODE_USER_CONTROLLED",
    localName: "USER_CONTROLLED"
  }, {
    no: 2,
    name: "GIT_MODE_ALWAYS_DISABLED",
    localName: "ALWAYS_DISABLED"
  }]),
  SandboxReadBoundaryMode = proto3.makeEnum("aiserver.v1.SandboxReadBoundaryMode", [{
    no: 0,
    name: "SANDBOX_READ_BOUNDARY_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SANDBOX_READ_BOUNDARY_MODE_SYSTEM",
    localName: "SYSTEM"
  }, {
    no: 2,
    name: "SANDBOX_READ_BOUNDARY_MODE_WORKSPACE",
    localName: "WORKSPACE"
  }, {
    no: 4,
    name: "SANDBOX_READ_BOUNDARY_MODE_NONE",
    localName: "NONE"
  }]),
  LocalToolPermissionCeiling = proto3.makeEnum("aiserver.v1.LocalToolPermissionCeiling", [{
    no: 0,
    name: "LOCAL_TOOL_PERMISSION_CEILING_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_TOOL_PERMISSION_CEILING_NEVER",
    localName: "NEVER"
  }, {
    no: 2,
    name: "LOCAL_TOOL_PERMISSION_CEILING_ASK",
    localName: "ASK"
  }, {
    no: 3,
    name: "LOCAL_TOOL_PERMISSION_CEILING_ALWAYS",
    localName: "ALWAYS"
  }]),
  SandEgressMode = proto3.makeEnum("aiserver.v1.SandEgressMode", [{
    no: 0,
    name: "SAND_EGRESS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_EGRESS_MODE_ALLOW_ALL",
    localName: "ALLOW_ALL"
  }, {
    no: 2,
    name: "SAND_EGRESS_MODE_DEFAULT_WITH_NETWORK_SETTINGS",
    localName: "DEFAULT_WITH_NETWORK_SETTINGS"
  }, {
    no: 3,
    name: "SAND_EGRESS_MODE_NETWORK_SETTINGS_ONLY",
    localName: "NETWORK_SETTINGS_ONLY"
  }]),
  LlmGatewayAuthMode = proto3.makeEnum("aiserver.v1.LlmGatewayAuthMode", [{
    no: 0,
    name: "LLM_GATEWAY_AUTH_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LLM_GATEWAY_AUTH_MODE_JWT_ACCESS",
    localName: "JWT_ACCESS"
  }, {
    no: 2,
    name: "LLM_GATEWAY_AUTH_MODE_CUSTOMER_MANAGED",
    localName: "CUSTOMER_MANAGED"
  }]),
  LlmGatewayRoutingMode = proto3.makeEnum("aiserver.v1.LlmGatewayRoutingMode", [{
    no: 0,
    name: "LLM_GATEWAY_ROUTING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LLM_GATEWAY_ROUTING_MODE_LEGACY",
    localName: "LEGACY"
  }, {
    no: 2,
    name: "LLM_GATEWAY_ROUTING_MODE_MODEL_LIST",
    localName: "MODEL_LIST"
  }, {
    no: 3,
    name: "LLM_GATEWAY_ROUTING_MODE_CUSTOM",
    localName: "CUSTOM"
  }]),
  LlmGatewayCredentialSourceStrategy = proto3.makeEnum("aiserver.v1.LlmGatewayCredentialSourceStrategy", [{
    no: 0,
    name: "LLM_GATEWAY_CREDENTIAL_SOURCE_STRATEGY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LLM_GATEWAY_CREDENTIAL_SOURCE_STRATEGY_TEAM_CREDENTIAL_ALL_SURFACES",
    localName: "TEAM_CREDENTIAL_ALL_SURFACES"
  }, {
    no: 2,
    name: "LLM_GATEWAY_CREDENTIAL_SOURCE_STRATEGY_CLIENT_LOCAL_TEAM_CLOUD",
    localName: "CLIENT_LOCAL_TEAM_CLOUD"
  }]),
  LlmGatewayDiscoveryScope = proto3.makeEnum("aiserver.v1.LlmGatewayDiscoveryScope", [{
    no: 0,
    name: "LLM_GATEWAY_DISCOVERY_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LLM_GATEWAY_DISCOVERY_SCOPE_ALL_MODELS",
    localName: "ALL_MODELS"
  }, {
    no: 2,
    name: "LLM_GATEWAY_DISCOVERY_SCOPE_CATALOG_PLUS_UNPUBLISHED",
    localName: "CATALOG_PLUS_UNPUBLISHED"
  }]),
  SandGroupAccessMode = proto3.makeEnum("aiserver.v1.SandGroupAccessMode", [{
    no: 0,
    name: "SAND_GROUP_ACCESS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_GROUP_ACCESS_MODE_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "SAND_GROUP_ACCESS_MODE_LIMITED",
    localName: "LIMITED"
  }]),
  CloudAgentGroupAccessMode = proto3.makeEnum("aiserver.v1.CloudAgentGroupAccessMode", [{
    no: 0,
    name: "CLOUD_AGENT_GROUP_ACCESS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLOUD_AGENT_GROUP_ACCESS_MODE_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "CLOUD_AGENT_GROUP_ACCESS_MODE_LIMITED",
    localName: "LIMITED"
  }]),
  SandSetupChecklistItemState = proto3.makeEnum("aiserver.v1.SandSetupChecklistItemState", [{
    no: 0,
    name: "SAND_SETUP_CHECKLIST_ITEM_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_SETUP_CHECKLIST_ITEM_STATE_CHECKED",
    localName: "CHECKED"
  }, {
    no: 2,
    name: "SAND_SETUP_CHECKLIST_ITEM_STATE_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 3,
    name: "SAND_SETUP_CHECKLIST_ITEM_STATE_CLEARED",
    localName: "CLEARED"
  }]),
  SandOnboardingCompletionSource = proto3.makeEnum("aiserver.v1.SandOnboardingCompletionSource", [{
    no: 0,
    name: "SAND_ONBOARDING_COMPLETION_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_ONBOARDING_COMPLETION_SOURCE_DASHBOARD_SETTINGS",
    localName: "DASHBOARD_SETTINGS"
  }, {
    no: 2,
    name: "SAND_ONBOARDING_COMPLETION_SOURCE_PORTAL_ONBOARDING",
    localName: "PORTAL_ONBOARDING"
  }]),
  TrialType = proto3.makeEnum("aiserver.v1.TrialType", [{
    no: 0,
    name: "TRIAL_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TRIAL_TYPE_REQUEST",
    localName: "REQUEST"
  }, {
    no: 2,
    name: "TRIAL_TYPE_TOKEN",
    localName: "TOKEN"
  }]),
  FreeTrialCodePurpose = proto3.makeEnum("aiserver.v1.FreeTrialCodePurpose", [{
    no: 0,
    name: "FREE_TRIAL_CODE_PURPOSE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FREE_TRIAL_CODE_PURPOSE_FREE_TRIAL",
    localName: "FREE_TRIAL"
  }, {
    no: 2,
    name: "FREE_TRIAL_CODE_PURPOSE_ORG_INVITE",
    localName: "ORG_INVITE"
  }]),
  CreditGrantOwnership = proto3.makeEnum("aiserver.v1.CreditGrantOwnership", [{
    no: 0,
    name: "CREDIT_GRANT_OWNERSHIP_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREDIT_GRANT_OWNERSHIP_TEAM",
    localName: "TEAM"
  }, {
    no: 2,
    name: "CREDIT_GRANT_OWNERSHIP_ORGANIZATION",
    localName: "ORGANIZATION"
  }]),
  SandBillingBrand = proto3.makeEnum("aiserver.v1.SandBillingBrand", [{
    no: 0,
    name: "SAND_BILLING_BRAND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BILLING_BRAND_CURSOR",
    localName: "CURSOR"
  }, {
    no: 2,
    name: "SAND_BILLING_BRAND_GROK",
    localName: "GROK"
  }]),
  UserAccessRequestKind = proto3.makeEnum("aiserver.v1.UserAccessRequestKind", [{
    no: 0,
    name: "USER_ACCESS_REQUEST_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "USER_ACCESS_REQUEST_KIND_SAND_TEAM_ACCESS",
    localName: "SAND_TEAM_ACCESS"
  }]),
  IapVerificationProvenance = proto3.makeEnum("aiserver.v1.IapVerificationProvenance", [{
    no: 0,
    name: "IAP_VERIFICATION_PROVENANCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "IAP_VERIFICATION_PROVENANCE_PURCHASE_RETURN",
    localName: "PURCHASE_RETURN"
  }, {
    no: 2,
    name: "IAP_VERIFICATION_PROVENANCE_PURCHASE_LISTENER",
    localName: "PURCHASE_LISTENER"
  }, {
    no: 3,
    name: "IAP_VERIFICATION_PROVENANCE_COLD_START",
    localName: "COLD_START"
  }, {
    no: 4,
    name: "IAP_VERIFICATION_PROVENANCE_FOREGROUND",
    localName: "FOREGROUND"
  }, {
    no: 5,
    name: "IAP_VERIFICATION_PROVENANCE_MANUAL_RESTORE",
    localName: "MANUAL_RESTORE"
  }, {
    no: 6,
    name: "IAP_VERIFICATION_PROVENANCE_AUTH_CHANGE",
    localName: "AUTH_CHANGE"
  }]),
  RestoreCommerceStorePurchaseOutcome = proto3.makeEnum("aiserver.v1.RestoreCommerceStorePurchaseOutcome", [{
    no: 0,
    name: "RESTORE_COMMERCE_STORE_PURCHASE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESTORE_COMMERCE_STORE_PURCHASE_OUTCOME_BOUND",
    localName: "BOUND"
  }, {
    no: 2,
    name: "RESTORE_COMMERCE_STORE_PURCHASE_OUTCOME_REFUSED",
    localName: "REFUSED"
  }, {
    no: 3,
    name: "RESTORE_COMMERCE_STORE_PURCHASE_OUTCOME_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  GooglePlayInventoryClientState = proto3.makeEnum("aiserver.v1.GooglePlayInventoryClientState", [{
    no: 0,
    name: "GOOGLE_PLAY_INVENTORY_CLIENT_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GOOGLE_PLAY_INVENTORY_CLIENT_STATE_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "GOOGLE_PLAY_INVENTORY_CLIENT_STATE_SUSPENDED",
    localName: "SUSPENDED"
  }, {
    no: 3,
    name: "GOOGLE_PLAY_INVENTORY_CLIENT_STATE_PENDING",
    localName: "PENDING"
  }]),
  GooglePlayInventoryTrigger = proto3.makeEnum("aiserver.v1.GooglePlayInventoryTrigger", [{
    no: 0,
    name: "GOOGLE_PLAY_INVENTORY_TRIGGER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GOOGLE_PLAY_INVENTORY_TRIGGER_COLD_START",
    localName: "COLD_START"
  }, {
    no: 2,
    name: "GOOGLE_PLAY_INVENTORY_TRIGGER_FOREGROUND",
    localName: "FOREGROUND"
  }, {
    no: 3,
    name: "GOOGLE_PLAY_INVENTORY_TRIGGER_MANUAL_RESTORE",
    localName: "MANUAL_RESTORE"
  }]),
  LimitHitStage = proto3.makeEnum("aiserver.v1.LimitHitStage", [{
    no: 0,
    name: "LIMIT_HIT_STAGE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LIMIT_HIT_STAGE_AUTO_SWITCH",
    localName: "AUTO_SWITCH"
  }, {
    no: 2,
    name: "LIMIT_HIT_STAGE_SLOW_POOL",
    localName: "SLOW_POOL"
  }, {
    no: 3,
    name: "LIMIT_HIT_STAGE_HARD_BLOCK",
    localName: "HARD_BLOCK"
  }, {
    no: 4,
    name: "LIMIT_HIT_STAGE_WEEKLY_LIMIT",
    localName: "WEEKLY_LIMIT"
  }]),
  SeatUpgradePoolDriver = proto3.makeEnum("aiserver.v1.SeatUpgradePoolDriver", [{
    no: 0,
    name: "SEAT_UPGRADE_POOL_DRIVER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SEAT_UPGRADE_POOL_DRIVER_FIRST_PARTY",
    localName: "FIRST_PARTY"
  }, {
    no: 2,
    name: "SEAT_UPGRADE_POOL_DRIVER_THIRD_PARTY",
    localName: "THIRD_PARTY"
  }, {
    no: 3,
    name: "SEAT_UPGRADE_POOL_DRIVER_BOTH",
    localName: "BOTH"
  }]),
  MergedTeamSeatChangeRefusalReason = proto3.makeEnum("aiserver.v1.MergedTeamSeatChangeRefusalReason", [{
    no: 0,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_NOT_MERGED_RAIL",
    localName: "NOT_MERGED_RAIL"
  }, {
    no: 2,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_MEMBER_NOT_FOUND",
    localName: "MEMBER_NOT_FOUND"
  }, {
    no: 3,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_MEMBER_NOT_MERGED",
    localName: "MEMBER_NOT_MERGED"
  }, {
    no: 4,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 5,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_NOT_CONFIGURED",
    localName: "NOT_CONFIGURED"
  }, {
    no: 6,
    name: "MERGED_TEAM_SEAT_CHANGE_REFUSAL_REASON_FREE_NOT_OFFERED",
    localName: "FREE_NOT_OFFERED"
  }]),
  MergedTeamSeatChangeOutcome = proto3.makeEnum("aiserver.v1.MergedTeamSeatChangeOutcome", [{
    no: 0,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_CHANGED",
    localName: "CHANGED"
  }, {
    no: 2,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_SCHEDULED",
    localName: "SCHEDULED"
  }, {
    no: 3,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_DOWNGRADE_WITHDRAWN",
    localName: "DOWNGRADE_WITHDRAWN"
  }, {
    no: 4,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_MANAGE_ON_GROK",
    localName: "MANAGE_ON_GROK"
  }, {
    no: 5,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_TRY_AGAIN",
    localName: "TRY_AGAIN"
  }, {
    no: 6,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_PAYMENT_FAILED",
    localName: "PAYMENT_FAILED"
  }, {
    no: 7,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_PLAN_CANCELLING",
    localName: "PLAN_CANCELLING"
  }, {
    no: 8,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_CHARGE_IN_FLIGHT",
    localName: "CHARGE_IN_FLIGHT"
  }, {
    no: 9,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_REQUIRES_ACTION",
    localName: "REQUIRES_ACTION"
  }, {
    no: 10,
    name: "MERGED_TEAM_SEAT_CHANGE_OUTCOME_ADD_PAYMENT_METHOD",
    localName: "ADD_PAYMENT_METHOD"
  }])