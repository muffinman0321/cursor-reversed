const SandUpgradeRecommendation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandUpgradeRecommendation", () => [{
      no: 1,
      name: "cta",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.ErrorButton
    }, {
      no: 2,
      name: "disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "supporting_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSandUsageStatusResponse
     */
    const GetSandUsageStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandUsageStatusResponse", () => [{
      no: 1,
      name: "current_period_start",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 2,
      name: "next_reset_timestamp_utc",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 3,
      name: "usage_percent",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 4,
      name: "included_limit_zero",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "available_banked_reset_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "uses_pooled_enterprise_allowance",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "has_available_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "has_non_zero_included_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "upgrade_recommendation",
      kind: "message",
      T: SandUpgradeRecommendation,
      opt: true
    }, {
      no: 10,
      name: "sand_trial_expires_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 11,
      name: "sand_trial_cancelable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "upgrade_recommendations",
      kind: "message",
      T: SandUpgradeRecommendation,
      repeated: true
    }, {
      no: 13,
      name: "on_demand_settings",
      kind: "message",
      T: SandOnDemandSettings,
      opt: true
    }, {
      no: 14,
      name: "included_usage_super_grok_plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "grok_plan_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "is_team_seat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "cursor_plan_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "is_unified",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "billing_brand",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandBillingBrand)
    }, {
      no: 20,
      name: "unified_plan_migration",
      kind: "message",
      T: SandUnifiedPlanMigrationOffer,
      opt: true
    }, {
      no: 21,
      name: "unified_billing_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 22,
      name: "unified_upsell_buttons",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.ErrorButton,
      repeated: true
    }]);

    /**
     * The web hand-off behind the desktop's "move to the new unified plans"
     * entry. Desktop migration is a link-out to the web unification flow, never
     * an in-app checkout; the client opens `href` in the system browser.
     *
     * @generated from message aiserver.v1.SandUnifiedPlanMigrationOffer
     */
    const SandUnifiedPlanMigrationOffer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandUnifiedPlanMigrationOffer", () => [{
      no: 1,
      name: "href",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Who may turn on Cursor on-demand, and whether it is already on.
     * SuperGrok Plus / Heavy count as eligible when the gate is on, even on
     * a free Cursor plan. Team-billed callers are never eligible here.
     *
     * @generated from message aiserver.v1.SandOnDemandSettings
     */
    const SandOnDemandSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandOnDemandSettings", () => [{
      no: 1,
      name: "visible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "dashboard_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartSandTrialRequest
     */
    const StartSandTrialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSandTrialRequest", []);

    /**
     * @generated from message aiserver.v1.ClaimSandTrialWithDeviceAttestationRequest
     */
    const ClaimSandTrialWithDeviceAttestationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationRequest", () => [{
      no: 1,
      name: "challenge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ios_device_check",
      kind: "message",
      T: ClaimSandTrialIosDeviceCheck,
      oneof: "attestation"
    }]);

    /**
     * @generated from message aiserver.v1.ClaimSandTrialIosDeviceCheck
     */
    const ClaimSandTrialIosDeviceCheck = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimSandTrialIosDeviceCheck", () => [{
      no: 1,
      name: "device_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bundle_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse
     */
    const ClaimSandTrialWithDeviceAttestationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ClaimSandTrialWithDeviceAttestationResponse_ClaimSandTrialOutcome)
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "grant_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "retry_after_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from enum aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome
     */
    const ClaimSandTrialWithDeviceAttestationResponse_ClaimSandTrialOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [{
      no: 0,
      name: "CLAIM_SAND_TRIAL_OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CLAIM_SAND_TRIAL_OUTCOME_GRANTED",
      localName: "GRANTED"
    }, {
      no: 2,
      name: "CLAIM_SAND_TRIAL_OUTCOME_ALREADY_GRANTED",
      localName: "ALREADY_GRANTED"
    }, {
      no: 3,
      name: "CLAIM_SAND_TRIAL_OUTCOME_REJECTED_DUPLICATE_DEVICE",
      localName: "REJECTED_DUPLICATE_DEVICE"
    }, {
      no: 4,
      name: "CLAIM_SAND_TRIAL_OUTCOME_REJECTED_ATTESTATION",
      localName: "REJECTED_ATTESTATION"
    }, {
      no: 5,
      name: "CLAIM_SAND_TRIAL_OUTCOME_INELIGIBLE",
      localName: "INELIGIBLE"
    }, {
      no: 6,
      name: "CLAIM_SAND_TRIAL_OUTCOME_RETRY_LATER",
      localName: "RETRY_LATER"
    }]);

    /**
     * @generated from message aiserver.v1.ResetSandTrialDeviceAttestationRequest
     */
    const ResetSandTrialDeviceAttestationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationRequest", () => [{
      no: 1,
      name: "ios_device_check",
      kind: "message",
      T: ClaimSandTrialIosDeviceCheck,
      oneof: "attestation"
    }]);

    /**
     * @generated from message aiserver.v1.ResetSandTrialDeviceAttestationResponse
     */
    const ResetSandTrialDeviceAttestationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationResponse", () => [{
      no: 1,
      name: "result",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResetSandTrialDeviceAttestationResponse_ResetSandTrialDeviceResult)
    }]);

    /**
     * @generated from enum aiserver.v1.ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult
     */
    const ResetSandTrialDeviceAttestationResponse_ResetSandTrialDeviceResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [{
      no: 0,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_REFUSED_BUNDLE",
      localName: "REFUSED_BUNDLE"
    }, {
      no: 3,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_REFUSED_GATE",
      localName: "REFUSED_GATE"
    }, {
      no: 4,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_ERROR",
      localName: "ERROR"
    }]);

    /**
     * @generated from message aiserver.v1.StartSandTrialResponse
     */
    const StartSandTrialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSandTrialResponse", () => [{
      no: 1,
      name: "activated",
      kind: "message",
      T: StartSandTrialResponse_Activated,
      oneof: "outcome"
    }, {
      no: 2,
      name: "card_verification_required",
      kind: "message",
      T: StartSandTrialResponse_CardVerificationRequired,
      oneof: "outcome"
    }]);

    /**
     * The trial credit grant was minted synchronously (the caller already had a
     * stored payment method whose fingerprints were free to bind).
     *
     * @generated from message aiserver.v1.StartSandTrialResponse.Activated
     */
    const StartSandTrialResponse_Activated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSandTrialResponse.Activated", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }], {
      localName: "StartSandTrialResponse_Activated"
    });

    /**
     * The caller has no stored payment method. They must complete the returned
     * setup-mode Stripe Checkout ($0; saves a card); the checkout webhook then
     * binds the card fingerprint and mints the grant.
     *
     * @generated from message aiserver.v1.StartSandTrialResponse.CardVerificationRequired
     */
    const StartSandTrialResponse_CardVerificationRequired = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSandTrialResponse.CardVerificationRequired", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StartSandTrialResponse_CardVerificationRequired"
    });

    /**
     * @generated from message aiserver.v1.IsEligibleForSandTrialRequest
     */
    const IsEligibleForSandTrialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsEligibleForSandTrialRequest", []);

    /**
     * @generated from message aiserver.v1.IsEligibleForSandTrialResponse
     */
    const IsEligibleForSandTrialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsEligibleForSandTrialResponse", () => [{
      no: 1,
      name: "is_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CancelSandTrialRequest
     */
    const CancelSandTrialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelSandTrialRequest", []);

    /**
     * @generated from message aiserver.v1.CancelSandTrialResponse
     */
    const CancelSandTrialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelSandTrialResponse", []);

    /**
     * @generated from message aiserver.v1.GetSandTrialClaimStatusRequest
     */
    const GetSandTrialClaimStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandTrialClaimStatusRequest", []);

    /**
     * @generated from message aiserver.v1.GetSandTrialClaimStatusResponse
     */
    const GetSandTrialClaimStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSandTrialClaimStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSandTrialClaimStatusResponse_SandTrialClaimStatus)
    }]);

    /**
     * Wire mirror of sand_trial_redemption.status, plus NONE for an account
     * that has never claimed. Only PENDING_CARD is still in motion; the rest
     * are terminal, and no amount of waiting changes them.
     *
     * @generated from enum aiserver.v1.GetSandTrialClaimStatusResponse.SandTrialClaimStatus
     */
    const GetSandTrialClaimStatusResponse_SandTrialClaimStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [{
      no: 0,
      name: "SAND_TRIAL_CLAIM_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_TRIAL_CLAIM_STATUS_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_TRIAL_CLAIM_STATUS_PENDING_CARD",
      localName: "PENDING_CARD"
    }, {
      no: 3,
      name: "SAND_TRIAL_CLAIM_STATUS_GRANTED",
      localName: "GRANTED"
    }, {
      no: 4,
      name: "SAND_TRIAL_CLAIM_STATUS_REJECTED_DUPLICATE_CARD",
      localName: "REJECTED_DUPLICATE_CARD"
    }, {
      no: 5,
      name: "SAND_TRIAL_CLAIM_STATUS_BLOCKED",
      localName: "BLOCKED"
    }]);

    /**
     * No parameters required.
     *
     * @generated from message aiserver.v1.GetPlanInfoRequest
     */
    const GetPlanInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPlanInfoRequest", []);

    /**
     * @generated from message aiserver.v1.GetPlanInfoResponse
     */
    const GetPlanInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPlanInfoResponse", () => [{
      no: 1,
      name: "plan_info",
      kind: "message",
      T: GetPlanInfoResponse_PlanInfo,
      opt: true
    }, {
      no: 2,
      name: "next_upgrade",
      kind: "message",
      T: GetPlanInfoResponse_NextUpgrade,
      opt: true
    }, {
      no: 3,
      name: "is_merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * The period a plan's included usage resets on. The legacy line's included
     * usage is monthly (it resets with the billing cycle); the unified billingdb
     * line's is weekly, so it must not be read against a monthly usage breakdown
     * or the billing cycle end. UNSPECIFIED when the plan has no included usage
     * of its own (Free, an Enterprise pool).
     *
     * @generated from enum aiserver.v1.GetPlanInfoResponse.IncludedUsagePeriod
     */
    const GetPlanInfoResponse_IncludedUsagePeriod = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetPlanInfoResponse.IncludedUsagePeriod", [{
      no: 0,
      name: "INCLUDED_USAGE_PERIOD_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INCLUDED_USAGE_PERIOD_MONTHLY",
      localName: "MONTHLY"
    }, {
      no: 2,
      name: "INCLUDED_USAGE_PERIOD_WEEKLY",
      localName: "WEEKLY"
    }]);

    /**
     * Plan metadata returned from server to avoid client-side hardcoding
     *
     * @generated from message aiserver.v1.GetPlanInfoResponse.PlanInfo
     */
    const GetPlanInfoResponse_PlanInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPlanInfoResponse.PlanInfo", () => [{
      no: 1,
      name: "plan_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "included_amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "price",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "billing_cycle_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "plan_owner",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetPlanInfoResponse_PlanInfo_PlanOwner)
    }, {
      no: 6,
      name: "included_usage_period",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetPlanInfoResponse_IncludedUsagePeriod)
    }, {
      no: 7,
      name: "included_usage_resets_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "cancels_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 9,
      name: "trial_ends_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 10,
      name: "grok_bot_trial_ends_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }], {
      localName: "GetPlanInfoResponse_PlanInfo"
    });

    /**
     * Who manages the current paid plan, so a client — notably the iOS IAP
     * paywall — can tell a web/Stripe-managed plan (manage on the web) from an
     * Apple IAP-managed one (manage in-app / upgrade via Apple).
     * PLAN_OWNER_UNSPECIFIED for free / no paid plan. See [RFC] In-App
     * Payments v1.
     *
     * @generated from enum aiserver.v1.GetPlanInfoResponse.PlanInfo.PlanOwner
     */
    const GetPlanInfoResponse_PlanInfo_PlanOwner = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetPlanInfoResponse.PlanInfo.PlanOwner", [{
      no: 0,
      name: "PLAN_OWNER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLAN_OWNER_STRIPE",
      localName: "STRIPE"
    }, {
      no: 2,
      name: "PLAN_OWNER_APPLE",
      localName: "APPLE"
    }]);

    /**
     * Information about the next available upgrade
     *
     * @generated from message aiserver.v1.GetPlanInfoResponse.NextUpgrade
     */
    const GetPlanInfoResponse_NextUpgrade = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPlanInfoResponse.NextUpgrade", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "included_amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "price",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "dashboard_action",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.DashboardAction,
      opt: true
    }, {
      no: 7,
      name: "included_usage_period",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetPlanInfoResponse_IncludedUsagePeriod)
    }], {
      localName: "GetPlanInfoResponse_NextUpgrade"
    });

    /**
     * @generated from message aiserver.v1.VerifyAppleTransactionRequest
     */
    const VerifyAppleTransactionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyAppleTransactionRequest", () => [{
      no: 1,
      name: "signed_transaction_jws",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "app_account_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "verification_provenance",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IapVerificationProvenance),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.VerifyAppleTransactionResponse
     */
    const VerifyAppleTransactionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyAppleTransactionResponse", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.VerifyGooglePlayPurchaseRequest
     */
    const VerifyGooglePlayPurchaseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseRequest", () => [{
      no: 1,
      name: "purchase_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "client_obfuscated_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "verification_provenance",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IapVerificationProvenance),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.VerifyGooglePlayPurchaseResponse
     */
    const VerifyGooglePlayPurchaseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseResponse", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pending_tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "pending_tier_starts_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGooglePlayBillingAccountIdRequest
     */
    const GetGooglePlayBillingAccountIdRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdRequest", () => [{
      no: 1,
      name: "product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "purpose",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetGooglePlayBillingAccountIdRequest_Purpose)
    }]);

    /**
     * @generated from enum aiserver.v1.GetGooglePlayBillingAccountIdRequest.Purpose
     */
    const GetGooglePlayBillingAccountIdRequest_Purpose = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetGooglePlayBillingAccountIdRequest.Purpose", [{
      no: 0,
      name: "PURPOSE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PURPOSE_LEGACY",
      localName: "LEGACY"
    }, {
      no: 2,
      name: "PURPOSE_COMMERCE",
      localName: "COMMERCE"
    }]);

    /**
     * @generated from message aiserver.v1.GetGooglePlayBillingAccountIdResponse
     */
    const GetGooglePlayBillingAccountIdResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdResponse", () => [{
      no: 1,
      name: "obfuscated_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RestoreCommerceStorePurchasesRequest
     */
    const RestoreCommerceStorePurchasesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesRequest", () => [{
      no: 1,
      name: "google_purchase_tokens",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RestoredCommerceStorePurchase
     */
    const RestoredCommerceStorePurchase = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RestoredCommerceStorePurchase", () => [{
      no: 1,
      name: "google_purchase_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RestoreCommerceStorePurchaseOutcome)
    }, {
      no: 3,
      name: "error_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RestoreCommerceStorePurchasesResponse
     */
    const RestoreCommerceStorePurchasesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesResponse", () => [{
      no: 1,
      name: "purchases",
      kind: "message",
      T: RestoredCommerceStorePurchase,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GooglePlayPurchaseTokenInventoryItem
     */
    const GooglePlayPurchaseTokenInventoryItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GooglePlayPurchaseTokenInventoryItem", () => [{
      no: 1,
      name: "purchase_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "client_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GooglePlayInventoryClientState)
    }]);

    /**
     * @generated from message aiserver.v1.InventoryGooglePlayPurchaseTokensRequest
     */
    const InventoryGooglePlayPurchaseTokensRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensRequest", () => [{
      no: 1,
      name: "package_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "items",
      kind: "message",
      T: GooglePlayPurchaseTokenInventoryItem,
      repeated: true
    }, {
      no: 3,
      name: "trigger",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GooglePlayInventoryTrigger)
    }]);

    /**
     * @generated from message aiserver.v1.InventoryGooglePlayPurchaseTokensResponse
     */
    const InventoryGooglePlayPurchaseTokensResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensResponse", () => [{
      no: 1,
      name: "submitted_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "retained_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "rejected_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "unavailable_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.InspectGooglePlaySubscriptionInternalRequest
     */
    const InspectGooglePlaySubscriptionInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalRequest", () => [{
      no: 1,
      name: "package_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "purchase_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.InspectGooglePlaySubscriptionInternalResponse
     */
    const InspectGooglePlaySubscriptionInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalResponse", () => [{
      no: 1,
      name: "subscription_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "token_owner",
      kind: "message",
      T: GooglePlayInspectedCursorAccount,
      opt: true
    }, {
      no: 3,
      name: "binding_owner",
      kind: "message",
      T: GooglePlayInspectedCursorAccount,
      opt: true
    }, {
      no: 4,
      name: "ledger_subscription",
      kind: "message",
      T: GooglePlayInspectedLedgerSubscription,
      opt: true
    }, {
      no: 5,
      name: "owner_mismatch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "order_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "order_lookup_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.InspectGooglePlayTransactionsInternalRequest
     */
    const InspectGooglePlayTransactionsInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalRequest", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "order_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.InspectGooglePlayTransactionsInternalResponse
     */
    const InspectGooglePlayTransactionsInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalResponse", () => [{
      no: 1,
      name: "diagnostics_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GooglePlayInspectedCursorAccount
     */
    const GooglePlayInspectedCursorAccount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GooglePlayInspectedCursorAccount", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GooglePlayInspectedLedgerSubscription
     */
    const GooglePlayInspectedLedgerSubscription = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GooglePlayInspectedLedgerSubscription", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "base_plan_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "pending_product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "pending_tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "started_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "auto_renew_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "acknowledgement_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "acknowledged_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 13,
      name: "last_verified_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 14,
      name: "purchase_token_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "linked_purchase_token_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * No parameters required. Uses the authenticated user context.
     *
     * @generated from message aiserver.v1.GetCursorReviewEntitlementRequest
     */
    const GetCursorReviewEntitlementRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorReviewEntitlementRequest", []);

    /**
     * @generated from message aiserver.v1.CursorReviewEntitlementScope
     */
    const CursorReviewEntitlementScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorReviewEntitlementScope", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "subject"
    }, {
      no: 2,
      name: "cursor_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "subject"
    }]);