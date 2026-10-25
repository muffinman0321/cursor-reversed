const PrepareXaiCursorTeamMergeCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cart",
      kind: "message",
      T: XaiCursorTeamCheckoutCartLine,
      repeated: true
    }, {
      no: 3,
      name: "checkout_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutRequest
     */
    const UnprepareXaiCursorTeamMergeCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutResponse
     */
    const UnprepareXaiCursorTeamMergeCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "checkout_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
    }]);

    /**
     * @generated from message aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutRequest
     */
    const FinalizeXaiCursorTeamMergeCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "checkout_outcome",
      kind: "message",
      T: IndividualUnificationCheckoutOutcome,
      opt: true
    }, {
      no: 3,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutResponse
     */
    const FinalizeXaiCursorTeamMergeCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "checkout_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "legacy_billing_settlement",
      kind: "message",
      T: LegacyBillingSettlement,
      opt: true
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.EnsureXaiCursorTeamForMergeRequest
     */
    const EnsureXaiCursorTeamForMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.EnsureXaiCursorTeamForMergeResponse
     */
    const EnsureXaiCursorTeamForMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeResponse", () => [{
      no: 3,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnsureXaiCursorTeamForMergeOutcome)
    }, {
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "intent_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewRequest
     */
    const GetXaiCursorTeamMergePrepaidPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewResponse
     */
    const GetXaiCursorTeamMergePrepaidPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewResponse", () => [{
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
      name: "grok_monthly_cap_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CancelXaiCursorTeamMergeProposalRequest
     */
    const CancelXaiCursorTeamMergeProposalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CancelXaiCursorTeamMergeProposalResponse
     */
    const CancelXaiCursorTeamMergeProposalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalResponse", []);

    /**
     * @generated from message aiserver.v1.TransferXaiCreditsRequest
     */
    const TransferXaiCreditsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TransferXaiCreditsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "transfer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TransferXaiCreditsResponse
     */
    const TransferXaiCreditsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TransferXaiCreditsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCreditTransferOutcome)
    }, {
      no: 2,
      name: "transfer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCreditTransferStatusRequest
     */
    const GetXaiCreditTransferStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCreditTransferStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "transfer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiCreditTransfersRequest
     */
    const ListXaiCreditTransfersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiCreditTransfersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCreditTransfer
     */
    const XaiCreditTransfer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCreditTransfer", () => [{
      no: 1,
      name: "transfer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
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
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCreditTransferOutcome)
    }, {
      no: 6,
      name: "requested_by_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "requested_by_user_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "requested_by_user_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiCreditTransfersResponse
     */
    const ListXaiCreditTransfersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiCreditTransfersResponse", () => [{
      no: 1,
      name: "transfers",
      kind: "message",
      T: XaiCreditTransfer,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearTeamsRequest
     */
    const GetLinearTeamsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearTeamsRequest", []);

    /**
     * @generated from message aiserver.v1.GetLinearTeamsResponse
     */
    const GetLinearTeamsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearTeamsResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: LinearTeam,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinearTeam
     */
    const LinearTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearTeam", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "projects",
      kind: "message",
      T: LinearProject,
      repeated: true
    }, {
      no: 7,
      name: "labels",
      kind: "message",
      T: LinearLabel,
      repeated: true
    }, {
      no: 8,
      name: "states",
      kind: "message",
      T: LinearWorkflowState,
      repeated: true
    }]);

    /**
     * A Linear workflow state ("status"). Statuses are defined per-team in Linear
     * and are customizable, so ids are only meaningful within their team.
     *
     * @generated from message aiserver.v1.LinearWorkflowState
     */
    const LinearWorkflowState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearWorkflowState", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "position",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.LinearProject
     */
    const LinearProject = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearProject", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinearProjectSettings
     */
    const LinearProjectSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearProjectSettings", () => [{
      no: 1,
      name: "project_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "run_option",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearRunOption)
    }, {
      no: 3,
      name: "conditions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinearTeamSettings
     */
    const LinearTeamSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearTeamSettings", () => [{
      no: 1,
      name: "linear_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "default_run_option",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearRunOption)
    }, {
      no: 3,
      name: "project_settings",
      kind: "message",
      T: LinearProjectSettings,
      repeated: true
    }, {
      no: 4,
      name: "default_conditions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "label_filter_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LabelFilterMode)
    }, {
      no: 6,
      name: "required_label_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "autorun_as_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearSettingsRequest
     */
    const GetLinearSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearSettingsResponse
     */
    const GetLinearSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearSettingsResponse", () => [{
      no: 1,
      name: "team_settings",
      kind: "message",
      T: LinearTeamSettings,
      repeated: true
    }, {
      no: 2,
      name: "is_team_settings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Single Linear setting update messages
     *
     * @generated from message aiserver.v1.UpdateLinearTeamSettingRequest
     */
    const UpdateLinearTeamSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateLinearTeamSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "linear_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "default_run_option",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearRunOption)
    }, {
      no: 4,
      name: "default_conditions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "label_filter_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LabelFilterMode)
    }, {
      no: 6,
      name: "required_label_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "autorun_as_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateLinearTeamSettingResponse
     */
    const UpdateLinearTeamSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateLinearTeamSettingResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateLinearProjectSettingRequest
     */
    const UpdateLinearProjectSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateLinearProjectSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "linear_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "project_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "run_option",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearRunOption)
    }, {
      no: 5,
      name: "conditions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateLinearProjectSettingResponse
     */
    const UpdateLinearProjectSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateLinearProjectSettingResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Linear Labels Messages (Organization-wide)
     *
     * @generated from message aiserver.v1.LinearLabel
     */
    const LinearLabel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearLabel", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearLabelsRequest
     */
    const GetLinearLabelsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearLabelsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearLabelsResponse
     */
    const GetLinearLabelsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearLabelsResponse", () => [{
      no: 1,
      name: "labels",
      kind: "message",
      T: LinearLabel,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearIssuesRequest
     */
    const GetLinearIssuesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearIssuesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "linear_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "include_completed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "include_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "first",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "after",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "order_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearIssuesOrderBy)
    }, {
      no: 9,
      name: "assigned_to_me_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearIssuesResponse
     */
    const GetLinearIssuesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearIssuesResponse", () => [{
      no: 1,
      name: "issues",
      kind: "message",
      T: LinearIssue,
      repeated: true
    }, {
      no: 2,
      name: "next_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinearIssue
     */
    const LinearIssue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearIssue", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "state_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "state_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "state_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "project_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "project_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "assignee_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "assignee_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "label_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "priority",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 15,
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 17,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 18,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "due_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Hover-card metadata for `linear.app/<workspace>/issue/<TEAM-n>` links in chat.
     * Resolved under the team's connected Linear org app token, only when the link's
     * workspace URL key matches that org, and only while the org's Linear request
     * budget has headroom to spare for agent traffic.
     *
     * @generated from message aiserver.v1.BatchGetLinearIssueSummariesRequest
     */
    const BatchGetLinearIssueSummariesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesRequest", () => [{
      no: 1,
      name: "workspace_url_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinearIssueSummary
     */
    const LinearIssueSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearIssueSummary", () => [{
      no: 1,
      name: "identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "state_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "state_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "state_color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "assignee_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "assignee_avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "project_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "priority",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 12,
      name: "priority_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BatchGetLinearIssueSummariesResponse
     */
    const BatchGetLinearIssueSummariesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchGetLinearIssueSummariesResponse", () => [{
      no: 1,
      name: "issues",
      kind: "message",
      T: LinearIssueSummary,
      repeated: true
    }, {
      no: 2,
      name: "missing_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "unavailable_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearIssueSummariesUnavailableReason),
      opt: true
    }, {
      no: 4,
      name: "retry_after_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * PagerDuty integration messages
     *
     * @generated from message aiserver.v1.GetPagerDutyAuthUrlRequest
     */
    const GetPagerDutyAuthUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlRequest", []);

    /**
     * @generated from message aiserver.v1.GetPagerDutyAuthUrlResponse
     */
    const GetPagerDutyAuthUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyAuthUrlResponse", () => [{
      no: 1,
      name: "auth_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "csrf_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConnectPagerDutyCallbackRequest
     */
    const ConnectPagerDutyCallbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackRequest", () => [{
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
     * @generated from message aiserver.v1.ConnectPagerDutyCallbackResponse
     */
    const ConnectPagerDutyCallbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectPagerDutyCallbackResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetPagerDutyStatusRequest
     */
    const GetPagerDutyStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyStatusRequest", []);

    /**
     * @generated from message aiserver.v1.GetPagerDutyStatusResponse
     */
    const GetPagerDutyStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyStatusResponse", () => [{
      no: 1,
      name: "is_connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "account_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "subdomain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPagerDutyServicesRequest
     */
    const GetPagerDutyServicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyServicesRequest", []);

    /**
     * @generated from message aiserver.v1.GetPagerDutyServicesResponse
     */
    const GetPagerDutyServicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPagerDutyServicesResponse", () => [{
      no: 1,
      name: "services",
      kind: "message",
      T: PagerDutyServiceInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PagerDutyServiceInfo
     */
    const PagerDutyServiceInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PagerDutyServiceInfo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectPagerDutyRequest
     */
    const DisconnectPagerDutyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectPagerDutyRequest", []);

    /**
     * @generated from message aiserver.v1.DisconnectPagerDutyResponse
     */
    const DisconnectPagerDutyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectPagerDutyResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Slack User Settings Messages
     *
     * @generated from message aiserver.v1.GetSlackUserSettingsRequest
     */
    const GetSlackUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackUserSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetSlackUserSettingsResponse
     */
    const GetSlackUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackUserSettingsResponse", () => [{
      no: 1,
      name: "has_slack_auth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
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
      name: "can_show",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "open_pr_by_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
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
      no: 11,
      name: "slack_cursor_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 12,
      name: "slack_effective_cursor_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "slack_cursor_team_locked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UnlinkSlackAccessRequest
     */
    const UnlinkSlackAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkSlackAccessRequest", []);

    /**
     * @generated from message aiserver.v1.UnlinkSlackAccessResponse
     */
    const UnlinkSlackAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkSlackAccessResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);