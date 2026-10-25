const NoZdrModelConsentStatusEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NoZdrModelConsentStatusEntry", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "consent_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "accepted_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetNoZdrModelConsentStatusResponse
     */
    const GetNoZdrModelConsentStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusResponse", () => [{
      no: 1,
      name: "consents",
      kind: "message",
      T: NoZdrModelConsentStatusEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ToggleMarketingEmailOptRequest
     */
    const ToggleMarketingEmailOptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToggleMarketingEmailOptRequest", () => [{
      no: 1,
      name: "opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ToggleMarketingEmailOptResponse
     */
    const ToggleMarketingEmailOptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToggleMarketingEmailOptResponse", () => [{
      no: 1,
      name: "opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetMarketingEmailOptRequest
     */
    const GetMarketingEmailOptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMarketingEmailOptRequest", []);

    /**
     * @generated from message aiserver.v1.GetMarketingEmailOptResponse
     */
    const GetMarketingEmailOptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMarketingEmailOptResponse", () => [{
      no: 1,
      name: "opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetGlobalLeaderboardOptInRequest
     */
    const GetGlobalLeaderboardOptInRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInRequest", []);

    /**
     * @generated from message aiserver.v1.GetGlobalLeaderboardOptInResponse
     */
    const GetGlobalLeaderboardOptInResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInResponse", () => [{
      no: 1,
      name: "opted_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetGlobalLeaderboardOptInRequest
     */
    const SetGlobalLeaderboardOptInRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInRequest", () => [{
      no: 1,
      name: "opted_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetGlobalLeaderboardOptInResponse
     */
    const SetGlobalLeaderboardOptInResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamNameRequest
     */
    const UpdateTeamNameRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamNameRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "new_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamNameResponse
     */
    const UpdateTeamNameResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamNameResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamDashboardAnalyticsSettingRequest
     */
    const UpdateTeamDashboardAnalyticsSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamDashboardAnalyticsSettingResponse
     */
    const UpdateTeamDashboardAnalyticsSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamOriginSettingRequest
     */
    const UpdateTeamOriginSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamOriginSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "origin_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "origin_allow_public_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamOriginSettingResponse
     */
    const UpdateTeamOriginSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamOriginSettingResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamScimRequireUserDirectorySettingRequest
     */
    const UpdateTeamScimRequireUserDirectorySettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "scim_require_user_directory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamScimRequireUserDirectorySettingResponse
     */
    const UpdateTeamScimRequireUserDirectorySettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingResponse", []);

    /**
     * @generated from message aiserver.v1.GetLinearAuthUrlRequest
     */
    const GetLinearAuthUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearAuthUrlRequest", () => [{
      no: 1,
      name: "actor",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LinearActor)
    }, {
      no: 2,
      name: "use_portal_callback",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearAuthUrlResponse
     */
    const GetLinearAuthUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearAuthUrlResponse", () => [{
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
     * @generated from message aiserver.v1.ConnectLinearCallbackRequest
     */
    const ConnectLinearCallbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectLinearCallbackRequest", () => [{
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
     * @generated from message aiserver.v1.ConnectLinearCallbackResponse
     */
    const ConnectLinearCallbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConnectLinearCallbackResponse", () => [{
      no: 1,
      name: "success_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMicrosoftTeamsLinkContextRequest
     */
    const GetMicrosoftTeamsLinkContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextRequest", () => [{
      no: 1,
      name: "link_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMicrosoftTeamsLinkContextResponse
     */
    const GetMicrosoftTeamsLinkContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextResponse", () => [{
      no: 1,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "user_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetMicrosoftTeamsAuthRequest
     */
    const SetMicrosoftTeamsAuthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthRequest", () => [{
      no: 1,
      name: "link_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetMicrosoftTeamsAuthResponse
     */
    const SetMicrosoftTeamsAuthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthResponse", () => [{
      no: 1,
      name: "success_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetLinearStatusRequest
     */
    const GetLinearStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearStatusRequest", []);

    /**
     * @generated from message aiserver.v1.GetLinearStatusResponse
     */
    const GetLinearStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLinearStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "autodrafting_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectLinearRequest
     */
    const DisconnectLinearRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectLinearRequest", []);

    /**
     * @generated from message aiserver.v1.DisconnectLinearResponse
     */
    const DisconnectLinearResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectLinearResponse", []);

    /**
     * @generated from message aiserver.v1.GetXaiTeamLinkStatusRequest
     */
    const GetXaiTeamLinkStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiTeamLinkStatusResponse
     */
    const GetXaiTeamLinkStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "linked_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "has_pending_proposal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "proposed_xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "proposal_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "can_confirm_proposal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiTeamLinkRequest
     */
    const StartXaiTeamLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiTeamLinkRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiTeamLinkResponse
     */
    const StartXaiTeamLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiTeamLinkResponse", () => [{
      no: 1,
      name: "connect_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmXaiTeamLinkRequest
     */
    const ConfirmXaiTeamLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmXaiTeamLinkResponse
     */
    const ConfirmXaiTeamLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkResponse", () => [{
      no: 1,
      name: "linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelXaiTeamLinkProposalRequest
     */
    const CancelXaiTeamLinkProposalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelXaiTeamLinkProposalResponse
     */
    const CancelXaiTeamLinkProposalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalResponse", []);

    /**
     * @generated from message aiserver.v1.UnlinkXaiTeamRequest
     */
    const UnlinkXaiTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkXaiTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UnlinkXaiTeamResponse
     */
    const UnlinkXaiTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkXaiTeamResponse", []);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergeStatusRequest
     */
    const GetXaiCursorTeamMergeStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergeStatusResponse
     */
    const GetXaiCursorTeamMergeStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "merged_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "has_pending_proposal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "proposed_xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "proposal_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "can_confirm_proposal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "checkout_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMergeCheckoutState)
    }, {
      no: 10,
      name: "cart",
      kind: "message",
      T: XaiCursorTeamCheckoutCartLine,
      repeated: true
    }, {
      no: 11,
      name: "has_pending_purchase",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "can_create_xai_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "proposed_xai_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "acting_admin_grok_linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "legacy_billing_settlement",
      kind: "message",
      T: LegacyBillingSettlement,
      opt: true
    }, {
      no: 16,
      name: "acting_admin_grok_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "cursor_stripe_credit_balance_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 18,
      name: "admin_ready",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 20,
      name: "wallet_ready",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "intent_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "processing_block_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamCheckoutCartLine
     */
    const XaiCursorTeamCheckoutCartLine = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamCheckoutCartLine", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "quantity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMembershipPreviewRequest
     */
    const GetXaiCursorTeamMembershipPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "offset",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMembershipPreviewCursorMember
     */
    const XaiCursorTeamMembershipPreviewCursorMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewCursorMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "selected_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "current_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMemberRole)
    }, {
      no: 6,
      name: "intended_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMemberRole)
    }, {
      no: 7,
      name: "cursor_team_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 8,
      name: "cursor_billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier)
    }, {
      no: 9,
      name: "effective_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMembershipPreviewGrokMember
     */
    const XaiCursorTeamMembershipPreviewGrokMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewGrokMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "given_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "family_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "selected_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "previous_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "current_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMemberRole)
    }, {
      no: 8,
      name: "intended_role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMemberRole)
    }, {
      no: 9,
      name: "effective_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMembershipPreviewMatch
     */
    const XaiCursorTeamMembershipPreviewMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewMatch", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cursor_member",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewCursorMember
    }, {
      no: 3,
      name: "grok_member",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewGrokMember
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMembershipPreviewResponse
     */
    const GetXaiCursorTeamMembershipPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "xai_roster_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "matched",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewMatch,
      repeated: true
    }, {
      no: 4,
      name: "cursor_only",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewCursorMember,
      repeated: true
    }, {
      no: 5,
      name: "grok_only",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewGrokMember,
      repeated: true
    }, {
      no: 6,
      name: "xai_seat_assignments_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "total_member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "filtered_member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "next_offset",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "sku_counts",
      kind: "message",
      T: XaiCursorTeamMembershipPreviewSkuCount,
      repeated: true
    }, {
      no: 12,
      name: "monthly_total_micros",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMembershipPreviewSkuCount
     */
    const XaiCursorTeamMembershipPreviewSkuCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewSkuCount", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMemberRoleSelection
     */
    const XaiCursorTeamMemberRoleSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberRoleSelection", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMemberRole)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateXaiCursorTeamMemberRolesRequest
     */
    const UpdateXaiCursorTeamMemberRolesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "role_selections",
      kind: "message",
      T: XaiCursorTeamMemberRoleSelection,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateXaiCursorTeamMemberRolesResponse
     */
    const UpdateXaiCursorTeamMemberRolesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesResponse", []);

    /**
     * @generated from message aiserver.v1.StartXaiCursorTeamMergeRequest
     */
    const StartXaiCursorTeamMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartXaiCursorTeamMergeResponse
     */
    const StartXaiCursorTeamMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeResponse", () => [{
      no: 1,
      name: "connect_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergeGrokTeamsRequest
     */
    const GetXaiCursorTeamMergeGrokTeamsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMergeGrokTeam
     */
    const XaiCursorTeamMergeGrokTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMergeGrokTeam", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "plan_tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "is_billing_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetXaiCursorTeamMergeGrokTeamsResponse
     */
    const GetXaiCursorTeamMergeGrokTeamsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(XaiCursorTeamMergeGrokTeamsState)
    }, {
      no: 2,
      name: "signed_in_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "eligible_teams",
      kind: "message",
      T: XaiCursorTeamMergeGrokTeam,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SelectXaiCursorTeamMergeGrokTeamRequest
     */
    const SelectXaiCursorTeamMergeGrokTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SelectXaiCursorTeamMergeGrokTeamResponse
     */
    const SelectXaiCursorTeamMergeGrokTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "selected_team",
      kind: "message",
      T: XaiCursorTeamMergeGrokTeam
    }, {
      no: 3,
      name: "intent_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmXaiCursorTeamMergeRequest
     */
    const ConfirmXaiCursorTeamMergeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "sku_selections",
      kind: "message",
      T: XaiCursorTeamMemberSkuSelection,
      repeated: true
    }, {
      no: 4,
      name: "checkout_outcome",
      kind: "message",
      T: IndividualUnificationCheckoutOutcome,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMemberSkuSelection
     */
    const XaiCursorTeamMemberSkuSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberSkuSelection", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMemberRemoval
     */
    const XaiCursorTeamMemberRemoval = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberRemoval", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.XaiCursorTeamMemberPair
     */
    const XaiCursorTeamMemberPair = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiCursorTeamMemberPair", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmXaiCursorTeamMergeResponse
     */
    const ConfirmXaiCursorTeamMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeResponse", () => [{
      no: 1,
      name: "merged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PrepareXaiCursorTeamMergeCheckoutRequest
     */
    const PrepareXaiCursorTeamMergeCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "sku_selections",
      kind: "message",
      T: XaiCursorTeamMemberSkuSelection,
      repeated: true
    }, {
      no: 4,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "default_sku_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "removals",
      kind: "message",
      T: XaiCursorTeamMemberRemoval,
      repeated: true
    }, {
      no: 7,
      name: "pairs",
      kind: "message",
      T: XaiCursorTeamMemberPair,
      repeated: true
    }, {
      no: 8,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);