const SandboxReadBoundaryMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandboxReadBoundaryMode", [{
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
    }]);

    /**
     * *
     * Team admin ceiling for Sand's LOCAL-tool permission: whether an agent may act
     * on the user's OWN COMPUTER (the Shell/Read/Copy family that runs on the
     * machine, not on the agent's box). Box tools are unaffected.
     *
     * A CEILING, not a forced value: a user may always choose something stricter
     * than the admin allows, never looser. Unset leaves the user's own choice
     * alone, which is why there is no "no policy" member beyond UNSPECIFIED.
     *
     * @generated from enum aiserver.v1.LocalToolPermissionCeiling
     */
    const LocalToolPermissionCeiling = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LocalToolPermissionCeiling", [{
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
    }]);

    /**
     * Egress policy for Sand boxes. Deliberately separate from
     * CloudAgentEgressProtectionMode: a Sand box browsing the web on a member's
     * behalf and a cloud agent holding repo credentials have different risk
     * profiles, so one shared allowlist cannot serve both. The two settings never
     * fall back to each other.
     *
     * @generated from enum aiserver.v1.SandEgressMode
     */
    const SandEgressMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandEgressMode", [{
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
    }]);

    /**
     * How Cursor authenticates to the team's registered LLM gateway.
     * UNSPECIFIED (0) means unset (legacy stored rows); dashboard writes must set
     * an explicit mode. Do not treat UNSPECIFIED as JWT Access.
     *
     * @generated from enum aiserver.v1.LlmGatewayAuthMode
     */
    const LlmGatewayAuthMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LlmGatewayAuthMode", [{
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
    }]);

    /**
     * How requests leave Cursor for this team's gateway.
     * UNSPECIFIED is an omitted stored field. LEGACY is the previous spelling of
     * custom. Both read as custom: provider URL mappings and aliases. New writes
     * use CUSTOM. MODEL_LIST routes from the gateway model list. Custom is not a
     * mode that is being removed.
     *
     * @generated from enum aiserver.v1.LlmGatewayRoutingMode
     */
    const LlmGatewayRoutingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LlmGatewayRoutingMode", [{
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
    }]);

    /**
     * Where Customer-Managed Authentication obtains the outbound gateway bearer.
     * UNSPECIFIED (0) means unset (legacy stored rows / mixed-version clients that
     * omit the field). Effective default under Customer-Managed is
     * TEAM_CREDENTIAL_ALL_SURFACES (Milestone 1). Do not invent CLIENT_LOCAL_TEAM_CLOUD.
     *
     * @generated from enum aiserver.v1.LlmGatewayCredentialSourceStrategy
     */
    const LlmGatewayCredentialSourceStrategy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LlmGatewayCredentialSourceStrategy", [{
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
    }]);

    /**
     * What the discovered list does to the Cursor catalog. UNSPECIFIED means
     * omitted stored settings (ALL_MODELS). On UpdateTeamLlmGatewayModelDiscovery,
     * UNSPECIFIED keeps the stored scope so an older dashboard cannot reset it.
     *
     * @generated from enum aiserver.v1.LlmGatewayDiscoveryScope
     */
    const LlmGatewayDiscoveryScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LlmGatewayDiscoveryScope", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SandGroupAccessMode
     */
    const SandGroupAccessMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandGroupAccessMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.CloudAgentGroupAccessMode
     */
    const CloudAgentGroupAccessMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentGroupAccessMode", [{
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
    }]);

    /**
     * Stored state for one Setup Checklist item. CHECKED is manual-item-only
     * (auto items' completion is derived live, never stored); SKIPPED applies to
     * any item; CLEARED deletes the stored entry, returning the item to pending.
     *
     * @generated from enum aiserver.v1.SandSetupChecklistItemState
     */
    const SandSetupChecklistItemState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandSetupChecklistItemState", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SandOnboardingCompletionSource
     */
    const SandOnboardingCompletionSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandOnboardingCompletionSource", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.TrialType
     */
    const TrialType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TrialType", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.FreeTrialCodePurpose
     */
    const FreeTrialCodePurpose = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FreeTrialCodePurpose", [{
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
    }]);

    /**
     * Who a manual credit grant is for.
     * UNSPECIFIED keeps the historical default (company when the team has exactly
     * one company link). TEAM stays on team_id. ORGANIZATION requires that link.
     *
     * @generated from enum aiserver.v1.CreditGrantOwnership
     */
    const CreditGrantOwnership = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CreditGrantOwnership", [{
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
    }]);

    /**
     * Which product's billing surface manages the caller's Grok Bot spend.
     * Decided beside `is_unified` on the Sand status RPCs, never derived
     * client-side from plan, audience, or the presence of an xAI link.
     *
     * @generated from enum aiserver.v1.SandBillingBrand
     */
    const SandBillingBrand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SandBillingBrand", [{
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
    }]);

    /**
     * Wire mirror of the UserAccessRequestKind enum on the user_access_request
     * table.
     *
     * @generated from enum aiserver.v1.UserAccessRequestKind
     */
    const UserAccessRequestKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UserAccessRequestKind", [{
      no: 0,
      name: "USER_ACCESS_REQUEST_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "USER_ACCESS_REQUEST_KIND_SAND_TEAM_ACCESS",
      localName: "SAND_TEAM_ACCESS"
    }]);

    /**
     * @generated from enum aiserver.v1.IapVerificationProvenance
     */
    const IapVerificationProvenance = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.IapVerificationProvenance", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.RestoreCommerceStorePurchaseOutcome
     */
    const RestoreCommerceStorePurchaseOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RestoreCommerceStorePurchaseOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GooglePlayInventoryClientState
     */
    const GooglePlayInventoryClientState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GooglePlayInventoryClientState", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.GooglePlayInventoryTrigger
     */
    const GooglePlayInventoryTrigger = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GooglePlayInventoryTrigger", [{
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
    }]);

    /**
     * Stage of the limit-hit experience surfaced to the client. Consumed by the
     * `limit_hit_ui_2026_06` experiment (treatment arm) to render a stage-specific
     * notice tray above the composer. `LIMIT_HIT_STAGE_UNSPECIFIED` (0) means
     * "no limit-hit UI" so treatment falls back to today's control behaviour.
     * Additive only: pre-existing fields and behaviour are unchanged.
     *
     * @generated from enum aiserver.v1.LimitHitStage
     */
    const LimitHitStage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LimitHitStage", [{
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
    }]);

    /**
     * Which included pool(s) drive a seat-upgrade recommendation. Because tiered
     * spillover is one-way (first-party -> third-party), a "first-party only"
     * driver is not reachable in practice; first-party pressure surfaces as BOTH.
     *
     * @generated from enum aiserver.v1.SeatUpgradePoolDriver
     */
    const SeatUpgradePoolDriver = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SeatUpgradePoolDriver", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.MergedTeamSeatChangeRefusalReason
     */
    const MergedTeamSeatChangeRefusalReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MergedTeamSeatChangeRefusalReason", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.MergedTeamSeatChangeOutcome
     */
    const MergedTeamSeatChangeOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MergedTeamSeatChangeOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiTeamPlanChangeOutcome
     */
    const XaiTeamPlanChangeOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiTeamPlanChangeOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.AllowlistConfig
     */
    const AllowlistConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AllowlistConfig", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.BugbotAutofixMode
     */
    const BugbotAutofixMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugbotAutofixMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.BugbotBackfillStatus
     */
    const BugbotBackfillStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugbotBackfillStatus", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.BugbotUsageTier
     */
    const BugbotUsageTier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugbotUsageTier", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.BugbotBillingMode
     */
    const BugbotBillingMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugbotBillingMode", [{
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
    }]);

    /**
     * Seat-purchase outcome recorded on a pending invite's join attempts. Only
     * teams billed through xAI's commerce platform buy a seat at join, and the
     * state is only known once the invite has a durable team_invite row.
     *
     * @generated from enum aiserver.v1.TeamPendingInvitePurchaseState
     */
    const TeamPendingInvitePurchaseState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamPendingInvitePurchaseState", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.UnifiedInvoiceKind
     */
    const UnifiedInvoiceKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UnifiedInvoiceKind", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.UnifiedInvoiceStatus
     */
    const UnifiedInvoiceStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UnifiedInvoiceStatus", [{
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
    }]);

    /**
     * Which system issued the invoice; also the unit of partial failure in
     * ListUnifiedInvoicesResponse.unavailable_sources.
     *
     * @generated from enum aiserver.v1.UnifiedInvoiceSource
     */
    const UnifiedInvoiceSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UnifiedInvoiceSource", [{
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
    }]);

    /**
     * Linear service methods
     *
     * @generated from enum aiserver.v1.LinearActor
     */
    const LinearActor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LinearActor", [{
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
    }]);

    /**
     * Durable position of a team Unify intent along the pay-first path.
     *
     * @generated from enum aiserver.v1.XaiCursorTeamMergeCheckoutState
     */
    const XaiCursorTeamMergeCheckoutState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCursorTeamMergeCheckoutState", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiCursorTeamMemberRole
     */
    const XaiCursorTeamMemberRole = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCursorTeamMemberRole", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiCursorTeamMergeGrokTeamsState
     */
    const XaiCursorTeamMergeGrokTeamsState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCursorTeamMergeGrokTeamsState", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.EnsureXaiCursorTeamForMergeOutcome
     */
    const EnsureXaiCursorTeamForMergeOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EnsureXaiCursorTeamForMergeOutcome", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.XaiCreditTransferOutcome
     */
    const XaiCreditTransferOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.XaiCreditTransferOutcome", [{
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
    }]);

    /**
     * Linear Settings Messages
     *
     * @generated from enum aiserver.v1.LinearRunOption
     */
    const LinearRunOption = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LinearRunOption", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.LabelFilterMode
     */
    const LabelFilterMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LabelFilterMode", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.LinearIssuesOrderBy
     */
    const LinearIssuesOrderBy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LinearIssuesOrderBy", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.LinearIssueSummariesUnavailableReason
     */
    const LinearIssueSummariesUnavailableReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LinearIssueSummariesUnavailableReason", [{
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
    }]);

    /**
     * @generated from enum aiserver.v1.SlackRoutingRuleTargetType
     */
    const SlackRoutingRuleTargetType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SlackRoutingRuleTargetType", [{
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
    }]);

    /**
     * Group management messages
     *
     * @generated from enum aiserver.v1.GroupType
     */
    const GroupType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GroupType", [{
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
    }]);

    /**
     * Category for grouping daily spend
     *
     * @generated from enum aiserver.v1.SpendGroupByCategory
     */
    const SpendGroupByCategory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SpendGroupByCategory", [{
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
    }]);

    /**
     * Type of spend to include in daily spend query
     *
     * @generated from enum aiserver.v1.SpendType
     */
    const SpendType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SpendType", [{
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
    }]);