var D2 = (0, u.QT)(a.proto3, M2, "ScmConnectIntentSource", [[0, "UNSPECIFIED"], [1, "PORTAL"], [2, "GLASS_CLOUD_AGENT"], [3, "GLASS_DIFF"], [4, "GLASS_AUTOMATIONS"]], 1),
      F2 = (0, u.QT)(a.proto3, M2, "GitlabReposSyncStatus", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "RUNNING"], [3, "COMPLETED"], [4, "FAILED"]], 1),
      L2 = (0, u.QT)(a.proto3, M2, "AccountSectionStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_LINKED"], [3, "UNAVAILABLE"]], 1),
      G2 = (0, u.QT)(a.proto3, M2, "AccountHandoffTarget", [[0, "UNSPECIFIED"], [1, "EMAIL"], [2, "PASSWORD"], [3, "TWO_STEP"], [4, "SIGN_IN_METHODS"]], 1),
      z2 = (0, u.QT)(a.proto3, M2, "CollapseCandidateMatchReason", [[0, "UNSPECIFIED"], [1, "SESSION"], [2, "PREVIOUSLY_LINKED"], [3, "MATCHING_EMAIL"], [4, "SAME_WORKOS_ID"], [5, "OWNERSHIP_PROVEN"]], 1),
      K2 = (0, u.QT)(a.proto3, M2, "CollapseCandidateMergeability", [[0, "UNSPECIFIED"], [1, "ELIGIBLE"], [2, "BLOCKED"]], 1),
      j2 = (0, u.QT)(a.proto3, M2, "CollapseCandidateBlockReason", [[0, "UNSPECIFIED"], [1, "ACTIVE_TEAM"], [2, "SSO_SCIM"], [3, "ENTERPRISE"], [4, "IDENTITY_JOIN_CONFLICT"], [5, "TOMBSTONED"], [6, "DOMAIN_CAPTURE"], [7, "ACTIVE_ORGANIZATION"], [8, "UNPROVEN_EMAIL_MATCH"], [9, "UNIFY_BLOCKLISTED"], [10, "REQUEST_BASED_PRICING"], [11, "ALIPAY_PAYMENT_METHOD"], [12, "OUTSTANDING_INVOICE"], [13, "STRIPE_CREDIT_BALANCE"], [14, "UNSAFE_SUBSCRIPTION_STATUS"]], 1),
      V2 = (0, u.QT)(a.proto3, M2, "CollapseCandidateSuggestionReason", [[0, "UNSPECIFIED"], [1, "CANONICAL_ACCOUNT_HEURISTIC"]], 1),
      H2 = (0, u.QT)(a.proto3, M2, "UnificationIntentStep", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "AWAITING_PAYMENT"], [3, "COLLAPSING"], [4, "FINALIZING"], [5, "DONE"], [6, "MERGING_IDENTITY_JOINS"], [7, "MERGING_MAPPINGS"], [8, "SETTLING_LEGACY_BILLING"]], 1),
      W2 = (0, u.QT)(a.proto3, M2, "LegacyBillingSettlementStatus", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "PROCESSING"], [3, "PAYMENT_REQUIRED"], [4, "SETTLED"], [5, "BYPASSED"], [6, "EXEMPT"]], 1),
      Q2 = (0, u.QT)(a.proto3, M2, "IndividualUnificationMergeStatus", [[0, "UNSPECIFIED"], [1, "NOT_READY"], [2, "READY"], [3, "MERGED"], [4, "CONFLICT"]], 1),
      Y2 = (0, u.QT)(a.proto3, M2, "IndividualUnificationEmailUpdateStatus", [[0, "UNSPECIFIED"], [1, "UPDATED"], [2, "ALREADY_CURRENT"], [3, "SKIPPED_CONFLICT"], [4, "SKIPPED_NO_GROK_EMAIL"], [5, "NOT_UPDATED"], [6, "SKIPPED_SCIM_MANAGED"]], 1),
      X2 = (0, u.QT)(a.proto3, M2, "UnificationIntentXaiSelectionKind", [[0, "UNSPECIFIED"], [1, "CREATED_BY_CURSOR"], [2, "DESELECTABLE"], [3, "LOCKED"]], 1),
      Z2 = (0, u.QT)(a.proto3, M2, "UnificationIntentXLinkState", [[0, "UNSPECIFIED"], [1, "ALREADY_LINKED"], [2, "WILL_LINK"], [3, "NEEDS_GROK_CONFIRMATION"], [4, "LINK_PENDING"]], 1),
      t5 = (0, u.QT)(a.proto3, M2, "UnifyAppSheetHost", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CURSOR_IOS"]], 1),
      r5 = (0, u.QT)(a.proto3, M2, "CompleteUnifyGrokOAuthOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "ENTERPRISE_ACCOUNT"], [4, "SHADOW_REPLACEMENT_BLOCKED"]], 1),
      e5 = (0, u.QT)(a.proto3, M2, "CompleteUnifyGrokOAuthShadowReplacementBlockReason", [[0, "UNSPECIFIED"], [1, "OPEN_USER_INTENT"], [2, "OPEN_TEAM_INTENT"], [3, "UNSETTLED_BILLING"], [4, "MANAGED_ACCOUNT"], [5, "COLLAPSE_CONFLICT"], [6, "SHADOW_CHANGED"], [7, "UNAVAILABLE"]], 1),
      n5 = (0, u.QT)(a.proto3, M2, "CompleteUnifyGrokOAuthConflictReason", [[0, "UNSPECIFIED"], [1, "HELD_BY_ANOTHER_UNIFICATION"], [2, "LINKED_TO_ANOTHER_CURSOR_ACCOUNT"]], 1),
      s5 = (0, u.QT)(a.proto3, M2, "CompleteUnifyXLoginOutcome", [[0, "UNSPECIFIED"], [1, "RECORDED"], [2, "SELECTED_BY_X"], [3, "NO_GROK_ACCOUNT"], [4, "NEEDS_GROK_CONFIRMATION"], [5, "WILL_LINK"], [6, "AUTHKIT_REQUIRED"], [7, "EMAIL_VERIFICATION_REQUIRED"]], 1),
      i5 = (0, u.QT)(a.proto3, M2, "CollapseSourceProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "SELF"], [3, "NO_ACCOUNT"]], 1),
      o5 = (0, u.QT)(a.proto3, M2, "ProvisionUnifyGrokAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "GROK_ACCOUNT_EXISTS"], [3, "ENTERPRISE_GROK_ACCOUNT"], [4, "EXISTING_ACCOUNT_SELECTED"]], 1),
      a5 = (0, u.QT)(a.proto3, M2, "UnifyCtaAudience", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM_ADMIN"]], 1),
      u5 = (0, u.QT)(a.proto3, M2, "SelectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "INVALID_STATE"], [4, "BLOCKED"]], 1),
      c5 = (0, u.QT)(a.proto3, M2, "DeselectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "DESELECTED"], [2, "UNCHANGED"], [3, "LOCKED"], [4, "INVALID_STATE"]], 1),
      l5 = (0, u.QT)(a.proto3, M2, "XaiUnificationCursorAccountProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "NO_ACCOUNT"], [3, "CANCELLED"], [4, "CALLBACK_READY"]], 1),
      m5 = (0, u.QT)(a.proto3, M2, "XaiCursorAccountLinkOutcome", [[0, "UNSPECIFIED"], [1, "CALLBACK_READY"], [2, "LINKED"], [3, "NO_ACCOUNT"], [4, "CANCELLED"], [5, "CONFLICT"], [6, "REFUSED"], [7, "CONSENT_REQUIRED"], [8, "INDIVIDUAL_ACCOUNT"]], 1),
      d5 = (0, u.QT)(a.proto3, M2, "UserOrganizationRole", [[0, "UNSPECIFIED"], [1, "ADMIN"], [2, "MEMBER"], [4, "BILLING_ADMIN"]], 1),
      f5 = (0, u.QT)(a.proto3, M2, "OrganizationTeamSettingsCopyCategory", [[0, "UNSPECIFIED"], [1, "MODELS"], [2, "SECURITY"], [3, "RULES_AND_COMMANDS"], [4, "HOOKS"], [5, "MCP_AND_PLUGIN_POLICY"], [6, "SPENDING_LIMITS"], [7, "TEAM_ACCESS_DEFAULTS"], [8, "GROK_BOT"]], 1),
      p5 = (0, u.QT)(a.proto3, M2, "OrganizationTeamSettingsCopyOutcome", [[0, "UNSPECIFIED"], [1, "COPIED"], [2, "EMPTY"], [3, "SKIPPED_BY_POLICY"], [4, "BLOCKED"]], 1),
      h5 = (0, u.QT)(a.proto3, M2, "CreateOrganizationTeamIdentityProviderMode", [[0, "UNSPECIFIED"], [1, "USE_ORGANIZATION"], [2, "CREATE_NEW"]], 1),
      g5 = (0, u.QT)(a.proto3, M2, "EnterpriseGrokMigrationStatus", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "CHECKING"], [3, "INELIGIBLE"], [4, "RUNNING"], [5, "RETRYING"], [6, "SUCCEEDED"], [7, "FAILED"]], 1),
      _5 = (0, u.QT)(a.proto3, M2, "EnterpriseGrokMigrationEligibilityStatus", [[0, "UNSPECIFIED"], [1, "CHECKING"], [2, "ELIGIBLE"], [3, "INELIGIBLE"], [4, "UNAVAILABLE"]], 1),
      y5 = (0, u.QT)(a.proto3, M2, "AnthropicCyberVerificationStatus", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PENDING"], [3, "REJECTED"]], 1),
      w5 = (0, u.QT)(a.proto3, M2, "AnthropicEfsStatus", [[0, "UNSPECIFIED"], [1, "REQUESTED"], [2, "APPROVED"], [3, "REJECTED"]], 1),
      J5 = (0, u.QT)(a.proto3, M2, "GroupVisibility", [[0, "UNSPECIFIED"], [1, "TEAM_ADMIN"], [2, "TEAM"]], 1),
      S5 = (0, u.QT)(a.proto3, M2, "McpAllowlistImportList", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DENIED"]], 1),
      B5 = (0, u.QT)(a.proto3, M2, "McpAllowlistImportRowStatus", [[0, "UNSPECIFIED"], [1, "NEW"], [2, "UNCHANGED"], [3, "CONFLICT"]], 1),
      q5 = (0, u.QT)(a.proto3, M2, "AnthropicEfsReviewDecision", [[0, "UNSPECIFIED"], [1, "APPROVE"], [2, "REJECT"], [3, "REVOKE"]], 1),
      b5 = (0, u.QT)(a.proto3, M2, "GrokBotGroupTriState", [[0, "UNSPECIFIED"], [1, "INHERIT"], [2, "ON"], [3, "OFF"]], 1),
      v5 = (0, u.QT)(a.proto3, M2, "BackgroundComposerSecretLevel", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_VARIABLE"], [2, "INJECTED_SECRET"], [3, "BUILD_SECRET"]], 1),
      k5 = (0, u.QT)(a.proto3, M2, "BackgroundComposerSecretSurface", [[0, "UNSPECIFIED"], [1, "CLOUD_AGENT"], [2, "GROK_BOT"]], 1),
      P5 = (0, u.QT)(a.proto3, M2, "TeamMcpPlacementDefault", [[0, "UNSPECIFIED"], [1, "UNSET"], [2, "CLIENT"]], 1),
      I5 = (0, u.QT)(a.proto3, M2, "McpServedBy", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
      T5 = (0, u.QT)(a.proto3, M2, "McpOAuthRefreshLockExecutorKind", [[0, "UNSPECIFIED"], [1, "LOCAL_IDE"], [2, "REMOTE_EXTENSION_HOST"]], 1),
      x5 = (0, u.QT)(a.proto3, M2, "McpOAuthRefreshLockBeginOutcome", [[0, "UNSPECIFIED"], [1, "SKIPPED"], [2, "WOULD_ACQUIRE"], [3, "WOULD_WAIT"], [4, "REDIS_ERROR"]], 1),
      E5 = (0, u.QT)(a.proto3, M2, "McpOAuthRefreshLockReleaseReason", [[0, "UNSPECIFIED"], [1, "COMPLETE"], [2, "ERROR"], [3, "ABANDONED"]], 1),
      R5 = (0, u.QT)(a.proto3, M2, "McpConnectorAuthState", [[0, "UNSPECIFIED"], [1, "SIGNED_IN"], [2, "SIGNED_OUT"], [3, "UNAVAILABLE"]], 1),
      C5 = (0, u.QT)(a.proto3, M2, "CycleType", [[0, "UNSPECIFIED"], [1, "MONTH"], [2, "START_TIME"]], 1),
      U5 = (0, u.QT)(a.proto3, M2, "SpendLimitPolicyScope", [[0, "UNSPECIFIED"], [1, "TEAM_TOTAL"], [2, "TEAM_MEMBER_DEFAULT"], [3, "GROUP_MEMBER_DEFAULT"]], 1),
      A5 = (0, u.QT)(a.proto3, M2, "SpendLimitPolicyType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HARD"], [3, "SOFT"]], 1),
      O5 = (0, u.QT)(a.proto3, M2, "TeamRole", [[0, "UNSPECIFIED"], [1, "OWNER"], [2, "MEMBER"], [3, "FREE_OWNER"], [4, "REMOVED"]], 1),
      N5 = (0, u.QT)(a.proto3, M2, "TeamMemberBillingTier", [[0, "UNSPECIFIED"], [1, "TIER_1000"], [2, "TIER_2000"]], 1),
      M5 = (0, u.QT)(a.proto3, M2, "MergedTeamSeatTier", [[0, "UNSPECIFIED"], [1, "FREE"], [2, "PLUS"], [3, "SUPER"], [4, "ULTRA"], [5, "PREMIUM"]], 1),
      $5 = (0, u.QT)(a.proto3, M2, "PrivateInferenceEnablement", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
      D5 = (0, u.QT)(a.proto3, M2, "PrepaidBillingMode", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "PREPAID"]], 1),
      F5 = (0, u.QT)(a.proto3, M2, "XaiCommerceBearerPurpose", [[0, "UNSPECIFIED"], [1, "BROWSER_COMMERCE"], [2, "PREPAID_TOP_UP"]], 1),
      L5 = (0, u.QT)(a.proto3, M2, "XaiCommerceBearerTokenSource", [[0, "UNSPECIFIED"], [1, "PARTNER_JWT"], [2, "DEV_OVERRIDE"]], 1),
      G5 = (0, u.QT)(a.proto3, M2, "XaiCommerceBearerRefusalReason", [[0, "UNSPECIFIED"], [1, "UNAVAILABLE"], [2, "INTERACTIVE_ONLY"], [3, "NOT_CONFIGURED"], [4, "NOT_LINKED"], [5, "RATE_LIMITED"]], 1),
      z5 = (0, u.QT)(a.proto3, M2, "SlackConnectSource", [[0, "UNSPECIFIED"], [1, "LEGACY_UNKNOWN"], [2, "GLASS_CHECKLIST"], [3, "GLASS_SETTINGS"], [4, "GLASS_AUTOMATIONS"], [5, "IDE_SETTINGS"], [6, "IDE_IN_APP_AD"], [7, "DASHBOARD_INTEGRATIONS"], [8, "DASHBOARD_OVERVIEW"], [9, "DASHBOARD_SETUP_PROGRESS"], [10, "DASHBOARD_CHECKLIST"], [11, "DASHBOARD_AUTOMATIONS"], [12, "DASHBOARD_SLACK_SETTINGS"], [13, "DASHBOARD_SAND_SETUP"], [14, "CLOUD_ENVIRONMENT_ONBOARDING"], [15, "MANAGED_AGENTS"], [16, "REVIEW_SETTINGS"], [17, "SAND_LISTENER"], [18, "EMAIL"], [19, "PUBLIC_INSTALL"], [20, "PUBLIC_INSTALL_USER_SCOPES"], [21, "SLACK_AUTH_PROMPT"], [22, "SLACK_LINK_UNFURL"]], 1),
      K5 = (0, u.QT)(a.proto3, M2, "SlackConnectSite", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
      j5 = (0, u.QT)(a.proto3, M2, "ContactImportProvider", [[0, "UNSPECIFIED"], [1, "SLACK"], [2, "GOOGLE"]], 1),
      V5 = (0, u.QT)(a.proto3, M2, "ContactImportSyncRunStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "ACTIVE"], [3, "SUPERSEDED"], [4, "FAILED"]], 1),
      H5 = (0, u.QT)(a.proto3, M2, "GrokAdminOutcome", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "TEAM_NOT_MERGED"], [3, "ACCOUNT_NOT_LINKED"], [4, "NOT_ADMIN"], [5, "BLOCKED_BY_SECURITY"], [6, "NOT_AVAILABLE"], [7, "UNAVAILABLE"]], 1),
      W5 = (0, u.QT)(a.proto3, M2, "GrokAdminFeatureControlField", [[0, "UNSPECIFIED"], [1, "ENABLE_FILE_UPLOADS"], [2, "ENABLE_IMAGE_UPLOADS"], [3, "ENABLE_WEB_SEARCH"], [4, "ENABLE_X_SEARCH"], [5, "ENABLE_VOICE_MODE"], [6, "ENABLE_IMAGINE"], [7, "ENABLE_IMAGINE_CHAT"], [8, "ENABLE_GROK_CHAT"], [9, "ENABLE_DICTATION"], [10, "ENABLE_BOTS"]], 1),
      Q5 = (0, u.QT)(a.proto3, M2, "GrokUserDataControlsStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [3, "NOT_LINKED"], [4, "REFUSED"], [5, "NO_ACCESS"], [6, "CURSOR_ONLY_ENTERPRISE"]], 1),
      Y5 = (0, u.QT)(a.proto3, M2, "GrokAdminConversationSharingScope", [[0, "UNSPECIFIED"], [1, "PUBLIC"], [2, "ORGANIZATION"], [3, "TEAM"], [4, "PRIVATE"]], 1),
      X5 = (0, u.QT)(a.proto3, M2, "GrokAdminProjectSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1),
      Z5 = (0, u.QT)(a.proto3, M2, "GrokAdminSkillSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1),
      t4 = (0, u.QT)(a.proto3, M2, "GrokAdminOrganizationRetentionUpdate", [[0, "UNSPECIFIED"], [1, "SET_DAYS"], [2, "KEEP_FOREVER"], [3, "CLEAR"]], 1),
      r4 = (0, u.QT)(a.proto3, M2, "ServiceTokenOwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "ORGANIZATION"]], 1),
      e4 = (0, u.QT)(a.proto3, M2, "ProtectedGitProvider", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GITLAB"], [3, "GITHUB_ENTERPRISE"], [4, "GITLAB_SELF_HOSTED"], [5, "ORIGIN"], [6, "BITBUCKET"]], 1),
      n4 = (0, u.QT)(a.proto3, M2, "FirstPartyPluginMode", [[0, "UNSPECIFIED"], [1, "ENABLE_ALL"], [2, "ALLOWLIST"]], 1),
      s4 = (0, u.QT)(a.proto3, M2, "AutoCreatePrMode", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1),
      i4 = (0, u.QT)(a.proto3, M2, "PrReviewOpenDestinationMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GRAPHITE"], [3, "REVIEW_CURSOR"]], 1),
      o4 = (0, u.QT)(a.proto3, M2, "PrReviewOpenSurfaceMode", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "EXTERNAL_BROWSER"]], 1),
      a4 = (0, u.QT)(a.proto3, M2, "GithubArtifactPostingMode", [[0, "UNSPECIFIED"], [1, "POST_ARTIFACT"], [2, "LINK_ONLY"]], 1),
      u4 = (0, u.QT)(a.proto3, M2, "PublicArtifactSharingMode", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DISABLED"]], 1),
      c4 = (0, u.QT)(a.proto3, M2, "CloudAgentEgressProtectionMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"], [4, "PARENT_PLUS_NETWORK_SETTINGS"]], 1),
      l4 = (0, u.QT)(a.proto3, M2, "TeamFollowupEnabledMode", [[0, "UNSPECIFIED"], [1, "DISABLED"], [2, "SERVICE_ACCOUNTS_ONLY"], [3, "ALL"]], 1),
      m4 = (0, u.QT)(a.proto3, M2, "PreferredRepoSourceMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1),
      d4 = (0, u.QT)(a.proto3, M2, "AutomationDefaultVisibility", [[0, "UNSPECIFIED"], [1, "VISIBLE"], [2, "EDITABLE"], [3, "PRIVATE"]], 1),
      f4 = (0, u.QT)(a.proto3, M2, "SandboxingMode", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
      p4 = (0, u.QT)(a.proto3, M2, "NetworkingMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1),
      h4 = (0, u.QT)(a.proto3, M2, "GitMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1),
      g4 = (0, u.QT)(a.proto3, M2, "SandboxReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"], [4, "NONE"]], 1),
      _4 = (0, u.QT)(a.proto3, M2, "LocalToolPermissionCeiling", [[0, "UNSPECIFIED"], [1, "NEVER"], [2, "ASK"], [3, "ALWAYS"]], 1),
      y4 = (0, u.QT)(a.proto3, M2, "SandEgressMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"]], 1),
      w4 = (0, u.QT)(a.proto3, M2, "LlmGatewayAuthMode", [[0, "UNSPECIFIED"], [1, "JWT_ACCESS"], [2, "CUSTOMER_MANAGED"]], 1),
      J4 = (0, u.QT)(a.proto3, M2, "LlmGatewayRoutingMode", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "MODEL_LIST"], [3, "CUSTOM"]], 1),
      S4 = (0, u.QT)(a.proto3, M2, "LlmGatewayCredentialSourceStrategy", [[0, "UNSPECIFIED"], [1, "TEAM_CREDENTIAL_ALL_SURFACES"], [2, "CLIENT_LOCAL_TEAM_CLOUD"]], 1),
      B4 = (0, u.QT)(a.proto3, M2, "LlmGatewayDiscoveryScope", [[0, "UNSPECIFIED"], [1, "ALL_MODELS"], [2, "CATALOG_PLUS_UNPUBLISHED"]], 1),
      q4 = (0, u.QT)(a.proto3, M2, "SandGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1),
      b4 = (0, u.QT)(a.proto3, M2, "CloudAgentGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1),
      v4 = (0, u.QT)(a.proto3, M2, "SandSetupChecklistItemState", [[0, "UNSPECIFIED"], [1, "CHECKED"], [2, "SKIPPED"], [3, "CLEARED"]], 1),
      k4 = (0, u.QT)(a.proto3, M2, "SandOnboardingCompletionSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD_SETTINGS"], [2, "PORTAL_ONBOARDING"]], 1),
      P4 = (0, u.QT)(a.proto3, M2, "TrialType", [[0, "UNSPECIFIED"], [1, "REQUEST"], [2, "TOKEN"]], 1),
      I4 = (0, u.QT)(a.proto3, M2, "FreeTrialCodePurpose", [[0, "UNSPECIFIED"], [1, "FREE_TRIAL"], [2, "ORG_INVITE"]], 1),
      T4 = (0, u.QT)(a.proto3, M2, "CreditGrantOwnership", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "ORGANIZATION"]], 1),
      x4 = (0, u.QT)(a.proto3, M2, "SandBillingBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
      E4 = (0, u.QT)(a.proto3, M2, "UserAccessRequestKind", [[0, "UNSPECIFIED"], [1, "SAND_TEAM_ACCESS"]], 1),
      R4 = (0, u.QT)(a.proto3, M2, "IapVerificationProvenance", [[0, "UNSPECIFIED"], [1, "PURCHASE_RETURN"], [2, "PURCHASE_LISTENER"], [3, "COLD_START"], [4, "FOREGROUND"], [5, "MANUAL_RESTORE"], [6, "AUTH_CHANGE"]], 1),
      C4 = (0, u.QT)(a.proto3, M2, "RestoreCommerceStorePurchaseOutcome", [[0, "UNSPECIFIED"], [1, "BOUND"], [2, "REFUSED"], [3, "UNAVAILABLE"]], 1),
      U4 = (0, u.QT)(a.proto3, M2, "GooglePlayInventoryClientState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "SUSPENDED"], [3, "PENDING"]], 1),
      A4 = (0, u.QT)(a.proto3, M2, "GooglePlayInventoryTrigger", [[0, "UNSPECIFIED"], [1, "COLD_START"], [2, "FOREGROUND"], [3, "MANUAL_RESTORE"]], 1),
      O4 = (0, u.QT)(a.proto3, M2, "LimitHitStage", [[0, "UNSPECIFIED"], [1, "AUTO_SWITCH"], [2, "SLOW_POOL"], [3, "HARD_BLOCK"], [4, "WEEKLY_LIMIT"]], 1),
      N4 = (0, u.QT)(a.proto3, M2, "SeatUpgradePoolDriver", [[0, "UNSPECIFIED"], [1, "FIRST_PARTY"], [2, "THIRD_PARTY"], [3, "BOTH"]], 1),
      M4 = (0, u.QT)(a.proto3, M2, "MergedTeamSeatChangeRefusalReason", [[0, "UNSPECIFIED"], [1, "NOT_MERGED_RAIL"], [2, "MEMBER_NOT_FOUND"], [3, "MEMBER_NOT_MERGED"], [4, "UNCHANGED"], [5, "NOT_CONFIGURED"], [6, "FREE_NOT_OFFERED"]], 1),
      $4 = (0, u.QT)(a.proto3, M2, "MergedTeamSeatChangeOutcome", [[0, "UNSPECIFIED"], [1, "CHANGED"], [2, "SCHEDULED"], [3, "DOWNGRADE_WITHDRAWN"], [4, "MANAGE_ON_GROK"], [5, "TRY_AGAIN"], [6, "PAYMENT_FAILED"], [7, "PLAN_CANCELLING"], [8, "CHARGE_IN_FLIGHT"], [9, "REQUIRES_ACTION"], [10, "ADD_PAYMENT_METHOD"]], 1),
      D4 = (0, u.QT)(a.proto3, M2, "XaiTeamPlanChangeOutcome", [[0, "UNSPECIFIED"], [1, "DONE"], [2, "PLAN_CANCELLING"], [3, "MANAGE_ON_GROK"], [4, "TRY_AGAIN"], [5, "REQUIRES_ACTION"], [6, "PAYMENT_FAILED"], [7, "CHARGE_IN_FLIGHT"], [8, "CHECK_GONE"], [9, "ADD_PAYMENT_METHOD"]], 1),
      F4 = (0, u.QT)(a.proto3, M2, "AllowlistConfig", [[0, "UNSPECIFIED"], [1, "ALLOWLIST"], [2, "BLOCKLIST"]], 1),
      L4 = (0, u.QT)(a.proto3, M2, "BugbotAutofixMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "MANUAL"], [3, "AUTO_PR"], [4, "AUTO_MERGE"]], 1),
      G4 = (0, u.QT)(a.proto3, M2, "BugbotBackfillStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "COMPLETED"], [3, "FAILED"]], 1),
      z4 = (0, u.QT)(a.proto3, M2, "BugbotUsageTier", [[0, "UNSPECIFIED"], [1, "FREE_TIER"], [2, "TRIAL"], [3, "PAID"]], 1),
      K4 = (0, u.QT)(a.proto3, M2, "BugbotBillingMode", [[0, "UNSPECIFIED"], [1, "SEAT"], [2, "TOKEN"]], 1),
      j4 = (0, u.QT)(a.proto3, M2, "TeamPendingInvitePurchaseState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "RETRY_NEEDED"], [3, "WAITING_ON_GROK"]], 1),
      V4 = (0, u.QT)(a.proto3, M2, "UnifiedInvoiceKind", [[0, "UNSPECIFIED"], [1, "SUBSCRIPTION"], [2, "TOP_UP"]], 1),
      H4 = (0, u.QT)(a.proto3, M2, "UnifiedInvoiceStatus", [[0, "UNSPECIFIED"], [1, "PAID"], [2, "PENDING"], [3, "FAILED"]], 1),
      W4 = (0, u.QT)(a.proto3, M2, "UnifiedInvoiceSource", [[0, "UNSPECIFIED"], [1, "COMMERCE_PLATFORM"], [2, "MC_BILLING"], [3, "STRIPE"]], 1),
      Q4 = (0, u.QT)(a.proto3, M2, "LinearActor", [[0, "UNSPECIFIED"], [1, "APP"], [2, "USER"]], 1),
      Y4 = (0, u.QT)(a.proto3, M2, "XaiCursorTeamMergeCheckoutState", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "AWAITING_PAYMENT"], [3, "PAID"], [4, "MERGED"]], 1),
      X4 = (0, u.QT)(a.proto3, M2, "XaiCursorTeamMemberRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"]], 1),
      Z4 = (0, u.QT)(a.proto3, M2, "XaiCursorTeamMergeGrokTeamsState", [[0, "UNSPECIFIED"], [1, "NOT_SIGNED_IN"], [2, "AVAILABLE"], [3, "MISSING_SCOPE"], [4, "UNAVAILABLE"]], 1),
      t8 = (0, u.QT)(a.proto3, M2, "EnsureXaiCursorTeamForMergeOutcome", [[0, "UNSPECIFIED"], [1, "ENSURED"], [2, "GROK_ACCOUNT_EXISTS"]], 1),
      r8 = (0, u.QT)(a.proto3, M2, "XaiCreditTransferOutcome", [[0, "UNSPECIFIED"], [1, "SUCCEEDED"], [2, "NOT_CONFIGURED"], [3, "FAILED"], [4, "NEEDS_RECONCILIATION"], [5, "PENDING"]], 1),
      e8 = (0, u.QT)(a.proto3, M2, "LinearRunOption", [[0, "UNSPECIFIED"], [1, "AUTOMATICALLY"], [2, "BASED_ON_CONDITIONS"], [3, "MANUALLY"]], 1),
      n8 = (0, u.QT)(a.proto3, M2, "LabelFilterMode", [[0, "UNSPECIFIED"], [1, "AND"], [2, "OR"]], 1),
      s8 = (0, u.QT)(a.proto3, M2, "LinearIssuesOrderBy", [[0, "UNSPECIFIED"], [1, "UPDATED_AT"], [2, "CREATED_AT"]], 1),
      i8 = (0, u.QT)(a.proto3, M2, "LinearIssueSummariesUnavailableReason", [[0, "UNSPECIFIED"], [1, "NOT_CONNECTED"], [2, "WORKSPACE_MISMATCH"], [3, "BUDGET_RESERVED"], [4, "RATE_LIMITED"]], 1),
      o8 = (0, u.QT)(a.proto3, M2, "SlackRoutingRuleTargetType", [[0, "UNSPECIFIED"], [1, "REPOSITORY"], [2, "ENVIRONMENT"]], 1),
      a8 = (0, u.QT)(a.proto3, M2, "GroupType", [[0, "UNSPECIFIED"], [1, "BILLING"], [2, "PRODUCT"]], 1),
      u8 = (0, u.QT)(a.proto3, M2, "SpendGroupByCategory", [[0, "UNSPECIFIED"], [1, "MODEL"], [2, "USAGE_TYPE"], [3, "ORIGINATING_FLOW"], [4, "GROK_BOT"], [5, "PRODUCT"]], 1),
      c8 = (0, u.QT)(a.proto3, M2, "SpendType", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "INCLUDED"], [3, "ALL"]], 1),
      l8 = (0, u.QT)(a.proto3, M2, "GroupMemberChangeType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1),
      m8 = (0, u.QT)(a.proto3, M2, "ScimDirectoryOwnerType", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"]], 1),
      d8 = (0, u.QT)(a.proto3, M2, "ScimDirectoryProvider", [[0, "UNSPECIFIED"], [1, "WORKOS"]], 1),
      f8 = (0, u.QT)(a.proto3, M2, "ScimTargetMappingTargetType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "TEAM"]], 1),
      p8 = (0, u.QT)(a.proto3, M2, "ScimTargetMappingSyncState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "SYNCED"], [3, "ERRORED"]], 1),
      h8 = (0, u.QT)(a.proto3, M2, "ScimTargetMappingSourceType", [[0, "UNSPECIFIED"], [1, "SCIM_DIRECTORY_GROUP"], [2, "CURSOR_GROUP"]], 1),
      g8 = (0, u.QT)(a.proto3, M2, "ScimTargetMappingRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"], [3, "UNPAID_ADMIN"]], 1),
      _8 = (0, u.QT)(a.proto3, M2, "AdminNotificationRequestType", [[0, "UNSPECIFIED"], [1, "PRIVACY_MODE"], [2, "BUGBOT"], [3, "BUGBOT_ENABLE_REPOS"], [4, "ORIGIN"]], 1),
      y8 = (0, u.QT)(a.proto3, M2, "TeamCustomerTelemetryDestinationKind", [[0, "UNSPECIFIED"], [1, "OTLP_HTTP"]], 1),
      w8 = (0, u.QT)(a.proto3, M2, "TeamCustomerTelemetryDestinationTestSignal", [[0, "UNSPECIFIED"], [1, "LOGS"], [2, "METRICS"]], 1),
      J8 = (0, u.QT)(a.proto3, M2, "TeamCustomerTelemetryDestinationTestOutcome", [[0, "UNSPECIFIED"], [1, "OK"], [2, "VALIDATION_ERROR"], [3, "HTTP_ERROR"], [4, "REDIRECT"], [5, "TIMED_OUT"], [6, "TLS_ERROR"], [7, "NETWORK_ERROR"]], 1),
      S8 = (0, u.QT)(a.proto3, M2, "TeamCustomerTelemetryDestinationHealthStatus", [[0, "UNSPECIFIED"], [1, "HEALTHY"], [2, "DEGRADED"], [3, "FAILING"], [4, "IDLE"]], 1),
      B8 = (0, u.QT)(a.proto3, M2, "InferenceHookMode", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"], [3, "SHADOW"]], 1),
      q8 = (0, u.QT)(a.proto3, M2, "InferenceHookSurface", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CLOUD_AGENT"], [3, "EDITOR"], [4, "CLI"], [5, "SDK"]], 1),
      b8 = (0, u.QT)(a.proto3, M2, "InferenceHookEndpointStatus", [[0, "UNSPECIFIED"], [1, "NOT_CONFIGURED"], [2, "NOT_ENFORCING"], [3, "HEALTHY"], [4, "TRIPPED"]], 1),
      v8 = (0, u.QT)(a.proto3, M2, "BugbotMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "HIGH"], [3, "AUTO"], [5, "LOW"]], 1),
      k8 = (0, u.QT)(a.proto3, M2, "EventCodeClaimState", [[0, "UNSPECIFIED"], [1, "UPCOMING"], [2, "OPEN"], [3, "FULL"], [4, "CLOSED"], [5, "DISABLED"]], 1),
      P8 = (0, u.QT)(a.proto3, M2, "EventCodeCreditDestination", [[0, "UNSPECIFIED"], [1, "USAGE_GRANT"], [2, "STRIPE_CUSTOMER_BALANCE"]], 1),
      I8 = (0, u.QT)(a.proto3, M2, "TeamRuleAgentType", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "SAND"], [3, "CURSOR"]], 1),
      T8 = (0, u.QT)(a.proto3, M2, "GlobalCommandAvailability", [[0, "UNSPECIFIED"], [1, "ALL_AGENTS"], [2, "CLOUD_ONLY"], [3, "LOCAL_ONLY"]], 1),
      x8 = (0, u.QT)(a.proto3, M2, "GlobalCommandSurface", [[0, "UNSPECIFIED"], [1, "CLASSIC"], [2, "GLASS"], [3, "CLI"]], 1),
      E8 = (0, u.QT)(a.proto3, M2, "DiamondToBugbotMigrationMode", [[0, "UNSPECIFIED"], [1, "DRY_RUN"], [2, "APPLY"]], 1),
      R8 = (0, u.QT)(a.proto3, M2, "SharedConversationVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1),
      C8 = (0, u.QT)(a.proto3, M2, "SharedCanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1),
      U8 = (0, u.QT)(a.proto3, M2, "CanvasBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
      A8 = (0, u.QT)(a.proto3, M2, "CanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM_VIEW"], [3, "PUBLIC"]], 1),
      O8 = (0, u.QT)(a.proto3, M2, "ImposedModel", [[0, "UNSPECIFIED"], [1, "LATEST_CURSOR_MODEL"]], 1),
      N8 = (0, u.QT)(a.proto3, M2, "ImposedModelMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "SOFT"], [3, "HARD"]], 1),
      M8 = (0, u.QT)(a.proto3, M2, "SmartAutoModelSeverity", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "RECOMMENDED"]], 1),
      $8 = (0, u.QT)(a.proto3, M2, "ClaudeCacheTtlPolicy", [[0, "UNSPECIFIED"], [1, "STANDARD_5M"], [2, "EXTENDED_1H"]], 1),
      D8 = (0, u.QT)(a.proto3, M2, "IndividualLimitsOptOutOutcome", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ALREADY_ALLOWED"], [3, "ENTERPRISE"], [4, "NOT_ADMIN"], [5, "CREATED_AFTER_CUTOFF"]], 1),
      F8 = (0, u.QT)(a.proto3, M2, "SlackConversationType", [[0, "UNSPECIFIED"], [1, "CHANNEL"], [2, "DM"], [3, "GROUP_DM"]], 1),
      L8 = (0, u.QT)(a.proto3, M2, "PluginStatus", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "PENDING_APPROVAL"], [3, "APPROVED"], [4, "REJECTED"], [5, "UNLISTED"]], 1),
      G8 = (0, u.QT)(a.proto3, M2, "PluginLifecycleState", [[0, "UNSPECIFIED"], [1, "PUBLIC_LISTED"], [2, "PUBLIC_UNLISTED"], [3, "PUBLIC_DRAFT"], [4, "PUBLIC_PENDING"], [5, "PUBLIC_REJECTED"], [6, "PUBLISHER_SUBMISSION"], [7, "PRIVATE_ACTIVE"], [10, "PUBLIC_DEPRECATED"], [11, "PRIVATE_DEPRECATED"], [12, "PUBLIC_INVALID"], [13, "PRIVATE_INVALID"], [14, "PRIVATE_PUBLISHED"]], 1),
      z8 = (0, u.QT)(a.proto3, M2, "XaiEmailEligibilityResultKind", [[0, "UNSPECIFIED"], [1, "OK"], [2, "MISSING_EMAIL"], [3, "NOT_CONFIGURED"], [4, "UNAVAILABLE"], [5, "REFUSED"]], 1),
      K8 = (0, u.QT)(a.proto3, M2, "XaiEmailUnificationStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "ALREADY_UNIFIED_WITH_CALLER"], [3, "UNIFIED_WITH_OTHER_CURSOR_USER"]], 1),
      j8 = (0, u.QT)(a.proto3, M2, "PluginPrimitiveType", [[0, "UNSPECIFIED"], [1, "SKILL"], [2, "MCP"], [3, "SUBAGENT"], [4, "COMMAND"]], 1),
      V8 = (0, u.QT)(a.proto3, M2, "PluginPrimitiveUsageInterval", [[0, "UNSPECIFIED"], [1, "LAST_1W"], [2, "ALL_TIME"], [3, "LAST_1D"], [4, "LAST_14D"], [5, "LAST_90D"], [6, "LAST_30D"]], 1),
      H8 = (0, u.QT)(a.proto3, M2, "EffectivePluginInstallMode", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_DEFAULT"], [3, "TEAM_REQUIRED"]], 1),
      W8 = (0, u.QT)(a.proto3, M2, "MarketplaceAccessPrincipalKind", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_MEMBER_GROUP"], [3, "TEAM_ADMIN_GROUP"], [4, "GROUP"]], 1),
      Q8 = (0, u.QT)(a.proto3, M2, "TeamMarketplacePluginInstallMode", [[0, "OPTIONAL"], [1, "DEFAULT"], [2, "REQUIRED"]], 1);
    class Y8 extends $2 {
      constructor(t) {
        super(), this.code = "", this.installationId = "", this.setupAction = "", this.cursorCode = "", this.source = X8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y8().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y8().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y8().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y8, t, r);
      }
      static $() {
        return ["ConnectGithubCallbackRequest|1 code 9|2 installation_id 9|3 setup_action 9|4 cursor_code 9|5 source #0|7 ghe_application 9?", X8];
      }
    }
    var X8 = (0, u.QT)(a.proto3, M2, "ConnectGithubCallbackRequest.Source", [[0, "UNSPECIFIED"], [1, "APP"], [2, "SLACK"]], 1);
    class Z8 extends $2 {
      constructor(t) {
        super(), this.needConfirmation = !1, this.installationId = "", this.confirmationCode = "", this.githubLogin = "", this.pendingApproval = !1, this.githubUserNodeId = "", this.githubUserDatabaseId = "", this.githubName = "", this.githubAvatarUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z8().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z8().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z8().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z8, t, r);
      }
      static $() {
        return ["ConnectGithubCallbackResponse|1 need_confirmation 8|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 pending_approval 8|6 github_user_node_id 9|7 github_user_database_id 9|8 github_name 9|9 github_avatar_url 9"];
      }
    }
    class t6 extends $2 {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t6, t, r);
      }
      static $() {
        return ["ScmConnectIntentTarget|1 user #0 target|2 team_id 5 target", r6];
      }
    }
    class r6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r6, t, r);
      }
      static $() {
        return ["ScmConnectIntentTarget.User"];
      }
    }
    class e6 extends $2 {
      constructor(t) {
        super(), this.githubRepo = "", this.source = n6.UNSPECIFIED, this.verifierHash = "", this.forceOauth = !1, this.completionBinding = s6.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e6, t, r);
      }
      static $() {
        return ["PrepareGithubConnectFlowRequest|1 github_repo 9|2 ghe_application 9?|3 source #0|4 verifier_hash 9|5 force_oauth 8|6 connect_target #1?|7 connect_source #2?|8 completion_binding #3|9 grok_bot_callback_url 9?", n6, t6, D2, s6];
      }
    }
    var n6 = (0, u.QT)(a.proto3, M2, "PrepareGithubConnectFlowRequest.Source", [[0, "UNSPECIFIED"], [1, "GLASS_CLOUD_AGENT"], [2, "GLASS_DIFF"], [3, "GLASS_AUTOMATIONS"], [4, "GROK_BOT"]], 1),
      s6 = (0, u.QT)(a.proto3, M2, "PrepareGithubConnectFlowRequest.CompletionBinding", [[0, "UNSPECIFIED"], [1, "CLIENT_VERIFIER"], [2, "ACCOUNT"]], 1);
    class i6 extends $2 {
      constructor(t) {
        super(), this.flowId = "", this.state = "", this.githubUrl = "", this.expiresAtMs = a.protoInt64.zero, this.shouldInstall = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i6, t, r);
      }
      static $() {
        return ["PrepareGithubConnectFlowResponse|1 flow_id 9|2 state 9|3 github_url 9|4 expires_at_ms 3|5 should_install 8|6 ghe_application 9?"];
      }
    }
    class o6 extends $2 {
      constructor(t) {
        super(), this.state = "", this.verifier = "", this.code = "", this.installationId = "", this.setupAction = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o6, t, r);
      }
      static $() {
        return ["CompleteGithubConnectFlowRequest|1 state 9|2 verifier 9|3 code 9|4 installation_id 9|5 setup_action 9|6 ghe_application 9?"];
      }
    }
    class a6 extends $2 {
      constructor(t) {
        super(), this.outcome = u6.UNSPECIFIED, this.installationId = "", this.confirmationCode = "", this.githubLogin = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a6, t, r);
      }
      static $() {
        return ["CompleteGithubConnectFlowResponse|1 outcome #0|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 ghe_application 9?", u6];
      }
    }
    var u6 = (0, u.QT)(a.proto3, M2, "CompleteGithubConnectFlowResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CONNECTED"], [2, "PENDING_APPROVAL"], [3, "NEEDS_CONFIRMATION"]], 1);
    class c6 extends $2 {
      constructor(t) {
        super(), this.hostname = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c6, t, r);
      }
      static $() {
        return ["PrepareSetupGithubEnterpriseAppRequest|1 hostname 9|2 external_host 9?|3 team_id 5?"];
      }
    }
    class l6 extends $2 {
      constructor(t) {
        super(), this.pendingAppUuid = "", this.serializedManifest = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l6, t, r);
      }
      static $() {
        return ["PrepareSetupGithubEnterpriseAppResponse|1 pending_app_uuid 9|2 serialized_manifest 9"];
      }
    }
    class m6 extends $2 {
      constructor(t) {
        super(), this.installationCode = "", this.pendingAppUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m6, t, r);
      }
      static $() {
        return ["FinishSetupGithubEnterpriseAppRequest|1 installation_code 9|2 pending_app_uuid 9"];
      }
    }
    class d6 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d6().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d6().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d6().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d6, t, r);
      }
      static $() {
        return ["FinishSetupGithubEnterpriseAppResponse|1 install_url 9?"];
      }
    }