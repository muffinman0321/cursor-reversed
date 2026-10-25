"use strict";

    init_esm2();
    init_mcp_pb();
    init_privacy_mode_pb();
    init_mcp_pb2();
    init_smart_mode_classifier_exec_pb();
    init_mcp_exec_pb();
    init_usage_pb();
    init_utils_pb2();
    init_grok_bot_access_pb();
    init_remote_control_settings_pb();
    init_requested_model_pb();
    init_full_self_driving_pb();
    init_chat_pb();
    init_agent_pb();
    init_unify_waitlist_pb();
    init_compact();
    __protoPackage120 = "aiserver.v1.";
    __protoMessage3116 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage120;
      }
    };
    ScmConnectIntentSource = enumType2(proto3, __protoPackage120, "ScmConnectIntentSource", [[0, "UNSPECIFIED"], [1, "PORTAL"], [2, "GLASS_CLOUD_AGENT"], [3, "GLASS_DIFF"], [4, "GLASS_AUTOMATIONS"]], 1);
    GitlabReposSyncStatus = enumType2(proto3, __protoPackage120, "GitlabReposSyncStatus", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "RUNNING"], [3, "COMPLETED"], [4, "FAILED"]], 1);
    AccountSectionStatus = enumType2(proto3, __protoPackage120, "AccountSectionStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_LINKED"], [3, "UNAVAILABLE"]], 1);
    AccountHandoffTarget = enumType2(proto3, __protoPackage120, "AccountHandoffTarget", [[0, "UNSPECIFIED"], [1, "EMAIL"], [2, "PASSWORD"], [3, "TWO_STEP"], [4, "SIGN_IN_METHODS"]], 1);
    CollapseCandidateMatchReason = enumType2(proto3, __protoPackage120, "CollapseCandidateMatchReason", [[0, "UNSPECIFIED"], [1, "SESSION"], [2, "PREVIOUSLY_LINKED"], [3, "MATCHING_EMAIL"], [4, "SAME_WORKOS_ID"], [5, "OWNERSHIP_PROVEN"]], 1);
    CollapseCandidateMergeability = enumType2(proto3, __protoPackage120, "CollapseCandidateMergeability", [[0, "UNSPECIFIED"], [1, "ELIGIBLE"], [2, "BLOCKED"]], 1);
    CollapseCandidateBlockReason = enumType2(proto3, __protoPackage120, "CollapseCandidateBlockReason", [[0, "UNSPECIFIED"], [1, "ACTIVE_TEAM"], [2, "SSO_SCIM"], [3, "ENTERPRISE"], [4, "IDENTITY_JOIN_CONFLICT"], [5, "TOMBSTONED"], [6, "DOMAIN_CAPTURE"], [7, "ACTIVE_ORGANIZATION"], [8, "UNPROVEN_EMAIL_MATCH"], [9, "UNIFY_BLOCKLISTED"], [10, "REQUEST_BASED_PRICING"], [11, "ALIPAY_PAYMENT_METHOD"], [12, "OUTSTANDING_INVOICE"], [13, "STRIPE_CREDIT_BALANCE"], [14, "UNSAFE_SUBSCRIPTION_STATUS"]], 1);
    CollapseCandidateSuggestionReason = enumType2(proto3, __protoPackage120, "CollapseCandidateSuggestionReason", [[0, "UNSPECIFIED"], [1, "CANONICAL_ACCOUNT_HEURISTIC"]], 1);
    UnificationIntentStep = enumType2(proto3, __protoPackage120, "UnificationIntentStep", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "AWAITING_PAYMENT"], [3, "COLLAPSING"], [4, "FINALIZING"], [5, "DONE"], [6, "MERGING_IDENTITY_JOINS"], [7, "MERGING_MAPPINGS"], [8, "SETTLING_LEGACY_BILLING"]], 1);
    LegacyBillingSettlementStatus = enumType2(proto3, __protoPackage120, "LegacyBillingSettlementStatus", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "PROCESSING"], [3, "PAYMENT_REQUIRED"], [4, "SETTLED"], [5, "BYPASSED"], [6, "EXEMPT"]], 1);
    IndividualUnificationMergeStatus = enumType2(proto3, __protoPackage120, "IndividualUnificationMergeStatus", [[0, "UNSPECIFIED"], [1, "NOT_READY"], [2, "READY"], [3, "MERGED"], [4, "CONFLICT"]], 1);
    IndividualUnificationEmailUpdateStatus = enumType2(proto3, __protoPackage120, "IndividualUnificationEmailUpdateStatus", [[0, "UNSPECIFIED"], [1, "UPDATED"], [2, "ALREADY_CURRENT"], [3, "SKIPPED_CONFLICT"], [4, "SKIPPED_NO_GROK_EMAIL"], [5, "NOT_UPDATED"], [6, "SKIPPED_SCIM_MANAGED"]], 1);
    UnificationIntentXaiSelectionKind = enumType2(proto3, __protoPackage120, "UnificationIntentXaiSelectionKind", [[0, "UNSPECIFIED"], [1, "CREATED_BY_CURSOR"], [2, "DESELECTABLE"], [3, "LOCKED"]], 1);
    UnificationIntentXLinkState = enumType2(proto3, __protoPackage120, "UnificationIntentXLinkState", [[0, "UNSPECIFIED"], [1, "ALREADY_LINKED"], [2, "WILL_LINK"], [3, "NEEDS_GROK_CONFIRMATION"], [4, "LINK_PENDING"]], 1);
    UnifyAppSheetHost = enumType2(proto3, __protoPackage120, "UnifyAppSheetHost", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CURSOR_IOS"]], 1);
    CompleteUnifyGrokOAuthOutcome = enumType2(proto3, __protoPackage120, "CompleteUnifyGrokOAuthOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "ENTERPRISE_ACCOUNT"], [4, "SHADOW_REPLACEMENT_BLOCKED"]], 1);
    CompleteUnifyGrokOAuthShadowReplacementBlockReason = enumType2(proto3, __protoPackage120, "CompleteUnifyGrokOAuthShadowReplacementBlockReason", [[0, "UNSPECIFIED"], [1, "OPEN_USER_INTENT"], [2, "OPEN_TEAM_INTENT"], [3, "UNSETTLED_BILLING"], [4, "MANAGED_ACCOUNT"], [5, "COLLAPSE_CONFLICT"], [6, "SHADOW_CHANGED"], [7, "UNAVAILABLE"]], 1);
    CompleteUnifyGrokOAuthConflictReason = enumType2(proto3, __protoPackage120, "CompleteUnifyGrokOAuthConflictReason", [[0, "UNSPECIFIED"], [1, "HELD_BY_ANOTHER_UNIFICATION"], [2, "LINKED_TO_ANOTHER_CURSOR_ACCOUNT"]], 1);
    CompleteUnifyXLoginOutcome = enumType2(proto3, __protoPackage120, "CompleteUnifyXLoginOutcome", [[0, "UNSPECIFIED"], [1, "RECORDED"], [2, "SELECTED_BY_X"], [3, "NO_GROK_ACCOUNT"], [4, "NEEDS_GROK_CONFIRMATION"], [5, "WILL_LINK"], [6, "AUTHKIT_REQUIRED"], [7, "EMAIL_VERIFICATION_REQUIRED"]], 1);
    CollapseSourceProofOutcome = enumType2(proto3, __protoPackage120, "CollapseSourceProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "SELF"], [3, "NO_ACCOUNT"]], 1);
    ProvisionUnifyGrokAccountOutcome = enumType2(proto3, __protoPackage120, "ProvisionUnifyGrokAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "GROK_ACCOUNT_EXISTS"], [3, "ENTERPRISE_GROK_ACCOUNT"], [4, "EXISTING_ACCOUNT_SELECTED"]], 1);
    UnifyCtaAudience = enumType2(proto3, __protoPackage120, "UnifyCtaAudience", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM_ADMIN"]], 1);
    SelectXaiUnificationCursorAccountOutcome = enumType2(proto3, __protoPackage120, "SelectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "INVALID_STATE"], [4, "BLOCKED"]], 1);
    DeselectXaiUnificationCursorAccountOutcome = enumType2(proto3, __protoPackage120, "DeselectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "DESELECTED"], [2, "UNCHANGED"], [3, "LOCKED"], [4, "INVALID_STATE"]], 1);
    XaiUnificationCursorAccountProofOutcome = enumType2(proto3, __protoPackage120, "XaiUnificationCursorAccountProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "NO_ACCOUNT"], [3, "CANCELLED"], [4, "CALLBACK_READY"]], 1);
    XaiCursorAccountLinkOutcome = enumType2(proto3, __protoPackage120, "XaiCursorAccountLinkOutcome", [[0, "UNSPECIFIED"], [1, "CALLBACK_READY"], [2, "LINKED"], [3, "NO_ACCOUNT"], [4, "CANCELLED"], [5, "CONFLICT"], [6, "REFUSED"], [7, "CONSENT_REQUIRED"], [8, "INDIVIDUAL_ACCOUNT"]], 1);
    UserOrganizationRole = enumType2(proto3, __protoPackage120, "UserOrganizationRole", [[0, "UNSPECIFIED"], [1, "ADMIN"], [2, "MEMBER"], [4, "BILLING_ADMIN"]], 1);
    OrganizationTeamSettingsCopyCategory = enumType2(proto3, __protoPackage120, "OrganizationTeamSettingsCopyCategory", [[0, "UNSPECIFIED"], [1, "MODELS"], [2, "SECURITY"], [3, "RULES_AND_COMMANDS"], [4, "HOOKS"], [5, "MCP_AND_PLUGIN_POLICY"], [6, "SPENDING_LIMITS"], [7, "TEAM_ACCESS_DEFAULTS"], [8, "GROK_BOT"]], 1);
    OrganizationTeamSettingsCopyOutcome = enumType2(proto3, __protoPackage120, "OrganizationTeamSettingsCopyOutcome", [[0, "UNSPECIFIED"], [1, "COPIED"], [2, "EMPTY"], [3, "SKIPPED_BY_POLICY"], [4, "BLOCKED"]], 1);
    CreateOrganizationTeamIdentityProviderMode = enumType2(proto3, __protoPackage120, "CreateOrganizationTeamIdentityProviderMode", [[0, "UNSPECIFIED"], [1, "USE_ORGANIZATION"], [2, "CREATE_NEW"]], 1);
    EnterpriseGrokMigrationStatus = enumType2(proto3, __protoPackage120, "EnterpriseGrokMigrationStatus", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "CHECKING"], [3, "INELIGIBLE"], [4, "RUNNING"], [5, "RETRYING"], [6, "SUCCEEDED"], [7, "FAILED"]], 1);
    EnterpriseGrokMigrationEligibilityStatus = enumType2(proto3, __protoPackage120, "EnterpriseGrokMigrationEligibilityStatus", [[0, "UNSPECIFIED"], [1, "CHECKING"], [2, "ELIGIBLE"], [3, "INELIGIBLE"], [4, "UNAVAILABLE"]], 1);
    AnthropicCyberVerificationStatus = enumType2(proto3, __protoPackage120, "AnthropicCyberVerificationStatus", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PENDING"], [3, "REJECTED"]], 1);
    AnthropicEfsStatus = enumType2(proto3, __protoPackage120, "AnthropicEfsStatus", [[0, "UNSPECIFIED"], [1, "REQUESTED"], [2, "APPROVED"], [3, "REJECTED"]], 1);
    GroupVisibility = enumType2(proto3, __protoPackage120, "GroupVisibility", [[0, "UNSPECIFIED"], [1, "TEAM_ADMIN"], [2, "TEAM"]], 1);
    McpAllowlistImportList = enumType2(proto3, __protoPackage120, "McpAllowlistImportList", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DENIED"]], 1);
    McpAllowlistImportRowStatus = enumType2(proto3, __protoPackage120, "McpAllowlistImportRowStatus", [[0, "UNSPECIFIED"], [1, "NEW"], [2, "UNCHANGED"], [3, "CONFLICT"]], 1);
    AnthropicEfsReviewDecision = enumType2(proto3, __protoPackage120, "AnthropicEfsReviewDecision", [[0, "UNSPECIFIED"], [1, "APPROVE"], [2, "REJECT"], [3, "REVOKE"]], 1);
    GrokBotGroupTriState = enumType2(proto3, __protoPackage120, "GrokBotGroupTriState", [[0, "UNSPECIFIED"], [1, "INHERIT"], [2, "ON"], [3, "OFF"]], 1);
    BackgroundComposerSecretLevel = enumType2(proto3, __protoPackage120, "BackgroundComposerSecretLevel", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_VARIABLE"], [2, "INJECTED_SECRET"], [3, "BUILD_SECRET"]], 1);
    BackgroundComposerSecretSurface = enumType2(proto3, __protoPackage120, "BackgroundComposerSecretSurface", [[0, "UNSPECIFIED"], [1, "CLOUD_AGENT"], [2, "GROK_BOT"]], 1);
    TeamMcpPlacementDefault = enumType2(proto3, __protoPackage120, "TeamMcpPlacementDefault", [[0, "UNSPECIFIED"], [1, "UNSET"], [2, "CLIENT"]], 1);
    McpServedBy = enumType2(proto3, __protoPackage120, "McpServedBy", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1);
    McpOAuthRefreshLockExecutorKind = enumType2(proto3, __protoPackage120, "McpOAuthRefreshLockExecutorKind", [[0, "UNSPECIFIED"], [1, "LOCAL_IDE"], [2, "REMOTE_EXTENSION_HOST"]], 1);
    McpOAuthRefreshLockBeginOutcome = enumType2(proto3, __protoPackage120, "McpOAuthRefreshLockBeginOutcome", [[0, "UNSPECIFIED"], [1, "SKIPPED"], [2, "WOULD_ACQUIRE"], [3, "WOULD_WAIT"], [4, "REDIS_ERROR"]], 1);
    McpOAuthRefreshLockReleaseReason = enumType2(proto3, __protoPackage120, "McpOAuthRefreshLockReleaseReason", [[0, "UNSPECIFIED"], [1, "COMPLETE"], [2, "ERROR"], [3, "ABANDONED"]], 1);
    McpConnectorAuthState = enumType2(proto3, __protoPackage120, "McpConnectorAuthState", [[0, "UNSPECIFIED"], [1, "SIGNED_IN"], [2, "SIGNED_OUT"], [3, "UNAVAILABLE"]], 1);
    CycleType = enumType2(proto3, __protoPackage120, "CycleType", [[0, "UNSPECIFIED"], [1, "MONTH"], [2, "START_TIME"]], 1);
    SpendLimitPolicyScope = enumType2(proto3, __protoPackage120, "SpendLimitPolicyScope", [[0, "UNSPECIFIED"], [1, "TEAM_TOTAL"], [2, "TEAM_MEMBER_DEFAULT"], [3, "GROUP_MEMBER_DEFAULT"]], 1);
    SpendLimitPolicyType = enumType2(proto3, __protoPackage120, "SpendLimitPolicyType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HARD"], [3, "SOFT"]], 1);
    TeamRole = enumType2(proto3, __protoPackage120, "TeamRole", [[0, "UNSPECIFIED"], [1, "OWNER"], [2, "MEMBER"], [3, "FREE_OWNER"], [4, "REMOVED"]], 1);
    TeamMemberBillingTier = enumType2(proto3, __protoPackage120, "TeamMemberBillingTier", [[0, "UNSPECIFIED"], [1, "TIER_1000"], [2, "TIER_2000"]], 1);
    MergedTeamSeatTier = enumType2(proto3, __protoPackage120, "MergedTeamSeatTier", [[0, "UNSPECIFIED"], [1, "FREE"], [2, "PLUS"], [3, "SUPER"], [4, "ULTRA"], [5, "PREMIUM"]], 1);
    PrivateInferenceEnablement = enumType2(proto3, __protoPackage120, "PrivateInferenceEnablement", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1);
    PrepaidBillingMode = enumType2(proto3, __protoPackage120, "PrepaidBillingMode", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "PREPAID"]], 1);
    XaiCommerceBearerPurpose = enumType2(proto3, __protoPackage120, "XaiCommerceBearerPurpose", [[0, "UNSPECIFIED"], [1, "BROWSER_COMMERCE"], [2, "PREPAID_TOP_UP"]], 1);
    XaiCommerceBearerTokenSource = enumType2(proto3, __protoPackage120, "XaiCommerceBearerTokenSource", [[0, "UNSPECIFIED"], [1, "PARTNER_JWT"], [2, "DEV_OVERRIDE"]], 1);
    XaiCommerceBearerRefusalReason = enumType2(proto3, __protoPackage120, "XaiCommerceBearerRefusalReason", [[0, "UNSPECIFIED"], [1, "UNAVAILABLE"], [2, "INTERACTIVE_ONLY"], [3, "NOT_CONFIGURED"], [4, "NOT_LINKED"], [5, "RATE_LIMITED"]], 1);
    SlackConnectSource = enumType2(proto3, __protoPackage120, "SlackConnectSource", [[0, "UNSPECIFIED"], [1, "LEGACY_UNKNOWN"], [2, "GLASS_CHECKLIST"], [3, "GLASS_SETTINGS"], [4, "GLASS_AUTOMATIONS"], [5, "IDE_SETTINGS"], [6, "IDE_IN_APP_AD"], [7, "DASHBOARD_INTEGRATIONS"], [8, "DASHBOARD_OVERVIEW"], [9, "DASHBOARD_SETUP_PROGRESS"], [10, "DASHBOARD_CHECKLIST"], [11, "DASHBOARD_AUTOMATIONS"], [12, "DASHBOARD_SLACK_SETTINGS"], [13, "DASHBOARD_SAND_SETUP"], [14, "CLOUD_ENVIRONMENT_ONBOARDING"], [15, "MANAGED_AGENTS"], [16, "REVIEW_SETTINGS"], [17, "SAND_LISTENER"], [18, "EMAIL"], [19, "PUBLIC_INSTALL"], [20, "PUBLIC_INSTALL_USER_SCOPES"], [21, "SLACK_AUTH_PROMPT"], [22, "SLACK_LINK_UNFURL"]], 1);
    SlackConnectSite = enumType2(proto3, __protoPackage120, "SlackConnectSite", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1);
    ContactImportProvider = enumType2(proto3, __protoPackage120, "ContactImportProvider", [[0, "UNSPECIFIED"], [1, "SLACK"], [2, "GOOGLE"]], 1);
    ContactImportSyncRunStatus = enumType2(proto3, __protoPackage120, "ContactImportSyncRunStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "ACTIVE"], [3, "SUPERSEDED"], [4, "FAILED"]], 1);
    GrokAdminOutcome = enumType2(proto3, __protoPackage120, "GrokAdminOutcome", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "TEAM_NOT_MERGED"], [3, "ACCOUNT_NOT_LINKED"], [4, "NOT_ADMIN"], [5, "BLOCKED_BY_SECURITY"], [6, "NOT_AVAILABLE"], [7, "UNAVAILABLE"]], 1);
    GrokAdminFeatureControlField = enumType2(proto3, __protoPackage120, "GrokAdminFeatureControlField", [[0, "UNSPECIFIED"], [1, "ENABLE_FILE_UPLOADS"], [2, "ENABLE_IMAGE_UPLOADS"], [3, "ENABLE_WEB_SEARCH"], [4, "ENABLE_X_SEARCH"], [5, "ENABLE_VOICE_MODE"], [6, "ENABLE_IMAGINE"], [7, "ENABLE_IMAGINE_CHAT"], [8, "ENABLE_GROK_CHAT"], [9, "ENABLE_DICTATION"], [10, "ENABLE_BOTS"]], 1);
    GrokUserDataControlsStatus = enumType2(proto3, __protoPackage120, "GrokUserDataControlsStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [3, "NOT_LINKED"], [4, "REFUSED"], [5, "NO_ACCESS"], [6, "CURSOR_ONLY_ENTERPRISE"]], 1);
    GrokAdminConversationSharingScope = enumType2(proto3, __protoPackage120, "GrokAdminConversationSharingScope", [[0, "UNSPECIFIED"], [1, "PUBLIC"], [2, "ORGANIZATION"], [3, "TEAM"], [4, "PRIVATE"]], 1);
    GrokAdminProjectSharingScope = enumType2(proto3, __protoPackage120, "GrokAdminProjectSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1);
    GrokAdminSkillSharingScope = enumType2(proto3, __protoPackage120, "GrokAdminSkillSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1);
    GrokAdminOrganizationRetentionUpdate = enumType2(proto3, __protoPackage120, "GrokAdminOrganizationRetentionUpdate", [[0, "UNSPECIFIED"], [1, "SET_DAYS"], [2, "KEEP_FOREVER"], [3, "CLEAR"]], 1);
    ServiceTokenOwnerType = enumType2(proto3, __protoPackage120, "ServiceTokenOwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "ORGANIZATION"]], 1);
    ProtectedGitProvider = enumType2(proto3, __protoPackage120, "ProtectedGitProvider", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GITLAB"], [3, "GITHUB_ENTERPRISE"], [4, "GITLAB_SELF_HOSTED"], [5, "ORIGIN"], [6, "BITBUCKET"]], 1);
    FirstPartyPluginMode = enumType2(proto3, __protoPackage120, "FirstPartyPluginMode", [[0, "UNSPECIFIED"], [1, "ENABLE_ALL"], [2, "ALLOWLIST"]], 1);
    AutoCreatePrMode = enumType2(proto3, __protoPackage120, "AutoCreatePrMode", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1);
    PrReviewOpenDestinationMode = enumType2(proto3, __protoPackage120, "PrReviewOpenDestinationMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GRAPHITE"], [3, "REVIEW_CURSOR"]], 1);
    PrReviewOpenSurfaceMode = enumType2(proto3, __protoPackage120, "PrReviewOpenSurfaceMode", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "EXTERNAL_BROWSER"]], 1);
    GithubArtifactPostingMode = enumType2(proto3, __protoPackage120, "GithubArtifactPostingMode", [[0, "UNSPECIFIED"], [1, "POST_ARTIFACT"], [2, "LINK_ONLY"]], 1);
    PublicArtifactSharingMode = enumType2(proto3, __protoPackage120, "PublicArtifactSharingMode", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DISABLED"]], 1);
    CloudAgentEgressProtectionMode = enumType2(proto3, __protoPackage120, "CloudAgentEgressProtectionMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"], [4, "PARENT_PLUS_NETWORK_SETTINGS"]], 1);
    TeamFollowupEnabledMode = enumType2(proto3, __protoPackage120, "TeamFollowupEnabledMode", [[0, "UNSPECIFIED"], [1, "DISABLED"], [2, "SERVICE_ACCOUNTS_ONLY"], [3, "ALL"]], 1);
    PreferredRepoSourceMode = enumType2(proto3, __protoPackage120, "PreferredRepoSourceMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1);
    AutomationDefaultVisibility = enumType2(proto3, __protoPackage120, "AutomationDefaultVisibility", [[0, "UNSPECIFIED"], [1, "VISIBLE"], [2, "EDITABLE"], [3, "PRIVATE"]], 1);
    SandboxingMode = enumType2(proto3, __protoPackage120, "SandboxingMode", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1);
    NetworkingMode = enumType2(proto3, __protoPackage120, "NetworkingMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1);
    GitMode = enumType2(proto3, __protoPackage120, "GitMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1);
    SandboxReadBoundaryMode = enumType2(proto3, __protoPackage120, "SandboxReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"], [4, "NONE"]], 1);
    LocalToolPermissionCeiling = enumType2(proto3, __protoPackage120, "LocalToolPermissionCeiling", [[0, "UNSPECIFIED"], [1, "NEVER"], [2, "ASK"], [3, "ALWAYS"]], 1);
    SandEgressMode = enumType2(proto3, __protoPackage120, "SandEgressMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"]], 1);
    LlmGatewayAuthMode = enumType2(proto3, __protoPackage120, "LlmGatewayAuthMode", [[0, "UNSPECIFIED"], [1, "JWT_ACCESS"], [2, "CUSTOMER_MANAGED"]], 1);
    LlmGatewayRoutingMode = enumType2(proto3, __protoPackage120, "LlmGatewayRoutingMode", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "MODEL_LIST"], [3, "CUSTOM"]], 1);
    LlmGatewayCredentialSourceStrategy = enumType2(proto3, __protoPackage120, "LlmGatewayCredentialSourceStrategy", [[0, "UNSPECIFIED"], [1, "TEAM_CREDENTIAL_ALL_SURFACES"], [2, "CLIENT_LOCAL_TEAM_CLOUD"]], 1);
    LlmGatewayDiscoveryScope = enumType2(proto3, __protoPackage120, "LlmGatewayDiscoveryScope", [[0, "UNSPECIFIED"], [1, "ALL_MODELS"], [2, "CATALOG_PLUS_UNPUBLISHED"]], 1);
    SandGroupAccessMode = enumType2(proto3, __protoPackage120, "SandGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1);
    CloudAgentGroupAccessMode = enumType2(proto3, __protoPackage120, "CloudAgentGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1);
    SandSetupChecklistItemState = enumType2(proto3, __protoPackage120, "SandSetupChecklistItemState", [[0, "UNSPECIFIED"], [1, "CHECKED"], [2, "SKIPPED"], [3, "CLEARED"]], 1);
    SandOnboardingCompletionSource = enumType2(proto3, __protoPackage120, "SandOnboardingCompletionSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD_SETTINGS"], [2, "PORTAL_ONBOARDING"]], 1);
    TrialType = enumType2(proto3, __protoPackage120, "TrialType", [[0, "UNSPECIFIED"], [1, "REQUEST"], [2, "TOKEN"]], 1);
    FreeTrialCodePurpose = enumType2(proto3, __protoPackage120, "FreeTrialCodePurpose", [[0, "UNSPECIFIED"], [1, "FREE_TRIAL"], [2, "ORG_INVITE"]], 1);
    CreditGrantOwnership = enumType2(proto3, __protoPackage120, "CreditGrantOwnership", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "ORGANIZATION"]], 1);
    SandBillingBrand = enumType2(proto3, __protoPackage120, "SandBillingBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1);
    UserAccessRequestKind = enumType2(proto3, __protoPackage120, "UserAccessRequestKind", [[0, "UNSPECIFIED"], [1, "SAND_TEAM_ACCESS"]], 1);
    IapVerificationProvenance = enumType2(proto3, __protoPackage120, "IapVerificationProvenance", [[0, "UNSPECIFIED"], [1, "PURCHASE_RETURN"], [2, "PURCHASE_LISTENER"], [3, "COLD_START"], [4, "FOREGROUND"], [5, "MANUAL_RESTORE"], [6, "AUTH_CHANGE"]], 1);
    RestoreCommerceStorePurchaseOutcome = enumType2(proto3, __protoPackage120, "RestoreCommerceStorePurchaseOutcome", [[0, "UNSPECIFIED"], [1, "BOUND"], [2, "REFUSED"], [3, "UNAVAILABLE"]], 1);
    GooglePlayInventoryClientState = enumType2(proto3, __protoPackage120, "GooglePlayInventoryClientState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "SUSPENDED"], [3, "PENDING"]], 1);
    GooglePlayInventoryTrigger = enumType2(proto3, __protoPackage120, "GooglePlayInventoryTrigger", [[0, "UNSPECIFIED"], [1, "COLD_START"], [2, "FOREGROUND"], [3, "MANUAL_RESTORE"]], 1);
    LimitHitStage = enumType2(proto3, __protoPackage120, "LimitHitStage", [[0, "UNSPECIFIED"], [1, "AUTO_SWITCH"], [2, "SLOW_POOL"], [3, "HARD_BLOCK"], [4, "WEEKLY_LIMIT"]], 1);
    SeatUpgradePoolDriver = enumType2(proto3, __protoPackage120, "SeatUpgradePoolDriver", [[0, "UNSPECIFIED"], [1, "FIRST_PARTY"], [2, "THIRD_PARTY"], [3, "BOTH"]], 1);
    MergedTeamSeatChangeRefusalReason = enumType2(proto3, __protoPackage120, "MergedTeamSeatChangeRefusalReason", [[0, "UNSPECIFIED"], [1, "NOT_MERGED_RAIL"], [2, "MEMBER_NOT_FOUND"], [3, "MEMBER_NOT_MERGED"], [4, "UNCHANGED"], [5, "NOT_CONFIGURED"], [6, "FREE_NOT_OFFERED"]], 1);
    MergedTeamSeatChangeOutcome = enumType2(proto3, __protoPackage120, "MergedTeamSeatChangeOutcome", [[0, "UNSPECIFIED"], [1, "CHANGED"], [2, "SCHEDULED"], [3, "DOWNGRADE_WITHDRAWN"], [4, "MANAGE_ON_GROK"], [5, "TRY_AGAIN"], [6, "PAYMENT_FAILED"], [7, "PLAN_CANCELLING"], [8, "CHARGE_IN_FLIGHT"], [9, "REQUIRES_ACTION"], [10, "ADD_PAYMENT_METHOD"]], 1);
    XaiTeamPlanChangeOutcome = enumType2(proto3, __protoPackage120, "XaiTeamPlanChangeOutcome", [[0, "UNSPECIFIED"], [1, "DONE"], [2, "PLAN_CANCELLING"], [3, "MANAGE_ON_GROK"], [4, "TRY_AGAIN"], [5, "REQUIRES_ACTION"], [6, "PAYMENT_FAILED"], [7, "CHARGE_IN_FLIGHT"], [8, "CHECK_GONE"], [9, "ADD_PAYMENT_METHOD"]], 1);
    AllowlistConfig = enumType2(proto3, __protoPackage120, "AllowlistConfig", [[0, "UNSPECIFIED"], [1, "ALLOWLIST"], [2, "BLOCKLIST"]], 1);
    BugbotAutofixMode = enumType2(proto3, __protoPackage120, "BugbotAutofixMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "MANUAL"], [3, "AUTO_PR"], [4, "AUTO_MERGE"]], 1);
    BugbotBackfillStatus = enumType2(proto3, __protoPackage120, "BugbotBackfillStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "COMPLETED"], [3, "FAILED"]], 1);
    BugbotUsageTier = enumType2(proto3, __protoPackage120, "BugbotUsageTier", [[0, "UNSPECIFIED"], [1, "FREE_TIER"], [2, "TRIAL"], [3, "PAID"]], 1);
    BugbotBillingMode = enumType2(proto3, __protoPackage120, "BugbotBillingMode", [[0, "UNSPECIFIED"], [1, "SEAT"], [2, "TOKEN"]], 1);
    TeamPendingInvitePurchaseState = enumType2(proto3, __protoPackage120, "TeamPendingInvitePurchaseState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "RETRY_NEEDED"], [3, "WAITING_ON_GROK"]], 1);
    UnifiedInvoiceKind = enumType2(proto3, __protoPackage120, "UnifiedInvoiceKind", [[0, "UNSPECIFIED"], [1, "SUBSCRIPTION"], [2, "TOP_UP"]], 1);
    UnifiedInvoiceStatus = enumType2(proto3, __protoPackage120, "UnifiedInvoiceStatus", [[0, "UNSPECIFIED"], [1, "PAID"], [2, "PENDING"], [3, "FAILED"]], 1);
    UnifiedInvoiceSource = enumType2(proto3, __protoPackage120, "UnifiedInvoiceSource", [[0, "UNSPECIFIED"], [1, "COMMERCE_PLATFORM"], [2, "MC_BILLING"], [3, "STRIPE"]], 1);
    LinearActor = enumType2(proto3, __protoPackage120, "LinearActor", [[0, "UNSPECIFIED"], [1, "APP"], [2, "USER"]], 1);
    XaiCursorTeamMergeCheckoutState = enumType2(proto3, __protoPackage120, "XaiCursorTeamMergeCheckoutState", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "AWAITING_PAYMENT"], [3, "PAID"], [4, "MERGED"]], 1);
    XaiCursorTeamMemberRole = enumType2(proto3, __protoPackage120, "XaiCursorTeamMemberRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"]], 1);
    XaiCursorTeamMergeGrokTeamsState = enumType2(proto3, __protoPackage120, "XaiCursorTeamMergeGrokTeamsState", [[0, "UNSPECIFIED"], [1, "NOT_SIGNED_IN"], [2, "AVAILABLE"], [3, "MISSING_SCOPE"], [4, "UNAVAILABLE"]], 1);
    EnsureXaiCursorTeamForMergeOutcome = enumType2(proto3, __protoPackage120, "EnsureXaiCursorTeamForMergeOutcome", [[0, "UNSPECIFIED"], [1, "ENSURED"], [2, "GROK_ACCOUNT_EXISTS"]], 1);
    XaiCreditTransferOutcome = enumType2(proto3, __protoPackage120, "XaiCreditTransferOutcome", [[0, "UNSPECIFIED"], [1, "SUCCEEDED"], [2, "NOT_CONFIGURED"], [3, "FAILED"], [4, "NEEDS_RECONCILIATION"], [5, "PENDING"]], 1);
    LinearRunOption = enumType2(proto3, __protoPackage120, "LinearRunOption", [[0, "UNSPECIFIED"], [1, "AUTOMATICALLY"], [2, "BASED_ON_CONDITIONS"], [3, "MANUALLY"]], 1);
    LabelFilterMode = enumType2(proto3, __protoPackage120, "LabelFilterMode", [[0, "UNSPECIFIED"], [1, "AND"], [2, "OR"]], 1);
    LinearIssuesOrderBy = enumType2(proto3, __protoPackage120, "LinearIssuesOrderBy", [[0, "UNSPECIFIED"], [1, "UPDATED_AT"], [2, "CREATED_AT"]], 1);
    LinearIssueSummariesUnavailableReason = enumType2(proto3, __protoPackage120, "LinearIssueSummariesUnavailableReason", [[0, "UNSPECIFIED"], [1, "NOT_CONNECTED"], [2, "WORKSPACE_MISMATCH"], [3, "BUDGET_RESERVED"], [4, "RATE_LIMITED"]], 1);
    SlackRoutingRuleTargetType = enumType2(proto3, __protoPackage120, "SlackRoutingRuleTargetType", [[0, "UNSPECIFIED"], [1, "REPOSITORY"], [2, "ENVIRONMENT"]], 1);
    GroupType = enumType2(proto3, __protoPackage120, "GroupType", [[0, "UNSPECIFIED"], [1, "BILLING"], [2, "PRODUCT"]], 1);
    SpendGroupByCategory = enumType2(proto3, __protoPackage120, "SpendGroupByCategory", [[0, "UNSPECIFIED"], [1, "MODEL"], [2, "USAGE_TYPE"], [3, "ORIGINATING_FLOW"], [4, "GROK_BOT"], [5, "PRODUCT"]], 1);
    SpendType = enumType2(proto3, __protoPackage120, "SpendType", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "INCLUDED"], [3, "ALL"]], 1);
    GroupMemberChangeType = enumType2(proto3, __protoPackage120, "GroupMemberChangeType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1);
    ScimDirectoryOwnerType = enumType2(proto3, __protoPackage120, "ScimDirectoryOwnerType", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"]], 1);
    ScimDirectoryProvider = enumType2(proto3, __protoPackage120, "ScimDirectoryProvider", [[0, "UNSPECIFIED"], [1, "WORKOS"]], 1);
    ScimTargetMappingTargetType = enumType2(proto3, __protoPackage120, "ScimTargetMappingTargetType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "TEAM"]], 1);
    ScimTargetMappingSyncState = enumType2(proto3, __protoPackage120, "ScimTargetMappingSyncState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "SYNCED"], [3, "ERRORED"]], 1);
    ScimTargetMappingSourceType = enumType2(proto3, __protoPackage120, "ScimTargetMappingSourceType", [[0, "UNSPECIFIED"], [1, "SCIM_DIRECTORY_GROUP"], [2, "CURSOR_GROUP"]], 1);
    ScimTargetMappingRole = enumType2(proto3, __protoPackage120, "ScimTargetMappingRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"], [3, "UNPAID_ADMIN"]], 1);
    AdminNotificationRequestType = enumType2(proto3, __protoPackage120, "AdminNotificationRequestType", [[0, "UNSPECIFIED"], [1, "PRIVACY_MODE"], [2, "BUGBOT"], [3, "BUGBOT_ENABLE_REPOS"], [4, "ORIGIN"]], 1);
    TeamCustomerTelemetryDestinationKind = enumType2(proto3, __protoPackage120, "TeamCustomerTelemetryDestinationKind", [[0, "UNSPECIFIED"], [1, "OTLP_HTTP"]], 1);
    TeamCustomerTelemetryDestinationTestSignal = enumType2(proto3, __protoPackage120, "TeamCustomerTelemetryDestinationTestSignal", [[0, "UNSPECIFIED"], [1, "LOGS"], [2, "METRICS"]], 1);
    TeamCustomerTelemetryDestinationTestOutcome = enumType2(proto3, __protoPackage120, "TeamCustomerTelemetryDestinationTestOutcome", [[0, "UNSPECIFIED"], [1, "OK"], [2, "VALIDATION_ERROR"], [3, "HTTP_ERROR"], [4, "REDIRECT"], [5, "TIMED_OUT"], [6, "TLS_ERROR"], [7, "NETWORK_ERROR"]], 1);
    TeamCustomerTelemetryDestinationHealthStatus = enumType2(proto3, __protoPackage120, "TeamCustomerTelemetryDestinationHealthStatus", [[0, "UNSPECIFIED"], [1, "HEALTHY"], [2, "DEGRADED"], [3, "FAILING"], [4, "IDLE"]], 1);
    InferenceHookMode = enumType2(proto3, __protoPackage120, "InferenceHookMode", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"], [3, "SHADOW"]], 1);
    InferenceHookSurface = enumType2(proto3, __protoPackage120, "InferenceHookSurface", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CLOUD_AGENT"], [3, "EDITOR"], [4, "CLI"], [5, "SDK"]], 1);
    InferenceHookEndpointStatus = enumType2(proto3, __protoPackage120, "InferenceHookEndpointStatus", [[0, "UNSPECIFIED"], [1, "NOT_CONFIGURED"], [2, "NOT_ENFORCING"], [3, "HEALTHY"], [4, "TRIPPED"]], 1);
    BugbotMode = enumType2(proto3, __protoPackage120, "BugbotMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "HIGH"], [3, "AUTO"], [5, "LOW"]], 1);
    EventCodeClaimState = enumType2(proto3, __protoPackage120, "EventCodeClaimState", [[0, "UNSPECIFIED"], [1, "UPCOMING"], [2, "OPEN"], [3, "FULL"], [4, "CLOSED"], [5, "DISABLED"]], 1);
    EventCodeCreditDestination = enumType2(proto3, __protoPackage120, "EventCodeCreditDestination", [[0, "UNSPECIFIED"], [1, "USAGE_GRANT"], [2, "STRIPE_CUSTOMER_BALANCE"]], 1);
    TeamRuleAgentType = enumType2(proto3, __protoPackage120, "TeamRuleAgentType", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "SAND"], [3, "CURSOR"]], 1);
    GlobalCommandAvailability = enumType2(proto3, __protoPackage120, "GlobalCommandAvailability", [[0, "UNSPECIFIED"], [1, "ALL_AGENTS"], [2, "CLOUD_ONLY"], [3, "LOCAL_ONLY"]], 1);
    GlobalCommandSurface = enumType2(proto3, __protoPackage120, "GlobalCommandSurface", [[0, "UNSPECIFIED"], [1, "CLASSIC"], [2, "GLASS"], [3, "CLI"]], 1);
    DiamondToBugbotMigrationMode = enumType2(proto3, __protoPackage120, "DiamondToBugbotMigrationMode", [[0, "UNSPECIFIED"], [1, "DRY_RUN"], [2, "APPLY"]], 1);
    SharedConversationVisibility = enumType2(proto3, __protoPackage120, "SharedConversationVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1);
    SharedCanvasVisibility = enumType2(proto3, __protoPackage120, "SharedCanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1);
    CanvasBrand = enumType2(proto3, __protoPackage120, "CanvasBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1);
    CanvasVisibility = enumType2(proto3, __protoPackage120, "CanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM_VIEW"], [3, "PUBLIC"]], 1);
    ImposedModel = enumType2(proto3, __protoPackage120, "ImposedModel", [[0, "UNSPECIFIED"], [1, "LATEST_CURSOR_MODEL"]], 1);
    ImposedModelMode = enumType2(proto3, __protoPackage120, "ImposedModelMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "SOFT"], [3, "HARD"]], 1);
    SmartAutoModelSeverity = enumType2(proto3, __protoPackage120, "SmartAutoModelSeverity", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "RECOMMENDED"]], 1);
    ClaudeCacheTtlPolicy = enumType2(proto3, __protoPackage120, "ClaudeCacheTtlPolicy", [[0, "UNSPECIFIED"], [1, "STANDARD_5M"], [2, "EXTENDED_1H"]], 1);
    IndividualLimitsOptOutOutcome = enumType2(proto3, __protoPackage120, "IndividualLimitsOptOutOutcome", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ALREADY_ALLOWED"], [3, "ENTERPRISE"], [4, "NOT_ADMIN"], [5, "CREATED_AFTER_CUTOFF"]], 1);
    SlackConversationType = enumType2(proto3, __protoPackage120, "SlackConversationType", [[0, "UNSPECIFIED"], [1, "CHANNEL"], [2, "DM"], [3, "GROUP_DM"]], 1);
    PluginStatus = enumType2(proto3, __protoPackage120, "PluginStatus", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "PENDING_APPROVAL"], [3, "APPROVED"], [4, "REJECTED"], [5, "UNLISTED"]], 1);
    PluginLifecycleState = enumType2(proto3, __protoPackage120, "PluginLifecycleState", [[0, "UNSPECIFIED"], [1, "PUBLIC_LISTED"], [2, "PUBLIC_UNLISTED"], [3, "PUBLIC_DRAFT"], [4, "PUBLIC_PENDING"], [5, "PUBLIC_REJECTED"], [6, "PUBLISHER_SUBMISSION"], [7, "PRIVATE_ACTIVE"], [10, "PUBLIC_DEPRECATED"], [11, "PRIVATE_DEPRECATED"], [12, "PUBLIC_INVALID"], [13, "PRIVATE_INVALID"], [14, "PRIVATE_PUBLISHED"]], 1);
    XaiEmailEligibilityResultKind = enumType2(proto3, __protoPackage120, "XaiEmailEligibilityResultKind", [[0, "UNSPECIFIED"], [1, "OK"], [2, "MISSING_EMAIL"], [3, "NOT_CONFIGURED"], [4, "UNAVAILABLE"], [5, "REFUSED"]], 1);
    XaiEmailUnificationStatus = enumType2(proto3, __protoPackage120, "XaiEmailUnificationStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "ALREADY_UNIFIED_WITH_CALLER"], [3, "UNIFIED_WITH_OTHER_CURSOR_USER"]], 1);
    PluginPrimitiveType = enumType2(proto3, __protoPackage120, "PluginPrimitiveType", [[0, "UNSPECIFIED"], [1, "SKILL"], [2, "MCP"], [3, "SUBAGENT"], [4, "COMMAND"]], 1);
    PluginPrimitiveUsageInterval = enumType2(proto3, __protoPackage120, "PluginPrimitiveUsageInterval", [[0, "UNSPECIFIED"], [1, "LAST_1W"], [2, "ALL_TIME"], [3, "LAST_1D"], [4, "LAST_14D"], [5, "LAST_90D"], [6, "LAST_30D"]], 1);
    EffectivePluginInstallMode = enumType2(proto3, __protoPackage120, "EffectivePluginInstallMode", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_DEFAULT"], [3, "TEAM_REQUIRED"]], 1);
    MarketplaceAccessPrincipalKind = enumType2(proto3, __protoPackage120, "MarketplaceAccessPrincipalKind", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_MEMBER_GROUP"], [3, "TEAM_ADMIN_GROUP"], [4, "GROUP"]], 1);
    TeamMarketplacePluginInstallMode = enumType2(proto3, __protoPackage120, "TeamMarketplacePluginInstallMode", [[0, "OPTIONAL"], [1, "DEFAULT"], [2, "REQUIRED"]], 1);
    ConnectGithubCallbackRequest = class _ConnectGithubCallbackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.installationId = "";
        this.setupAction = "";
        this.cursorCode = "";
        this.source = ConnectGithubCallbackRequest_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectGithubCallbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectGithubCallbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectGithubCallbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectGithubCallbackRequest, a, b2);
      }
      static $() {
        return ["ConnectGithubCallbackRequest|1 code 9|2 installation_id 9|3 setup_action 9|4 cursor_code 9|5 source #0|7 ghe_application 9?", ConnectGithubCallbackRequest_Source];
      }
    };
    ConnectGithubCallbackRequest_Source = enumType2(proto3, __protoPackage120, "ConnectGithubCallbackRequest.Source", [[0, "UNSPECIFIED"], [1, "APP"], [2, "SLACK"]], 1);
    ConnectGithubCallbackResponse = class _ConnectGithubCallbackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.needConfirmation = false;
        this.installationId = "";
        this.confirmationCode = "";
        this.githubLogin = "";
        this.pendingApproval = false;
        this.githubUserNodeId = "";
        this.githubUserDatabaseId = "";
        this.githubName = "";
        this.githubAvatarUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectGithubCallbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectGithubCallbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectGithubCallbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectGithubCallbackResponse, a, b2);
      }
      static $() {
        return ["ConnectGithubCallbackResponse|1 need_confirmation 8|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 pending_approval 8|6 github_user_node_id 9|7 github_user_database_id 9|8 github_name 9|9 github_avatar_url 9"];
      }
    };