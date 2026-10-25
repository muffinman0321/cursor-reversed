const DailyMetrics = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DailyMetrics", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "active_users",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "accepted_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "accepted_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "total_applies",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "total_accepts",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "total_rejects",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "total_tabs_shown",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "total_tabs_accepted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "composer_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "chat_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 14,
      name: "agent_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 15,
      name: "cmdk_usages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 16,
      name: "subscription_included_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 17,
      name: "api_key_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 18,
      name: "usage_based_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 19,
      name: "bugbot_usages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 20,
      name: "model_usage",
      kind: "message",
      T: StringCount,
      repeated: true
    }, {
      no: 21,
      name: "extension_usage",
      kind: "message",
      T: StringCount,
      repeated: true
    }, {
      no: 22,
      name: "tab_extension_usage",
      kind: "message",
      T: StringCount,
      repeated: true
    }, {
      no: 23,
      name: "client_version_usage",
      kind: "message",
      T: StringCount,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StringCount
     */
    const StringCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StringCount", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamRepoTypeRequest
     */
    const SetTeamRepoTypeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamRepoTypeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_repo_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamRepoTypeResponse
     */
    const SetTeamRepoTypeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamRepoTypeResponse", []);

    /**
     * @generated from message aiserver.v1.GetClientUsageDataRequest
     */
    const GetClientUsageDataRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetClientUsageDataRequest", () => [{
      no: 1,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "timestamp_before_request",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetClientUsageDataResponse
     */
    const GetClientUsageDataResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetClientUsageDataResponse", () => [{
      no: 1,
      name: "items_with_cost",
      kind: "message",
      T: GetClientUsageDataResponse_NameToCost,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetClientUsageDataResponse.NameToCost
     */
    const GetClientUsageDataResponse_NameToCost = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetClientUsageDataResponse.NameToCost", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cost_in_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "GetClientUsageDataResponse_NameToCost"
    });

    /**
     * @generated from message aiserver.v1.GetCurrentPeriodUsageRequest
     */
    const GetCurrentPeriodUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentPeriodUsageRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "include_pooled_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCurrentPeriodUsageResponse
     */
    const GetCurrentPeriodUsageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse", () => [{
      no: 1,
      name: "billing_cycle_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "billing_cycle_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "plan_usage",
      kind: "message",
      T: GetCurrentPeriodUsageResponse_PlanUsage
    }, {
      no: 4,
      name: "spend_limit_usage",
      kind: "message",
      T: GetCurrentPeriodUsageResponse_SpendLimitUsage
    }, {
      no: 5,
      name: "display_threshold",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "display_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "free_best_of_n_promotion",
      kind: "message",
      T: GetCurrentPeriodUsageResponse_FreeBestOfNPromotion,
      opt: true
    }, {
      no: 11,
      name: "auto_model_selected_display_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "named_model_selected_display_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "auto_bucket_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCurrentPeriodUsageResponse.PlanUsage
     */
    const GetCurrentPeriodUsageResponse_PlanUsage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse.PlanUsage", () => [{
      no: 1,
      name: "total_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "included_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "bonus_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "remaining_bonus",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "bonus_tooltip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "auto_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "api_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "auto_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "api_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 12,
      name: "auto_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 13,
      name: "api_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 14,
      name: "total_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "GetCurrentPeriodUsageResponse_PlanUsage"
    });

    /**
     * @generated from message aiserver.v1.GetCurrentPeriodUsageResponse.SpendLimitUsage
     */
    const GetCurrentPeriodUsageResponse_SpendLimitUsage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse.SpendLimitUsage", () => [{
      no: 1,
      name: "total_spend",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pooled_limit",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "pooled_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "pooled_remaining",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "individual_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "individual_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "individual_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "limit_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "overall_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "overall_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "overall_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "GetCurrentPeriodUsageResponse_SpendLimitUsage"
    });

    /**
     * @generated from message aiserver.v1.GetCurrentPeriodUsageResponse.FreeBestOfNPromotion
     */
    const GetCurrentPeriodUsageResponse_FreeBestOfNPromotion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse.FreeBestOfNPromotion", () => [{
      no: 1,
      name: "trials_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "trials_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "GetCurrentPeriodUsageResponse_FreeBestOfNPromotion"
    });

    /**
     * @generated from message aiserver.v1.UseSandBankedResetRequest
     */
    const UseSandBankedResetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UseSandBankedResetRequest", () => [{
      no: 1,
      name: "expected_current_period_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UseSandBankedResetResponse
     */
    const UseSandBankedResetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UseSandBankedResetResponse", () => [{
      no: 1,
      name: "new_current_period_start",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);

    /**
     * Typed Connect error detail for a stale reset request.
     *
     * @generated from message aiserver.v1.SandResetAlreadyAppliedError
     */
    const SandResetAlreadyAppliedError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandResetAlreadyAppliedError", []);

    /**
     * Typed Connect error detail for the reset waste guard.
     *
     * @generated from message aiserver.v1.SandResetTooRecentError
     */
    const SandResetTooRecentError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandResetTooRecentError", () => [{
      no: 1,
      name: "retry_after",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);

    /**
     * Typed Connect error detail for an empty banked-reset stockpile.
     *
     * @generated from message aiserver.v1.SandResetUnavailableError
     */
    const SandResetUnavailableError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandResetUnavailableError", []);

    /**
     * @generated from message aiserver.v1.ListSandBankedResetsRequest
     */
    const ListSandBankedResetsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandBankedResetsRequest", []);

    /**
     * @generated from message aiserver.v1.SandBankedReset
     */
    const SandBankedReset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandBankedReset", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 3,
      name: "expires_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSandBankedResetsResponse
     */
    const ListSandBankedResetsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandBankedResetsResponse", () => [{
      no: 1,
      name: "resets",
      kind: "message",
      T: SandBankedReset,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSandAccessStatusRequest
     */
    const GetSandAccessStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandAccessStatusRequest", []);

    /**
     * @generated from message aiserver.v1.AttestedTrialOffer
     */
    const AttestedTrialOffer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttestedTrialOffer", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "grant_ttl_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "challenge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "platform",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSandAccessStatusResponse
     */
    const GetSandAccessStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandAccessStatusResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSandAccessStatusResponse_SandAccessState)
    }, {
      no: 2,
      name: "purchase_channel",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSandAccessStatusResponse_SandPurchaseChannel)
    }, {
      no: 3,
      name: "block_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSandAccessStatusResponse_SandAccessBlockReason)
    }, {
      no: 4,
      name: "purchasable_tiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "is_paid_trial_plan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "unpaid_admin_needs_paid_seat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "privacy_disclaimer_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "can_skip_onboarding",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "pro_and_super_grok_plans_grant_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "is_unified",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "billing_brand",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandBillingBrand)
    }, {
      no: 14,
      name: "attested_trial_offer",
      kind: "message",
      T: AttestedTrialOffer
    }, {
      no: 15,
      name: "unified_access_paywall",
      kind: "message",
      T: SandUnifiedAccessPaywall
    }, {
      no: 16,
      name: "unified_trial_plans_offer",
      kind: "message",
      T: SandUnifiedTrialPlansOffer
    }]);

    /**
     * @generated from enum aiserver.v1.GetSandAccessStatusResponse.SandAccessState
     */
    const GetSandAccessStatusResponse_SandAccessState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandAccessState", [{
      no: 0,
      name: "SAND_ACCESS_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_ACCESS_STATE_GRANTED",
      localName: "GRANTED"
    }, {
      no: 2,
      name: "SAND_ACCESS_STATE_UNAVAILABLE",
      localName: "UNAVAILABLE"
    }, {
      no: 3,
      name: "SAND_ACCESS_STATE_PAYMENT_REQUIRED",
      localName: "PAYMENT_REQUIRED"
    }]);

    /**
     * Where an account that owes payment must go to get Ultra. Only meaningful
     * for SAND_ACCESS_STATE_PAYMENT_REQUIRED.
     *
     * @generated from enum aiserver.v1.GetSandAccessStatusResponse.SandPurchaseChannel
     */
    const GetSandAccessStatusResponse_SandPurchaseChannel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandPurchaseChannel", [{
      no: 0,
      name: "SAND_PURCHASE_CHANNEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_PURCHASE_CHANNEL_IN_APP",
      localName: "IN_APP"
    }, {
      no: 2,
      name: "SAND_PURCHASE_CHANNEL_MANAGE_IN_CURSOR",
      localName: "MANAGE_IN_CURSOR"
    }, {
      no: 3,
      name: "SAND_PURCHASE_CHANNEL_MANAGE_ON_WEB",
      localName: "MANAGE_ON_WEB"
    }]);

    /**
     * What specifically stands between this account and Sand, resolved
     * server-side so a client can name the blocker instead of guessing. Mirrors
     * the portal onboarding flow's own taxonomy (`_lib/userAccess.ts`), which is
     * the screen each reason ultimately routes to at /bot/onboarding.
     *
     * @generated from enum aiserver.v1.GetSandAccessStatusResponse.SandAccessBlockReason
     */
    const GetSandAccessStatusResponse_SandAccessBlockReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandAccessBlockReason", [{
      no: 0,
      name: "SAND_ACCESS_BLOCK_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_ACCESS_BLOCK_REASON_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_PRIVACY_MODE",
      localName: "TEAM_PRIVACY_MODE"
    }, {
      no: 3,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_SETUP_REQUIRED",
      localName: "TEAM_SETUP_REQUIRED"
    }, {
      no: 4,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_ACCESS_REQUIRED",
      localName: "TEAM_ACCESS_REQUIRED"
    }, {
      no: 5,
      name: "SAND_ACCESS_BLOCK_REASON_NOT_OFFERED",
      localName: "NOT_OFFERED"
    }, {
      no: 6,
      name: "SAND_ACCESS_BLOCK_REASON_FREE_TRIAL_AVAILABLE",
      localName: "FREE_TRIAL_AVAILABLE"
    }, {
      no: 7,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_INDIVIDUAL",
      localName: "PAYWALL_INDIVIDUAL"
    }, {
      no: 8,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_TEAM_MEMBER",
      localName: "PAYWALL_TEAM_MEMBER"
    }, {
      no: 9,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_TEAM_ADMIN",
      localName: "PAYWALL_TEAM_ADMIN"
    }]);

    /**
     * @generated from message aiserver.v1.SandUnifiedAccessPaywall
     */
    const SandUnifiedAccessPaywall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandUnifiedAccessPaywall", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "action_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "href",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SandUnifiedTrialPlansOffer
     */
    const SandUnifiedTrialPlansOffer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandUnifiedTrialPlansOffer", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "price",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "features",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "action_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "href",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Same shape as GrokBotUserComputerLocalTool, so both carry the same JSON.
     *
     * @generated from message aiserver.v1.SandMachineLocalTool
     */
    const SandMachineLocalTool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandMachineLocalTool", () => [{
      no: 1,
      name: "tool_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RegisterSandMachineRequest
     */
    const RegisterSandMachineRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterSandMachineRequest", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "messages_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RegisterSandMachineResponse
     */
    const RegisterSandMachineResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterSandMachineResponse", () => [{
      no: 1,
      name: "credential",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "credential_held",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListSandMachinesRequest
     */
    const ListSandMachinesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandMachinesRequest", []);

    /**
     * @generated from message aiserver.v1.SandMachine
     */
    const SandMachine = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandMachine", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "messages_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "last_heartbeat_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "last_registered_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "mobile_local_tools",
      kind: "message",
      T: SandMachineLocalTool,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSandMachinesResponse
     */
    const ListSandMachinesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandMachinesResponse", () => [{
      no: 1,
      name: "machines",
      kind: "message",
      T: SandMachine,
      repeated: true
    }, {
      no: 2,
      name: "current_machine_removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineLabelRequest
     */
    const UpdateSandMachineLabelRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineLabelRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineLabelResponse
     */
    const UpdateSandMachineLabelResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineLabelResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: SandMachine
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineLocalToolPermissionRequest
     */
    const UpdateSandMachineLocalToolPermissionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineLocalToolPermissionResponse
     */
    const UpdateSandMachineLocalToolPermissionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: SandMachine
    }]);

    /**
     * @generated from message aiserver.v1.GetSandMachineMessagesEnabledRequest
     */
    const GetSandMachineMessagesEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSandMachineMessagesEnabledResponse
     */
    const GetSandMachineMessagesEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledResponse", () => [{
      no: 1,
      name: "messages_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineMessagesEnabledRequest
     */
    const UpdateSandMachineMessagesEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "messages_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSandMachineMessagesEnabledResponse
     */
    const UpdateSandMachineMessagesEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: SandMachine
    }]);

    /**
     * @generated from message aiserver.v1.RequestSandTeamAccessRequest
     */
    const RequestSandTeamAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestSandTeamAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RequestSandTeamAccessResponse
     */
    const RequestSandTeamAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestSandTeamAccessResponse", []);

    /**
     * @generated from message aiserver.v1.ListPendingUserAccessRequestsRequest
     */
    const ListPendingUserAccessRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.PendingUserAccessRequest
     */
    const PendingUserAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingUserAccessRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserAccessRequestKind)
    }, {
      no: 3,
      name: "requester_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "requester_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "requester_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "requested_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 7,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListPendingUserAccessRequestsResponse
     */
    const ListPendingUserAccessRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: PendingUserAccessRequest,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSandMarketingIdentityRequest
     */
    const GetSandMarketingIdentityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandMarketingIdentityRequest", []);

    /**
     * @generated from message aiserver.v1.GetSandMarketingIdentityResponse
     */
    const GetSandMarketingIdentityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandMarketingIdentityResponse", () => [{
      no: 1,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSandMarketingIdentityResponse_SandMarketingWorkspace)
    }, {
      no: 3,
      name: "external_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.GetSandMarketingIdentityResponse.SandMarketingWorkspace
     */
    const GetSandMarketingIdentityResponse_SandMarketingWorkspace = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSandMarketingIdentityResponse.SandMarketingWorkspace", [{
      no: 0,
      name: "SAND_MARKETING_WORKSPACE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_MARKETING_WORKSPACE_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_MARKETING_WORKSPACE_LEGACY",
      localName: "LEGACY"
    }, {
      no: 3,
      name: "SAND_MARKETING_WORKSPACE_UNIFIED",
      localName: "UNIFIED"
    }]);

    /**
     * @generated from message aiserver.v1.GetSandUsageStatusRequest
     */
    const GetSandUsageStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandUsageStatusRequest", []);