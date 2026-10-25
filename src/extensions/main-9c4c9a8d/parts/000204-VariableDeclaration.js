const GrokBotGroupTriState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokBotGroupTriState", [{
      no: 0,
      name: "GROK_BOT_GROUP_TRI_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GROK_BOT_GROUP_TRI_STATE_INHERIT",
      localName: "INHERIT"
    }, {
      no: 2,
      name: "GROK_BOT_GROUP_TRI_STATE_ON",
      localName: "ON"
    }, {
      no: 3,
      name: "GROK_BOT_GROUP_TRI_STATE_OFF",
      localName: "OFF"
    }]);

    /**
     * Secret level determines how the secret is handled:
     * - ENVIRONMENT_VARIABLE: Injected as env var, no commit hook scanning
     * - INJECTED_SECRET: Injected as env var AND scanned by pre-commit hook (default)
     * - BUILD_SECRET: Team-only; not injected via getEnv; exposed as BuildKit --secret during
     *   Dockerfile builds (never as a runtime env var); same redaction posture as INJECTED_SECRET
     *
     * @generated from enum aiserver.v1.BackgroundComposerSecretLevel
     */
    const BackgroundComposerSecretLevel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerSecretLevel", [{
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
    }]);

    /**
     * Product surface allowed to resolve the secret. Unspecified requests retain
     * the legacy Cloud Agents behavior for backward compatibility.
     *
     * @generated from enum aiserver.v1.BackgroundComposerSecretSurface
     */
    const BackgroundComposerSecretSurface = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundComposerSecretSurface", [{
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
    }]);

    /**
     * Where a team's HTTP MCP servers run by default. `UNSET` is the stored
     * absence: every row is placed on its own. `CLIENT` places every HTTP row of
     * the team, and every member's own rows, on members' machines for callers
     * that have a client to dial them; Grok Bot, cloud agents, and other
     * backend-only callers ignore it. There is deliberately no `SERVER` value,
     * since server placement always needs a reachability decision per row.
     *
     * @generated from enum aiserver.v1.TeamMcpPlacementDefault
     */
    const TeamMcpPlacementDefault = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamMcpPlacementDefault", [{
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
    }]);

    /**
     * Which backend resolved and executes a connector row.
     *
     * @generated from enum aiserver.v1.McpServedBy
     */
    const McpServedBy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.McpServedBy", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.McpOAuthRefreshLockExecutorKind
     */
    const McpOAuthRefreshLockExecutorKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockExecutorKind", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.McpOAuthRefreshLockBeginOutcome
     */
    const McpOAuthRefreshLockBeginOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockBeginOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.McpOAuthRefreshLockReleaseReason
     */
    const McpOAuthRefreshLockReleaseReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.McpOAuthRefreshLockReleaseReason", [{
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
    }]);

    /**
     * Whether a connector account slot holds a credential the backend can use
     * now, as the backend's single MCP OAuth token read answers it (a refresh
     * included). It never comes from a tool listing or a status cache.
     *
     * @generated from enum aiserver.v1.McpConnectorAuthState
     */
    const McpConnectorAuthState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.McpConnectorAuthState", [{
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
    }]);

    /**
     * Cycle type used for filtering and cycle listing
     *
     * @generated from enum aiserver.v1.CycleType
     */
    const CycleType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CycleType", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SpendLimitPolicyScope
     */
    const SpendLimitPolicyScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SpendLimitPolicyScope", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SpendLimitPolicyType
     */
    const SpendLimitPolicyType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SpendLimitPolicyType", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.TeamRole
     */
    const TeamRole = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamRole", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.TeamMemberBillingTier
     */
    const TeamMemberBillingTier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamMemberBillingTier", [{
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
    }]);

    /**
     * Seat of a member of a team on the merged seat rail: a self-serve team whose
     * packaging billingdb serves (identity-merged with an xAI team), so its seats
     * are Commerce Platform assignments rather than Stripe seat tiers. A parallel
     * track to TeamMemberBillingTier, never a rename of it. PLUS is the legacy
     * wire name for the $30 seat; PREMIUM is its additive v2 name.
     *
     * @generated from enum aiserver.v1.MergedTeamSeatTier
     */
    const MergedTeamSeatTier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MergedTeamSeatTier", [{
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
    }]);

    /**
     * A team's private inference enrollment as the client should act on it.
     *
     * @generated from enum aiserver.v1.PrivateInferenceEnablement
     */
    const PrivateInferenceEnablement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrivateInferenceEnablement", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.PrepaidBillingMode
     */
    const PrepaidBillingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrepaidBillingMode", [{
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
    }]);

    /**
     * What an xAI commerce bearer is minted for. Each purpose is held to its own
     * rollout gate; the credential itself is the same purchase-scoped partner JWT.
     *
     * @generated from enum aiserver.v1.XaiCommerceBearerPurpose
     */
    const XaiCommerceBearerPurpose = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCommerceBearerPurpose", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiCommerceBearerTokenSource
     */
    const XaiCommerceBearerTokenSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCommerceBearerTokenSource", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiCommerceBearerRefusalReason
     */
    const XaiCommerceBearerRefusalReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCommerceBearerRefusalReason", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SlackConnectSource
     */
    const SlackConnectSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SlackConnectSource", [{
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
    }]);

    /**
     * The site a Slack connect starts on. The OAuth callback returns the browser
     * to a fixed page on that site.
     *
     * @generated from enum aiserver.v1.SlackConnectSite
     */
    const SlackConnectSite = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SlackConnectSite", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.ContactImportProvider
     */
    const ContactImportProvider = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ContactImportProvider", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.ContactImportSyncRunStatus
     */
    const ContactImportSyncRunStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ContactImportSyncRunStatus", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokAdminOutcome
     */
    const GrokAdminOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokAdminFeatureControlField
     */
    const GrokAdminFeatureControlField = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminFeatureControlField", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokUserDataControlsStatus
     */
    const GrokUserDataControlsStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokUserDataControlsStatus", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokAdminConversationSharingScope
     */
    const GrokAdminConversationSharingScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminConversationSharingScope", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokAdminProjectSharingScope
     */
    const GrokAdminProjectSharingScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminProjectSharingScope", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GrokAdminSkillSharingScope
     */
    const GrokAdminSkillSharingScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminSkillSharingScope", [{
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
    }]);

    /**
     * How an organization-controls write changes retention. Unspecified leaves it.
     *
     * @generated from enum aiserver.v1.GrokAdminOrganizationRetentionUpdate
     */
    const GrokAdminOrganizationRetentionUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrokAdminOrganizationRetentionUpdate", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.ServiceTokenOwnerType
     */
    const ServiceTokenOwnerType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ServiceTokenOwnerType", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.ProtectedGitProvider
     */
    const ProtectedGitProvider = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ProtectedGitProvider", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.FirstPartyPluginMode
     */
    const FirstPartyPluginMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FirstPartyPluginMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.AutoCreatePrMode
     */
    const AutoCreatePrMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AutoCreatePrMode", [{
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
    }]);

    /**
     * Enum for preferred PR review destination
     *
     * @generated from enum aiserver.v1.PrReviewOpenDestinationMode
     */
    const PrReviewOpenDestinationMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrReviewOpenDestinationMode", [{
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
    }]);

    /**
     * Where PR links open in the desktop app and IDE (not exposed on web).
     *
     * @generated from enum aiserver.v1.PrReviewOpenSurfaceMode
     */
    const PrReviewOpenSurfaceMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrReviewOpenSurfaceMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GithubArtifactPostingMode
     */
    const GithubArtifactPostingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GithubArtifactPostingMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.PublicArtifactSharingMode
     */
    const PublicArtifactSharingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PublicArtifactSharingMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.CloudAgentEgressProtectionMode
     */
    const CloudAgentEgressProtectionMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentEgressProtectionMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.TeamFollowupEnabledMode
     */
    const TeamFollowupEnabledMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamFollowupEnabledMode", [{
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
    }]);

    /**
     * Which forge backs repo listings when a repo is mirrored between GitHub and
     * Origin (the unified repo concept). The repo shown to the user stays the
     * same; this only switches the underlying forge source. UNSPECIFIED means
     * "no explicit preference" (user inherits the team default; team falls back
     * to the product default of GitHub).
     *
     * @generated from enum aiserver.v1.PreferredRepoSourceMode
     */
    const PreferredRepoSourceMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreferredRepoSourceMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.AutomationDefaultVisibility
     */
    const AutomationDefaultVisibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AutomationDefaultVisibility", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SandboxingMode
     */
    const SandboxingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandboxingMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.NetworkingMode
     */
    const NetworkingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.NetworkingMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GitMode
     */
    const GitMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GitMode", [{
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
    }]);