const AccountCollapseRunSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountCollapseRunSource", () => [{
      no: 1,
      name: "source_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "steps",
      kind: "message",
      T: AccountCollapseStep,
      repeated: true
    }, {
      no: 4,
      name: "total_steps",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "done_steps",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "progress_percent",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AccountCollapseStep
     */
    const AccountCollapseStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountCollapseStep", () => [{
      no: 1,
      name: "step_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "attempt_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.StartAccountCollapseRunRequest
     */
    const StartAccountCollapseRunRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartAccountCollapseRunRequest", () => [{
      no: 1,
      name: "target_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "source_user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StartAccountCollapseRunResponse
     */
    const StartAccountCollapseRunResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartAccountCollapseRunResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: AccountCollapseRun
    }]);

    /**
     * @generated from message aiserver.v1.GetAccountCollapseRunRequest
     */
    const GetAccountCollapseRunRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAccountCollapseRunRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetAccountCollapseRunResponse
     */
    const GetAccountCollapseRunResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAccountCollapseRunResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: AccountCollapseRun
    }]);

    /**
     * Partner start of an account collapse. The caller's identity comes from the
     * bearer assertion's `sub`, which must be linked to the target; the body only
     * selects the accounts to collapse.
     *
     * @generated from message aiserver.v1.StartCursorAccountCollapseRequest
     */
    const StartCursorAccountCollapseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCursorAccountCollapseRequest", () => [{
      no: 1,
      name: "target_cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "source_cursor_user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 3,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartCursorAccountCollapseResponse
     */
    const StartCursorAccountCollapseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCursorAccountCollapseResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: AccountCollapseRun
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorAccountCollapseByTargetRequest
     */
    const GetCursorAccountCollapseByTargetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetRequest", () => [{
      no: 1,
      name: "target_cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorAccountCollapseByTargetResponse
     */
    const GetCursorAccountCollapseByTargetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: AccountCollapseRun,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartCursorSessionAccountCollapseRequest
     */
    const StartCursorSessionAccountCollapseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseRequest", () => [{
      no: 1,
      name: "source_cursor_user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 2,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorSessionAccountCollapseRequest
     */
    const GetCursorSessionAccountCollapseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorSessionAccountCollapseRequest", []);

    /**
     * @generated from message aiserver.v1.ListCursorSessionAccountCollapseCandidatesRequest
     */
    const ListCursorSessionAccountCollapseCandidatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCursorSessionAccountCollapseCandidatesRequest", []);

    /**
     * @generated from message aiserver.v1.StartCursorSessionAccountCollapseProofRequest
     */
    const StartCursorSessionAccountCollapseProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseProofRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "candidate_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteCursorSessionAccountCollapseProofRequest
     */
    const CompleteCursorSessionAccountCollapseProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteCursorSessionAccountCollapseProofRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMeRequest
     */
    const GetMeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "source_site_hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "include_mobile_app_status",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUnificationLegacySuperGrokPlanRequest
     */
    const GetUnificationLegacySuperGrokPlanRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanRequest", []);

    /**
     * @generated from message aiserver.v1.GetUnificationLegacySuperGrokPlanResponse
     */
    const GetUnificationLegacySuperGrokPlanResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanResponse", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMeResponse
     */
    const GetMeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMeResponse", () => [{
      no: 1,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "first_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "last_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "workos_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "is_enterprise_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "email_domain_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "country",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "cursor_review_onboarding_use_cursor_github_app",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "organization_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 16,
      name: "organization_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "is_team_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "has_active_mobile_session",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "public_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "scm_only_restricted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListCollapseCandidatesRequest
     */
    const ListCollapseCandidatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCollapseCandidatesRequest", []);

    /**
     * @generated from message aiserver.v1.CollapseCandidateMembershipSummary
     */
    const CollapseCandidateMembershipSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CollapseCandidateMembershipSummary", () => [{
      no: 1,
      name: "individual_plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "active_team_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "has_enterprise_membership",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "has_sso_or_scim_membership",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "active_organization_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CollapseCandidateApiKey
     */
    const CollapseCandidateApiKey = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CollapseCandidateApiKey", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CollapseCandidate
     */
    const CollapseCandidate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CollapseCandidate", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "workos_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "membership",
      kind: "message",
      T: CollapseCandidateMembershipSummary
    }, {
      no: 7,
      name: "last_sign_in_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 8,
      name: "match_reasons",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseCandidateMatchReason),
      repeated: true
    }, {
      no: 9,
      name: "mergeability",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseCandidateMergeability)
    }, {
      no: 10,
      name: "block_reasons",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseCandidateBlockReason),
      repeated: true
    }, {
      no: 11,
      name: "suggested_target",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "suggestion_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseCandidateSuggestionReason),
      opt: true
    }, {
      no: 13,
      name: "requires_proof",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "candidate_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "xai_jit_shadow",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "api_keys",
      kind: "message",
      T: CollapseCandidateApiKey,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CollapseLinkedGrokAccount
     */
    const CollapseLinkedGrokAccount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CollapseLinkedGrokAccount", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListCollapseCandidatesResponse
     */
    const ListCollapseCandidatesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCollapseCandidatesResponse", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: CollapseCandidate,
      repeated: true
    }, {
      no: 2,
      name: "linked_grok_account",
      kind: "message",
      T: CollapseLinkedGrokAccount,
      opt: true
    }, {
      no: 3,
      name: "session_account_created_by_unification",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "grok_bot_data_transfer_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.LegacyBillingSettlement
     */
    const LegacyBillingSettlement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LegacyBillingSettlement", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LegacyBillingSettlementStatus)
    }, {
      no: 2,
      name: "hosted_invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UnificationIntent
     */
    const UnificationIntent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnificationIntent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "initiated_from",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "subject_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "intended_xai_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 7,
      name: "updated_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 8,
      name: "intended_cursor_resource_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "intended_xai_resource_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "joined_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "step",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnificationIntentStep)
    }, {
      no: 12,
      name: "collapse_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "x_hosted_flow_returned_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 14,
      name: "x_link_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnificationIntentXLinkState)
    }, {
      no: 15,
      name: "pending_x_username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "xai_selection_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnificationIntentXaiSelectionKind)
    }, {
      no: 17,
      name: "background_grok_account_selected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 18,
      name: "cursor_stripe_credit_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 19,
      name: "x_account_refusal",
      kind: "message",
      T: UnificationIntentXAccountRefusal,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUnificationIntentRequest
     */
    const GetUnificationIntentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnificationIntentRequest", []);

    /**
     * @generated from message aiserver.v1.GetStoreSubscriptionsToCancelRequest
     */
    const GetStoreSubscriptionsToCancelRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelRequest", () => [{
      no: 1,
      name: "for_duplicate_subscription_reminder",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StoreSubscriptionToCancel
     */
    const StoreSubscriptionToCancel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StoreSubscriptionToCancel", () => [{
      no: 1,
      name: "store",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StoreSubscriptionToCancel_Store)
    }, {
      no: 2,
      name: "app",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "app_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "plan_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "manage_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.StoreSubscriptionToCancel.Store
     */
    const StoreSubscriptionToCancel_Store = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StoreSubscriptionToCancel.Store", [{
      no: 0,
      name: "STORE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STORE_APPLE",
      localName: "APPLE"
    }, {
      no: 2,
      name: "STORE_GOOGLE",
      localName: "GOOGLE"
    }]);

    /**
     * @generated from message aiserver.v1.GetStoreSubscriptionsToCancelResponse
     */
    const GetStoreSubscriptionsToCancelResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelResponse", () => [{
      no: 1,
      name: "subscriptions",
      kind: "message",
      T: StoreSubscriptionToCancel,
      repeated: true
    }, {
      no: 2,
      name: "duplicate_subscription_reminder_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetUnificationIntentResponse
     */
    const GetUnificationIntentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnificationIntentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }, {
      no: 3,
      name: "merge_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationMergeStatus)
    }, {
      no: 4,
      name: "merged_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 5,
      name: "email_update_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationEmailUpdateStatus)
    }, {
      no: 6,
      name: "linked_grok_account",
      kind: "message",
      T: CollapseLinkedGrokAccount,
      opt: true
    }, {
      no: 7,
      name: "grok_reselection_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "cursor_account_linking_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "linked_grok_account_has_grok_bot_entitlement",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "has_previously_selected_grok_account",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "continue_with_free_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "legacy_billing_settlement",
      kind: "message",
      T: LegacyBillingSettlement,
      opt: true
    }, {
      no: 13,
      name: "x_first_linking_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "blocked_by_cursor_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "same_email_grok_account_linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "grok_email_account_exists",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "grok_email_can_proceed_without_suggestion",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "grok_email_linked_to_different_email",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "held_unified_plan_carry_over_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 21,
      name: "x_waits_for_grok_sign_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 23,
      name: "grok_bot_data_transfer_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetIndividualUnificationPrepaidPreviewRequest
     */
    const GetIndividualUnificationPrepaidPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewRequest", []);

    /**
     * @generated from message aiserver.v1.GetIndividualUnificationPrepaidPreviewResponse
     */
    const GetIndividualUnificationPrepaidPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "prepaid_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "grok_auto_top_up",
      kind: "message",
      T: PrepaidAutoTopUpRule,
      opt: true
    }, {
      no: 4,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "grok_monthly_cap_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpsertUnificationIntentRequest
     */
    const UpsertUnificationIntentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpsertUnificationIntentRequest", () => [{
      no: 1,
      name: "deselect_xai_account",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "clear_pending_x_account",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "acknowledge_x_account_refusal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpsertUnificationIntentResponse
     */
    const UpsertUnificationIntentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpsertUnificationIntentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifyGrokOAuthRequest
     */
    const StartUnifyGrokOAuthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifyGrokOAuthRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "app_sheet_verifier_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "app_sheet_host",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifyAppSheetHost)
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifyGrokOAuthResponse
     */
    const StartUnifyGrokOAuthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifyGrokOAuthResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyGrokOAuthRequest
     */
    const CompleteUnifyGrokOAuthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyGrokOAuthResponse
     */
    const CompleteUnifyGrokOAuthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CompleteUnifyGrokOAuthOutcome)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }, {
      no: 3,
      name: "return_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "continue_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "xai_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "shadow_replacement_block_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CompleteUnifyGrokOAuthShadowReplacementBlockReason)
    }, {
      no: 7,
      name: "conflict_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CompleteUnifyGrokOAuthConflictReason)
    }, {
      no: 8,
      name: "linked_cursor_email_masked",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifyXLoginRequest
     */
    const StartUnifyXLoginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifyXLoginRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "app_sheet_verifier_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "app_sheet_host",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifyAppSheetHost)
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifyXLoginResponse
     */
    const StartUnifyXLoginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifyXLoginResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyXLoginRequest
     */
    const CompleteUnifyXLoginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyXLoginResponse
     */
    const CompleteUnifyXLoginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: UnificationIntent
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CompleteUnifyXLoginOutcome)
    }, {
      no: 3,
      name: "authkit_authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "email_verification_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.VerifyUnifyXLoginEmailRequest
     */
    const VerifyUnifyXLoginEmailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyUnifyXLoginEmailRequest", () => [{
      no: 1,
      name: "email_verification_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartCollapseSourceProofRequest
     */
    const StartCollapseSourceProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCollapseSourceProofRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "login_hint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "candidate_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartCollapseSourceProofResponse
     */
    const StartCollapseSourceProofResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCollapseSourceProofResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteCollapseSourceProofRequest
     */
    const CompleteCollapseSourceProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteCollapseSourceProofRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);