const GetTeamSpendResponse_TeamMemberSpend = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSpendResponse.TeamMemberSpend", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "fast_premium_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 7,
      name: "hard_limit_override_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "included_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "overall_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "monthly_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "removed_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 12,
      name: "effective_per_user_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier),
      opt: true
    }, {
      no: 15,
      name: "auto_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 16,
      name: "api_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 17,
      name: "total_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 18,
      name: "usage_promo_expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 19,
      name: "first_party_models_additional_budget_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 20,
      name: "first_party_models_additional_budget_unlimited",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "merged_seat_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier),
      opt: true
    }, {
      no: 22,
      name: "included_percent_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }], {
      localName: "GetTeamSpendResponse_TeamMemberSpend"
    });

    /**
     * @generated from message aiserver.v1.GetTeamSeatUpgradeRecommendationsRequest
     */
    const GetTeamSeatUpgradeRecommendationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSeatUpgradeRecommendationsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SeatUpgradeRecommendation
     */
    const SeatUpgradeRecommendation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SeatUpgradeRecommendation", () => [{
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
    }, {
      no: 5,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 6,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier)
    }, {
      no: 7,
      name: "previous_cycle_savings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "current_cycle_pacing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "pool_driver",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SeatUpgradePoolDriver)
    }, {
      no: 10,
      name: "previous_cycle_savings_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "projected_current_cycle_savings_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSeatUpgradeRecommendationsResponse
     */
    const GetTeamSeatUpgradeRecommendationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSeatUpgradeRecommendationsResponse", () => [{
      no: 1,
      name: "recommendations",
      kind: "message",
      T: SeatUpgradeRecommendation,
      repeated: true
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "total_monthly_savings_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetPendingSeatTierUpgradeRequestsRequest
     */
    const GetPendingSeatTierUpgradeRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPendingSeatTierUpgradeRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.PendingSeatTierUpgradeRequest
     */
    const PendingSeatTierUpgradeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingSeatTierUpgradeRequest", () => [{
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
    }, {
      no: 5,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 6,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier)
    }, {
      no: 7,
      name: "requested_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPendingSeatTierUpgradeRequestsResponse
     */
    const GetPendingSeatTierUpgradeRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPendingSeatTierUpgradeRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: PendingSeatTierUpgradeRequest,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSeatCapacityRequest
     */
    const GetTeamSeatCapacityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSeatCapacityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSeatCapacityResponse
     */
    const GetTeamSeatCapacityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSeatCapacityResponse", () => [{
      no: 1,
      name: "purchased_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "in_use_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "available_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "pending_release_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.StartMergedTeamSeatChangeRequest
     */
    const StartMergedTeamSeatChangeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartMergedTeamSeatChangeRequest", () => [{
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
      name: "target_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier)
    }]);

    /**
     * @generated from message aiserver.v1.MergedTeamSeatChangeRefusal
     */
    const MergedTeamSeatChangeRefusal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergedTeamSeatChangeRefusal", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatChangeRefusalReason)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartMergedTeamSeatChangeResponse
     */
    const StartMergedTeamSeatChangeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartMergedTeamSeatChangeResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "result"
    }, {
      no: 2,
      name: "refusal",
      kind: "message",
      T: MergedTeamSeatChangeRefusal,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.ChangeMergedTeamSeatRequest
     */
    const ChangeMergedTeamSeatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeMergedTeamSeatRequest", () => [{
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
      name: "target_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier)
    }, {
      no: 4,
      name: "idempotency_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "direct",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * What xAI answered for a direct seat change.
     *
     * @generated from message aiserver.v1.MergedTeamSeatChangeAnswer
     */
    const MergedTeamSeatChangeAnswer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergedTeamSeatChangeAnswer", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatChangeOutcome)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "effective_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "manage_on_grok_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "payment_challenge",
      kind: "message",
      T: XaiPaymentChallenge
    }]);

    /**
     * @generated from message aiserver.v1.ChangeMergedTeamSeatResponse
     */
    const ChangeMergedTeamSeatResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeMergedTeamSeatResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "result"
    }, {
      no: 2,
      name: "refusal",
      kind: "message",
      T: MergedTeamSeatChangeRefusal,
      oneof: "result"
    }, {
      no: 3,
      name: "answer",
      kind: "message",
      T: MergedTeamSeatChangeAnswer,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.GetMergedTeamSeatChangesRequest
     */
    const GetMergedTeamSeatChangesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMergedTeamSeatChangesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A member's downgrade scheduled for the end of the billing period.
     *
     * @generated from message aiserver.v1.MergedTeamPendingSeatChange
     */
    const MergedTeamPendingSeatChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergedTeamPendingSeatChange", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pending_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier)
    }, {
      no: 3,
      name: "effective_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMergedTeamSeatChangesResponse
     */
    const GetMergedTeamSeatChangesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMergedTeamSeatChangesResponse", () => [{
      no: 1,
      name: "direct_change_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "pending_changes_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "pending_changes",
      kind: "message",
      T: MergedTeamPendingSeatChange,
      repeated: true
    }, {
      no: 4,
      name: "seat_availability_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "available_paid_seat_tiers",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier),
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiTeamPlanManagementRequest
     */
    const GetXaiTeamPlanManagementRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiTeamPlanManagementRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * One seat tier on the team's plan.
     *
     * @generated from message aiserver.v1.XaiTeamPlanSeatLine
     */
    const XaiTeamPlanSeatLine = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiTeamPlanSeatLine", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "scheduled_quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "reducible_quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier)
    }]);

    /**
     * A seat tier AddSeat can buy more of.
     *
     * @generated from message aiserver.v1.XaiTeamPlanSeatOffer
     */
    const XaiTeamPlanSeatOffer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiTeamPlanSeatOffer", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier)
    }, {
      no: 3,
      name: "unit_price_micros",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "currency_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiTeamPlanManagementResponse
     */
    const GetXaiTeamPlanManagementResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiTeamPlanManagementResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "cancelling",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "seat_lines",
      kind: "message",
      T: XaiTeamPlanSeatLine,
      repeated: true
    }, {
      no: 4,
      name: "unassigned_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "manage_on_grok_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "manage_on_grok_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "reducible_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "seats_after_pending_change",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "pending_change_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "add_seat_offered",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "pending_payment_check",
      kind: "message",
      T: XaiSeatPaymentCheck
    }, {
      no: 12,
      name: "seat_offers",
      kind: "message",
      T: XaiTeamPlanSeatOffer,
      repeated: true
    }, {
      no: 13,
      name: "max_seats_per_purchase",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest
     */
    const ChangeXaiTeamPlanRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "idempotency_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "cancel",
      kind: "message",
      T: ChangeXaiTeamPlanRequest_Cancel,
      oneof: "change"
    }, {
      no: 4,
      name: "reinstate",
      kind: "message",
      T: ChangeXaiTeamPlanRequest_Reinstate,
      oneof: "change"
    }, {
      no: 5,
      name: "reduce_seats",
      kind: "message",
      T: ChangeXaiTeamPlanRequest_ReduceSeats,
      oneof: "change"
    }, {
      no: 6,
      name: "add_seat",
      kind: "message",
      T: ChangeXaiTeamPlanRequest_AddSeat,
      oneof: "change"
    }, {
      no: 7,
      name: "finish_seat_payment_check",
      kind: "message",
      T: ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck,
      oneof: "change"
    }]);

    /**
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest.Cancel
     */
    const ChangeXaiTeamPlanRequest_Cancel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest.Cancel", [], {
      localName: "ChangeXaiTeamPlanRequest_Cancel"
    });

    /**
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest.Reinstate
     */
    const ChangeXaiTeamPlanRequest_Reinstate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest.Reinstate", [], {
      localName: "ChangeXaiTeamPlanRequest_Reinstate"
    });

    /**
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest.ReduceSeats
     */
    const ChangeXaiTeamPlanRequest_ReduceSeats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest.ReduceSeats", () => [{
      no: 1,
      name: "quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ChangeXaiTeamPlanRequest_ReduceSeats"
    });

    /**
     * Buys seats charged now on the team's card. With no sku_id it buys one
     * unit of the plan's single seat line, offered when add_seat_offered is
     * set. With a sku_id it buys quantity units of that seat_offers entry.
     *
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest.AddSeat
     */
    const ChangeXaiTeamPlanRequest_AddSeat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest.AddSeat", () => [{
      no: 1,
      name: "quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ChangeXaiTeamPlanRequest_AddSeat"
    });

    /**
     * Asks the server to finish pending_payment_check by reading the charge
     * from xAI. `confirmed` is the browser's Stripe.js report and is not
     * payment authority; older clients still send it.
     *
     * @generated from message aiserver.v1.ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck
     */
    const ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck", () => [{
      no: 1,
      name: "check_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "confirmed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck"
    });

    /**
     * @generated from message aiserver.v1.ChangeXaiTeamPlanResponse
     */
    const ChangeXaiTeamPlanResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeXaiTeamPlanResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiTeamPlanChangeOutcome)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "effective_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "manage_on_grok_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "payment_challenge",
      kind: "message",
      T: XaiPaymentChallenge
    }]);

    /**
     * @generated from message aiserver.v1.GetCurrentBillingCycleRequest
     */
    const GetCurrentBillingCycleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentBillingCycleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCurrentBillingCycleResponse
     */
    const GetCurrentBillingCycleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCurrentBillingCycleResponse", () => [{
      no: 1,
      name: "start_date_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "end_date_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetMonthlyBillingCycleRequest
     */
    const GetMonthlyBillingCycleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMonthlyBillingCycleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMonthlyBillingCycleResponse
     */
    const GetMonthlyBillingCycleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMonthlyBillingCycleResponse", () => [{
      no: 1,
      name: "start_date_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "end_date_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Empty request - team ID will be extracted from auth context
     *
     * @generated from message aiserver.v1.GetBugbotSettingsRequest
     */
    const GetBugbotSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.GetBugbotSettingsResponse
     */
    const GetBugbotSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotSettingsResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotAnalyticsV2Request
     */
    const GetBugbotAnalyticsV2Request = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotAnalyticsV2Request", () => [{
      no: 1,
      name: "start_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "end_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "grouping",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotAnalyticsV2Response
     */
    const GetBugbotAnalyticsV2Response = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotAnalyticsV2Response", () => [{
      no: 1,
      name: "should_see_analytics",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "prs_reviewed_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 3,
      name: "bugs_found_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 4,
      name: "num_runs_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 5,
      name: "bugs_resolved_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 6,
      name: "pct_resolution_rate",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "unique_users_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 8,
      name: "unique_users_total",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "high_sev_resolved_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 10,
      name: "medium_sev_resolved_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 11,
      name: "low_sev_resolved_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 12,
      name: "autofix_prs_merged_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 13,
      name: "total_autofix_runs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 14,
      name: "cost_cents_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 15,
      name: "num_billed_runs_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 16,
      name: "total_bugs_found",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 17,
      name: "total_bugs_evaluated",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 18,
      name: "bugs_evaluated_series",
      kind: "message",
      T: BugbotAnalyticsDataPoint,
      repeated: true
    }, {
      no: 19,
      name: "prs_reviewed_total",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.BugBotPRData
     */
    const BugBotPRData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotPRData", () => [{
      no: 1,
      name: "start_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "end_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "grouping",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BugbotAnalyticsDataPoint
     */
    const BugbotAnalyticsDataPoint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotAnalyticsDataPoint", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugBotPRAnalyticsRequest
     */
    const GetBugBotPRAnalyticsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotPRAnalyticsRequest", () => [{
      no: 1,
      name: "github_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "start_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "end_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "min_bugs_found",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugBotPRAnalyticsResponse
     */
    const GetBugBotPRAnalyticsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotPRAnalyticsResponse", () => [{
      no: 2,
      name: "prs",
      kind: "message",
      T: BugBotPRAnalytics,
      repeated: true
    }, {
      no: 3,
      name: "user_options",
      kind: "message",
      T: PRUserOption,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PRUserOption
     */
    const PRUserOption = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRUserOption", () => [{
      no: 1,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "github_username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BugBotPRAnalytics
     */
    const BugBotPRAnalytics = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotPRAnalytics", () => [{
      no: 1,
      name: "github_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pr_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "request_time",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "total_runs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "total_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "resolved_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "unresolved_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "is_merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "github_username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "high_sev_resolved_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "medium_sev_resolved_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "low_sev_resolved_bugs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGithubInstallationsRequest
     */
    const GetGithubInstallationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGithubInstallationsRequest", () => [{
      no: 2,
      name: "include_team_owned_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);