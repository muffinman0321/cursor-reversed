const UpdateTeamDefaultMemberBillingTierResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDefaultMemberBillingTierResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandOnboardingCompletedRequest
     */
    const UpdateTeamSandOnboardingCompletedRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandOnboardingCompletedRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "completed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandOnboardingCompletionSource)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandOnboardingCompletedResponse
     */
    const UpdateTeamSandOnboardingCompletedResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandOnboardingCompletedResponse", []);

    /**
     * Checks or unchecks one manually-tracked Setup Checklist item on the Grok
     * Bot settings page. Team-level and idempotent; unknown item ids are
     * rejected, as are auto-derived items (which are never stored).
     *
     * @generated from message aiserver.v1.UpdateTeamSandSetupChecklistItemRequest
     */
    const UpdateTeamSandSetupChecklistItemRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandSetupChecklistItemRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "item_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandSetupChecklistItemState)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandSetupChecklistItemResponse
     */
    const UpdateTeamSandSetupChecklistItemResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandSetupChecklistItemResponse", []);

    /**
     * Records that an admin reached the Sand admin onboarding wizard, which spends
     * the team's one automatic redirect into it. A latch with no clearing form:
     * UpdateTeamSandOnboardingCompleted with completed=false resets the team.
     *
     * @generated from message aiserver.v1.MarkTeamSandOnboardingSeenRequest
     */
    const MarkTeamSandOnboardingSeenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkTeamSandOnboardingSeenRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.MarkTeamSandOnboardingSeenResponse
     */
    const MarkTeamSandOnboardingSeenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkTeamSandOnboardingSeenResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamGrokBotEligibleUserIdsRequest
     */
    const GetTeamGrokBotEligibleUserIdsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGrokBotEligibleUserIdsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGrokBotEligibleUserIdsResponse
     */
    const GetTeamGrokBotEligibleUserIdsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGrokBotEligibleUserIdsResponse", () => [{
      no: 1,
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * Sends the existing members selected during Sand onboarding an invitation to
     * start using Sand. This does not create users or team memberships.
     *
     * @generated from message aiserver.v1.SendTeamSandOnboardingInvitesRequest
     */
    const SendTeamSandOnboardingInvitesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SendTeamSandOnboardingInvitesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 3,
      name: "group_public_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "directory_group_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SendTeamSandOnboardingInvitesResponse
     */
    const SendTeamSandOnboardingInvitesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SendTeamSandOnboardingInvitesResponse", () => [{
      no: 1,
      name: "sent_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamFreeTrialCodeRequest
     */
    const CreateTeamFreeTrialCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamFreeTrialCodeRequest", () => [{
      no: 1,
      name: "trial_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TrialType),
      opt: true
    }, {
      no: 2,
      name: "code_purpose",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FreeTrialCodePurpose),
      opt: true
    }, {
      no: 3,
      name: "mint_actor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamFreeTrialCodeResponse
     */
    const CreateTeamFreeTrialCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamFreeTrialCodeResponse", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetTrialSpendLimitOverrideInternalRequest
     */
    const SetTrialSpendLimitOverrideInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTrialSpendLimitOverrideInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "override_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "clear",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "changed_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetTrialSpendLimitOverrideInternalResponse
     */
    const SetTrialSpendLimitOverrideInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTrialSpendLimitOverrideInternalResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "override_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "effective_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTrialSpendLimitInternalRequest
     */
    const GetTrialSpendLimitInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTrialSpendLimitInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTrialSpendLimitInternalResponse
     */
    const GetTrialSpendLimitInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTrialSpendLimitInternalResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "is_token_based_contract_trial",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "override_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "default_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "effective_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "membership_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "membership_expiration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationEnterpriseTrialExtendContextInternalRequest
     */
    const GetOrganizationEnterpriseTrialExtendContextInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationEnterpriseTrialExtendContextInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationEnterpriseTrialTeam
     */
    const OrganizationEnterpriseTrialTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationEnterpriseTrialTeam", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "membership_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "membership_expiration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "subscription_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "customer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationEnterpriseTrialExtendContextInternalResponse
     */
    const GetOrganizationEnterpriseTrialExtendContextInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationEnterpriseTrialExtendContextInternalResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "organization_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "organization_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "enterprise_trial_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "teams",
      kind: "message",
      T: OrganizationEnterpriseTrialTeam,
      repeated: true
    }, {
      no: 6,
      name: "convert_self_serve_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ApplyOrganizationEnterpriseTrialEndInternalRequest
     */
    const ApplyOrganizationEnterpriseTrialEndInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyOrganizationEnterpriseTrialEndInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "enterprise_trial_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "changed_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "denorm_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 5,
      name: "convert_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 6,
      name: "convert_membership_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationEnterpriseTrialTeamApplyResult
     */
    const OrganizationEnterpriseTrialTeamApplyResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationEnterpriseTrialTeamApplyResult", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "membership_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "outcome",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "previous_expiration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "membership_expiration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ApplyOrganizationEnterpriseTrialEndInternalResponse
     */
    const ApplyOrganizationEnterpriseTrialEndInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApplyOrganizationEnterpriseTrialEndInternalResponse", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "enterprise_trial_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "teams",
      kind: "message",
      T: OrganizationEnterpriseTrialTeamApplyResult,
      repeated: true
    }]);

    /**
     * The user comes from the bearer assertion's `sub`.
     *
     * @generated from message aiserver.v1.GetXaiUserUsageSnapshotRequest
     */
    const GetXaiUserUsageSnapshotRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiUserUsageSnapshotRequest", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.XaiUsageProductShare
     */
    const XaiUsageProductShare = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiUsageProductShare", () => [{
      no: 1,
      name: "product",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "usage_percent",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * Included usage is pooled weekly. NOT_FOUND when Cursor has no account for
     * the subject.
     *
     * @generated from message aiserver.v1.GetXaiUserUsageSnapshotResponse
     */
    const GetXaiUserUsageSnapshotResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiUserUsageSnapshotResponse", () => [{
      no: 1,
      name: "current_period_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "current_period_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "usage_percent",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 4,
      name: "product_usage",
      kind: "message",
      T: XaiUsageProductShare,
      repeated: true
    }, {
      no: 5,
      name: "prepaid_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "prepaid_balance_withheld",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TeamOffboardingConfigInternal
     */
    const TeamOffboardingConfigInternal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamOffboardingConfigInternal", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "add_delay_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "hide_all_nudges",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "hide_non_admin_nudges",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamOffboardingConfigInternalRequest
     */
    const GetTeamOffboardingConfigInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamOffboardingConfigInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamOffboardingConfigInternalResponse
     */
    const GetTeamOffboardingConfigInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamOffboardingConfigInternalResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamOffboardingConfigInternal
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamOffboardingConfigInternalRequest
     */
    const UpdateTeamOffboardingConfigInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamOffboardingConfigInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "add_delay_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "hide_all_nudges",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "hide_non_admin_nudges",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "changed_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamOffboardingConfigInternalResponse
     */
    const UpdateTeamOffboardingConfigInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamOffboardingConfigInternalResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamOffboardingConfigInternal
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamCreditGrantInternalRequest
     */
    const CreateTeamCreditGrantInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamCreditGrantInternalRequest", () => [{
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
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "starts_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "allowed_model_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "subscription_product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "applicable_products",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "show_in_client",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "created_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "entitlements",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "ownership",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CreditGrantOwnership)
    }]);

    /**
     * One manual team credit grant, as stored in the credit_grant table.
     *
     * @generated from message aiserver.v1.TeamCreditGrantInternal
     */
    const TeamCreditGrantInternal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCreditGrantInternal", () => [{
      no: 1,
      name: "grant_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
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
    }, {
      no: 5,
      name: "starts_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "allowed_model_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "subscription_product_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "applicable_products",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "show_in_client",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "priority",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 13,
      name: "source_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "entitlements",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamCreditGrantInternalResponse
     */
    const CreateTeamCreditGrantInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamCreditGrantInternalResponse", () => [{
      no: 1,
      name: "grant",
      kind: "message",
      T: TeamCreditGrantInternal
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamCreditGrantsInternalRequest
     */
    const ListTeamCreditGrantsInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamCreditGrantsInternalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "include_expired",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamCreditGrantsInternalResponse
     */
    const ListTeamCreditGrantsInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamCreditGrantsInternalResponse", () => [{
      no: 1,
      name: "grants",
      kind: "message",
      T: TeamCreditGrantInternal,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamsTrialV2ReferralCodeRequest
     */
    const CreateTeamsTrialV2ReferralCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamsTrialV2ReferralCodeRequest", []);

    /**
     * @generated from message aiserver.v1.CreateTeamsTrialV2ReferralCodeResponse
     */
    const CreateTeamsTrialV2ReferralCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamsTrialV2ReferralCodeResponse", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamAnalyticsRequest
     */
    const GetTeamAnalyticsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAnalyticsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "end_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamAnalyticsResponse
     */
    const GetTeamAnalyticsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAnalyticsResponse", () => [{
      no: 1,
      name: "daily_metrics",
      kind: "message",
      T: DailyMetrics,
      repeated: true
    }, {
      no: 2,
      name: "period",
      kind: "message",
      T: AnalyticsPeriod
    }, {
      no: 3,
      name: "active_users",
      kind: "message",
      T: ActiveUsers
    }]);

    /**
     * @generated from message aiserver.v1.GetUserAnalyticsRequest
     */
    const GetUserAnalyticsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserAnalyticsRequest", () => [{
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
      name: "start_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "end_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserAnalyticsResponse
     */
    const GetUserAnalyticsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserAnalyticsResponse", () => [{
      no: 1,
      name: "daily_metrics",
      kind: "message",
      T: DailyMetrics,
      repeated: true
    }, {
      no: 2,
      name: "period",
      kind: "message",
      T: AnalyticsPeriod
    }, {
      no: 3,
      name: "apply_lines_rank",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "tabs_accepted_rank",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "total_team_members",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "total_apply_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "team_average_apply_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "total_tabs_accepted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "team_average_tabs_accepted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "total_members_in_team",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamRawDataRequest
     */
    const GetTeamRawDataRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRawDataRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "end_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamRawDataResponse
     */
    const GetTeamRawDataResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRawDataResponse", () => [{
      no: 1,
      name: "data",
      kind: "message",
      T: RawUserData,
      repeated: true
    }, {
      no: 2,
      name: "period",
      kind: "message",
      T: AnalyticsPeriod
    }]);

    /**
     * @generated from message aiserver.v1.RawUserData
     */
    const RawUserData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RawUserData", () => [{
      no: 1,
      name: "date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "total_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "total_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "accepted_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "accepted_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "total_applies",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "total_accepts",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "total_rejects",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "total_tabs_shown",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "total_tabs_accepted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "composer_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 14,
      name: "chat_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 15,
      name: "agent_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 16,
      name: "cmdk_usages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 17,
      name: "subscription_included_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 18,
      name: "api_key_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 19,
      name: "usage_based_reqs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 20,
      name: "bugbot_usages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 21,
      name: "most_used_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 22,
      name: "apply_most_used_extension",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 23,
      name: "tab_most_used_extension",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 24,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ActiveUsers
     */
    const ActiveUsers = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ActiveUsers", () => [{
      no: 1,
      name: "current",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "previous",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "percent_change",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AnalyticsPeriod
     */
    const AnalyticsPeriod = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AnalyticsPeriod", () => [{
      no: 1,
      name: "start_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "end_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);