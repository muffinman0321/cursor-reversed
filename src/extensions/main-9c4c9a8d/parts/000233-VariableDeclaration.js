const UpdateUserProfilePictureRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserProfilePictureRequest", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserProfilePictureResponse
     */
    const UpdateUserProfilePictureResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserProfilePictureResponse", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListInvoicesRequest
     */
    const ListInvoicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.InvoiceInfo
     */
    const InvoiceInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InvoiceInfo", () => [{
      no: 1,
      name: "invoice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "hosted_invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "refund_amount",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "is_mid_month_invoice",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "invoice_pdf_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListInvoicesResponse
     */
    const ListInvoicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: InvoiceInfo,
      repeated: true
    }, {
      no: 2,
      name: "total",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Invoices of a unified-SKU (xAI-billed) account, for the v2 dashboard:
     * subscription charges from xAI's Commerce Platform, credit top-ups from
     * Cursor's prepaid ledger joined to their mc-billing document, and the
     * account's Cursor invoices from before the merge, from Stripe. Legacy
     * Stripe-billed accounts keep ListInvoices.
     *
     * @generated from message aiserver.v1.ListUnifiedInvoicesRequest
     */
    const ListUnifiedInvoicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUnifiedInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UnifiedInvoice
     */
    const UnifiedInvoice = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnifiedInvoice", () => [{
      no: 1,
      name: "invoice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "invoice_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifiedInvoiceKind)
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifiedInvoiceStatus)
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifiedInvoiceSource)
    }, {
      no: 6,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "period_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "period_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 9,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "pdf_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "pdf_asset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListUnifiedInvoicesResponse
     */
    const ListUnifiedInvoicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUnifiedInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: UnifiedInvoice,
      repeated: true
    }, {
      no: 2,
      name: "unavailable_sources",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifiedInvoiceSource),
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBlockingCheckoutInvoicesRequest
     */
    const ListBlockingCheckoutInvoicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesRequest", []);

    /**
     * @generated from message aiserver.v1.ListBlockingCheckoutInvoicesResponse
     */
    const ListBlockingCheckoutInvoicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: InvoiceInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPayableTeamInvoicesRequest
     */
    const ListPayableTeamInvoicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPayableTeamInvoicesRequest", []);

    /**
     * One payment-failed team the caller can bill, with its payable invoices.
     *
     * @generated from message aiserver.v1.PayableTeamInvoices
     */
    const PayableTeamInvoices = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PayableTeamInvoices", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "subscription_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "invoices",
      kind: "message",
      T: InvoiceInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPayableTeamInvoicesResponse
     */
    const ListPayableTeamInvoicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPayableTeamInvoicesResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: PayableTeamInvoices,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserPrivacyModeRequest
     */
    const GetUserPrivacyModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPrivacyModeRequest", () => [{
      no: 1,
      name: "inferred_privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserPrivacyModeResponse
     */
    const GetUserPrivacyModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPrivacyModeResponse", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }, {
      no: 2,
      name: "hours_remaining_in_grace_period",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "is_enforced_by_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_not_migrated_to_server_source_of_truth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "partner_data_share",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "has_acknowledged_grace_period_disclaimer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "account_privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetUserPrivacyModeRequest
     */
    const SetUserPrivacyModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserPrivacyModeRequest", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }]);

    /**
     * @generated from message aiserver.v1.SetUserPrivacyModeResponse
     */
    const SetUserPrivacyModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserPrivacyModeResponse", []);

    /**
     * @generated from message aiserver.v1.WebAcknowledgeGracePeriodDisclaimerRequest
     */
    const WebAcknowledgeGracePeriodDisclaimerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerRequest", []);

    /**
     * @generated from message aiserver.v1.WebAcknowledgeGracePeriodDisclaimerResponse
     */
    const WebAcknowledgeGracePeriodDisclaimerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerResponse", []);

    /**
     * @generated from message aiserver.v1.SkipPrivacyModeGracePeriodRequest
     */
    const SkipPrivacyModeGracePeriodRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodRequest", []);

    /**
     * @generated from message aiserver.v1.SkipPrivacyModeGracePeriodResponse
     */
    const SkipPrivacyModeGracePeriodResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodResponse", []);

    /**
     * @generated from message aiserver.v1.NeedsPrivacyModeMigrationRequest
     */
    const NeedsPrivacyModeMigrationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationRequest", []);

    /**
     * @generated from message aiserver.v1.NeedsPrivacyModeMigrationResponse
     */
    const NeedsPrivacyModeMigrationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationResponse", () => [{
      no: 1,
      name: "needs_migration",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SerializablePrivacyMode
     */
    const SerializablePrivacyMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SerializablePrivacyMode", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }]);

    /**
     * @generated from message aiserver.v1.PrivacyModeCacheInfo
     */
    const PrivacyModeCacheInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivacyModeCacheInfo", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }, {
      no: 2,
      name: "is_enforced_by_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetRemainingRefundsRequest
     */
    const GetRemainingRefundsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRemainingRefundsRequest", []);

    /**
     * @generated from message aiserver.v1.GetRemainingRefundsResponse
     */
    const GetRemainingRefundsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRemainingRefundsResponse", () => [{
      no: 1,
      name: "remaining_refunds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetServiceAccountSpendLimitRequest
     */
    const GetServiceAccountSpendLimitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetServiceAccountSpendLimitResponse
     */
    const GetServiceAccountSpendLimitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitResponse", () => [{
      no: 1,
      name: "spend_limit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "current_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "is_in_free_trial",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "free_trial_expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetServiceAccountSpendLimitRequest
     */
    const SetServiceAccountSpendLimitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "spend_limit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "clear_spend_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetServiceAccountSpendLimitResponse
     */
    const SetServiceAccountSpendLimitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * This endpoint is used for hard limits on overage spend.
     *
     * @generated from message aiserver.v1.SetUserHardLimitRequest
     */
    const SetUserHardLimitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserHardLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "hard_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SetUserHardLimitResponse
     */
    const SetUserHardLimitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserHardLimitResponse", []);

    /**
     * This endpoint is used for per-user limits across all spend
     *
     * @generated from message aiserver.v1.SetUserMonthlyLimitRequest
     */
    const SetUserMonthlyLimitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserMonthlyLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "monthly_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "first_party_models_additional_budget_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "clear_first_party_models_additional_budget_dollars",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "first_party_models_additional_budget_unlimited",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "clear_first_party_models_additional_budget_unlimited",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetUserMonthlyLimitResponse
     */
    const SetUserMonthlyLimitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserMonthlyLimitResponse", []);

    /**
     * No-ZDR per-model consent write requests. `enabled=true` grants consent
     * (requires `acknowledged=true`); `enabled=false` revokes. `consent_version`
     * records which consent copy was accepted.
     *
     * @generated from message aiserver.v1.SetTeamNoZdrModelConsentRequest
     */
    const SetTeamNoZdrModelConsentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamNoZdrModelConsentResponse
     */
    const SetTeamNoZdrModelConsentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationNoZdrModelConsentRequest
     */
    const SetOrganizationNoZdrModelConsentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationNoZdrModelConsentResponse
     */
    const SetOrganizationNoZdrModelConsentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationOnDemandSpendDisabledRequest
     */
    const GetOrganizationOnDemandSpendDisabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationOnDemandSpendDisabledResponse
     */
    const GetOrganizationOnDemandSpendDisabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledResponse", () => [{
      no: 1,
      name: "disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationOnDemandSpendDisabledRequest
     */
    const SetOrganizationOnDemandSpendDisabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationOnDemandSpendDisabledResponse
     */
    const SetOrganizationOnDemandSpendDisabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledResponse", () => [{
      no: 1,
      name: "disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationCreditRequestButtonHiddenRequest
     */
    const GetOrganizationCreditRequestButtonHiddenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationCreditRequestButtonHiddenResponse
     */
    const GetOrganizationCreditRequestButtonHiddenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenResponse", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationCreditRequestButtonHiddenRequest
     */
    const SetOrganizationCreditRequestButtonHiddenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationCreditRequestButtonHiddenResponse
     */
    const SetOrganizationCreditRequestButtonHiddenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenResponse", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationSsoJitAutoEnrollmentRequest
     */
    const GetOrganizationSsoJitAutoEnrollmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationSsoJitAutoEnrollmentResponse
     */
    const GetOrganizationSsoJitAutoEnrollmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationSsoJitAutoEnrollmentRequest
     */
    const SetOrganizationSsoJitAutoEnrollmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationSsoJitAutoEnrollmentResponse
     */
    const SetOrganizationSsoJitAutoEnrollmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSsoJitAutoEnrollmentRequest
     */
    const GetTeamSsoJitAutoEnrollmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSsoJitAutoEnrollmentResponse
     */
    const GetTeamSsoJitAutoEnrollmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamSsoJitAutoEnrollmentRequest
     */
    const SetTeamSsoJitAutoEnrollmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamSsoJitAutoEnrollmentResponse
     */
    const SetTeamSsoJitAutoEnrollmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationRemoteControlSettingsRequest
     */
    const GetOrganizationRemoteControlSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationRemoteControlSettingsResponse
     */
    const GetOrganizationRemoteControlSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: _remote_control_settings_pb_js__WEBPACK_IMPORTED_MODULE_9__.RemoteControlV2AdminSettings
    }, {
      no: 2,
      name: "is_enterprise",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationRemoteControlSettingsRequest
     */
    const UpdateOrganizationRemoteControlSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "automatic_registration_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationRemoteControlSettingsResponse
     */
    const UpdateOrganizationRemoteControlSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: _remote_control_settings_pb_js__WEBPACK_IMPORTED_MODULE_9__.RemoteControlV2AdminSettings
    }, {
      no: 2,
      name: "is_enterprise",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetUserNoZdrModelConsentRequest
     */
    const SetUserNoZdrModelConsentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "consent_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetUserNoZdrModelConsentResponse
     */
    const SetUserNoZdrModelConsentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Membership-scoped consent write: grants/revokes the CALLER's own consent on
     * the (caller, team) membership, never the team-wide consent.
     *
     * @generated from message aiserver.v1.SetTeamMemberNoZdrModelConsentRequest
     */
    const SetTeamMemberNoZdrModelConsentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamMemberNoZdrModelConsentResponse
     */
    const SetTeamMemberNoZdrModelConsentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetNoZdrModelConsentStatusRequest
     */
    const GetNoZdrModelConsentStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetNoZdrModelConsentStatusRequest_Scope)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from enum aiserver.v1.GetNoZdrModelConsentStatusRequest.Scope
     */
    const GetNoZdrModelConsentStatusRequest_Scope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetNoZdrModelConsentStatusRequest.Scope", [{
      no: 0,
      name: "SCOPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCOPE_TEAM",
      localName: "TEAM"
    }, {
      no: 2,
      name: "SCOPE_TEAM_MEMBER",
      localName: "TEAM_MEMBER"
    }, {
      no: 3,
      name: "SCOPE_USER",
      localName: "USER"
    }]);