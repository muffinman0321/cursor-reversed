const GetCursorReviewEntitlementResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorReviewEntitlementResponse", () => [{
      no: 1,
      name: "eligible_for_cursor_review",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "billing_context",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetCursorReviewEntitlementResponse_BillingContext)
    }, {
      no: 4,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetCursorReviewEntitlementResponse_Reason)
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "scope",
      kind: "message",
      T: CursorReviewEntitlementScope,
      opt: true
    }, {
      no: 8,
      name: "eligible_for_origin_review",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.GetCursorReviewEntitlementResponse.BillingContext
     */
    const GetCursorReviewEntitlementResponse_BillingContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.BillingContext", [{
      no: 0,
      name: "BILLING_CONTEXT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BILLING_CONTEXT_INDIVIDUAL",
      localName: "INDIVIDUAL"
    }, {
      no: 2,
      name: "BILLING_CONTEXT_TEAM",
      localName: "TEAM"
    }, {
      no: 3,
      name: "BILLING_CONTEXT_ENTERPRISE",
      localName: "ENTERPRISE"
    }]);

    /**
     * @generated from enum aiserver.v1.GetCursorReviewEntitlementResponse.Reason
     */
    const GetCursorReviewEntitlementResponse_Reason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.Reason", [{
      no: 0,
      name: "REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REASON_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "REASON_REQUIRES_TEAM_OR_ENTERPRISE",
      localName: "REQUIRES_TEAM_OR_ENTERPRISE"
    }, {
      no: 3,
      name: "REASON_CURSOR_REVIEW_DISABLED",
      localName: "CURSOR_REVIEW_DISABLED"
    }, {
      no: 4,
      name: "REASON_REQUIRES_PAID_PLAN",
      localName: "REQUIRES_PAID_PLAN"
    }, {
      no: 5,
      name: "REASON_CURSOR_IDENTITY_UNAVAILABLE",
      localName: "CURSOR_IDENTITY_UNAVAILABLE"
    }]);

    /**
     * @generated from message aiserver.v1.SearchOriginReviewPeopleRequest
     */
    const SearchOriginReviewPeopleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchOriginReviewPeopleRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "include_team_bots",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.OriginReviewGithubIdentity
     */
    const OriginReviewGithubIdentity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OriginReviewGithubIdentity", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "database_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Forge-neutral person reference for Origin Review section filters.
     *
     * @generated from message aiserver.v1.OriginReviewPersonRef
     */
    const OriginReviewPersonRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OriginReviewPersonRef", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "github",
      kind: "message",
      T: OriginReviewGithubIdentity,
      opt: true
    }, {
      no: 5,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchOriginReviewPeopleResponse
     */
    const SearchOriginReviewPeopleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchOriginReviewPeopleResponse", () => [{
      no: 1,
      name: "people",
      kind: "message",
      T: OriginReviewPersonRef,
      repeated: true
    }, {
      no: 2,
      name: "exact_match_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.OriginReviewPreferences
     */
    const OriginReviewPreferences = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OriginReviewPreferences", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "prefs_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "updated_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);

    /**
     * No parameters required. Uses the authenticated user context.
     *
     * @generated from message aiserver.v1.GetOriginReviewPreferencesRequest
     */
    const GetOriginReviewPreferencesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOriginReviewPreferencesRequest", []);

    /**
     * @generated from message aiserver.v1.GetOriginReviewPreferencesResponse
     */
    const GetOriginReviewPreferencesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOriginReviewPreferencesResponse", () => [{
      no: 1,
      name: "preferences",
      kind: "message",
      T: OriginReviewPreferences,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetOriginReviewPreferencesRequest
     */
    const SetOriginReviewPreferencesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOriginReviewPreferencesRequest", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "prefs_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetOriginReviewPreferencesResponse
     */
    const SetOriginReviewPreferencesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOriginReviewPreferencesResponse", () => [{
      no: 1,
      name: "preferences",
      kind: "message",
      T: OriginReviewPreferences
    }]);

    /**
     * no specific params
     *
     * @generated from message aiserver.v1.GetUsageLimitPolicyStatusRequest
     */
    const GetUsageLimitPolicyStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageLimitPolicyStatusRequest", []);

    /**
     * A model allowlist entry. Unlike a request ModelSelectionSnapshot, omitted
     * max_mode is a wildcard that permits either mode, so presence must be kept.
     *
     * @generated from message aiserver.v1.AllowedModelSelection
     */
    const AllowedModelSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AllowedModelSelection", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "parameters",
      kind: "message",
      T: AllowedModelSelection_ModelParameterValue,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AllowedModelSelection.ModelParameterValue
     */
    const AllowedModelSelection_ModelParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AllowedModelSelection.ModelParameterValue", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AllowedModelSelection_ModelParameterValue"
    });

    /**
     * Deprecated: Use GetUsageLimitStatusAndActiveGrantsResponse instead
     *
     * @generated from message aiserver.v1.GetUsageLimitPolicyStatusResponse
     */
    const GetUsageLimitPolicyStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageLimitPolicyStatusResponse", () => [{
      no: 1,
      name: "is_in_slow_pool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "error_detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "slowness_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "features",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 6,
      name: "can_configure_spend_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "limit_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "has_pending_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "allowed_model_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "allowed_model_tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 24,
      name: "allowed_model_selections",
      kind: "message",
      T: AllowedModelSelection,
      repeated: true
    }, {
      no: 11,
      name: "primary_button",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.ErrorButton,
      opt: true
    }, {
      no: 25,
      name: "credit_request_button_hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "stage",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LimitHitStage)
    }, {
      no: 13,
      name: "tray_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "tray_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "cta_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "dismissible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "reset_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 18,
      name: "reset_days_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 19,
      name: "can_adjust_on_demand",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "recommended_on_demand_limit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 21,
      name: "on_demand_min_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 22,
      name: "on_demand_max_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 23,
      name: "current_on_demand_limit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUsageLimitStatusAndActiveGrantsRequest
     */
    const GetUsageLimitStatusAndActiveGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageLimitStatusAndActiveGrantsRequest", () => [{
      no: 1,
      name: "mid_conversation_model_recommendation_context",
      kind: "message",
      T: MidConversationModelRecommendationContext,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MidConversationModelRecommendationContext
     */
    const MidConversationModelRecommendationContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MidConversationModelRecommendationContext", () => [{
      no: 1,
      name: "current_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_10__.RequestedModel
    }, {
      no: 2,
      name: "supports_third_party_usage_nudge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "model_nudges_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ActiveCreditGrant
     */
    const ActiveCreditGrant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ActiveCreditGrant", () => [{
      no: 1,
      name: "grant_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "total_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "remaining_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "allowed_model_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "allowed_model_tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "grant_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "slowness_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "campaign_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "show_in_client",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "allowed_client_types",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "allowed_model_selections",
      kind: "message",
      T: AllowedModelSelection,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUsageLimitStatusAndActiveGrantsResponse
     */
    const GetUsageLimitStatusAndActiveGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageLimitStatusAndActiveGrantsResponse", () => [{
      no: 1,
      name: "usage_limit_policy_status",
      kind: "message",
      T: GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus
    }, {
      no: 2,
      name: "active_grants",
      kind: "message",
      T: ActiveCreditGrant,
      repeated: true
    }, {
      no: 3,
      name: "third_party_usage_nudge",
      kind: "message",
      T: ThirdPartyUsageNudge,
      opt: true
    }, {
      no: 4,
      name: "model_recommendation_nudge",
      kind: "message",
      T: ModelRecommendationNudge,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus
     */
    const GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageLimitStatusAndActiveGrantsResponse.UsageLimitPolicyStatus", () => [{
      no: 1,
      name: "is_in_slow_pool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "error_detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "slowness_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "features",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 6,
      name: "can_configure_spend_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "limit_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "has_pending_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "allowed_model_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "allowed_model_tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "primary_button",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.ErrorButton,
      opt: true
    }, {
      no: 12,
      name: "stage",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LimitHitStage)
    }, {
      no: 13,
      name: "tray_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "tray_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "cta_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "dismissible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "reset_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 18,
      name: "reset_days_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 19,
      name: "can_adjust_on_demand",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "recommended_on_demand_limit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 21,
      name: "on_demand_min_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 22,
      name: "on_demand_max_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 23,
      name: "current_on_demand_limit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 24,
      name: "allowed_model_selections",
      kind: "message",
      T: AllowedModelSelection,
      repeated: true
    }, {
      no: 25,
      name: "secondary_button",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.ErrorButton,
      opt: true
    }, {
      no: 26,
      name: "credit_request_button_hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "GetUsageLimitStatusAndActiveGrantsResponse_UsageLimitPolicyStatus"
    });

    /**
     * Server-authorized silent switch for an existing foreground conversation.
     * Source is echoed for compare-and-swap safety: clients apply only if the
     * triggering composer is still on this exact parameterized model.
     *
     * @generated from message aiserver.v1.ModelRecommendationNudge
     */
    const ModelRecommendationNudge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelRecommendationNudge", () => [{
      no: 1,
      name: "nudge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "experiment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "group",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "source_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_10__.RequestedModel
    }, {
      no: 5,
      name: "target_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_10__.RequestedModel
    }]);

    /**
     * Proactive "switch to a first-party model" nudge for users with split
     * first-party/third-party usage limits, emitted by
     * `getUsageLimitStatusAndActiveGrants` under the `third_party_usage_nudge_policy_2026_07`
     * experiment (90% and 75%+90% policies only) or the
     * `third_party_on_demand_nudge_2026_08` experiment (treatment only);
     * `experiment_name` says which. Copy and target model are server-driven so they
     * can be tuned without a client release.
     *
     * @generated from message aiserver.v1.ThirdPartyUsageNudge
     */
    const ThirdPartyUsageNudge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ThirdPartyUsageNudge", () => [{
      no: 1,
      name: "experiment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "threshold",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "cycle_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "target_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "cta_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "nudge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCreditGrantsBalanceRequest
     */
    const GetCreditGrantsBalanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCreditGrantsBalanceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "include_all_products",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "include_personal_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetCreditGrantsBalanceResponse
     */
    const GetCreditGrantsBalanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCreditGrantsBalanceResponse", () => [{
      no: 1,
      name: "has_credit_grants",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "credit_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "total_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "used_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetClientVisibleCreditGrantsRequest
     */
    const GetClientVisibleCreditGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetClientVisibleCreditGrantsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "include_all_products",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "include_personal_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetClientVisibleCreditGrantsResponse
     */
    const GetClientVisibleCreditGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetClientVisibleCreditGrantsResponse", () => [{
      no: 1,
      name: "grants",
      kind: "message",
      T: ClientVisibleCreditGrant,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ClientVisibleCreditGrant
     */
    const ClientVisibleCreditGrant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientVisibleCreditGrant", () => [{
      no: 1,
      name: "remaining_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "total_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "percent_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "applicable_products",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "applies_to_all_products",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetAdvancedAnalyticsEnabledRequest
     */
    const GetAdvancedAnalyticsEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAdvancedAnalyticsEnabledRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetAdvancedAnalyticsEnabledResponse
     */
    const GetAdvancedAnalyticsEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAdvancedAnalyticsEnabledResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTokenUsageRequest
     */
    const GetTokenUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTokenUsageRequest", () => [{
      no: 1,
      name: "usage_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTokenUsageResponse
     */
    const GetTokenUsageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTokenUsageResponse", () => [{
      no: 1,
      name: "input_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "output_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * New messages for ValidateBedrockIamRole endpoint
     *
     * @generated from message aiserver.v1.ValidateBedrockIamRoleRequest
     */
    const ValidateBedrockIamRoleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateBedrockIamRoleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "bedrock_iam_role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ValidateBedrockIamRoleResponse
     */
    const ValidateBedrockIamRoleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ValidateBedrockIamRoleResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * New messages for DeleteBedrockIamRole endpoint
     *
     * @generated from message aiserver.v1.DeleteBedrockIamRoleRequest
     */
    const DeleteBedrockIamRoleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBedrockIamRoleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteBedrockIamRoleResponse
     */
    const DeleteBedrockIamRoleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBedrockIamRoleResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSpendRequest
     */
    const GetTeamSpendRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSpendRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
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
      name: "sort_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "sort_direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "directory_group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "start_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 9,
      name: "end_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 10,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamRoleCount
     */
    const TeamRoleCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamRoleCount", () => [{
      no: 1,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSpendResponse
     */
    const GetTeamSpendResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSpendResponse", () => [{
      no: 1,
      name: "team_member_spend",
      kind: "message",
      T: GetTeamSpendResponse_TeamMemberSpend,
      repeated: true
    }, {
      no: 2,
      name: "subscription_cycle_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "total_members",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "total_by_role",
      kind: "message",
      T: TeamRoleCount,
      repeated: true
    }, {
      no: 6,
      name: "next_cycle_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "pooled_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "limited_user_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "max_user_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "subscription_limited_users",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "has_any_spend_limit_overrides",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "has_any_free_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "self_serve_tiered_pricing_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "merged_seat_rail",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "unified_included_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "included_usage_resets_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 17,
      name: "on_demand_usage_unavailable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);