const SetOrgTeamBudgetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrgTeamBudgetRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetOrgTeamBudgetResponse
     */
    const SetOrgTeamBudgetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrgTeamBudgetResponse", []);

    /**
     * Request for enabling on-demand spend. When team_id is set, the write is scoped to that team;
     * otherwise scope falls back to the authenticated user's ambient team or user account.
     *
     * @generated from message aiserver.v1.EnableOnDemandSpendRequest
     */
    const EnableOnDemandSpendRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnableOnDemandSpendRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Response after enabling on-demand spend with updated values
     *
     * @generated from message aiserver.v1.EnableOnDemandSpendResponse
     */
    const EnableOnDemandSpendResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnableOnDemandSpendResponse", () => [{
      no: 1,
      name: "hard_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "hard_limit_per_user",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.Team
     */
    const Team = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Team", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 4,
      name: "seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "has_billing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "request_quota_per_seat",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "allow_sso",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "admin_only_usage_pricing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "subscription_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "bedrock_iam_role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "verified",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "is_enterprise",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "privacy_mode_migration_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "bedrock_external_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 16,
      name: "membership_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "purchased_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 18,
      name: "billing_cycle_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 19,
      name: "billing_cycle_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 20,
      name: "pricing_strategy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "total_committed_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 22,
      name: "data_sharing_discount_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 23,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 24,
      name: "individual_spend_limits_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 25,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 26,
      name: "domain_join_domains",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 27,
      name: "sso_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 28,
      name: "customer_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 29,
      name: "scim_require_user_directory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 30,
      name: "self_serve_tiered_pricing_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 31,
      name: "new_member_usage_promo_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 34,
      name: "deleted_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 35,
      name: "granted_permissions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 36,
      name: "is_direct_member",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 37,
      name: "team_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 38,
      name: "private_inference_enablement",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateInferenceEnablement)
    }, {
      no: 39,
      name: "default_member_billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier),
      opt: true
    }, {
      no: 40,
      name: "private_inference_mode_switch_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 41,
      name: "private_inference_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 42,
      name: "bedrock_assumer_role_arn",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamsRequest
     */
    const GetTeamsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamsRequest", () => [{
      no: 1,
      name: "active_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamsResponse
     */
    const GetTeamsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamsResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: Team,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ScimRequireUserDirectoryImpactedUser
     */
    const ScimRequireUserDirectoryImpactedUser = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScimRequireUserDirectoryImpactedUser", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamScimRequireUserDirectoryPreviewRequest
     */
    const GetTeamScimRequireUserDirectoryPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamScimRequireUserDirectoryPreviewResponse
     */
    const GetTeamScimRequireUserDirectoryPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewResponse", () => [{
      no: 1,
      name: "impacted_user_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "impacted_users",
      kind: "message",
      T: ScimRequireUserDirectoryImpactedUser,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetActivationCheckoutUrlRequest
     */
    const GetActivationCheckoutUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetActivationCheckoutUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "yearly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "request_quota_per_seat",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "radar_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "include_bugbot",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetActivationCheckoutUrlResponse
     */
    const GetActivationCheckoutUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetActivationCheckoutUrlResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckPromotionEligibilityRequest
     */
    const CheckPromotionEligibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckPromotionEligibilityRequest", () => [{
      no: 1,
      name: "promo_type_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckPromotionEligibilityResponse
     */
    const CheckPromotionEligibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckPromotionEligibilityResponse", () => [{
      no: 1,
      name: "can_activate",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "activation_status",
      kind: "message",
      T: ActivationStatus,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ActivationStatus
     */
    const ActivationStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ActivationStatus", () => [{
      no: 1,
      name: "is_activated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "activated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ActivatePromotionRequest
     */
    const ActivatePromotionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ActivatePromotionRequest", () => [{
      no: 1,
      name: "promo_type_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ActivatePromotionResponse
     */
    const ActivatePromotionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ActivatePromotionResponse", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ActivatePromotionResponse_ActivationType)
    }, {
      no: 2,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.ActivatePromotionResponse.ActivationType
     */
    const ActivatePromotionResponse_ActivationType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ActivatePromotionResponse.ActivationType", [{
      no: 0,
      name: "ACTIVATION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ACTIVATION_TYPE_CHECKOUT",
      localName: "CHECKOUT"
    }, {
      no: 2,
      name: "ACTIVATION_TYPE_SUBSCRIPTION",
      localName: "SUBSCRIPTION"
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerPortalUrlRequest
     */
    const GetTeamCustomerPortalUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerPortalUrlResponse
     */
    const GetTeamCustomerPortalUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlResponse", () => [{
      no: 1,
      name: "portal_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelPendingTeamSubscriptionNowRequest
     */
    const CancelPendingTeamSubscriptionNowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CancelPendingTeamSubscriptionNowResponse
     */
    const CancelPendingTeamSubscriptionNowResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowResponse", []);

    /**
     * @generated from message aiserver.v1.CreatePendingTeamProCheckoutRequest
     */
    const CreatePendingTeamProCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CreatePendingTeamProCheckoutResponse
     */
    const CreatePendingTeamProCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PrepaidAutoTopUpRule
     */
    const PrepaidAutoTopUpRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepaidAutoTopUpRule", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "threshold_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "top_up_amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "monthly_cap_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * One top-up (ledger row) with its Stripe invoice, for the activity list.
     *
     * @generated from message aiserver.v1.PrepaidTopUpEntry
     */
    const PrepaidTopUpEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepaidTopUpEntry", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "failure_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "succeeded_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "invoice_pdf_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPrepaidBillingRequest
     */
    const GetTeamPrepaidBillingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrepaidBillingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "skip_balance_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPrepaidBillingResponse
     */
    const GetTeamPrepaidBillingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrepaidBillingResponse", () => [{
      no: 1,
      name: "billing_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrepaidBillingMode)
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "available_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "funded_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "spent_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "auto_top_up",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }, {
      no: 7,
      name: "top_ups",
      kind: "message",
      T: PrepaidTopUpEntry,
      repeated: true
    }, {
      no: 8,
      name: "has_payment_method",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "pending_top_ups",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "auto_top_up_charged_this_month_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "spent_this_month_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamPrepaidAutoTopUpRequest
     */
    const SetTeamPrepaidAutoTopUpRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "rule",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamPrepaidAutoTopUpResponse
     */
    const SetTeamPrepaidAutoTopUpResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }]);

    /**
     * Manual top-up: charged to the stored card when there is one, otherwise a
     * Stripe invoice is sent and its hosted page returned for the admin to pay.
     *
     * @generated from message aiserver.v1.CreatePrepaidTopUpRequest
     */
    const CreatePrepaidTopUpRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePrepaidTopUpRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "payment_method_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreatePrepaidTopUpResponse
     */
    const CreatePrepaidTopUpResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreatePrepaidTopUpResponse", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "failure_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserPrepaidBillingRequest
     */
    const GetUserPrepaidBillingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPrepaidBillingRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "skip_balance_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserPrepaidBillingResponse
     */
    const GetUserPrepaidBillingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserPrepaidBillingResponse", () => [{
      no: 1,
      name: "billing_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrepaidBillingMode)
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "available_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "funded_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "spent_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "auto_top_up",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }, {
      no: 7,
      name: "top_ups",
      kind: "message",
      T: PrepaidTopUpEntry,
      repeated: true
    }, {
      no: 8,
      name: "has_payment_method",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "pending_top_ups",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "auto_top_up_charged_this_month_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "spent_this_month_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetUserPrepaidAutoTopUpRequest
     */
    const SetUserPrepaidAutoTopUpRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpRequest", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetUserPrepaidAutoTopUpResponse
     */
    const SetUserPrepaidAutoTopUpResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateUserPrepaidTopUpRequest
     */
    const CreateUserPrepaidTopUpRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpRequest", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "payment_method_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateUserPrepaidTopUpResponse
     */
    const CreateUserPrepaidTopUpResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpResponse", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "failure_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCommerceBearerTokenRequest
     */
    const GetXaiCommerceBearerTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenRequest", () => [{
      no: 1,
      name: "purpose",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCommerceBearerPurpose)
    }]);

    /**
     * @generated from message aiserver.v1.XaiCommerceBearerCredential
     */
    const XaiCommerceBearerCredential = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCommerceBearerCredential", () => [{
      no: 1,
      name: "token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "edge_base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "token_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCommerceBearerTokenSource)
    }, {
      no: 4,
      name: "expires_in_seconds",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "asset_server_base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "country",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCommerceBearerRefusal
     */
    const XaiCommerceBearerRefusal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCommerceBearerRefusal", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCommerceBearerRefusalReason)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCommerceBearerTokenResponse
     */
    const GetXaiCommerceBearerTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenResponse", () => [{
      no: 1,
      name: "credential",
      kind: "message",
      T: XaiCommerceBearerCredential,
      oneof: "result"
    }, {
      no: 2,
      name: "refusal",
      kind: "message",
      T: XaiCommerceBearerRefusal,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.SetSlackAuthRequest
     */
    const SetSlackAuthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetSlackAuthRequest", () => [{
      no: 1,
      name: "slack_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "slack_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "nonce",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "setup_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "cursor_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetSlackAuthResponse
     */
    const SetSlackAuthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetSlackAuthResponse", []);

    /**
     * @generated from message aiserver.v1.GetSlackTeamSettingsRequest
     */
    const GetSlackTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SlackChannelRepoMapping
     */
    const SlackChannelRepoMapping = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlackChannelRepoMapping", () => [{
      no: 1,
      name: "slack_channel",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSlackTeamSettingsResponse
     */
    const GetSlackTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackTeamSettingsResponse", () => [{
      no: 1,
      name: "default_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "default_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "share_summary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "share_summary_in_external_channel",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "channel_repo_mappings",
      kind: "message",
      T: SlackChannelRepoMapping,
      repeated: true
    }, {
      no: 7,
      name: "auto_draft_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "default_model_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentModelSelection,
      opt: true
    }, {
      no: 12,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSlackTeamSettingsRequest
     */
    const UpdateSlackTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "default_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "default_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "share_summary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "share_summary_in_external_channel",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "channel_repo_mappings",
      kind: "message",
      T: SlackChannelRepoMapping,
      repeated: true
    }, {
      no: 8,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "default_model_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentModelSelection,
      opt: true
    }, {
      no: 12,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSlackTeamSettingsResponse
     */
    const UpdateSlackTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetSlackSettingsRequest
     */
    const GetSlackSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.GetSlackSettingsResponse
     */
    const GetSlackSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackSettingsResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);