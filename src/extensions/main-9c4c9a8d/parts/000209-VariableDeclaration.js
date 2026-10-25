const CompleteCollapseSourceProofResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteCollapseSourceProofResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseSourceProofOutcome)
    }]);

    /**
     * @generated from message aiserver.v1.ProvisionUnifyGrokAccountRequest
     */
    const ProvisionUnifyGrokAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountRequest", []);

    /**
     * @generated from message aiserver.v1.ProvisionUnifyGrokAccountResponse
     */
    const ProvisionUnifyGrokAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: UnificationIntent
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProvisionUnifyGrokAccountOutcome)
    }]);

    /**
     * @generated from message aiserver.v1.GetUnifyCtaRequest
     */
    const GetUnifyCtaRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnifyCtaRequest", []);

    /**
     * @generated from message aiserver.v1.GetUnifyCtaResponse
     */
    const GetUnifyCtaResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnifyCtaResponse", () => [{
      no: 1,
      name: "show",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "audience",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnifyCtaAudience)
    }, {
      no: 3,
      name: "href",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FinalizeIndividualUnificationRequest
     */
    const FinalizeIndividualUnificationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinalizeIndividualUnificationRequest", () => [{
      no: 1,
      name: "checkout_outcome",
      kind: "message",
      T: IndividualUnificationCheckoutOutcome,
      opt: true
    }, {
      no: 2,
      name: "continue_with_free",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "carry_over_held_plan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.IndividualUnificationCheckoutOutcome
     */
    const IndividualUnificationCheckoutOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IndividualUnificationCheckoutOutcome", () => [{
      no: 1,
      name: "purchase_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "subscription_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FinalizeIndividualUnificationResponse
     */
    const FinalizeIndividualUnificationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinalizeIndividualUnificationResponse", () => [{
      no: 1,
      name: "merge_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationMergeStatus)
    }, {
      no: 2,
      name: "merged_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 3,
      name: "email_update_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationEmailUpdateStatus)
    }, {
      no: 4,
      name: "legacy_billing_settlement",
      kind: "message",
      T: LegacyBillingSettlement,
      opt: true
    }, {
      no: 5,
      name: "x_account_refusal",
      kind: "message",
      T: UnificationIntentXAccountRefusal,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrCreateXaiUnificationIntentRequest
     */
    const GetOrCreateXaiUnificationIntentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentRequest", () => [{
      no: 1,
      name: "surface",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrCreateXaiUnificationIntentResponse
     */
    const GetOrCreateXaiUnificationIntentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: UnificationIntent
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiUnificationIntentRequest
     */
    const GetXaiUnificationIntentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiUnificationIntentRequest", []);

    /**
     * Live-join summary for the asserted xAI user's Cursor side.
     *
     * @generated from message aiserver.v1.XaiUnificationLinkedCursorAccount
     */
    const XaiUnificationLinkedCursorAccount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiUnificationLinkedCursorAccount", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiUnificationIntentResponse
     */
    const GetXaiUnificationIntentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }, {
      no: 2,
      name: "merge_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationMergeStatus)
    }, {
      no: 3,
      name: "merged_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 4,
      name: "linked_cursor_account",
      kind: "message",
      T: XaiUnificationLinkedCursorAccount,
      opt: true
    }, {
      no: 5,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SelectXaiUnificationCursorAccountRequest
     */
    const SelectXaiUnificationCursorAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountRequest", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "surface",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SelectXaiUnificationCursorAccountResponse
     */
    const SelectXaiUnificationCursorAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SelectXaiUnificationCursorAccountOutcome)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }, {
      no: 3,
      name: "block_reasons",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CollapseCandidateBlockReason),
      repeated: true
    }, {
      no: 4,
      name: "outstanding_invoice_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeselectXaiUnificationCursorAccountRequest
     */
    const DeselectXaiUnificationCursorAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountRequest", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeselectXaiUnificationCursorAccountResponse
     */
    const DeselectXaiUnificationCursorAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(DeselectXaiUnificationCursorAccountOutcome)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: UnificationIntent,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiUnificationCollapseCandidatesRequest
     */
    const ListXaiUnificationCollapseCandidatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiUnificationCollapseCandidatesRequest", []);

    /**
     * @generated from message aiserver.v1.StartXaiUnificationCursorAccountProofRequest
     */
    const StartXaiUnificationCursorAccountProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "login_hint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiUnificationCursorAccountProofResponse
     */
    const StartXaiUnificationCursorAccountProofResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteXaiUnificationCursorAccountProofRequest
     */
    const CompleteXaiUnificationCursorAccountProofRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "oauth_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteXaiUnificationCursorAccountProofResponse
     */
    const CompleteXaiUnificationCursorAccountProofResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiUnificationCursorAccountProofOutcome)
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "continuation_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AdvanceXaiUnificationIntentRequest
     */
    const AdvanceXaiUnificationIntentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentRequest", () => [{
      no: 1,
      name: "checkout_outcome",
      kind: "message",
      T: IndividualUnificationCheckoutOutcome,
      opt: true
    }, {
      no: 2,
      name: "continue_with_free",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "existing_subscription_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "surface",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AdvanceXaiUnificationIntentResponse
     */
    const AdvanceXaiUnificationIntentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: UnificationIntent
    }, {
      no: 2,
      name: "merge_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(IndividualUnificationMergeStatus)
    }, {
      no: 3,
      name: "merged_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiCursorAccountLinkRequest
     */
    const StartXaiCursorAccountLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "login_hint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "replace_linked_shadow",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiCursorAccountLinkResponse
     */
    const StartXaiCursorAccountLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "replaced_shadow_created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteXaiCursorAccountLinkRequest
     */
    const CompleteXaiCursorAccountLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "oauth_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "consent_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteXaiCursorAccountLinkResponse
     */
    const CompleteXaiCursorAccountLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorAccountLinkOutcome)
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "continuation_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "cursor_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "consent_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "xai_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PeekXaiCursorAccountLinkContinuationRequest
     */
    const PeekXaiCursorAccountLinkContinuationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationRequest", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PeekXaiCursorAccountLinkContinuationResponse
     */
    const PeekXaiCursorAccountLinkContinuationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationResponse", () => [{
      no: 1,
      name: "cursor_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "replaced_shadow_created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAgenticOnboardingConfigRequest
     */
    const GetAgenticOnboardingConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigRequest", []);

    /**
     * @generated from message aiserver.v1.GetAgenticOnboardingConfigResponse
     */
    const GetAgenticOnboardingConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigResponse", () => [{
      no: 1,
      name: "agentic_onboarding_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetUserOrganizationsRequest
     */
    const GetUserOrganizationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserOrganizationsRequest", []);

    /**
     * Resolves a team's linked organization from the *team*, for any caller who is
     * an active member of that organization — including one who is not a member of
     * the team itself. `GetUserOrganizations` cannot answer this: it starts from
     * the caller's own memberships and filters each organization's `teams` down to
     * the teams the caller belongs to, unless the caller is an org admin.
     *
     * @generated from message aiserver.v1.GetTeamLinkedOrganizationRequest
     */
    const GetTeamLinkedOrganizationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamLinkedOrganizationResponse
     */
    const GetTeamLinkedOrganizationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse", () => [{
      no: 1,
      name: "organization",
      kind: "message",
      T: GetTeamLinkedOrganizationResponse_Organization,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamLinkedOrganizationResponse.Organization
     */
    const GetTeamLinkedOrganizationResponse_Organization = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse.Organization", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "organization_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "organization_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetTeamLinkedOrganizationResponse_Organization"
    });

    /**
     * @generated from message aiserver.v1.SetUserDefaultTeamRequest
     */
    const SetUserDefaultTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserDefaultTeamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SetUserDefaultTeamResponse
     */
    const SetUserDefaultTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUserDefaultTeamResponse", []);

    /**
     * @generated from message aiserver.v1.GetUserOrganizationsResponse
     */
    const GetUserOrganizationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse", () => [{
      no: 1,
      name: "organizations",
      kind: "message",
      T: GetUserOrganizationsResponse_Organization,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUserOrganizationsResponse.Team
     */
    const GetUserOrganizationsResponse_Team = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Team", () => [{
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
      name: "team_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "team_organization_membership_created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "viewer_team_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole),
      opt: true
    }, {
      no: 6,
      name: "team_deleted_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }], {
      localName: "GetUserOrganizationsResponse_Team"
    });

    /**
     * @generated from message aiserver.v1.GetUserOrganizationsResponse.Organization
     */
    const GetUserOrganizationsResponse_Organization = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Organization", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "organization_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "organization_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserOrganizationRole)
    }, {
      no: 5,
      name: "teams",
      kind: "message",
      T: GetUserOrganizationsResponse_Team,
      repeated: true
    }, {
      no: 6,
      name: "default_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "effective_max_teams",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "granted_permissions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "can_create_organization_teams",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "root_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "xai_team_linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "GetUserOrganizationsResponse_Organization"
    });

    /**
     * @generated from message aiserver.v1.OrganizationMemberTeam
     */
    const OrganizationMemberTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMemberTeam", () => [{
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
      name: "team_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "team_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationMember
     */
    const OrganizationMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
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
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserOrganizationRole)
    }, {
      no: 7,
      name: "teams",
      kind: "message",
      T: OrganizationMemberTeam,
      repeated: true
    }, {
      no: 8,
      name: "member_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMembersRequest
     */
    const GetOrganizationMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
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
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "sort_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "sort_direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "role_filter",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserOrganizationRole),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMembersResponse
     */
    const GetOrganizationMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: OrganizationMember,
      repeated: true
    }, {
      no: 2,
      name: "total_members",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationMemberGroup
     */
    const OrganizationMemberGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMemberGroup", () => [{
      no: 1,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "joined_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "is_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMemberRequest
     */
    const GetOrganizationMemberRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMemberRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "member_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMemberResponse
     */
    const GetOrganizationMemberResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: OrganizationMember
    }, {
      no: 2,
      name: "groups",
      kind: "message",
      T: OrganizationMemberGroup,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProviderUsedByTeam
     */
    const OrganizationIdentityProviderUsedByTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderUsedByTeam", () => [{
      no: 1,
      name: "team_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProviderSsoSettings
     */
    const OrganizationIdentityProviderSsoSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderSsoSettings", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "manage_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProviderDomains
     */
    const OrganizationIdentityProviderDomains = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomains", () => [{
      no: 1,
      name: "verified",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "pending",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "verify_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProviderScimSettings
     */
    const OrganizationIdentityProviderScimSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderScimSettings", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "manage_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProviderDomainJoinSettings
     */
    const OrganizationIdentityProviderDomainJoinSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomainJoinSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "allowed_domains",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationIdentityProvider
     */
    const OrganizationIdentityProvider = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationIdentityProvider", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "used_by_teams",
      kind: "message",
      T: OrganizationIdentityProviderUsedByTeam,
      repeated: true
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "sso",
      kind: "message",
      T: OrganizationIdentityProviderSsoSettings
    }, {
      no: 7,
      name: "domains",
      kind: "message",
      T: OrganizationIdentityProviderDomains
    }, {
      no: 8,
      name: "scim",
      kind: "message",
      T: OrganizationIdentityProviderScimSettings
    }, {
      no: 9,
      name: "domain_join",
      kind: "message",
      T: OrganizationIdentityProviderDomainJoinSettings
    }]);