i9n = t.makeEnum("aiserver.v1.GrokAdminOutcome", [{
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
  l9n = t.makeEnum("aiserver.v1.GrokAdminFeatureControlField", [{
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
  m9n = t.makeEnum("aiserver.v1.GrokUserDataControlsStatus", [{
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
  Vm = t.makeEnum("aiserver.v1.GrokAdminConversationSharingScope", [{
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
  Wm = t.makeEnum("aiserver.v1.GrokAdminProjectSharingScope", [{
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
  Km = t.makeEnum("aiserver.v1.GrokAdminSkillSharingScope", [{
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
  c9n = t.makeEnum("aiserver.v1.GrokAdminOrganizationRetentionUpdate", [{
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
  d9n = t.makeEnum("aiserver.v1.ServiceTokenOwnerType", [{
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
  Tg = t.makeEnum("aiserver.v1.ProtectedGitProvider", [{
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
  u9n = t.makeEnum("aiserver.v1.FirstPartyPluginMode", [{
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
  p9n = t.makeEnum("aiserver.v1.AutoCreatePrMode", [{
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
  Py = t.makeEnum("aiserver.v1.PrReviewOpenDestinationMode", [{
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
  Dee = t.makeEnum("aiserver.v1.PrReviewOpenSurfaceMode", [{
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
  Gw = t.makeEnum("aiserver.v1.GithubArtifactPostingMode", [{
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
  _9n = t.makeEnum("aiserver.v1.PublicArtifactSharingMode", [{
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
  by = t.makeEnum("aiserver.v1.CloudAgentEgressProtectionMode", [{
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
  T9n = t.makeEnum("aiserver.v1.TeamFollowupEnabledMode", [{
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
  gg = t.makeEnum("aiserver.v1.PreferredRepoSourceMode", [{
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
  g9n = t.makeEnum("aiserver.v1.AutomationDefaultVisibility", [{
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
  k9n = t.makeEnum("aiserver.v1.SandboxingMode", [{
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
  v9n = t.makeEnum("aiserver.v1.NetworkingMode", [{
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
  h9n = t.makeEnum("aiserver.v1.GitMode", [{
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
  f9n = t.makeEnum("aiserver.v1.SandboxReadBoundaryMode", [{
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
  kg = t.makeEnum("aiserver.v1.LocalToolPermissionCeiling", [{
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
  E9n = t.makeEnum("aiserver.v1.SandEgressMode", [{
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
  R9n = t.makeEnum("aiserver.v1.LlmGatewayAuthMode", [{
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
  S9n = t.makeEnum("aiserver.v1.LlmGatewayRoutingMode", [{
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
  y9n = t.makeEnum("aiserver.v1.LlmGatewayCredentialSourceStrategy", [{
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
  C9n = t.makeEnum("aiserver.v1.LlmGatewayDiscoveryScope", [{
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
  Uee = t.makeEnum("aiserver.v1.SandGroupAccessMode", [{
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
  wee = t.makeEnum("aiserver.v1.CloudAgentGroupAccessMode", [{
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
  I9n = t.makeEnum("aiserver.v1.SandSetupChecklistItemState", [{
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
  A9n = t.makeEnum("aiserver.v1.SandOnboardingCompletionSource", [{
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
  N9n = t.makeEnum("aiserver.v1.TrialType", [{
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
  M9n = t.makeEnum("aiserver.v1.FreeTrialCodePurpose", [{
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
  O9n = t.makeEnum("aiserver.v1.CreditGrantOwnership", [{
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
  Lee = t.makeEnum("aiserver.v1.SandBillingBrand", [{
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
  P9n = t.makeEnum("aiserver.v1.UserAccessRequestKind", [{
    no: 0,
    name: "USER_ACCESS_REQUEST_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "USER_ACCESS_REQUEST_KIND_SAND_TEAM_ACCESS",
    localName: "SAND_TEAM_ACCESS"
  }]),
  Gee = t.makeEnum("aiserver.v1.IapVerificationProvenance", [{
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
  b9n = t.makeEnum("aiserver.v1.RestoreCommerceStorePurchaseOutcome", [{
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
  D9n = t.makeEnum("aiserver.v1.GooglePlayInventoryClientState", [{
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
  U9n = t.makeEnum("aiserver.v1.GooglePlayInventoryTrigger", [{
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
  xee = t.makeEnum("aiserver.v1.LimitHitStage", [{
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
  w9n = t.makeEnum("aiserver.v1.SeatUpgradePoolDriver", [{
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
  L9n = t.makeEnum("aiserver.v1.MergedTeamSeatChangeRefusalReason", [{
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
  G9n = t.makeEnum("aiserver.v1.MergedTeamSeatChangeOutcome", [{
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
  }]),
  x9n = t.makeEnum("aiserver.v1.XaiTeamPlanChangeOutcome", [{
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
  Su = t.makeEnum("aiserver.v1.AllowlistConfig", [{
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
  Dy = t.makeEnum("aiserver.v1.BugbotAutofixMode", [{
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
  B9n = t.makeEnum("aiserver.v1.BugbotBackfillStatus", [{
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
  Bee = t.makeEnum("aiserver.v1.BugbotUsageTier", [{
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
  Fee = t.makeEnum("aiserver.v1.BugbotBillingMode", [{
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
  F9n = t.makeEnum("aiserver.v1.TeamPendingInvitePurchaseState", [{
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
  q9n = t.makeEnum("aiserver.v1.UnifiedInvoiceKind", [{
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
  H9n = t.makeEnum("aiserver.v1.UnifiedInvoiceStatus", [{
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
  qee = t.makeEnum("aiserver.v1.UnifiedInvoiceSource", [{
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
  V9n = t.makeEnum("aiserver.v1.LinearActor", [{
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
  Uy = t.makeEnum("aiserver.v1.XaiCursorTeamMergeCheckoutState", [{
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
  yu = t.makeEnum("aiserver.v1.XaiCursorTeamMemberRole", [{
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
  W9n = t.makeEnum("aiserver.v1.XaiCursorTeamMergeGrokTeamsState", [{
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
  K9n = t.makeEnum("aiserver.v1.EnsureXaiCursorTeamForMergeOutcome", [{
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
  Hee = t.makeEnum("aiserver.v1.XaiCreditTransferOutcome", [{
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
  wy = t.makeEnum("aiserver.v1.LinearRunOption", [{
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
  Vee = t.makeEnum("aiserver.v1.LabelFilterMode", [{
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
  $9n = t.makeEnum("aiserver.v1.LinearIssuesOrderBy", [{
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
  z9n = t.makeEnum("aiserver.v1.LinearIssueSummariesUnavailableReason", [{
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
  xw = t.makeEnum("aiserver.v1.SlackRoutingRuleTargetType", [{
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
  Ur = t.makeEnum("aiserver.v1.GroupType", [{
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
  Wee = t.makeEnum("aiserver.v1.SpendGroupByCategory", [{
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
  Kee = t.makeEnum("aiserver.v1.SpendType", [{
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
  Y9n = t.makeEnum("aiserver.v1.GroupMemberChangeType", [{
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
  $ee = t.makeEnum("aiserver.v1.ScimDirectoryOwnerType", [{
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
  zee = t.makeEnum("aiserver.v1.ScimDirectoryProvider", [{
    no: 0,
    name: "SCIM_DIRECTORY_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCIM_DIRECTORY_PROVIDER_WORKOS",
    localName: "WORKOS"
  }]),
  Yee = t.makeEnum("aiserver.v1.ScimTargetMappingTargetType", [{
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
  j9n = t.makeEnum("aiserver.v1.ScimTargetMappingSyncState", [{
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
  jee = t.makeEnum("aiserver.v1.ScimTargetMappingSourceType", [{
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
  Xee = t.makeEnum("aiserver.v1.ScimTargetMappingRole", [{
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
  Jee = t.makeEnum("aiserver.v1.AdminNotificationRequestType", [{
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
  X9n = t.makeEnum("aiserver.v1.TeamCustomerTelemetryDestinationKind", [{
    no: 0,
    name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_CUSTOMER_TELEMETRY_DESTINATION_KIND_OTLP_HTTP",
    localName: "OTLP_HTTP"
  }])